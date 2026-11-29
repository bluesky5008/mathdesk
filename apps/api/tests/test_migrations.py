EXPECTED_TABLES = {
    "campus",
    "app_user",
    "app_user_campus",
    "student",
    "guardian",
    "class",
    "class_schedule",
    "enrollment",
    "class_session",
    "class_session_progress",
    "student_daily_record",
    "grade_comment",
    "message_template",
    "message_log",
    "integration_setting",
    "audit_log",
    "user_session",
    "stored_file",
    "exam",
    "exam_question",
    "exam_attempt",
    "exam_answer",
    "omr_scan",
    "label_correction",
    "llm_call_log",
    "consult_log",
    "app_user_student",
}

# 기준선 v3 (DCR-002): 공급자가 가변이고 캐싱 후 실비용을 재구성할 수 있어야 한다(NFR-15).
LLM_CALL_LOG_COLUMNS = {
    "id",
    "campus_id",
    "purpose",
    "provider",
    "model",
    "exam_id",
    "prompt_tokens",
    "completion_tokens",
    "cache_read_tokens",
    "cache_write_tokens",
    "cost",
    "created_at",
}


def test_migration_roundtrip_creates_and_drops_every_table(
    empty_database, table_names, alembic
):
    alembic(empty_database, "upgrade", "head")
    assert EXPECTED_TABLES <= table_names()

    alembic(empty_database, "downgrade", "base")
    assert table_names() - {"alembic_version"} == set()


def test_llm_call_log_records_provider_and_cache_tokens(
    empty_database, column_names, alembic
):
    alembic(empty_database, "upgrade", "head")
    assert column_names("llm_call_log") == LLM_CALL_LOG_COLUMNS


def test_daily_record_has_a_comment_column(empty_database, column_names, alembic):
    """DCR-017: 학생별 코멘트. 다운그레이드하면 열이 사라진다."""
    alembic(empty_database, "upgrade", "head")
    assert "comment" in column_names("student_daily_record")

    alembic(empty_database, "downgrade", "d5b9f3a7c2e4")  # comment 리비전 바로 앞
    assert "comment" not in column_names("student_daily_record")


def test_daily_record_has_an_extra_column(empty_database, column_names, alembic):
    """DCR-028 — 학원별 추가 항목 값. 다운그레이드하면 열이 사라진다."""
    alembic(empty_database, "upgrade", "head")
    assert "extra" in column_names("student_daily_record")

    alembic(empty_database, "downgrade", "a1c3e5f7b9d2")  # extra 리비전 바로 앞
    assert "extra" not in column_names("student_daily_record")


def test_message_log_has_a_session_column(empty_database, column_names, alembic):
    """DCR-023 — 일괄 발송의 중복 판정·재개에 쓰는 message_log.session_id."""
    alembic(empty_database, "upgrade", "head")
    assert "session_id" in column_names("message_log")

    alembic(empty_database, "downgrade", "e6c0a4b8d2f5")  # session_id 리비전 바로 앞
    assert "session_id" not in column_names("message_log")


def test_notice_table_and_message_log_link(empty_database, column_names, alembic):
    """DCR-032 — 공지 보관 표와 message_log.notice_id. 다운그레이드하면 사라진다."""
    alembic(empty_database, "upgrade", "head")
    assert {"id", "campus_id", "author_id", "scope", "detail", "kinds", "body", "created_at"} <= column_names("notice")
    assert "notice_id" in column_names("message_log")

    alembic(empty_database, "downgrade", "a8e2b6d0f4c7")  # notice 리비전 바로 앞
    assert column_names("notice") == set()
    assert "notice_id" not in column_names("message_log")
