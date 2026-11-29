from datetime import datetime

from sqlalchemy import JSON, Boolean, DateTime, ForeignKey, String, Text, UniqueConstraint, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, enum_column
from .daily import HOMEWORK_GRADE


class GradeComment(Base):
    __tablename__ = "grade_comment"
    __table_args__ = (UniqueConstraint("campus_id", "grade"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campus_id: Mapped[int] = mapped_column(ForeignKey("campus.id"), index=True)
    grade: Mapped[str] = mapped_column(enum_column("homework_grade", *HOMEWORK_GRADE))
    comment_text: Mapped[str] = mapped_column(Text)


class MessageTemplate(Base):
    __tablename__ = "message_template"

    id: Mapped[int] = mapped_column(primary_key=True)
    campus_id: Mapped[int] = mapped_column(ForeignKey("campus.id"), index=True)
    kind: Mapped[str] = mapped_column(String(50))
    body: Mapped[str] = mapped_column(Text)
    is_default: Mapped[bool] = mapped_column(Boolean, default=False)
    # 알림톡(kind="alimtalk")만 쓴다: 카카오 승인 템플릿 코드와 `#{변수}` → 문구 필드 매핑(FR-37)
    code: Mapped[str | None] = mapped_column(String(50))
    variables: Mapped[dict | None] = mapped_column(JSON)


class MessageLog(Base):
    __tablename__ = "message_log"

    id: Mapped[int] = mapped_column(primary_key=True)
    campus_id: Mapped[int] = mapped_column(ForeignKey("campus.id"), index=True)
    student_id: Mapped[int | None] = mapped_column(ForeignKey("student.id"), index=True)
    # 어느 수업의 발송인지. 반 단위 일괄 발송의 중복 판정·재개에 쓴다(DCR-023). 이전 로그는 비어 있다
    session_id: Mapped[int | None] = mapped_column(ForeignKey("class_session.id"), index=True)
    # 어느 공지의 발송인지(DCR-032). 리포트 발송은 비어 있다
    notice_id: Mapped[int | None] = mapped_column(ForeignKey("notice.id"), index=True)
    recipient_type: Mapped[str] = mapped_column(
        # direct: 공지에서 원장이 직접 입력한 번호(DCR-032)
        enum_column("recipient_type", "student", "guardian", "direct")
    )
    recipient_phone: Mapped[str] = mapped_column(String(20))
    channel: Mapped[str] = mapped_column(
        enum_column("message_channel", "sms", "lms", "mms", "alimtalk")
    )
    status: Mapped[str] = mapped_column(
        enum_column("message_status", "test", "queued", "sent", "failed", "fallback_sent")
    )
    body_snapshot: Mapped[str] = mapped_column(Text)
    cost_unit: Mapped[int | None] = mapped_column()
    is_test: Mapped[bool] = mapped_column(Boolean, default=True)
    requested_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    result_code: Mapped[str | None] = mapped_column(String(50))
    error: Mapped[str | None] = mapped_column(Text)


class Notice(Base):
    """보낸 공지 한 건(FR-51, DCR-032). 지우지 않고 보관한다. 받는 사람별 결과는 message_log."""

    __tablename__ = "notice"

    id: Mapped[int] = mapped_column(primary_key=True)
    campus_id: Mapped[int] = mapped_column(ForeignKey("campus.id"), index=True)
    author_id: Mapped[int] = mapped_column(ForeignKey("app_user.id"))
    scope: Mapped[str] = mapped_column(enum_column("notice_scope", "class", "campus", "custom"))
    # 고른 반·학생·직접 번호와, 발송 시점에 계산한 받는 사람 목록(재발송에 쓴다)
    detail: Mapped[dict] = mapped_column(JSONB)
    kinds: Mapped[list] = mapped_column(JSONB)
    body: Mapped[str] = mapped_column(Text)
    task_id: Mapped[int | None] = mapped_column()
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
