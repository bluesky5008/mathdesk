"""공지 문자(FR-51, DES-28, DCR-032).

반 전체·학원 전체·직접 선택(학생 + 직접 입력 번호)으로 받는 사람을 정해 자유 문구를
일반 문자로 보낸다. 미리보기와 발송이 같은 수신자 계산(`_plan`)을 쓰고, 발송은
반 단위 일괄 발송처럼 백그라운드 작업으로 한다(DES-18). 보낸 공지는 지우지 않는다.
"""
import asyncio
import re
from datetime import date
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from .daily import _enrolled_students, _forbidden, _visible_class
from .db import get_session
from .messaging import SUCCESS_STATUSES, _recipients_for
from .messaging_adapter import Recipient, build_adapter, choose_channel
from .models import AppUser, BackgroundTask, Klass, MessageLog, Notice, Student
from .scope import CurrentScope, Scope
from .tasks import task_handler

Db = Annotated[AsyncSession, Depends(get_session)]

router = APIRouter(prefix="/api/notices", tags=["notices"])

NAME = "{이름}"
BODY_BYTE_LIMIT = 2000
NOTICE_LIMIT = 2000
PHONE = re.compile(r"^01[016789]\d{7,8}$")


def _digits(phone: str) -> str:
    return re.sub(r"\D", "", phone)


def _unprocessable(detail: str) -> HTTPException:
    return HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, detail)


class TypedNumber(BaseModel):
    phone: str
    name: str | None = Field(default=None, max_length=50)

    @field_validator("phone")
    @classmethod
    def mobile_number(cls, value: str) -> str:
        digits = _digits(value)
        if not PHONE.match(digits):
            raise ValueError("휴대전화 번호 형식이 아닙니다.")
        return f"{digits[:3]}-{digits[3:-4]}-{digits[-4:]}"

    @field_validator("name")
    @classmethod
    def blank_name_is_none(cls, value: str | None) -> str | None:
        return (value or "").strip() or None


