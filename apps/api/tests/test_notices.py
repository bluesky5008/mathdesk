"""TASK-102 — 공지 문자(FR-51, AC-55, DES-28, DCR-032)."""
import pytest

from test_message_batch import FakeLive, _wait

URL = "/api/notices"


@pytest.fixture
def school(api, klass, world):
    """반 둘. 고2 윤B(김나윤·김정현·김태호)와 고1 인A(이도윤, 휴원생 박하준). 김나윤·이도윤은 학부모 번호가 같다."""
    first, second, third = klass["student_ids"]
    other = api.post("/api/classes", json={"name": "고1 인A", "grade": "고1"}).json()["id"]
    sibling = api.post("/api/students", json={"name": "이도윤", "omr_number": "20000100", "phone": "010-2222-0001"}).json()["id"]
    paused = api.post("/api/students", json={"name": "박하준", "omr_number": "20000200", "status": "paused",
                                            "phone": "010-2222-0002"}).json()["id"]
    for student_id in (sibling, paused):
        api.post(f"/api/classes/{other}/enrollments", json={"student_id": student_id, "start_date": "2026-03-02"})
    assert api.patch(f"/api/students/{first}", json={"name": "김나윤", "phone": "010-1111-1001"}).status_code == 200
    for student_id, phone in ((first, "010-3333-0001"), (second, "010-3333-0002"), (sibling, "01033330001")):
        api.post(f"/api/students/{student_id}/guardians", json={"relation": "모", "name": "학부모", "phone": phone})
    api.patch(f"/api/classes/{klass['class_id']}", json={"name": "고2 윤B", "grade": "고2", "teacher_id": world["teacher_a"]})
    return {"class_a": klass["class_id"], "class_b": other, "first": first, "second": second, "third": third,
            "sibling": sibling, "paused": paused}


def _body(scope="class", **extra):
    return {"scope": scope, "class_ids": [], "student_ids": [], "phones": [], "kinds": ["student", "guardian"],
            "body": "내일은 휴원합니다.", **extra}


def test_preview_counts_unique_numbers_and_names_students_without_contacts(api, school):
    plan = api.post(f"{URL}/preview", json=_body(class_ids=[school["class_a"], school["class_b"]]))

    assert plan.status_code == 200, plan.text
    body = plan.json()
    # 학생 번호 2(김나윤·이도윤) + 학부모 번호 3(김나윤·김정현·이도윤) − 같은 학부모 번호 1 = 4. 휴원생 제외
    assert body["total"] == 4
    assert body["duplicates"] == 1
    assert body["no_contact"] == ["김태호"]
    assert body["channel"] == "sms"
    assert body["sample"] == "내일은 휴원합니다."


def test_campus_scope_takes_enrolled_students_only(api, school):
    body = api.post(f"{URL}/preview", json=_body("campus", kinds=["student"])).json()

    assert body["total"] == 2  # 김나윤·이도윤. 박하준(휴원)은 번호가 있어도 빠진다
    assert sorted(body["no_contact"]) == ["김정현", "김태호"]


def test_sending_keeps_the_notice_with_results_per_recipient(api, school):
    started = api.post(URL, json=_body(class_ids=[school["class_a"]], kinds=["guardian"]))
    assert started.status_code == 200, started.text
    assert _wait(api, started.json()["task_id"])["status"] == "done"

    [notice] = api.get(URL).json()
    assert notice["id"] == started.json()["notice_id"]
    assert notice["scope_label"] == "고2 윤B"
    assert notice["author"] == "director_a"
    assert notice["counts"] == {"total": 2, "sent": 0, "failed": 0, "test": 2}

    detail = api.get(f"{URL}/{notice['id']}").json()
    assert detail["body"] == "내일은 휴원합니다."
    assert sorted((r["name"], r["kind"], r["status"]) for r in detail["results"]) == [
        ("김나윤", "guardian", "test"), ("김정현", "guardian", "test"),
    ]
    logs = [log for log in api.get("/api/messages/logs").json() if log["body_snapshot"] == "내일은 휴원합니다."]
    assert len(logs) == 2 and all(log["is_test"] for log in logs)


def test_name_placeholder_is_filled_per_recipient(api, school, monkeypatch):
    fake = FakeLive()
    monkeypatch.setattr("mathdesk.notices.build_adapter", lambda: fake)
    body = _body("custom", student_ids=[school["first"], school["second"]], kinds=["guardian"],
                 body="{이름} 학생 보호자님, 내일 휴원합니다.")

    assert api.post(f"{URL}/preview", json=body).json()["sample"] == "김나윤 학생 보호자님, 내일 휴원합니다."
    _wait(api, api.post(URL, json=body).json()["task_id"])

    assert sorted(fake.sent) == [
        ("010-3333-0001", "김나윤 학생 보호자님, 내일 휴원합니다."),
        ("010-3333-0002", "김정현 학생 보호자님, 내일 휴원합니다."),
    ]


def test_director_can_add_typed_numbers(api, school):
    body = _body("custom", phones=[{"phone": "010-1234-5678", "name": "외부 강사"}], kinds=[])
    assert api.post(f"{URL}/preview", json=body).json()["total"] == 1

    started = api.post(URL, json=body).json()
    _wait(api, started["task_id"])
    detail = api.get(f"{URL}/{started['notice_id']}").json()
    assert [(r["name"], r["kind"], r["phone"], r["status"]) for r in detail["results"]] == [
        ("외부 강사", "direct", "010-1234-5678", "test"),
    ]
    assert detail["scope_label"] == "직접 선택 1명"


def test_typed_numbers_are_validated(api, school):
    def preview(**extra):
        return api.post(f"{URL}/preview", json=_body("custom", kinds=[], **extra)).status_code

    assert preview(phones=[{"phone": "010-12-34"}]) == 422
    assert preview(phones=[{"phone": "02-123-4567"}]) == 422
    assert preview(phones=[{"phone": "01012345678"}], body="{이름}님 안내") == 422  # 이름 없는 번호에 {이름}
    assert preview(phones=[{"phone": "01012345678", "name": "강사"}], body="{이름}님 안내") == 200


def test_empty_or_too_long_notices_are_rejected(api, school):
    assert api.post(f"{URL}/preview", json=_body(class_ids=[school["class_a"]], body=" ")).status_code == 422
    assert api.post(f"{URL}/preview", json=_body(class_ids=[school["class_a"]], body="가" * 1001)).status_code == 422
    assert api.post(f"{URL}/preview", json=_body(class_ids=[])).status_code == 422
    assert api.post(f"{URL}/preview", json=_body(class_ids=[school["class_a"]], kinds=[])).status_code == 422


def test_teachers_are_limited_to_their_classes(api, school):
    api.post(URL, json=_body(class_ids=[school["class_b"]]))  # 원장이 다른 반에 보낸 공지
    api.post("/api/auth/logout")
    api.sign_in("teacher_a")

    assert api.post(f"{URL}/preview", json=_body("campus")).status_code == 403
    assert api.post(f"{URL}/preview", json=_body("custom", phones=[{"phone": "01012345678"}], kinds=[])).status_code == 403
    assert api.post(f"{URL}/preview", json=_body(class_ids=[school["class_b"]])).status_code == 403
    assert api.post(f"{URL}/preview", json=_body("custom", student_ids=[school["sibling"]])).status_code == 403
    assert api.post(f"{URL}/preview", json=_body(class_ids=[school["class_a"]])).status_code == 200

    own = api.post(URL, json=_body(class_ids=[school["class_a"]])).json()["notice_id"]
    assert [notice["id"] for notice in api.get(URL).json()] == [own]


def test_failed_recipients_can_be_resent_alone(api, school, monkeypatch):
    fake = FakeLive(failing={"010-3333-0002"})
    monkeypatch.setattr("mathdesk.notices.build_adapter", lambda: fake)
    notice_id = api.post(URL, json=_body(class_ids=[school["class_a"]], kinds=["guardian"])).json()["notice_id"]
    _wait(api, api.get(f"{URL}/{notice_id}").json()["task_id"])
    assert api.get(f"{URL}/{notice_id}").json()["counts"] == {"total": 2, "sent": 1, "failed": 1, "test": 0}

    fake.failing.clear()
    fake.sent.clear()
    _wait(api, api.post(f"{URL}/{notice_id}/retry").json()["task_id"])

    assert fake.sent == [("010-3333-0002", "내일은 휴원합니다.")]
    assert api.get(f"{URL}/{notice_id}").json()["counts"] == {"total": 2, "sent": 2, "failed": 0, "test": 0}


def test_guardian_portal_shows_the_notice(api, school, monkeypatch):
    monkeypatch.setattr("mathdesk.notices.build_adapter", lambda: FakeLive())
    notice_id = api.post(URL, json=_body(class_ids=[school["class_a"]], kinds=["guardian"])).json()["notice_id"]
    _wait(api, api.get(f"{URL}/{notice_id}").json()["task_id"])
    api.patch(f"/api/students/{school['second']}", json={"name": "김정현", "guardian_phone": "010-3333-0002"})
    api.post(f"/api/students/{school['second']}/portal-accounts", json={"kind": "guardian"})

    api.cookies.clear()
    assert api.post("/api/auth/login", json={"login_id": "01033330002", "password": "01033330002"}).status_code == 200
    api.post("/api/auth/password", json={"current_password": "01033330002", "new_password": "parent-password-1"})

    messages = api.get(f"/api/portal/students/{school['second']}/messages").json()
    assert [m["body"] for m in messages] == ["내일은 휴원합니다."]