class NoticeIn(BaseModel):
    scope: Literal["class", "campus", "custom"]
    class_ids: list[int] = Field(default_factory=list)
    student_ids: list[int] = Field(default_factory=list)
    phones: list[TypedNumber] = Field(default_factory=list, max_length=50)
    kinds: list[Literal["student", "guardian"]] = Field(default_factory=list)
    body: str

    @field_validator("body")
    @classmethod
    def body_fits(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("문구를 입력하세요.")
        if len(value.encode("euc-kr", errors="replace")) > BODY_BYTE_LIMIT:
            raise ValueError(f"문구는 {BODY_BYTE_LIMIT}바이트까지입니다.")
        return value


class PlanOut(BaseModel):
    total: int
    duplicates: int
    no_contact: list[str]
    channel: str
    sample: str


class StartOut(BaseModel):
    notice_id: int
    task_id: int


class Counts(BaseModel):
    total: int
    sent: int
    failed: int
    test: int


class NoticeOut(BaseModel):
    id: int
    created_at: str
    author: str
    scope: str
    scope_label: str
    body: str
    counts: Counts
    task_id: int | None


class ResultOut(BaseModel):
    name: str | None
    kind: str
    phone: str
    status: str  # sent | fallback_sent | failed | test | pending
    channel: str | None
    error: str | None


class NoticeDetailOut(NoticeOut):
    results: list[ResultOut]


def _render(body: str, name: str | None) -> str:
    return body.replace(NAME, name or "")


async def _teacher_class_ids(session: AsyncSession, scope: Scope) -> set[int]:
    return set(
        await session.scalars(
            select(Klass.id).where(Klass.campus_id == scope.campus_id, Klass.teacher_id == scope.user.id)
        )
    )


async def _students(session: AsyncSession, scope: Scope, payload: NoticeIn) -> tuple[list[Student], list[str]]:
    """범위에 맞는 학생과 반 이름. 권한은 여기서 확인한다(강사는 담당 반까지)."""
    today = date.today()
    if payload.scope == "campus":
        scope.require_director()
        rows = await session.scalars(
            select(Student)
            .where(Student.campus_id == scope.campus_id, Student.status == "enrolled")
            .order_by(Student.id)
        )
        return list(rows), []
    if payload.scope == "class":
        if not payload.class_ids:
            raise _unprocessable("반을 하나 이상 고르세요.")
        students: dict[int, Student] = {}
        names = []
        for class_id in dict.fromkeys(payload.class_ids):
            klass = await _visible_class(session, scope, class_id)
            names.append(klass.name)
            for student in await _enrolled_students(session, class_id, today):
                if student.status == "enrolled":
                    students.setdefault(student.id, student)
        return list(students.values()), names

    if not payload.student_ids and not payload.phones:
        raise _unprocessable("받는 사람을 고르세요.")
    picked = list(
        await session.scalars(
            select(Student)
            .where(Student.id.in_(payload.student_ids), Student.campus_id == scope.campus_id)
            .order_by(Student.id)
        )
    )
    if len(picked) != len(set(payload.student_ids)):
        raise _forbidden()
    if not scope.is_director and picked:
        allowed: set[int] = set()
        for class_id in await _teacher_class_ids(session, scope):
            allowed |= {student.id for student in await _enrolled_students(session, class_id, today)}
        if any(student.id not in allowed for student in picked):
            raise _forbidden()
    return picked, []


async def _plan(session: AsyncSession, scope: Scope, payload: NoticeIn) -> tuple[list[dict], int, list[str], list[str]]:
    """받는 사람 목록(번호 중복 제거), 중복 수, 번호 없는 학생, 반 이름."""
    if payload.phones:
        scope.require_director()
    students, class_names = await _students(session, scope, payload)
    if students and not payload.kinds:
        raise _unprocessable("받을 대상(학생·학부모)을 고르세요.")

    targets: list[dict] = []
    seen: set[str] = set()
    duplicates = 0
    no_contact: list[str] = []
    for student in students:
        recipients = await _recipients_for(session, student, list(payload.kinds))
        if not recipients:
            no_contact.append(student.name)
        for recipient in recipients:
            key = _digits(recipient.phone)
            if key in seen:
                duplicates += 1
                continue
            seen.add(key)
            targets.append({"student_id": student.id, "name": student.name, "phone": recipient.phone, "kind": recipient.kind})
    for typed in payload.phones:
        key = _digits(typed.phone)
        if key in seen:
            duplicates += 1
            continue
        seen.add(key)
        targets.append({"student_id": None, "name": typed.name, "phone": typed.phone, "kind": "direct"})

    if NAME in payload.body and any(target["kind"] == "direct" and not target["name"] for target in targets):
        raise _unprocessable(f"{NAME}을 쓰려면 직접 입력한 번호마다 이름을 적으세요.")
    return targets, duplicates, no_contact, class_names


def _channel(body: str, targets: list[dict]) -> str:
    bodies = [_render(body, target["name"]) for target in targets] or [body]
    return "lms" if any(choose_channel(text) == "lms" for text in bodies) else "sms"


@router.post("/preview")
async def preview_notice(payload: NoticeIn, scope: CurrentScope, session: Db) -> PlanOut:
    targets, duplicates, no_contact, _ = await _plan(session, scope, payload)
    return PlanOut(
        total=len(targets),
        duplicates=duplicates,
        no_contact=no_contact,
        channel=_channel(payload.body, targets),
        sample=_render(payload.body, targets[0]["name"]) if targets else payload.body,
    )


async def _enqueue(request: Request, session: AsyncSession, scope: Scope, notice: Notice, phones: list[str] | None) -> int:
    runner = request.app.state.task_runner
    task_id = await runner.enqueue(
        session, scope.campus_id, "notice_send",
        {"notice_id": notice.id, "actor_id": scope.user.id, "phones": phones},
    )
    notice.task_id = task_id
    await session.commit()
    running = asyncio.create_task(runner.run_pending())
    request.app.state.background.add(running)
    running.add_done_callback(request.app.state.background.discard)
    return task_id


@router.post("")
async def send_notice(payload: NoticeIn, request: Request, scope: CurrentScope, session: Db) -> StartOut:
    targets, _, _, class_names = await _plan(session, scope, payload)
    if not targets:
        raise _unprocessable("보낼 번호가 없습니다.")
    if len(targets) > NOTICE_LIMIT:
        raise _unprocessable(f"한 번에 {NOTICE_LIMIT}건까지 보낼 수 있습니다.")
    notice = Notice(
        campus_id=scope.campus_id,
        author_id=scope.user.id,
        scope=payload.scope,
        detail={
            "class_ids": payload.class_ids,
            "class_names": class_names,
            "student_ids": payload.student_ids,
            "phones": [typed.model_dump() for typed in payload.phones],
            "targets": targets,
        },
        kinds=list(payload.kinds),
        body=payload.body,
    )
    session.add(notice)
    await session.flush()
    task_id = await _enqueue(request, session, scope, notice, None)
    return StartOut(notice_id=notice.id, task_id=task_id)


@task_handler("notice_send")
async def run_notice_send(session: AsyncSession, task: BackgroundTask) -> dict:
    """받는 사람에게 보내고 결과를 기록한다. `{이름}`이 없으면 같은 문구를 한 번에 보낸다.
    재개되면 이 작업이 만들어진 뒤 기록이 생긴 번호는 건너뛴다 — 같은 번호에 두 번 가지 않는다."""
    payload = task.payload
    notice = await session.get(Notice, payload["notice_id"])
    targets = notice.detail["targets"]
    if payload.get("phones") is not None:
        wanted = set(payload["phones"])
        targets = [target for target in targets if target["phone"] in wanted]
    done = set(
        await session.scalars(
            select(MessageLog.recipient_phone).where(
                MessageLog.notice_id == notice.id, MessageLog.requested_at >= task.created_at
            )
        )
    )
    targets = [target for target in targets if target["phone"] not in done]

    if NAME in notice.body:
        groups = [(_render(notice.body, target["name"]), [target]) for target in targets]
    else:
        groups = [(notice.body, targets[start:start + 500]) for start in range(0, len(targets), 500)]

    adapter = build_adapter()
    summary = {"sent": 0, "failed": 0, "test": 0}
    for index, (body, group) in enumerate(groups, start=1):
        if not group:
            continue
        by_phone = {target["phone"]: target for target in group}
        channel = choose_channel(body)
        results = await adapter.send(channel, [Recipient(target["phone"], target["kind"]) for target in group], body)
        for result in results:
            target = by_phone.get(result.recipient_phone, {})
            session.add(
                MessageLog(
                    campus_id=notice.campus_id,
                    student_id=target.get("student_id"),
                    notice_id=notice.id,
                    recipient_type=result.recipient_type,
                    recipient_phone=result.recipient_phone,
                    channel=channel,
                    status=result.status,
                    body_snapshot=body,
                    cost_unit=result.cost_unit,
                    is_test=result.status == "test",
                    result_code=result.result_code,
                    error=result.error,
                )
            )
            summary["sent" if result.status in SUCCESS_STATUSES else result.status if result.status in summary else "failed"] += 1
        task.progress = int(index * 100 / len(groups))
        task.result = dict(summary)
        await session.commit()
    return summary


def _scope_label(notice: Notice) -> str:
    if notice.scope == "campus":
        return "학원 전체"
    if notice.scope == "class":
        return ", ".join(notice.detail.get("class_names", []))
    return f"직접 선택 {len(notice.detail.get('student_ids', [])) + len(notice.detail.get('phones', []))}명"


async def _latest(session: AsyncSession, notice: Notice) -> dict[str, MessageLog]:
    """번호마다 가장 최근 기록(재발송하면 그 결과가 앞선다)."""
    latest: dict[str, MessageLog] = {}
    for log in await session.scalars(
        select(MessageLog).where(MessageLog.notice_id == notice.id).order_by(MessageLog.id)
    ):
        latest[log.recipient_phone] = log
    return latest


async def _out(session: AsyncSession, notice: Notice) -> NoticeOut:
    latest = await _latest(session, notice)
    statuses = [log.status for log in latest.values()]
    author = await session.get(AppUser, notice.author_id)
    return NoticeOut(
        id=notice.id,
        created_at=notice.created_at.isoformat(),
        author=author.display_name if author else "",
        scope=notice.scope,
        scope_label=_scope_label(notice),
        body=notice.body,
        counts=Counts(
            total=len(notice.detail["targets"]),
            sent=sum(1 for value in statuses if value in SUCCESS_STATUSES),
            failed=sum(1 for value in statuses if value == "failed"),
            test=sum(1 for value in statuses if value == "test"),
        ),
        task_id=notice.task_id,
    )


async def _visible(session: AsyncSession, scope: Scope, notice: Notice | None) -> Notice:
    """원장은 전부, 강사는 자기가 보낸 공지와 담당 반 공지."""
    if notice is None or notice.campus_id != scope.campus_id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "공지를 찾을 수 없습니다.")
    if scope.is_director or notice.author_id == scope.user.id:
        return notice
    if notice.scope == "class" and set(notice.detail.get("class_ids", [])) & await _teacher_class_ids(session, scope):
        return notice
    raise _forbidden()


@router.get("")
async def list_notices(
    scope: CurrentScope, session: Db, before_id: int | None = None, limit: Annotated[int, Query(ge=1, le=50)] = 20
) -> list[NoticeOut]:
    statement = select(Notice).where(Notice.campus_id == scope.campus_id).order_by(Notice.id.desc())
    if before_id is not None:
        statement = statement.where(Notice.id < before_id)
    out: list[NoticeOut] = []
    for notice in await session.scalars(statement):
        try:
            await _visible(session, scope, notice)
        except HTTPException:
            continue
        out.append(await _out(session, notice))
        if len(out) == limit:
            break
    return out


@router.get("/{notice_id}")
async def read_notice(notice_id: int, scope: CurrentScope, session: Db) -> NoticeDetailOut:
    notice = await _visible(session, scope, await session.get(Notice, notice_id))
    latest = await _latest(session, notice)
    results = []
    for target in notice.detail["targets"]:
        log = latest.get(target["phone"])
        results.append(
            ResultOut(
                name=target["name"],
                kind=target["kind"],
                phone=target["phone"],
                status=log.status if log else "pending",
                channel=log.channel if log else None,
                error=log.error if log else None,
            )
        )
    return NoticeDetailOut(**(await _out(session, notice)).model_dump(), results=results)


@router.post("/{notice_id}/retry")
async def retry_notice(notice_id: int, request: Request, scope: CurrentScope, session: Db) -> StartOut:
    notice = await _visible(session, scope, await session.get(Notice, notice_id))
    failed = [phone for phone, log in (await _latest(session, notice)).items() if log.status == "failed"]
    if not failed:
        raise _unprocessable("다시 보낼 실패 건이 없습니다.")
    task_id = await _enqueue(request, session, scope, notice, failed)
    return StartOut(notice_id=notice.id, task_id=task_id)
