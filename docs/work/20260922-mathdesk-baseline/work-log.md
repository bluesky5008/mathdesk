# WORK-20260922-mathdesk-baseline: 작업 기록

> 문서 유형: `work-log`
> 작업 ID: `20260922-mathdesk-baseline`
> 상태: `in-progress`
> 기준선: `v25`
> 작성일: `2026-09-22`
> 최종 갱신: `2026-10-11`
> 관련 문서: [PLAN-mathdesk: 구현 계획](../../plan.md), [REQ-mathdesk: 요구사항](../../requirements.md), [DESIGN-mathdesk: 설계](../../design.md), [결정 등록부](../../decisions.md)

## 요약

- 목적: 기준선 `v1`의 구현 진행 상태, 결정, 검증 결과와 재개 지점을 기록한다.
- 현재 결론 또는 상태: 사이클 1(MVP) 완료(2026-09-22 사용자 승인), **사이클 2 완료(2026-09-24 사용자 승인).** 2026-09-24 세션에서 마스터 데이터 수정(TASK-49~52), M5 성적 통계(TASK-24~26), 공통 기반(TASK-28), M6 시험지 분석(TASK-29~32), M7 OMR 채점(TASK-33~36), M9 상담일지(TASK-27), M8 알림톡(TASK-37, 실발송 미검증), 전체 통합 검증(TASK-38)을 완료했고 **사이클 2가 2026-09-24 13:46 사용자 승인으로 끝났다.** 작업 53건 중 52건, TASK-43만 보류.
- 다음 행동: 계획된 구현 없음. 재개 후보는 [인계](#인계) 참조.

## 문서 연결

| 방향 | 관계 | 대상 문서 | 대상 항목 | 비고 |
|---|---|---|---|---|
| input | implementation | [PLAN-mathdesk: 구현 계획](../../plan.md) | TASK-01~TASK-39 | 이 기록이 수행하는 계획 |
| input | baseline | [REQ-mathdesk: 요구사항](../../requirements.md) | AC-01~AC-27 | 검증 대상 인수 조건 |
| input | baseline | [DESIGN-mathdesk: 설계](../../design.md) | DES-01~DES-22 | 적용 설계 기준선 |
| input | decision | [결정 등록부](../../decisions.md) | ADR-001~ADR-007 | 적용 결정 |

## 기준선과 현재 계획

- 적용 기준선: [REQ-mathdesk](../../requirements.md) `v6`, [DESIGN-mathdesk](../../design.md) `v6` (2026-09-23 재승인)
- 현재 계획: [PLAN-mathdesk](../../plan.md) — 작업 47건, 사이클 1(MVP M0~M4, TASK-01~22 + TASK-40~42) / 사이클 2(확장 M5~M9, TASK-23~39, TASK-43)
- 발생한 DCR: [DCR-001](./DCR-001-테스트-운영-환경-노출.md) (v2), [DCR-002](./DCR-002-M6-LLM-공급자-중립화와-Claude-연결.md) (v3), [DCR-003](./DCR-003-브랜드-자산으로서의-시각-설계.md) (v4), [DCR-004](./DCR-004-웹-테마-선택.md) (v5), [DCR-005](./DCR-005-모바일-지원-범위.md) (v6) — 모두 `approved`

## 현재 상태

- 진행 중인 작업: 없음. 사이클 2 사용자 승인 완료(2026-09-24 13:46)
- 마지막 완료 작업: [TASK-39 최종 사이클 완료 승인](../../plan.md#task-39--최종-사이클-완료-승인) (2026-09-24 13:46)
- 차단 요인: 없음. Anthropic API 키는 [TASK-43](../../plan.md#task-43-claude-실호출-검증)에서만 필요하며 그 앞 구현을 차단하지 않는다. 구 경로(`/api/messages/report.png`)의 Cloudflare 엣지 캐시 퍼지는 사용자가 보류했다(TTL 만료로 자연 해소)

## 계획 트리

<!-- snapshot: 2026-09-22 완료 시점 — 사이클 1(MVP) 서브트리. 재생성하지 않는다. -->

```text
├─ [✓] 사이클 1 — MVP (M0~M4) ....................... completed (23/23) 2026-09-22 20:05
│  ├─ [▶] TASK-01 M0 기반 (분해 5, 4/5)
│  │   ├─ [✓] TASK-02 모노레포 스캐폴딩과 실행 환경 ... 2026-09-22 09:58
│  │   ├─ [✓] TASK-03 스키마 1차·마이그레이션·시드 .... 2026-09-22 10:26
│  │   ├─ [✓] TASK-04 인증과 세션 .................... 2026-09-22 10:53
│  │   ├─ [✓] TASK-05 권한·캠퍼스 스코프 강제 ........ 2026-09-22 11:14
│  │   └─ [✓] TASK-40 로그인 시도 제한 ............... 2026-09-22 14:31
│  ├─ [✓] TASK-06 M1 학생/반 관리 (분해 2, 2/2) ...... 2026-09-22 12:34
│  │   ├─ [✓] TASK-07 마스터 데이터 API .............. 2026-09-22 11:36
│  │   └─ [✓] TASK-08 마스터 데이터 화면 ............. 2026-09-22 12:34
│  ├─ [✓] TASK-09 M2 일일 수업 입력 (분해 3, 3/3) .... 2026-09-22 13:58
│  │   ├─ [✓] TASK-10 일일 기록 API (3 저장 단위) .... 2026-09-22 13:02
│  │   ├─ [✓] TASK-11 출결 확정·재검사 판정 .......... 2026-09-22 13:29
│  │   └─ [✓] TASK-12 일일 입력 2패널 화면 ........... 2026-09-22 13:58
│  ├─ [✓] TASK-13 M3 대시보드 (분해 2, 2/2) .......... 2026-09-22 16:31
│  │   ├─ [✓] TASK-14 KPI 집계 API ................... 2026-09-22 16:02
│  │   └─ [✓] TASK-15 대시보드 화면 .................. 2026-09-22 16:31
│  ├─ [✓] TASK-16 M4 메시지 (분해 4, 4/4) ............ 2026-09-22 19:12
│  │   ├─ [✓] TASK-17 메시지 렌더러와 등급 문구 ...... 2026-09-22 17:03
│  │   ├─ [✓] TASK-18 리포트 이미지와 복사 ........... 2026-09-22 18:05
│  │   ├─ [✓] TASK-19 MessagingAdapter·발송 로그 ..... 2026-09-22 18:41
│  │   └─ [✓] TASK-20 메시지 화면 .................... 2026-09-22 19:12
│  ├─ [✓] TASK-21 MVP 통합·인수 검증 ................. 2026-09-22 19:48
│  └─ [✓] TASK-22 ★ MVP 사이클 완료 승인 ............. 2026-09-22 20:05
```

```mermaid
flowchart TD
    C1["사이클 1 — MVP (M0~M4)"]:::done
    C1 --> T01["TASK-01 M0 기반"]:::active
    T01 --> T02["TASK-02 스캐폴딩"]:::done
    T01 --> T03["TASK-03 스키마 1차·마이그레이션"]:::done
    T01 --> T04["TASK-04 인증·세션"]:::done
    T01 --> T05["TASK-05 권한·캠퍼스 스코프"]:::done
    T01 --> T40["TASK-40 로그인 시도 제한"]:::todo
    C1 --> T06["TASK-06 M1 학생/반 관리"]:::done
    T06 --> T07["TASK-07 마스터 데이터 API"]:::done
    T06 --> T08["TASK-08 마스터 데이터 화면"]:::done
    C1 --> T09["TASK-09 M2 일일 수업 입력"]:::done
    T09 --> T10["TASK-10 일일 기록 API (3 저장 단위)"]:::done
    T09 --> T11["TASK-11 출결 확정·재검사 판정"]:::done
    T09 --> T12["TASK-12 일일 입력 2패널 화면"]:::done
    C1 --> T13["TASK-13 M3 대시보드"]:::done
    T13 --> T14["TASK-14 KPI 집계 API"]:::done
    T13 --> T15["TASK-15 대시보드 화면"]:::done
    C1 --> T16["TASK-16 M4 메시지"]:::done
    T16 --> T17["TASK-17 메시지 렌더러·등급 문구"]:::done
    T16 --> T18["TASK-18 리포트 이미지·복사"]:::done
    T16 --> T19["TASK-19 MessagingAdapter·발송 로그"]:::done
    T16 --> T20["TASK-20 메시지 화면"]:::done
    C1 --> T21["TASK-21 MVP 통합·인수 검증"]:::done
    C1 --> T22[["★ TASK-22 MVP 사이클 완료 승인"]]:::done
    T02 -. depends .-> T03
    T03 -. depends .-> T04
    T04 -. depends .-> T05
    T05 -. depends .-> T07
    T07 -. depends .-> T10
    T10 -. depends .-> T14
    T10 -. depends .-> T17
    T21 -. depends .-> T22
    classDef done fill:#c8e6c9,stroke:#2e7d32
    classDef active fill:#fff9c4,stroke:#f9a825
    classDef todo fill:#eceff1,stroke:#90a4ae
    classDef gate fill:#ffcdd2,stroke:#c62828
```

<!-- snapshot: 2026-09-24 완료 시점 — 사이클 2(확장 M5~M9) 서브트리. 재생성하지 않는다. -->

```text
└─ [✓] 사이클 2 — 확장 (M5~M9) ...................... completed (17/18, TASK-43 보류) 2026-09-24 13:46
   ├─ [✓] TASK-23 스키마 2차 (시험·OMR·상담·파일) .... 2026-09-22 23:53
   ├─ [✓] TASK-24 M5 성적 통계 (분해 2) .............. 2026-09-24 02:05
   │   ├─ [✓] TASK-25 통계 집계 API와 엑셀 내보내기 ... 2026-09-24 01:45
   │   └─ [✓] TASK-26 통계 화면 ...................... 2026-09-24 02:05
   ├─ [✓] TASK-27 M9 상담일지 ........................ 2026-09-24 12:21
   ├─ [✓] TASK-28 공통 기반 — Storage·업로드·TaskRunner  2026-09-24 02:30
   ├─ [✓] TASK-29 M6 시험지 분석 (분해 3) ............ 2026-09-24 04:10
   │   ├─ [✓] TASK-30 DocumentIngest 4포맷 정규화
   │   ├─ [✓] TASK-31 문항 분할·LlmAdapter·분석 ...... 2026-09-24 03:30
   │   └─ [✓] TASK-32 시험 등록·문항 확인 화면 ....... 2026-09-24 04:10
   ├─ [✓] TASK-33 M7 OMR 채점 (분해 3) ............... 2026-09-24 12:11
   │   ├─ [✓] TASK-34 OmrReader 제품 이식 ............ 2026-09-24 10:55
   │   ├─ [✓] TASK-35 학생 매칭·검수·라벨 교정 ....... 2026-09-24 11:54
   │   └─ [✓] TASK-36 채점 엔진과 문항별 통계 ........ 2026-09-24 12:11
   ├─ [✓] TASK-37 M8 카카오 알림톡 ................... 2026-09-24 12:39
   ├─ [✓] TASK-38 전체 통합·비기능 검증 .............. 2026-09-24 12:59
   ├─ [⏸] TASK-43 Claude 실호출 검증 ................. blocked: 사용자 보류(2026-09-24)
   └─ [✓] TASK-39 ★ 최종 사이클 완료 승인 ............ 2026-09-24 13:46
```

```mermaid
flowchart TD
    C2["사이클 2 — 확장 (M5~M9)"]:::done
    C2 --> T23["TASK-23 스키마 2차"]:::done
    C2 --> T24["TASK-24 M5 성적 통계"]:::done
    T24 --> T25["TASK-25 통계 API·엑셀"]:::done
    T24 --> T26["TASK-26 통계 화면"]:::done
    C2 --> T27["TASK-27 M9 상담일지"]:::done
    C2 --> T28["TASK-28 공통 기반 Storage·TaskRunner"]:::done
    C2 --> T29["TASK-29 M6 시험지 분석"]:::done
    T29 --> T30["TASK-30 DocumentIngest 4포맷"]:::done
    T29 --> T31["TASK-31 문항 분할·LLM 분석"]:::done
    T29 --> T32["TASK-32 시험 등록·문항 확인 화면"]:::done
    C2 --> T33["TASK-33 M7 OMR 채점"]:::done
    T33 --> T34["TASK-34 OmrReader 이식"]:::done
    T33 --> T35["TASK-35 매칭·검수·라벨 교정"]:::done
    T33 --> T36["TASK-36 채점 엔진·문항 통계"]:::done
    C2 --> T37["TASK-37 M8 알림톡"]:::done
    C2 --> T38["TASK-38 전체 통합·비기능 검증"]:::done
    C2 --> T43["TASK-43 Claude 실호출 검증 (보류)"]:::todo
    C2 --> T39[["★ TASK-39 최종 사이클 완료 승인"]]:::done
    T23 -. depends .-> T28
    T28 -. depends .-> T30
    T30 -. depends .-> T31
    T31 -. depends .-> T32
    T28 -. depends .-> T34
    T34 -. depends .-> T35
    T35 -. depends .-> T36
    T38 -. depends .-> T43
    T43 -. depends .-> T39
    T38 -. depends .-> T39
    classDef done fill:#c8e6c9,stroke:#2e7d32
    classDef active fill:#fff9c4,stroke:#f9a825
    classDef todo fill:#eceff1,stroke:#90a4ae
    classDef gate fill:#ffcdd2,stroke:#c62828
```

## 수행 기록

### 2026-10-11 — DCR-024 승인(기준선 v25), TASK-93 학생·학부모 포털 착수

- 사용자 요청(학생·학부모 전용 UI, 요구 7건) → 검토·쟁점 8건 결정 → [DCR-024](./DCR-024-학생-학부모-포털.md)·[ADR-014](./ADR-014-포털-권한-모델.md) 승인(2026-10-11). 상담 기록은 방식 A(본인 기록 전부). 초기 비밀번호 = 로그인 ID(전화번호 숫자열) + 7일 만료·재발급.
- 계획: TASK-93 (a)~(e).

### 2026-10-11 — TASK-93 학생·학부모 포털 완료·배포 (22:09)

- **구현(커밋 4건: `5d074fb` a·b, `a8c0d89` c, `de46899` d):**
  - (a) 역할 `student`·`guardian`(`STAFF_ROLES`·`PORTAL_ROLES`), `app_user.issued_at`, `app_user_student`(마이그레이션 `a1c3e5f7b9d2`). `scope.current_scope`는 포털 역할 403, `current_portal_scope`/`PortalScope(user, campus_id, student_ids)` 신설. 로그인에 발급 만료 검사(`auth.issue_expired`, `MATHDESK_PORTAL_ISSUE_TTL_DAYS` 기본 7). 계정 관리(`/users`)는 원장·강사만 다룬다.
  - (b) `portal_accounts.py`: `GET/POST /students/{id}/portal-accounts`, `…/{user_id}/reissue`, `portal_summary`(목록 `portal` 열), `sync_portal_access`(상태 변경 연동), `remove_student_links`·`count_orphan_accounts`(삭제 연동). 발급 규칙은 FR-48 상세 그대로 — 번호 바뀐 재발급은 옛 연결을 끊고 새 계정, 형제는 연결 추가, 역할 다른 충돌은 409.
  - (c) `portal.py`: `/api/portal` REST 8건. `daily.has_records()`(기록 있는 세션 조건)와 `stats.student_rounds()`(회차 계산)를 scope 없는 함수로 분리해 재사용 — 경미한 구조 변경, 동작 불변(기존 테스트 통과).
  - (d) 웹: `portal/PortalApp.tsx`(셸·자녀 선택·하단 탭 6개·비밀번호 변경), `portal/pages.tsx`(홈·기록·추이·시험·상담·문자, `SessionCard`는 FR-18 구획 순서), `pages/PortalAccountsSection.tsx`(수정 창의 발급·재발급), 학생 목록 "포털" 열, `App.tsx` 역할 분기.
- **검증(TDD):** 새 테스트 `test_portal_accounts.py`(12)·`test_portal.py`(6)·`test_scope.py` 3건 추가·`PortalApp.test.tsx`(3)·`App.test.tsx` 1건·`StudentsPage.test.tsx` 4건. Red 확인 — API는 변경 전 코드(`git stash`)로 12건 실패, 포털 6건 실패, 웹 8건 실패를 본 뒤 Green. 단, (a)·(b)의 테스트와 구현을 같은 단계에서 쓴 뒤 stash로 Red를 사후 확인했다(순서 위반 기록). 전체: API 322 passed(`uv run pytest tests --ignore=tests/test_report_visual.py`), 웹 195 passed(`npx vitest run`), `npm run build` 성공. 삭제 미리보기 기대값에 `portal_accounts: 0` 추가.
- **배포·스모크(테스트 운영, 22:05 백업 `20261011-220510` 후 `up -d --build`):** `alembic current` = `a1c3e5f7b9d2`, `/api/health` ok, 비로그인 `/api/portal/students` 401. 공개 주소에서 원장(`director`)으로 고1 인A 오인성(id 2)에게 **합성 연락처 `010-0000-0001`(학생)·`010-0000-0002`(학부모)를 넣고** 학생·학부모 계정 발급 → 학생 로그인(변경 대기, 포털 403) → 비밀번호 변경 204 → 포털 학생 목록·수업일 기록 3건(10-11 지각 90/80.0 …)·요약(출석 10/10, 19/19, 시간표 2슬롯)·추이 19회 확인 → 원장·강사 API 403 → [재발급] 204로 옛 세션 401. **두 계정 모두 변경 대기 상태로 남겨 두었다** — 사용자가 휴대폰에서 `01000000001`/`01000000001`(학생), `01000000002`/`01000000002`(학부모)로 최초 접속 흐름을 직접 볼 수 있다.
- **인수 조건:** AC-50 ①~⑧·AC-51 ①~⑥·AC-52 ①~④ 자동 테스트 성공. AC-51 ⑦(390px 가로 스크롤 없음)은 자동화하지 않았다 — 한 열 레이아웃·`max-w-lg`·`break-keep`으로 설계했고 휴대폰 확인은 사용자 몫.
- **남은 위험:** 초기 비밀번호 추측 가능(완화책 적용). 발급 안내문(클라이언트용)은 미작성 — 후속.

### 2026-10-11 — DCR-025 승인(기준선 v26), TASK-94 포털 기록 달력·추이 그래프 완료·배포 (23:25)

- 사용자 요청(포털 상세 UI 4건) 중 3)·4)는 데이터·설명으로 처리: 정용진(id 4)에게 가상 상담 4건(8/20·9/5·9/26·10/8) 등록, 오인성(id 2)의 학부모 번호를 정용진 학부모 번호 `010-0000-0004`로 맞춰 학부모 계정(`01000000004`, 사용자가 이미 비밀번호 변경·사용 중)에 연결 → 자녀 2명 드롭다운 시연. 오인성의 이전 학부모 계정 `01000000002`는 연결 0으로 삭제됨. 1)·2)는 [DCR-025](./DCR-025-포털-기록-달력과-추이-그래프.md) 승인(2026-10-11) → TASK-94.
- **구현(커밋 `94c124f`):** API `GET /portal/students/{id}/calendar?month=`, `sessions?on=`(`_recorded_for()` 헬퍼로 달력·세션 조회 공유). 웹 `components/TrendChart.tsx`로 그래프 분리(`StatsPage`는 import만), 기록 탭 = `MonthCalendar`(기록 있는 날 굵게·점, 최초 선택 = 최근 기록일) → 선택일 카드(없으면 "이 날은 기록이 없습니다") → 전체 기록 한 줄 표(날짜 버튼 → 달력 이동, 20회·더 보기), 추이 탭 = 회차 선택(10/20, 전체 ≤10이면 고정) + 그래프(지연 로딩) + 표.
- **검증(TDD):** API 2건(Red 확인 후 Green)·웹 3건(Red 3건 확인 후 Green). 전체 API 324 passed, 웹 198 passed, `npm run build` 성공. 테스트 운영 배포(백업 `20261011-232201`) 후 헬스 ok, 비로그인 달력 경로 401. 포털 화면 확인은 사용자(정용진 학부모 계정) 몫 — 비밀번호를 모르는 계정이라 공개 주소 화면 스모크는 하지 않았다.
- **설계와 달라진 점:** 없음. `_recorded_for()` 헬퍼 분리는 내부 구조(경미).

### 2026-10-11 — DCR-026 승인(기준선 v27), TASK-95 형제 연결 확인·같은 학부모 번호 안내 완료·배포 (23:48)

- 사용자 지적: 학부모 번호는 수기 입력이라 오타로 다른 집 학부모 계정에 학생이 연결될 수 있다(남의 자녀 기록 노출). 검토 후 추천안 4가지(연결 직전 확인 카드·서버 거부·사전 안내·등록/수정 시 같은 번호 안내)를 사용자가 승인 → [DCR-026](./DCR-026-형제-연결-확인과-같은-학부모-번호-안내.md).
- **구현(커밋 `98db0fa`):** API — `POST …/portal-accounts`에 `confirm_link`(기본 거짓, 기존 학부모 계정 연결은 참일 때만, 아니면 409), `GET …/portal-accounts`의 `guardians[].existing{login_id, students}`, `StudentOut.guardian_phone_shared_with`(캠퍼스의 대표 보호자 번호 숫자열 비교, 본인 제외, 이름순 — `_guardian_phone_shares` 한 번 조회). 웹 — `PortalAccountsSection` 사전 안내·확인 카드(`role=alertdialog`, [형제가 맞습니다, 연결]/[취소]), `StudentsPage` 등록 직후 안내(`role=status`)·목록 "○○○과 같음"·수정 창 안내.
- **검증(TDD):** API 2건(형제 확인 흐름 개정 1·같은 번호 안내 1, Red 확인 후 Green, 기존 형제 테스트 2건은 `confirm_link=True`로 개정)·웹 3건(Red 3건 확인 후 Green). 전체 API 325 passed, 웹 201 passed, `npm run build` 성공. 테스트 운영 배포(백업 `20261011-234655`) 후 헬스 ok, 원장 조회에서 오인성·정용진이 서로 `guardian_phone_shared_with`로 안내됨을 확인. 확인 카드·409는 자동 테스트로 검증했고 공개 주소에서는 추가 데이터 변경 없이 생략(다른 학생의 학부모 번호를 `010-0000-0004`로 바꾸면 카드가 뜬다).
- **설계와 달라진 점:** 없음.

### 2026-09-22 — 기준선 승인과 계획 수립

- 수행 내용
  - wf-design으로 [요구사항](../../requirements.md)(FR 39·NFR 16·AC 27)과 [설계](../../design.md)(DES 22·테이블 24·REST 계약)를 작성하고 사용자 승인으로 기준선 `v1`을 발행했다.
  - ADR-001~007을 작성하고 `approved`로 전이했다.
  - wf-implement로 [구현 계획](../../plan.md)을 수립했다. 작업 39건을 두 사이클로 분할하고 계획 트리(ASCII + mermaid 2종)와 검증 계획 VER-01~24를 작성했다.
- 변경 파일: `docs/requirements.md`, `docs/design.md`, `docs/decisions.md`, `docs/plan.md`, `docs/work/20260922-mathdesk-baseline/ADR-001~007`, `README.md`, `docs/SPEC-mathdesk-outline.md`
- 발견 사항
  - 저장소에 제품 코드가 없다. `prototype/omr`(판독기·템플릿·합성 테스트)과 `prototype/notice-generator.html`만 존재하며 둘 다 참조 구현이다.
  - `prototype/omr/test_omr.py`의 합성 왜곡 테스트가 AC-24의 검증 방법과 그대로 대응하므로 TASK-34에서 제품 테스트로 이식하기로 계획했다.
- 결정과 이유
  - 포트폴리오(`docs/status.md`) 계층을 두지 않고 단일 작업 ID의 `plan.md` 하나로 관리한다. 기준선이 작업 ID를 하나만 발행했고, 사이클 축약 규칙으로 문서 비대화를 처리할 수 있다.
  - 사이클 2 작업(TASK-23~39)은 목표·의존성·완료 조건까지만 확정하고 변경 대상 파일 수준의 상세는 사이클 1 완료 시점에 구체화한다. 지금 상세화하면 사이클 1 결과에 따라 낡는다.
  - 릴리스 관문 TASK-22·TASK-39를 별도 작업으로 두었다. push는 설계 승인으로 대체되지 않는 외부·비가역 작업이다.
- 실행한 검증
  - 문서 링크·앵커 전수 검사(로컬 링크 전부 해석 성공), 식별자 중복 검사(FR 39 / NFR 16 / AC 27 / DES 22 / Q 11 / RISK 10, 중복 0).
  - 코드 검증은 없음 — 구현 미착수.
- 결과: 계획 수립 완료. 구현 미착수.

### 2026-09-22 — TASK-02 모노레포 스캐폴딩과 실행 환경

- 수행 내용
  - TDD Red: `apps/api/tests/test_health.py`에 `GET /api/health` → 200 `{"status":"ok"}`를 기대하는 통합 테스트를 먼저 작성하고 실행해 `ModuleNotFoundError: No module named 'mathdesk.main'`로 의도한 실패를 확인했다.
  - Green: `apps/api/src/mathdesk/main.py`에 FastAPI 앱과 헬스 엔드포인트만 구현했다.
  - `apps/web`에 React 19 + Vite + TypeScript 최소 SPA를 손으로 구성했다(API 상태 표시 1화면).
  - `compose.yaml`과 api·web Dockerfile로 api + web + postgres 3개 서비스를 구성했다.
- 변경 파일: `apps/api/{pyproject.toml,uv.lock,Dockerfile,.dockerignore,src/mathdesk/{__init__,main}.py,tests/test_health.py}`, `apps/web/{package.json,package-lock.json,tsconfig.json,vite.config.ts,index.html,Dockerfile,.dockerignore,src/{main,App}.tsx}`, `compose.yaml`, `README.md`, `.gitignore`
- 발견 사항
  - 호스트의 8000 포트를 다른 Docker 컨테이너가 이미 점유하고 있어 api 컨테이너 기동이 실패했다. 호스트 포트를 `API_PORT`(기본 8080)·`WEB_PORT`(기본 5173) 환경변수로 노출해 해소했다.
  - Vite 설정에서 `process.env`를 쓰려면 `@types/node`가 필요해 devDependency 1건을 추가했다.
  - 시스템 Python이 3.9라 `uv`로 3.12 가상환경을 만들어 사용한다. 저장소는 `uv.lock`으로 버전을 고정한다.
- 결정과 이유
  - Vite 공식 템플릿 생성기 대신 최소 파일만 손으로 작성했다. 템플릿은 로고·데모 카운터·린트 설정 등 기준선이 요구하지 않는 보일러플레이트를 포함한다(결정 사다리 1단계).
  - 이 작업에서는 DB 연결 설정(`DATABASE_URL`)을 추가하지 않았다. 사용처가 TASK-03에서 처음 생기므로 지금 넣으면 미사용 설정이 된다. postgres 서비스 자체는 완료 조건이 요구하므로 포함했다.
  - 라우팅(React Router)과 서버 상태(TanStack Query)는 화면이 생기는 TASK-08부터 도입한다.
  - `POSTGRES_PASSWORD`는 로컬 기동성을 위해 기본값을 두되 5432를 호스트에 게시하지 않고 README에 `.env` 재정의를 안내했다.
- 실행한 검증
  - `uv run pytest -q` — 최초 실행 `1 error`(의도한 Red, 모듈 없음) → 구현 후 `1 passed`.
  - `npm run build` — `tsc -b && vite build` 성공(28 modules, dist 생성). 최초 실행은 `process` 타입 누락으로 실패 후 `@types/node` 추가로 통과.
  - `docker compose up -d --build` → `docker compose ps`에서 api·postgres·web 3개 `running`.
  - `curl http://localhost:8080/api/health` → `{"status":"ok"}`, `curl http://localhost:5173/api/health`(웹 개발 서버 프록시 경유) → `{"status":"ok"}`.
- 결과: TASK-02 완료. 완료 조건(3개 컨테이너 기동 + API 테스트 1회 성공 + 웹 빌드 1회 성공) 전항 충족.

### 2026-09-22 — TASK-03 스키마 1차·마이그레이션·시드

- 수행 내용
  - TDD Red: `tests/test_migrations.py`에 빈 DB → `upgrade head` → 16개 테이블 존재 확인 → `downgrade base` → 테이블 소거를 검증하는 테스트를 먼저 작성해 `No 'script_location' key found`로 의도한 실패를 확인했다.
  - Green: SQLAlchemy 2.0 선언형 모델 16개(`models/{base,masterdata,daily,messaging,system}.py`)와 alembic 비동기 환경(`migrations/env.py`)을 만들고 초기 리비전 `5b67d2c537eb`을 autogenerate했다.
  - TDD Red → Green: 시드 스크립트 테스트(반 4 · 학생 47 · 수강 47 · 수험번호 누락 0)를 먼저 작성하고 `src/mathdesk/seed.py`를 구현했다.
  - `compose.yaml`에 postgres 호스트 포트 게시(`POSTGRES_PORT`, 기본 55432)와 api의 `DATABASE_URL`을 추가했다.
- 변경 파일: `apps/api/{alembic.ini,migrations/,src/mathdesk/models/,src/mathdesk/seed.py,tests/{conftest,test_migrations,test_seed}.py,pyproject.toml,uv.lock}`, `compose.yaml`, `README.md`
- 발견 사항
  - SQLAlchemy 비동기 엔진이 `greenlet`을 요구해 의존성 1건을 추가했다.
  - 호스트 5432는 로컬 postgres가 점유 중이라 컨테이너 postgres를 55432로 게시했다.
- 결정과 이유
  - 열거값은 네이티브 Postgres enum 대신 `native_enum=False`(VARCHAR + CHECK)로 만들었다. 네이티브 enum은 downgrade에서 타입 삭제가 따로 필요해 왕복 마이그레이션이 복잡해진다.
  - `MetaData`에 명명 규칙을 두어 제약·인덱스 이름을 결정적으로 만들었다. 이름 없는 제약은 downgrade에서 삭제 대상을 특정하기 어렵다.
  - 테스트 DB를 `mathdesk_test`로 분리하고 픽스처가 매번 다시 만든다. 개발 DB에 직접 `downgrade base`를 걸면 시드 데이터가 사라진다.
  - 시드의 원장 계정 `password_hash`는 로그인 불가 표시 `!`로 두었다. 실제 해시는 TASK-04에서 설정하며, 지금 임시 비밀번호를 심으면 약한 자격 증명이 저장소에 남는다.
  - `db.py`(엔진·세션 팩토리) 도입을 미뤘다. 현재 사용처는 시드 하나뿐이며 앱 배선이 생기는 TASK-04에서 만든다.
  - 시드는 이미 캠퍼스가 있으면 예외로 중단한다. 재실행 시 학생이 94명으로 불어나는 사고를 막는다.
- 실행한 검증
  - `uv run pytest -q` — 마이그레이션 테스트 최초 `1 failed`(의도한 Red), 시드 테스트 최초 `ModuleNotFoundError`(의도한 Red) → 구현 후 전체 `3 passed`.
  - 개발 DB에 `alembic upgrade head` + `python -m mathdesk.seed` 실행 → class 4 / student 47 / enrollment 47 / guardian 47, 수험번호 `10000100`~`10004700`(자리별 범위 준수).
  - `docker compose ps` — postgres가 55432로 게시된 상태로 재기동 확인.
- 결과: TASK-03 완료. 완료 조건(왕복 마이그레이션 통과, 시드로 반 4개·학생 47명 투입) 전항 충족. VER-23(NFR-09)의 마이그레이션 왕복 근거가 확보되었다.

### 2026-09-22 — TASK-04 인증과 세션

- 수행 내용
  - TDD Red: `tests/test_auth.py`에 AC-01 흐름(로그인 → `/me` → 로그아웃 → `/me` 401), 오답 거부, 평문 미저장·미노출, 쿠키 속성 4개 테스트를 먼저 작성해 `ModuleNotFoundError: mathdesk.security`로 의도한 실패를 확인했다.
  - Green: `security.py`(Argon2id), `db.py`(엔진·세션 의존성), `models/auth.py`(`user_session`), `auth.py`(로그인·로그아웃·`/me`·`current_user` 의존성·초기 원장 계정), `main.py` lifespan 배선을 구현했다.
  - 웹에 로그인 화면(`LoginForm.tsx`)과 인증 상태 분기(`App.tsx`), API 클라이언트(`api.ts`)를 추가했다.
  - alembic 리비전 `977a7bf03a58`(user_session)을 추가했다.
- 변경 파일: `apps/api/src/mathdesk/{security,db,auth,main}.py`, `apps/api/src/mathdesk/models/{auth.py,__init__.py}`, `apps/api/migrations/versions/977a7bf03a58_user_session.py`, `apps/api/tests/{conftest,test_auth,test_migrations}.py`, `apps/web/src/{api.ts,LoginForm.tsx,App.tsx}`, `compose.yaml`, `README.md`
- 발견 사항
  - 시드가 만든 원장 계정의 `password_hash`가 `!`(사용 불가)였고, 초기 계정 준비 로직이 이를 실제 해시로 교체해 로그인이 가능해졌다. 이미 사용 중인 비밀번호는 덮어쓰지 않는다.
- 결정과 이유
  - 세션 토큰은 SHA-256 해시로만 저장한다. DB 덤프가 곧 세션 탈취가 되지 않도록.
  - 계정이 없거나 비밀번호가 미설정이어도 더미 해시로 동일한 검증 비용을 치른다. 응답 시간으로 계정 존재를 알아내는 것을 막는다.
  - 초기 원장 계정 환경변수는 compose에 기본값을 두지 않았다. 기본 비밀번호를 저장소에 남기지 않기 위해서다. 비우면 계정을 만들지 않는다.
  - React Router·TanStack Query는 아직 도입하지 않았다. 화면이 2개(로그인·빈 대시보드)뿐이라 필요가 없다. TASK-08에서 도입한다.
- 실행한 검증
  - `uv run pytest -q` — 인증 테스트 최초 `ModuleNotFoundError`(의도한 Red) → 구현 후 전체 `7 passed`.
  - `npm run build` 성공.
  - 실행 스택 e2e(`curl`): 비로그인 `/api/auth/me` 401 → 오답 로그인 401 → 정상 로그인 200(쿠키 `HttpOnly`) → `/me` 200 → 로그아웃 204 → `/me` 401.
- 결과: TASK-04 완료. AC-01(VER-01) 통과, 완료 조건(평문 미저장 확인 포함) 충족.

### 2026-09-22 — TASK-05 권한·캠퍼스 스코프 강제

- 수행 내용
  - TDD Red: `tests/test_scope.py`에 엔드포인트 순회 회귀 테스트, 캠퍼스 목록 필터링(AC-03), 타 캠퍼스 헤더 거부(AC-03), 강사의 사용자 관리 거부(AC-02 역할 부분), 원장의 사용자 생성·조회를 먼저 작성해 `ModuleNotFoundError: mathdesk.scope`로 의도한 실패를 확인했다.
  - Green: `scope.py`(`Scope`·`current_scope`·`ScopedRepository`)와 `users.py`(캠퍼스 목록, 사용자 CRUD)를 구현하고 `main.py`에 배선했다.
  - `ScopedRepository`의 캠퍼스 필터를 검증하는 테스트를 추가하고, 필터를 제거하는 변이를 넣어 테스트가 실제로 실패하는지 확인했다(제거 시 `1 failed`, 복원 시 통과).
- 변경 파일: `apps/api/src/mathdesk/{scope,users,main}.py`, `apps/api/tests/{conftest,test_scope}.py`
- 발견 사항
  - 엔드포인트 순회 테스트는 FastAPI의 `route.dependant`를 재귀 탐색해 `current_scope` 의존 여부를 판정한다. 인증·헬스 4개 경로만 예외 목록으로 두었으므로, 이후 스코프를 빠뜨린 엔드포인트가 추가되면 즉시 실패한다([RISK-08](../../design.md#위험) 완화).
- 결정과 이유
  - 권한 없음은 404가 아니라 403으로 통일했다(설계 REST 계약). 자원 존재 여부를 응답으로 알아낼 수 없게 하기 위해서다.
  - `X-Campus-Id`를 생략하면 접근 가능한 첫 캠퍼스를 사용한다. Phase A 단일 캠퍼스에서 헤더를 매 요청에 붙이지 않아도 되게 하되, 지정한 캠퍼스가 접근 불가면 403이다.
  - `ScopedRepository`는 현재 엔드포인트에서 쓰이지 않지만 유지했다. 계획이 요구하는 산출물이고, 변이 테스트로 실효성을 확인했으며 TASK-07에서 바로 사용한다.
  - 사용자 목록·수정은 현재 캠퍼스에 속한 사용자로 제한한다. 다른 캠퍼스 사용자 조회·수정 시도는 403이다.
- 실행한 검증
  - `uv run pytest -q` — 스코프 테스트 최초 `ModuleNotFoundError`(의도한 Red) → 구현 후 전체 `13 passed`.
  - 변이 테스트: `ScopedRepository.select`의 캠퍼스 필터 제거 → `1 failed`, 복원 → `13 passed`.
  - 실행 스택 e2e(`curl`): 로그인 후 `/api/campuses` → 접근 가능한 1개만 반환, `/api/users` → 캠퍼스 내 사용자만, `X-Campus-Id: 999` → 403.
- 결과: TASK-05 완료. AC-03(VER-02 일부) 통과, AC-02는 역할 기반 거부만 통과. 반 소유권 기반 거부는 학생 기록 API가 생기는 TASK-07·TASK-10에서 재검증한다.

### 2026-09-22 — TASK-07 마스터 데이터 API

- 수행 내용
  - TDD Red: `tests/test_masterdata.py`에 수험번호 자리별 범위(AC-04) 파라미터 테스트, 학생 생성·목록, 범위 위반 422, 중복 409, 수강 등록의 날짜 기준 소속 판정, 강사의 비담당 반 접근 403, 강사의 담당 반·소속 학생 조회를 먼저 작성해 `ModuleNotFoundError: mathdesk.masterdata`로 의도한 실패를 확인했다.
  - Green: `masterdata.py`에 `validate_omr_number`와 학생·보호자·반·시간표·수강 등록 엔드포인트를 구현하고 `main.py`에 배선했다.
- 변경 파일: `apps/api/src/mathdesk/{masterdata,main}.py`, `apps/api/tests/test_masterdata.py`
- 발견 사항
  - 엔드포인트를 11개 추가했는데 [TASK-05](../../plan.md#task-05-권한캠퍼스-스코프-강제)의 순회 회귀 테스트가 그대로 통과했다. 스코프 누락 없이 추가되었다는 자동 근거다.
- 결정과 이유
  - 시간표를 별도 엔드포인트로 두지 않고 반 생성·수정 페이로드에 포함했다. 설계의 REST 계약에 시간표 엔드포인트가 없고, 반과 분리해 관리할 요구가 없다.
  - 강사 가시성은 쿼리 자체에 반영했다. 반은 `teacher_id`로, 학생은 담당 반의 수강 등록으로 좁힌다. 조회 후 필터링하면 누락 시 노출로 이어진다.
  - 수험번호 중복 검사는 캠퍼스 범위로 한정했다(스키마의 `uq_student_campus_id_omr_number`와 일치). DB 제약과 API 검사를 모두 두어 409를 사용자 메시지로 돌려준다.
  - 수강 등록 조회에 `on=<date>` 파라미터를 두어 특정 날짜의 소속을 재현한다(FR-08).
- 실행한 검증
  - `uv run pytest -q` — 마스터 데이터 테스트 최초 `ModuleNotFoundError`(의도한 Red) → 구현 후 전체 `26 passed`.
  - 시드된 개발 DB e2e(`curl`): 학생 47명, 반 4개(각 시간표 1건), 범위 위반 수험번호 `18600001` → 422, `2026-04-01` 기준 1반 수강생 8명.
- 결과: TASK-07 완료. AC-04(VER-03) 통과, 완료 조건의 날짜 기준 소속 조회 통과. AC-02의 반 소유권 차원이 이 작업에서 검증되었고, 일일 학생 기록 API 대상 검증은 TASK-10에 남는다.

### 2026-09-22 — TASK-08 마스터 데이터 화면 (TASK-06 완료)

- 수행 내용
  - 웹 테스트 하네스를 붙였다(vitest + jsdom + Testing Library, `npm test`).
  - TDD Red: `StudentsPage.test.tsx`에 목록 렌더와 "수험번호 범위 위반 시 서버 메시지 표시"를 먼저 작성해 `Failed to resolve import "./StudentsPage"`로 의도한 실패를 확인했다.
  - Green: `api.ts`를 서버 오류 메시지를 예외로 전달하는 클라이언트로 확장하고 `StudentsPage`·`ClassesPage`를 구현했다. React Router와 TanStack Query를 이 시점에 도입했다.
  - AC-05 렌더 테스트(`Roster.test.tsx`)와 시간표 문자열 포맷 테스트를 추가했다.
- 변경 파일: `apps/web/{package.json,package-lock.json,vite.config.ts,tsconfig.json}`, `apps/web/src/{api.ts,App.tsx,main.tsx}`, `apps/web/src/pages/{StudentsPage,ClassesPage}.tsx`, `apps/web/src/pages/*.test.tsx`, `apps/web/src/test/setup.ts`
- 발견 사항
  - `vite.config.ts`에 `test` 블록을 두려면 `defineConfig`를 `vitest/config`에서 가져와야 한다. `vite`에서 가져오면 타입 오류로 빌드가 실패한다.
- 결정과 이유
  - 서버의 `detail` 문구를 그대로 화면에 표시한다. 수험번호 자리별 범위 같은 규칙을 클라이언트에 복제하면 서버와 어긋날 수 있고, 서버 메시지가 이미 사용자용 한국어다.
  - 학생과 반 화면을 한 라우트(`/students`)에 함께 두었다. 참조 화면의 메뉴가 "학생/반 관리" 하나이고, 지금 분리할 이유가 없다.
  - AC-05는 47명·4반 응답을 주입한 렌더 테스트로 검증했다. 실제 브라우저 육안 확인은 계획의 자동화 제외 항목으로 남긴다.
- 실행한 검증
  - `npm test` — 컴포넌트 테스트 최초 import 실패(의도한 Red) → 구현 후 `3 files, 5 tests passed`.
  - `npm run build` — `defineConfig` 출처 수정 후 성공.
  - `uv run pytest -q` — `26 passed` (회귀 없음).
  - 실행 스택: `http://localhost:5173/students` 200, 개발 서버 프록시 경유 `/api/students`가 시드 47명 반환.
- 결과: TASK-08 완료, 이로써 TASK-06(M1 학생/반 관리)도 완료. AC-05(VER-04) 통과.

### 2026-09-22 — TASK-10 일일 기록 API (3 저장 단위)

- 수행 내용
  - TDD Red: `tests/test_daily.py`에 수업일 기준 수강생 목록, 저장 단위 독립(AC-11), 재검사 즉시 저장, 반 평균(AC-12), 등원 집계, 강사의 타 반 접근 거부를 먼저 작성해 `6 failed`로 의도한 실패를 확인했다.
  - Green: `daily.py`에 `GET /api/daily`와 메모·표 일괄·재검사 3개 저장 엔드포인트를 구현했다.
- 변경 파일: `apps/api/src/mathdesk/{daily,main}.py`, `apps/api/tests/test_daily.py`
- 결정과 이유
  - 세 저장 엔드포인트 모두 `model_dump(exclude_unset=True)`로 **보낸 필드만** 갱신한다. 이것이 AC-11(저장 단위 독립)을 만족시키는 핵심이다. 전체 객체를 덮어쓰면 다른 단위의 값이 사라진다.
  - 수업 세션은 `GET /api/daily`에서 없으면 만든다. 설계 REST 계약에 세션 생성 엔드포인트가 없고 [DES-05](../../design.md#des-05-상세)가 "첫 입력 시 생성"이라 조회 시점이 유일한 생성 지점이다. 생성되는 행은 `class_id`+`session_date`뿐이라 비용이 낮다.
  - 학생 목록은 수업일 기준 수강 등록으로 정한다([TASK-07](../../plan.md#task-07-마스터-데이터-api)의 `on=<date>` 판정과 같은 규칙). 과거 수업일을 열어도 그날의 명단이 재현된다.
  - 표 일괄 저장은 그날 수강 등록이 없는 학생 ID를 403으로 거부한다. 다른 반 학생 ID를 섞어 보내는 경로를 막는다.
  - 등원 인원은 `출석+지각+조퇴`로 계산한다(FR-09).
- 실행한 검증
  - `uv run pytest -q` — 일일 기록 테스트 최초 `6 failed`(의도한 Red) → 구현 후 전체 `32 passed`.
  - 시드 DB e2e(`curl`): 세션 생성 → 진도·과제·시험명 메모 저장 → 학생 3명 점수 78·72·65와 출결 저장 → 재조회에서 진도·과제 보존, `{'enrolled': 8, 'attending': 2, 'test_average': 71.7, 'test_count': 3}`.
- 결과: TASK-10 완료. AC-11(VER-08)·AC-12(VER-09) 통과. AC-02의 일일 기록 API 대상 검증도 이 작업에서 통과했다(강사의 타 반 `GET`·`PUT` 모두 403).

### 2026-09-22 — TASK-11 출결 확정·재검사 판정

- 수행 내용
  - TDD Red: `tests/test_attendance.py`에 출결 토글 해제(AC-06), 확정 후 잠금과 해제, 잠금 중 등급 수정 허용, 확정·해제 감사 기록, 직전 수업 등급 기반 재검사 판정(AC-09), 재검사 즉시 저장(AC-10)을 먼저 작성해 `4 failed`로 의도한 실패를 확인했다.
  - Green: `daily.py`에 `attendance/confirm`·`attendance/unlock` 엔드포인트, 잠금 중 출결 필드 409 거부, 직전 세션 등급 조회와 재검사 판정을 구현했다.
  - `klass` 픽스처를 `conftest.py`로 옮겨 일일 기록·출결 테스트가 공유하게 했다.
- 변경 파일: `apps/api/src/mathdesk/daily.py`, `apps/api/tests/{conftest,test_daily,test_attendance}.py`
- 결정과 이유
  - 재검사 대상은 저장하지 않고 조회할 때마다 계산한다. 기준 등급이 설정값이라 저장하면 설정 변경 즉시 낡는다([FR-12 상세](../../requirements.md#fr-12-상세)).
  - 기준 등급은 환경변수 `MATHDESK_RECHECK_THRESHOLD_GRADE`(기본 `B`)로 노출했다. 설정값 요구를 만족하면서 새 테이블을 만들지 않는 가장 작은 방법이다.
  - 잠금은 출결 필드(`attendance_status`·`attendance_reason`)에만 적용한다. 설계가 "학생 출결 필드 변경 요청은 409"라고 한정했고, 과제 등급·점수는 출결 확정과 무관하게 계속 입력한다.
  - `RecordOut.recheck_result`(평면)를 설계 예시의 `recheck` 중첩 객체(`target`·`prev_grade`·`prev_date`·`result`)로 바꿨다. TASK-10에서 평면으로 낸 것이 설계와 어긋났고, 화면(TASK-12)이 판단 근거를 함께 표시해야 한다.
  - 확정·해제는 `audit_log`에 `attendance.confirm`·`attendance.unlock`으로 남긴다(FR-09 상세의 "확정·해제 시각과 수행자").
- 실행한 검증
  - `uv run pytest -q` — 출결 테스트 최초 `4 failed`(의도한 Red) → 구현 후 전체 `38 passed`.
  - 시드 DB e2e(`curl`): 직전 수업 등급 B/A → 재검사 판정 `{target: true, prev_grade: 'B', prev_date: '2026-09-16'}` / `{target: false}`, 확정 200 → 출결 변경 409 → 과제 등급 변경 200 → 해제 200 → 출결 변경 200.
- 결과: TASK-11 완료. AC-06(VER-05 일부)·AC-09·AC-10 통과.

### 2026-09-22 — TASK-12 일일 입력 2패널 화면 (TASK-09 완료)

- 수행 내용
  - TDD Red: `DailyPage.test.tsx`에 "메모 편집 중 표 저장 시 메모 유지"(AC-11 UI), 등원 현황 표시(AC-07 UI), 출결 토글 해제(AC-06 UI), 재검사 즉시 저장 호출 경로를 먼저 작성해 import 실패로 의도한 실패를 확인했다.
  - Green: `api.ts`에 일일 기록 클라이언트를 추가하고 `DailyPage.tsx`(좌측 명단 그리드 + 우측 진도·과제·영상·첨언 패널)를 구현한 뒤 `/daily` 라우트에 연결했다.
- 변경 파일: `apps/web/src/api.ts`, `apps/web/src/pages/DailyPage.tsx`, `apps/web/src/pages/DailyPage.test.tsx`, `apps/web/src/App.tsx`
- 발견 사항
  - 등원 현황을 `등원 현황 {a} / {b}명 ...` 한 문단에 쓰면 React가 텍스트 노드를 쪼개 `4 / 13명`으로 조회되지 않는다. KPI 값을 자체 요소로 분리해 해결했다(마크업상으로도 이쪽이 맞다).
- 결정과 이유
  - 표 편집과 메모 편집을 **별도 상태**(`drafts`, `notes`)로 두고, 초기화는 반·날짜가 바뀔 때만 한다. 서버 응답이 올 때마다 메모 상태를 다시 세우면 표 저장 직후 미저장 메모가 사라진다 — AC-11이 UI에서 깨지는 지점이 정확히 여기다.
  - 재검사 합/불은 `drafts`를 거치지 않고 즉시 뮤테이션을 호출한다(FR-14의 즉시 저장 단위).
  - 출결 확정 중에는 출결 버튼·사유만 비활성화하고 등급·점수 입력은 열어 둔다(TASK-11의 서버 규칙과 일치).
  - 미저장 입력이 있는 상태에서 반·날짜를 바꾸면 확인을 받는다(FR-14 상세).
- 실행한 검증
  - `npm test` — 최초 import 실패(의도한 Red) → 구현 후 `4 files, 9 tests passed`.
  - `npm run build` 성공, `uv run pytest -q` `38 passed`(백엔드 회귀 없음).
  - 실행 스택: `http://localhost:5173/daily` 200.
- 결과: TASK-12 완료, 이로써 TASK-09(M2 일일 수업 입력)도 완료. AC-07·AC-08의 화면 측면과 AC-11의 UI 측면이 통과했다. 실제 브라우저 육안 확인은 자동화 제외 항목으로 남는다.

### 2026-09-22 — TASK-40·41 그리고 TASK-42(부분): 테스트 운영 노출

- 수행 내용
  - TASK-40 TDD Red: `tests/test_login_lockout.py`에 잠금 중 올바른 비밀번호 거부, 잠금 만료 후 허용, 성공 시 카운트 초기화를 먼저 작성해 `2 failed`로 의도한 실패를 확인했다. Green: `app_user`에 `failed_login_count`·`locked_until`을 추가(리비전 `9c040c3bb194`)하고 잠금 로직과 `auth.lockout` 감사 기록을 구현했다.
  - TASK-41 TDD Red: `tests/test_serving.py`에 SPA fallback이 `/api/*`를 가로채지 않음, 클라이언트 라우트에 `index.html` 반환, `Secure` 쿠키 설정을 먼저 작성해 import 실패로 확인했다. Green: `main.py`를 `create_app(web_dist=…)` 형태로 바꾸고 정적 서빙과 `MATHDESK_COOKIE_SECURE`를 구현했다. `Dockerfile.testops`(웹 빌드 → API 이미지)와 `compose.testops.yaml`(별도 프로젝트, 호스트 포트 게시 없음)을 추가했다.
  - TASK-42: 전용 터널 `mathdesk`(`4724c8d8-…`) 생성, DNS 라우트, `cloudflared` compose 서비스 추가, 공개 도메인 검증. `ops/README.md`에 기동·재생성·롤백 절차를 남겼다.
- 변경 파일: `apps/api/src/mathdesk/{auth,main,seed}.py`, `apps/api/src/mathdesk/models/masterdata.py`, `apps/api/migrations/versions/9c040c3bb194_…`, `apps/api/tests/{conftest,test_login_lockout,test_serving,test_seed}.py`, `Dockerfile.testops`, `compose.testops.yaml`, `.env.example`, `.gitignore`, `ops/`
- 발견 사항
  - **시드가 초기 원장 계정과 충돌했다.** 테스트 운영 기동 시 환경변수로 `director`가 먼저 생성되는데 시드가 같은 `login_id`를 다시 만들어 `UniqueViolationError`가 났다. 재현 테스트를 먼저 추가한 뒤 기존 계정을 재사용하도록 고쳤다.
  - **`cloudflared tunnel route dns`가 엉뚱한 터널로 라우팅했다.** `~/.cloudflared/config.yml`의 `tunnel:` 값이 인자를 덮어써 `mathdesk.yongs-wiki.com`이 `homewiki` 터널에 연결됐다. 빈 설정을 `--config`로 지정하고 `--overwrite-dns`로 재라우팅해 바로잡았다. 이 함정을 `ops/README.md`에 남겼다.
  - `Secure` 쿠키 때문에 컨테이너 내부 HTTP 호출로는 인증 흐름을 검증할 수 없다(쿠키가 재전송되지 않음). 의도된 동작이며 검증은 HTTPS 경로에서 수행했다.
  - Docker Desktop `AutoStart`가 꺼져 있어 재부팅 후 자동 기동이 성립하지 않는다.
- 결정과 이유
  - cloudflared를 launchd 대신 **compose 서비스**로 운용했다. 컨테이너 네트워크로 `app:8000`에 직접 닿으므로 호스트 포트를 하나도 게시하지 않아 NFR-17을 문자 그대로 만족한다. 계획의 `변경 대상`도 이에 맞춰 수정했다.
  - 테스트 운영을 별도 compose 프로젝트로 분리했다. 개발 스택과 DB·볼륨·수명주기가 섞이지 않는다.
  - 마이그레이션은 컨테이너 기동 시 `alembic upgrade head`로 적용한다. 단일 노드 테스트 운영에서 별도 배포 단계를 두지 않는 가장 단순한 방법이다.
  - 잠금 임계·시간은 호출 시점에 환경변수를 읽는다. 모듈 로드 시 고정하면 설정 변경과 테스트가 반영되지 않는다.
- 실행한 검증
  - `uv run pytest -q` — 잠금 테스트 최초 `2 failed`, 서빙 테스트 최초 import 실패, 시드 회귀 테스트 최초 `1 failed`(모두 의도한 Red) → 구현 후 전체 `46 passed`.
  - 테스트 운영 스택: `docker compose -f compose.testops.yaml ps`에서 3개 서비스 `running`, 호스트 게시 포트 0개(`Publishers`의 PublishedPort 모두 0) → VER-27 충족.
  - 공개 도메인(VER-25/AC-28): `/` 200, `/api/health` `{"status":"ok"}`, 비로그인 `/api/auth/me` 401, 로그인 200 + `Set-Cookie … HttpOnly … SameSite=lax; Secure`, 인증 후 학생 47명, 로그아웃 204 → `/me` 401, SPA 딥링크 `/daily` 200.
  - 기존 서비스 영향 없음: `https://yongs-wiki.com/` 200.
  - VER-26(AC-29)는 잠금 테스트 3건으로 충족.
- 결과: TASK-40·TASK-41 완료. TASK-42는 노출과 검증이 끝났으나 **재부팅 자동 기동 조건이 미충족**이라 `in-progress`로 남긴다.

### 2026-09-22 — TASK-42 자동 기동과 환경 분리

- 수행 내용
  - 사용자 지시로 Docker Desktop `AutoStart`를 켰다(설정 파일 직접 수정, 백업 `/tmp/docker-settings-backup.json`).
  - `restart: unless-stopped`만으로는 복구되지 않는 것을 실측하고 launchd 에이전트(`ops/com.mathdesk.testops.plist` + `ops/start-testops.sh`)를 추가했다. 엔진이 준비될 때까지 최대 5분 대기 후 `compose up -d`를 실행한다.
  - 사용자 지시로 초기 원장 비밀번호를 `director`로 교체했다(DB 해시 직접 교체, `.env` 동기화).
- 변경 파일: `ops/{start-testops.sh,com.mathdesk.testops.plist,README.md}`, `compose.yaml`, `docs/plan.md`
- 발견 사항
  - **`restart: unless-stopped`가 이 환경에서 동작하지 않는다.** Docker Desktop을 재시작하면 정책이 있어도 컨테이너가 복구되지 않았다(`docker desktop restart` 후 `docker ps` 비어 있음). launchd 보완이 필수다.
  - **저장소 루트 `.env`가 개발 스택까지 오염시켰다.** 테스트 운영용으로 만든 `POSTGRES_PASSWORD`를 개발 `compose.yaml`이 `${POSTGRES_PASSWORD:-mathdesk}`로 읽어, 기존 볼륨의 비밀번호와 어긋나 개발 API가 `InvalidPasswordError`로 기동 실패했다. 개발 compose의 DB 비밀번호를 고정값으로 바꿔 결합을 끊었다.
  - Docker Desktop 재시작 과정에서 다른 프로젝트 컨테이너(`herongs-backend`)도 함께 내려갔다. 확인 후 복구했다.
- 결정과 이유
  - 자동 기동을 launchd로 처리했다. compose 재시작 정책이 실제로 동작하지 않는 것을 확인했고, 기존 home-wiki 운영도 같은 방식이라 일관된다.
  - 개발 compose는 비밀번호를 변수로 받지 않는다. 로컬 전용 스택이 노출 환경의 비밀 설정에 결합될 이유가 없다.
  - 자격 증명 `director`/`director`는 사용자 지시에 따른 **의도된 선택**이다. 배포 이관 단계에서 교체하기로 합의했고 현재는 합성 데이터만 보관한다.
- 실행한 검증
  - launchd 에이전트: 스택을 `stop`한 뒤 `launchctl kickstart`로 3개 서비스가 모두 `running`으로 복구되고 공개 도메인 `/api/health` 200.
  - 개발 스택 복구: `docker compose ps` 3개 `running`, `http://localhost:8080/api/health` 200.
  - 비밀번호 교체: 공개 도메인에서 새 비밀번호 200, 이전 비밀번호 401, 인증 후 학생 47명.
  - 다른 서비스 무영향: `https://yongs-wiki.com/` 200, `herongs-backend` 복구 확인.
- 결과: TASK-42 완료. 실제 재부팅 검증은 수행하지 않았다(사용자 장비 재부팅을 임의로 하지 않음). 에이전트 동작은 kickstart로 대체 검증했다.

### 2026-09-22 — TASK-14 대시보드 KPI 집계 API

- 수행 내용
  - TDD Red: `tests/test_dashboard.py`에 캠퍼스 집계, 등원 현황(AC-07), 금주 완수율과 전주 대비(AC-13), 재검사 대상 인원, 주간 테스트 N·MAX·MIN, 표본 없음 처리, 지난 수업 요약을 먼저 작성해 `7 failed`로 의도한 실패를 확인했다.
  - Green: `stats.py`에 `GET /api/dashboard`를 구현하고 `main.py`에 배선했다.
- 변경 파일: `apps/api/src/mathdesk/{stats,main}.py`, `apps/api/tests/test_dashboard.py`
- 발견 사항
  - 개발 스택 DB에 `9c040c3bb194`(로그인 잠금 컬럼) 리비전이 적용되지 않아 개발 API가 기동 실패했다. 테스트 운영 이미지는 기동 시 `alembic upgrade head`를 돌리지만 개발용 이미지는 돌리지 않는다. 수동 적용으로 해소했고 README에 절차가 이미 있다.
- 결정과 이유
  - 주간 범위는 월요일 시작으로 계산한다(`date - weekday()` ~ +6일).
  - 완수 기준 등급은 `MATHDESK_HOMEWORK_PASS_GRADE`(기본 `B`)로 노출했다. [Q-07](../../requirements.md#가정과-미해결-질문)이 설정값을 전제한다.
  - **미제출은 등급 `F`로 해석했다.** 요구사항은 "미제출 건수"만 말하고 데이터 모델에 별도 필드가 없다. 6단계 등급의 최하위인 `F`를 미제출로 보는 것이 가장 자연스럽다. 2026-09-22 사용자 승인으로 확정되어 [FR-15 상세](../../requirements.md#fr-15-상세)에 명확화로 반영했다.
  - 재검사 대상 인원은 금주 각 세션에 대해 조회 시 계산을 반복하고 학생 단위로 중복을 제거한다. 저장하지 않는 원칙([TASK-11](../../plan.md#task-11-출결-확정재검사-판정))을 유지했다.
  - 표본이 없으면 0이 아니라 `null`을 반환한다(FR-15 상세의 `—` 표기).
  - 지난 수업 요약(FR-17)을 같은 응답에 담았다. 화면 하나가 쓰는 데이터를 한 번에 주는 편이 왕복을 줄인다.
- 실행한 검증
  - `uv run pytest -q` — 대시보드 테스트 최초 `7 failed`(의도한 Red) → 구현 후 전체 `53 passed`.
  - 시드 DB e2e: 재원생 47·활성 4반, 등원 1/8, 완수율 100%·재검사 대상 1명, 테스트 평균 71.7(N=3, MAX 78, MIN 65), 지난 수업 2026-09-16.
- 결과: TASK-14 완료. AC-07(VER-06)·AC-13(VER-10) 통과.

### 2026-09-22 — TASK-15 대시보드 화면 (TASK-13 완료)

- 수행 내용
  - TDD Red: `DashboardPage.test.tsx`에 KPI 카드 4개 렌더, 지난 수업 진도·과제 표시, 출결 확정 후 버튼 잠금과 편집 해제를 먼저 작성해 import 실패로 확인했다.
  - Green: `api.ts`에 `fetchDashboard`를 추가하고 `DashboardPage.tsx`를 구현해 `/` 라우트에 연결했다.
  - 출결 4버튼 토글을 `components/AttendanceButtons.tsx`로 추출해 일일 입력 화면과 공유했다.
- 변경 파일: `apps/web/src/api.ts`, `apps/web/src/components/AttendanceButtons.tsx`, `apps/web/src/pages/{DashboardPage.tsx,DashboardPage.test.tsx,DailyPage.tsx}`, `apps/web/src/App.tsx`
- 결정과 이유
  - 출결 버튼을 공용 컴포넌트로 추출했다. 대시보드 위젯과 일일 입력이 같은 토글 규칙(같은 값을 다시 누르면 해제)을 쓰므로 두 벌로 두면 어긋난다. 기존 일일 입력 테스트가 회귀를 잡아 준다.
  - 대시보드 출결 위젯은 KPI와 명단을 각각 `/api/dashboard`와 `/api/daily`에서 가져온다. 저장 후 두 쿼리를 함께 무효화해 카드와 표가 동시에 갱신된다.
  - 확정 상태에서는 위젯의 저장 버튼도 비활성화한다. 출결만 다루는 위젯이라 잠금 중에는 저장할 것이 없다.
- 실행한 검증
  - `npm test` — 최초 import 실패(의도한 Red) → 구현 후 `5 files, 12 tests passed`.
  - `npm run build` 성공.
  - 테스트 운영 재배포 후 `https://mathdesk.yongs-wiki.com/` 200, 대시보드 API가 재원생 47·활성 4반·등원 0/8 반환.
- 결과: TASK-15 완료, 이로써 TASK-13(M3 대시보드)도 완료. 화면 ①의 구성 요소가 모두 표시된다.

### 2026-09-22 — TASK-17 메시지 렌더러와 등급 문구

- 수행 내용
  - TDD Red: `tests/test_message_render.py`(7구획 포함, 데이터 없는 구획 생략, 한국어 라벨, 교시 표기, 점수·반평균, 문구 없는 등급, 미확인 출결 생략)와 `tests/test_messages_api.py`(세션·기록 병합, 등급 문구 수정 반영, 강사 권한)를 먼저 작성해 import 실패로 확인했다.
  - Green: `messaging.py`에 순수 함수 `render_daily_message`와 `GET /api/messages/preview`, `GET/PUT /api/messages/grade-comments`를 구현하고 `main.py`에 배선했다.
- 변경 파일: `apps/api/src/mathdesk/{messaging,main}.py`, `apps/api/tests/{test_message_render,test_messages_api}.py`
- 결정과 이유
  - 본문 구성은 렌더러 안에 고정하고 **등급 문구만 설정값**(`grade_comment` 테이블)으로 뒀다. 참조 화면의 구획 구성이 고정이고, AC가 요구하는 가변 요소는 등급 문구다. `message_template` 테이블은 아직 쓰지 않는다 — 템플릿 편집 요구가 생길 때 연결한다.
  - 렌더러를 순수 함수로 분리해 DB 없이 단위 테스트한다. 본문 규칙 회귀를 가장 싸게 잡는 지점이다.
  - 출결이 `unchecked`면 출결 구획을 생략한다. "미확인"을 학부모에게 보낼 이유가 없다.
  - 반평균은 같은 세션의 저장된 점수로 계산한다([TASK-10](../../plan.md#task-10-일일-기록-api-3-저장-단위)의 요약과 같은 규칙).
  - 인사말의 학원명은 캠퍼스명, 강사명은 반 담당 강사의 표시 이름을 쓴다. 담당이 없으면 "담당"으로 대체한다.
- 실행한 검증
  - `uv run pytest -q` — 메시지 테스트 최초 import 실패(의도한 Red) → 구현 후 전체 `64 passed`.
  - 시드 DB e2e: 등급 문구 저장 후 미리보기가 제목·인사말·수업일(`9월 18일(금)`)·출결·교시별 진도·등급과 문구·테스트(학생점수 78점, 반평균 71.7점)·오늘의 과제를 참조 화면과 같은 형식으로 반환했다.
- 결과: TASK-17 완료. AC-14·AC-15(VER-11) 통과.

### 2026-09-22 — TASK-18 리포트 이미지와 복사 (CDN 캐시 노출 사고 포함)

- 수행 내용
  - TDD Red: PNG 반환·내용 변경 시 이미지 변화·스코프 거부를 먼저 작성해 `3 failed`로 확인했다. Green: `report.py`에 Pillow 기반 카드 렌더러와 이미지 엔드포인트를 구현했다.
  - 웹 클립보드 유틸(`clipboard.ts`: 텍스트 복사·이미지 복사·이미지 저장)을 TDD로 추가했다.
  - 컨테이너 이미지에 한글 글꼴(`fonts-nanum`)을 넣었다.
- 변경 파일: `apps/api/src/mathdesk/{report,messaging,main}.py`, `apps/api/tests/test_report_image.py`, `apps/web/src/clipboard.{ts,test.ts}`, `apps/api/Dockerfile`, `Dockerfile.testops`
- 발견 사항
  - **CDN이 인증된 리포트 이미지를 캐시해 무인증 열람이 가능했다.** 엔드포인트 경로가 `/api/messages/report.png`로 끝나 Cloudflare의 확장자 기반 캐시 규칙에 걸렸고, 응답에 `cf-cache-status: HIT`·`cache-control: max-age=14400`이 붙어 **쿠키 없이 200으로 학생 리포트가 내려왔다.** 경로에서 확장자를 없애고(`/api/messages/report-image`) 모든 `/api` 응답에 `Cache-Control: no-store, private`를 붙여 막았다. 확인: 새 경로는 `cf-cache-status: DYNAMIC`, 무인증 요청 401.
  - **컨테이너에서 굵은 글꼴이 한글을 렌더하지 못했다.** 같은 TTF의 face index로 굵게 잡은 것이 원인이며, 제목·소제목이 네모로 깨졌다. 굵은 글꼴 파일을 따로 고르도록 고쳤다. 글리프 커버리지 검사 테스트를 추가했다(로컬 macOS에서는 통과하던 환경 의존 결함이라, 컨테이너에서 직접 확인했다).
  - `npm test`만 돌리고 `npm run build`를 확인하지 않아 타입 오류가 있는 테스트가 Docker 빌드를 깨뜨렸다. 이후 두 명령을 함께 돌린다.
  - `docker compose up -d --build`는 빌드 실패 시에도 기존 이미지로 컨테이너를 올리고 0을 반환했다. 빌드 출력을 확인하지 않으면 옛 코드가 도는 것을 놓친다.
- 결정과 이유
  - **Q-10 해소:** 리포트 이미지는 설계대로 서버에서 생성하되 헤드리스 브라우저 대신 Pillow로 직접 그린다. 설계상 위치(서버)를 바꾸지 않으므로 DCR 없이 진행했고, RISK-10(브라우저 의존으로 인한 이미지 비대)도 함께 해소됐다. 이미지에 추가된 것은 한글 글꼴 패키지뿐이다.
  - 이미지 클립보드 복사는 브라우저 API로만 가능하므로 웹에 유틸을 두고, 서버는 PNG만 제공한다.
  - API 경로에 정적 파일 확장자를 쓰지 않는다. 이번 사고의 근본 원인이다.
- 실행한 검증
  - `uv run pytest -q` — 최초 `3 failed`(의도한 Red) → 캐시·인증 회귀 테스트 추가 후 전체 `71 passed`.
  - `npm test` `15 passed`, `npm run build` 성공.
  - 공개 도메인: 새 경로 200(`cache-control: no-store, private`, `cf-cache-status: DYNAMIC`), 무인증 401, 렌더된 카드에서 한글 제목·소제목 정상.
  - 오리진에서 구 경로는 404다. 남아 있는 200 응답은 Cloudflare 엣지의 잔여 캐시다.
- 결과: TASK-18 완료. AC-16(VER-12) 통과. 잔여 위험: 구 경로의 엣지 캐시 — 사용자 퍼지 또는 TTL 만료(최대 4시간) 필요.

### 2026-09-22 — TASK-19 MessagingAdapter와 발송 로그

- 수행 내용
  - TDD Red: 테스트 모드 무통신 발송, 로그 스냅샷 불변(AC-18), 장문 LMS 전환, 학생·학부모 동시 수신, 연락처 없음 422, 잔여량 조회를 먼저 작성해 `6 failed`로 확인했다.
  - Green: `messaging_adapter.py`(`MessagingAdapter` 계약, `TestModeMessaging`, `AligoMessaging`, 채널 선택)와 `POST /api/messages/send`·`GET /api/messages/logs`·`GET /api/messages/balance`를 구현했다.
- 변경 파일: `apps/api/src/mathdesk/{messaging_adapter,messaging}.py`, `apps/api/tests/test_message_send.py`
- 결정과 이유
  - **테스트 모드가 기본값**이고 실발송은 `MATHDESK_MESSAGING_MODE=live`와 알리고 자격 증명 3개가 모두 있을 때만 선택된다. 설정이 빠진 채 실발송으로 넘어가 과금되는 사고를 막는다.
  - 외부 미통신을 **HTTP 호출 자체를 막고 검증**한다. `httpx.AsyncClient.post/get`을 예외로 바꿔 두고 테스트 모드 발송이 성공하는지 본다. 어댑터 구현을 믿는 대신 경계를 직접 확인하는 방식이다(AC-17).
  - 채널은 본문을 EUC-KR로 인코딩한 바이트 길이 90을 기준으로 SMS/LMS를 고른다(알리고 기준). 첨부가 있으면 MMS다.
  - 본문 스냅샷은 발송 시점 렌더 결과를 그대로 저장한다. 이후 수업 기록이 바뀌어도 로그는 변하지 않는다(AC-18).
  - 알림톡→SMS 폴백은 [TASK-37](../../plan.md#task-37-m8-카카오-알림톡)의 몫이라 여기서는 문자 채널만 다뤘다.
- 실행한 검증
  - `uv run pytest -q` — 발송 테스트 최초 `6 failed`(의도한 Red) → 구현 후 전체 `77 passed`.
  - 공개 도메인 e2e: 테스트 모드 발송이 `channel=lms`, `status=test`로 응답하고 로그에 수신자·채널·상태·스냅샷이 남았다. 잔여량은 `mode=test`로 반환된다.
  - 실발송 경로는 [Q-02](../../requirements.md#가정과-미해결-질문)(알리고 계정·발신번호) 미해소로 **미검증**이다.
- 결과: TASK-19 완료. AC-17·AC-18(VER-13) 통과. 실발송 미검증은 그대로 남는다.

### 2026-09-22 — TASK-20 메시지 화면 (TASK-16 완료, MVP 구현 완료)

- 수행 내용
  - TDD Red: 병합 본문 표시, 수신 대상 미선택 시 발송 비활성, 선택한 대상으로 발송, 리포트 탭 이미지, 문자 복사를 먼저 작성해 import 실패로 확인했다.
  - Green: `api.ts`에 미리보기·발송·로그·리포트 URL을 추가하고 `MessagesPage.tsx`(문자/리포트 탭, 수신 대상 체크박스, 복사·저장·발송, 발송 내역)를 구현해 `/messages` 라우트에 연결했다.
- 변경 파일: `apps/web/src/api.ts`, `apps/web/src/pages/{MessagesPage.tsx,MessagesPage.test.tsx}`, `apps/web/src/App.tsx`
- 발견 사항
  - 학생 선택 `<select>`의 라벨과 수신 대상 체크박스 라벨이 모두 "학생"이라 접근성 조회가 모호해졌다. 선택 라벨을 "학생 선택"으로 바꿔 해소했다 — 화면에서도 이쪽이 명확하다.
  - 미리보기가 도착하기 전에는 복사 버튼이 비활성이라, 테스트가 본문 도착을 기다리도록 고쳤다(제품 결함이 아니라 테스트 타이밍 문제).
- 결정과 이유
  - 탭은 `role="tablist"`/`role="tab"`으로 노출했다. 접근성 조회가 버튼과 구분된다.
  - 발송 버튼은 수신 대상이 하나도 없으면 비활성이다. 빈 발송 요청을 서버에서 422로 막고 있지만 화면에서 먼저 거른다.
  - 리포트 이미지는 `<img src>`로 직접 참조한다. 쿠키가 함께 나가므로 별도 처리 없이 인증된 이미지가 표시된다.
- 실행한 검증
  - `npm test` — 최초 import 실패(의도한 Red) → 구현 후 `7 files, 20 tests passed`.
  - `npm run build` 성공, `uv run pytest -q` `77 passed`(회귀 없음).
  - 테스트 운영 재배포 후 `https://mathdesk.yongs-wiki.com/messages` 200.
- 결과: TASK-20 완료, 이로써 TASK-16(M4 메시지)과 **MVP(M0~M4) 구현 전체**가 끝났다. 남은 것은 통합 검증과 완료 승인이다.

### 2026-09-22 — TASK-21 MVP 통합·인수 검증

- 수행 내용
  - 백엔드·프론트 전체 테스트를 실행하고 인수 조건 AC-01~AC-18을 근거 테스트에 매핑해 판정했다.
  - NFR-01·NFR-02를 측정하기 위해 `scripts/measure_perf.py`를 만들어 반 10 · 학생 200 · 수업 520 · 학생 기록 10,400건 규모의 데이터셋을 별도 DB(`mathdesk_perf`)에 만들고 응답 시간을 30회씩 측정했다.
- 변경 파일: `apps/api/scripts/measure_perf.py`
- 실행한 검증
  - `uv run pytest -q` → **77 passed**
  - `npm test` → **20 passed** (7 files)
  - `npm run build` → 성공
  - `uv run python scripts/measure_perf.py` → 아래 성능 결과

| 검증 | 대상 | 방법과 근거 | 결과 |
|---|---|---|---|
| VER-01 | AC-01 | `test_auth.py::test_login_then_me_then_logout_blocks_protected_access` | 성공 |
| VER-02 | AC-02 | `test_scope.py::test_teacher_cannot_manage_users`, `test_masterdata.py::test_teacher_cannot_read_a_class_they_do_not_teach`, `test_daily.py::test_teacher_cannot_touch_daily_records_of_another_class`, 엔드포인트 순회 회귀 | 성공 |
| VER-02 | AC-03 | `test_scope.py::test_campus_list_only_returns_accessible_campuses`, `::test_request_for_another_campus_is_forbidden` | 성공 |
| VER-03 | AC-04 | `test_masterdata.py::test_omr_number_range_per_digit`(7케이스), `::test_student_with_out_of_range_omr_number_is_rejected` | 성공 |
| VER-04 | AC-05 | 웹 `Roster.test.tsx`(학생 47·반 4 렌더) + 시드 DB e2e(학생 47·반 4) | 성공 (브라우저 육안 확인은 미수행) |
| VER-05 | AC-06 | `test_attendance.py::test_attendance_toggles_back_to_unchecked`, `::test_confirmed_attendance_is_locked_until_unlocked`, 웹 `DailyPage.test.tsx` 토글 | 성공 |
| VER-06 | AC-07 | `test_dashboard.py::test_attendance_shows_attending_over_enrolled`, 웹 `DashboardPage.test.tsx` KPI | 성공 |
| VER-07 | AC-08 | `test_daily.py::test_saving_records_keeps_unsaved_notes_and_the_reverse`(진도·과제 재조회) | 성공 |
| VER-05 | AC-09 | `test_attendance.py::test_recheck_target_comes_from_the_previous_session_grade` | 성공 |
| VER-05 | AC-10 | `test_attendance.py::test_recheck_result_is_saved_immediately` | 성공 |
| VER-08 | AC-11 | `test_daily.py::test_saving_records_keeps_unsaved_notes_and_the_reverse` + 웹 `DailyPage.test.tsx::keeps unsaved notes` | 성공 |
| VER-09 | AC-12 | `test_daily.py::test_class_test_average_is_computed_from_saved_scores`(78·72·65 → 71.7) | 성공 |
| VER-10 | AC-13 | `test_dashboard.py::test_weekly_homework_rate_and_delta_against_last_week` | 성공 |
| VER-11 | AC-14 | `test_message_render.py` 7건(구획 포함·생략·라벨·교시·점수·문구 없음·미확인) | 성공 |
| VER-11 | AC-15 | `test_messages_api.py::test_editing_a_grade_comment_changes_the_preview` | 성공 |
| VER-12 | AC-16 | `test_report_image.py` 6건(PNG 생성·내용 반영·캐시 금지·무인증 401·스코프·글리프) | 성공 |
| VER-13 | AC-17 | `test_message_send.py::test_test_mode_sends_without_calling_the_provider`(HTTP 호출 차단 상태에서 성공) | 성공 |
| VER-13 | AC-18 | `test_message_send.py::test_send_writes_a_log_with_an_immutable_body_snapshot` | 성공 |
| VER-21 | NFR-01 | 반 10·학생 200·수업 520·기록 10,400 규모에서 대시보드 30회: p50 8ms · **p95 21ms** · 최대 24ms (기준 1500ms) | 성공 |
| VER-21 | NFR-02 | 같은 규모에서 표 일괄 저장 30회: p50 6ms · **p95 8ms** · 최대 8ms (기준 500ms) | 성공 |
| VER-23 | NFR-09 | `test_migrations.py::test_migration_roundtrip_creates_and_drops_every_table` | 성공 |
| VER-25 | AC-28 | 공개 도메인 로그인 쿠키 `Secure`·`HttpOnly`, 로그아웃 후 401 | 성공 |
| VER-26 | AC-29 | `test_login_lockout.py` 3건 | 성공 |
| VER-27 | NFR-17 | 테스트 운영 스택 호스트 게시 포트 0개, 기본 비밀번호 미사용 | 성공(단, 현재 자격 증명은 사용자 지시로 `director`/`director`) |

- 미수행·미검증으로 남는 항목
  - AC-05의 **실제 브라우저 육안 확인**: 계획의 자동화 제외 항목. 사용자 확인 필요.
  - **알리고 실발송**: [Q-02](../../requirements.md#가정과-미해결-질문) 미해소로 테스트 모드까지만 검증했다.
  - AC-19~AC-27: 사이클 2(M5~M9) 범위라 이번 검증 대상이 아니다.
  - 구 경로 `/api/messages/report.png`의 Cloudflare 엣지 캐시 잔존(퍼지 대기).
- 결과: TASK-21 완료. **MVP 인수 조건 AC-01~AC-18 전항 성공**, NFR-01·NFR-02 기준 대비 큰 여유로 통과. 남은 제한은 위에 명시했다.

### 2026-09-22 — TASK-22 MVP 사이클 완료 승인

- 수행 내용: [TASK-21 검증 결과](#2026-09-22--task-21-mvp-통합인수-검증)와 미수행 항목을 사용자에게 제시하고 응답을 받았다.
- 승인 기록
  - 결과: **승인** (2026-09-22, 결정자 `사용자`, 응답 "승인")
  - 승인 범위: 사이클 1(MVP, M0~M4) 완료 확정과 사이클 2(M5~M9) 착수
  - 제시한 미수행 항목: AC-05 브라우저 육안 확인, 알리고 실발송(Q-02), AC-19~AC-27(사이클 2 범위), 구 경로 엣지 캐시 퍼지
- 결과: TASK-22 완료. 사이클 1 23건이 모두 `completed`가 되었고 완료 시점 트리 스냅숏을 위 [계획 트리](#계획-트리)에 동결했다. 사이클 2는 TASK-23부터 시작한다.

### 2026-09-22 — 기준선 `v3` 발행 (DCR-002 / ADR-009)

- 계기: 사용자 요청 — "M6는 차후 가변으로 사용할 수 있게 해주고, 지금 사용 중인 Claude를 연결하는 것을 검토해 달라".
- 감지한 차이: [ADR-003](./ADR-003-AI-작업-분리와-개인정보-경계.md) 결정 2가 `LlmAdapter`를 OpenAI 호환 `chat/completions`로 고정하고 있어, Anthropic Messages API(엔드포인트·인증 헤더·시스템 프롬프트 위치·응답 구조가 모두 다름)를 붙일 수 없었다. 중대한 변경으로 판단해 wf-design DCR 절차로 반환했다.
- 확인한 사실: 이 장비에 `ant` CLI 미설치, `ANTHROPIC_API_KEY` 미설정, `~/.config/anthropic` 프로필 없음. **Claude Code 구독 인증은 애플리케이션 서버가 재사용할 수 있는 API 자격증명이 아니다.**
- 사용자 결정 2건: 진행 승인(DCR-002/ADR-009 작성), 기본 모델 `claude-opus-5`.
- 결정: `LlmAdapter`를 공급자 중립 계약으로 정의하고 구현체 3종(`test`·`anthropic`·`openai_compat`)을 설정으로 선택. 화이트리스트는 `QuestionAnalyzer`에 유지해 NFR-04·AC-27 경계와 검증 위치 불변. 상세는 [ADR-009](./ADR-009-LLM-공급자-추상화와-Claude-연결.md).
- 기각한 대안: OpenAI 호환 shim(구조화 출력·캐싱·사용량 기록 상실), Anthropic 전용 교체(가변성 상실), 범용 추상화 라이브러리(과한 의존성).
- 기준선 변경: AC-23 문구(엔드포인트 → 공급자), NFR-15 기본 상한 확정(입력 200,000·출력 30,000 토큰), Q-05 해소, DES-14 공급자 중립화와 DES-14 상세 신설, `llm_call_log` 컬럼 3개 추가, 시험지 분석 흐름에 `refusal` 처리 추가. **신설 AC·NFR 없음.**
- 계획 변경: TASK-23(컬럼 구성), TASK-31(구현체 3종·계약 테스트) 갱신, [TASK-43 Claude 실호출 검증](../../plan.md#task-43-claude-실호출-검증) 신설.
- 사용자 지시: "API키는 가장 마지막에 검증하는것으로 하자" → 실호출 검증을 TASK-43으로 분리해 TASK-38 뒤, 최종 승인 관문(TASK-39) 앞에 배치했다. 기본 공급자가 `test`이므로 키 없이 TASK-31까지 완료할 수 있다.
- 재승인: 2026-09-22 사용자 응답 "API키는 가장 마지막에 검증하는것으로 하자. 승인." → 기준선 `v3` 발행, ADR-009 `approved`.
- 검증: 이 변경은 문서 변경만이며 코드 변경이 없다. 링크 검증만 수행했다.

### 2026-09-22 — TASK-23 스키마 2차 (시험·OMR·상담·파일) 완료

- TDD Red: `tests/test_migrations.py`의 `EXPECTED_TABLES`에 신규 9건을 추가하고, 기준선 `v3`가 요구하는 `llm_call_log` 컬럼 구성을 고정하는 `test_llm_call_log_records_provider_and_cache_tokens`를 먼저 작성했다. 두 테스트 모두 의도한 이유(테이블 부재)로 실패했다.
- Green: 모델 `exam.py`(Exam·ExamQuestion·ExamAttempt·ExamAnswer·OmrScan·LabelCorrection), `consult.py`(ConsultLog), `system.py`(StoredFile·LlmCallLog)를 추가하고 Alembic 리비전 `6f28fe0c3cac`를 autogenerate했다.
- `llm_call_log`는 `provider`(`test`·`anthropic`·`openai_compat`)와 `cache_read_tokens`·`cache_write_tokens`를 **최초 정의에 포함**했다. TASK-23이 착수 전이었기 때문에 [DCR-002](./DCR-002-M6-LLM-공급자-중립화와-Claude-연결.md)의 컬럼 추가에 별도 마이그레이션이 들지 않았다.
- 설계에 명시되지 않았으나 추가한 제약(되돌릴 수 있는 구현 세부사항): `exam_question(exam_id, no)`, `exam_attempt(exam_id, student_id)`, `exam_answer(attempt_id, question_no)` 유일 제약. 근거는 [시험지 분석·OMR 채점 흐름](../../design.md#omr-채점)의 "이미 반영된 스캔을 다시 적용하면 기존 시도를 대체한다".
- 검증: 왕복 마이그레이션 통과(`upgrade head` → `downgrade base` 후 잔여 테이블 0), API 전체 78건 통과(직전 77건 + 신규 1건).
- 통합: 개발 DB와 테스트 운영 DB 모두 `6f28fe0c3cac` 적용 완료. 테스트 운영 재빌드 후 `https://mathdesk.yongs-wiki.com/` HTTP 200 확인.
- 발견: API 컨테이너에는 `migrations/`·`alembic.ini`가 없어 개발 DB 마이그레이션은 호스트에서 `DATABASE_URL`을 지정해 실행해야 한다(테스트 운영 이미지는 기동 시 자동 적용).

### 2026-09-23 — 기준선 `v4` 발행 (DCR-003 / ADR-010 / ADR-011)

- 계기: 사용자 질문("UI 꾸미기는 언제 하나, 지금은 예쁘지 않다")과 이어진 목표 진술 — "이 뷰를 학생과 학부모에게 보여줌으로써 매출 확대를 도모한다".
- 감지한 차이: **기준선에 디자인·미관 요구사항이 아예 없었다.** UI 관련 항목은 NFR-13(조작 효율)·NFR-14(해상도)뿐이고 설계에 CSS·디자인 언급이 0건이었다. 실측 결과 웹은 CSS 파일 0개, `className`·`style` 0회로 완전 무스타일이었다. 의도적 제외가 아니라 요구사항 도출 단계의 누락이다.
- **우선순위를 뒤집은 근거:** 요구사항을 확인하니 [대상과 시나리오](../../requirements.md#대상과-시나리오)가 수신자를 "시스템에 로그인하지 않음"으로 규정하고 [범위 · 제외](../../requirements.md#제외)가 학부모 포털을 명시적으로 뺐다. 즉 **학부모는 웹 UI에 도달하지 않으며, 도달하는 시각물은 리포트 카드(FR-20)와 난이도 분석표 카드(FR-30)뿐이다.** 매출 목표 기준으로 심미 투자 1순위는 웹 UI가 아니라 카드다. 사용자도 도달 경로를 "카톡·문자 리포트 카드"로 한정 확인했다.
- 사용자 결정 4건: 범위 "지금 기반 + 화면별 다듬기까지", 방식 "가장 좋고 이쁜 솔루션 추천 위임", 도달 경로 "리포트 카드", 렌더러 "HTML/CSS 전환".
- 결정: [ADR-010](./ADR-010-웹-UI-디자인-시스템.md) 웹은 Tailwind v4 + shadcn/ui 패턴(Radix) + Recharts, 토큰은 순수 CSS 변수 단일 소스. [ADR-011](./ADR-011-리포트-카드-HTML-렌더링.md) 카드는 Pillow → HTML/CSS + 헤드리스 Chromium.
- 기각한 대안: 컴포넌트 라이브러리(MUI·Mantine) — NFR-13의 표 기반 키보드 입력이 라이브러리 API 밖 요구라 싸워야 한다. WeasyPrint — CSS grid 미지원으로 토큰 공유 이점이 무너진다. Pillow 유지 — 사용자가 지정한 판단 기준(미관 최우선)에 미달.
- **Q-10 재개:** 2026-09-22 해소 당시 판단 기준은 의존성 무게였고, 매출 목표가 제시되며 기준이 심미적 상한으로 바뀌었다. 설계 DES-08 원안("카드형 HTML로 구성해 이미지로 변환")으로 돌아가는 것이기도 하다.
- 재작성 위험 평가: 웹 테스트 20건의 쿼리가 전부 의미 기반(`getByRole` 15·`getByLabelText` 5·`getByText` 10, `getByTestId`·`querySelector`·`container` 각 0)이라 역할·레이블을 유지하면 마크업 전면 교체가 안전하다. 이 사실이 "변경 범위가 커도 된다"는 판단의 근거가 되었다.
- 기준선 변경: FR-40(브랜드)·NFR-18(토큰 일관성)·NFR-19(카드 3초)·AC-30~32 신설, NFR-13 보강, DES-08 전환·DES-08 상세 신설, DES-24 신설, Q-10 재해소. 스키마 변경 없음(브랜드는 기존 `integration_setting` 사용).
- 계획 변경: TASK-44~47 신설. **기존 화면 재작성(TASK-47)을 마지막에 두어** 학부모에게 닿는 자산을 먼저 완성한다. M5~M9 기능 작업은 그 뒤에 재개한다.
- 함께 보정: 요구사항 외부 연동 표가 v3(DCR-002) 반영에서 누락되어 "OpenAI 호환 LLM API"로 남아 있었다. 공급자 중립 표기로 고쳤다(의미 변경 없음).
- 재승인: 2026-09-23 사용자 응답 `승인` → 기준선 `v4` 발행, ADR-010·ADR-011 `approved`.
- 검증: 문서 변경만이며 코드 변경이 없다. 링크·앵커 전수 검증만 수행했다.

### 2026-09-23 — TASK-44 디자인 토큰과 공통 컴포넌트 기반 완료

- TDD Red: `apps/web/src/styles/tokens.test.ts`를 먼저 작성했다(VER-30 웹 측). 네 가지 계약을 고정한다 — (1) 토큰 파일에 프레임워크 전처리 지시어가 없다, (2) 색·타이포·간격·라운드·그림자 토큰이 정의된다, (3) 참조하는 변수를 모두 자기 파일 안에서 정의한다, (4) 웹 스타일시트가 같은 토큰 파일을 참조한다. `tokens.css` 부재로 의도한 이유로 실패했다.
- (3)이 이 테스트의 핵심이다. [ADR-011](./ADR-011-리포트-카드-HTML-렌더링.md)의 카드 렌더러가 이 파일을 `<style>`에 **그대로 인라인**하므로, 외부 파일을 참조하는 순간 카드에서만 조용히 깨진다. 테스트가 그 회귀를 웹 측에서 미리 막는다.
- Green: `tokens.css`에 순수 CSS 변수 38개를 단일 정의하고, `app.css`가 `@theme inline`으로 이를 Tailwind 이름에 연결한다. `inline`을 쓴 이유는 유틸리티가 `var(--md-*)`를 그대로 참조하게 해 다크 모드 덮어쓰기와 브랜드 색 런타임 교체(FR-40)가 살아 있게 하기 위해서다.
- 간격은 개별 유틸리티를 나열하지 않고 `--spacing: var(--md-space-1)` 하나만 연결했다. Tailwind v4가 이 값에서 전체 수치 스케일을 파생하므로 `p-3`·`gap-4`까지 토큰의 4px 리듬에서 나온다(빌드 산출물에서 `padding-inline:calc(var(--md-space-1) * 3)` 확인).
- 공통 컴포넌트: `button`(cva 4변형×3크기)·`input`·`card`·`table`·`dialog`(Radix)와 `lib/utils.ts`의 `cn`, 레이아웃 셸 `components/AppShell.tsx`. 로그인 화면과 앱 셸에 적용해 동작을 확인했다.
- **`table`은 데이터 API 없는 얇은 스타일 래퍼로 두었다.** 소비하는 화면이 아직 없는 상태에서 API를 설계하면 추측이 된다. 스타일만 입히면 역할·레이블이 보존되어 TASK-47에서 모양을 정해도 위험이 없다. NFR-13의 키보드 이동은 계획대로 TASK-47이 소유한다.
- `CardTitle`에 `as` prop을 두었다. 로그인 화면은 카드가 페이지 전체라 제목이 `h1`이어야 하는데 기본값 `h2`로는 `h1` 없는 문서가 된다. 접근성은 최소화 대상이 아니므로(스킬 §2.4) 한 줄로 해결했다.
- 미룬 의존성: Recharts와 lucide-react는 [ADR-010](./ADR-010-웹-UI-디자인-시스템.md) 결정 4·3을 유지하되 설치하지 않았다. ADR은 **무엇을 쓸지**를 정한 것이고 설치 시점은 정하지 않았다. 실제 사용처가 생기는 TASK-26(차트)·TASK-47(아이콘)에서 넣는다.
- 발견과 수정: 루트에 `.dockerignore`가 없어 `Dockerfile.testops`가 `apps/web/dist/`를 빌드 컨텍스트에 함께 담고 있었다. Tailwind가 그 이전 빌드 산출물까지 스캔해 컨테이너 CSS가 28,230바이트로 부풀었다(호스트 13,480바이트). 루트 `.dockerignore`를 추가하자 호스트와 컨테이너의 자산 해시가 완전히 일치했다(`index-Nn7GXW20.css` 13,480 / `index-CYTfd47o.js` 355,959). 같은 누락으로 호스트 `node_modules/`와 `.env`도 컨텍스트에 들어가고 있었고 함께 제외했다.
- 검증: 웹 테스트 24건 통과(기존 20건 + 토큰 4건, 기존 테스트 수정 0). `npm run build` 통과. 빌드 산출 CSS에서 `--md-*` 정의 38건과 유틸리티의 토큰 참조를 확인했다. 개발 컨테이너 재빌드 후 dev 서버가 Tailwind로 `app.css`를 컴파일함을 확인(`bg-brand`·`text-muted-fg`·`rounded-lg` 생성). 테스트 운영 이미지 빌드 통과 후 검증용 이미지는 제거했다.
- 번들 영향: JS 324.18 → 355.96 kB(gzip 100.72 → 110.58), CSS 신규 13.48 kB(gzip 3.64). [ADR-010 후속 작업](./ADR-010-웹-UI-디자인-시스템.md#후속-작업)의 번들 측정 항목을 이 수치로 채운다.
- 미수행: 브라우저 육안 확인. 헤드리스 브라우저가 설치되어 있지 않다(TASK-45에서 Chromium을 넣는다). 사용자가 `http://localhost:5173`에서 확인할 수 있다.

### 2026-09-23 — 작업 순서 변경 (TASK-47을 TASK-45·46보다 앞으로)

- 계기: 사용자가 테스트 운영 주소에서 TASK-44 결과를 직접 확인한 뒤 "47 먼저 하자. 45 46은 그다음"으로 지시했다.
- 분류: **DCR 아님.** wf-implement의 역할 경계상 작업 순서는 구현 계획의 소유이며, 기준선 항목(FR-40·NFR-18·NFR-19·AC-30~32·DES-08·DES-24)과 각 작업의 내용·완료 조건은 하나도 바뀌지 않는다. [DCR-003](./DCR-003-브랜드-자산으로서의-시각-설계.md)이 적어 둔 "카드 먼저" 우선순위를 뒤집는 것이므로 계획과 이 기록에 이유를 남긴다.
- 선행 조건: TASK-47의 의존성은 TASK-44뿐이고 이미 완료되어 있다. 순서를 바꿔도 의존 관계가 깨지지 않는다.
- 기술적 평가: 화면 5개를 재작성하면 토큰과 공통 컴포넌트의 부족분이 드러난다. 카드 렌더러(TASK-45)가 토큰 위에 올라타기 **전에** 그것을 발견하는 편이 수정 비용이 낮다. TASK-46이 이후 토큰 값을 바꿔도 화면은 토큰을 참조하므로 자동 반영된다.
- 감수하는 것: DCR-003이 매출 목표의 1순위로 지목한 학부모 도달 자산(리포트 카드)의 완성이 뒤로 밀린다. 사용자가 그 트레이드오프를 인지한 상태에서 선택했다.

### 2026-09-23 — TASK-47 기존 화면 5개 재작성 완료

- TDD Red: NFR-13의 키보드 이동은 **기존 코드에 전혀 없던 동작**이라 새로 만들어야 했다. `components/ui/keyboard-grid.test.tsx`로 다섯 가지를 먼저 고정하고 모듈 부재로 실패시켰다 — 같은 열 유지 행 이동, 마지막 행에서 이탈 금지, 입력란 Enter는 아래로, **버튼 Enter는 가로채지 않음**, 버튼에서도 방향키는 행 이동.
- 네 번째가 설계 판단이다. Enter를 무조건 가로채면 키보드만으로 출결·등급 버튼을 누를 수 없게 된다. 그래서 Enter는 `target`이 입력란일 때만 이동으로 해석한다.
- 열 기준을 **포커스 가능한 요소의 순번이 아니라 `td`의 위치**로 잡았다. 재검사 버튼이 대상 학생 행에만 렌더되므로 행마다 포커스 요소 개수가 달라 순번 방식은 어긋난다. `td` 개수는 표에서 일정하다.
- 좌우 방향키는 다루지 않는다. 입력란 안의 커서 이동이 우선이고 가로 이동은 Tab이 이미 한다. 키 배정은 기준선에 없는 내부 구현 세부사항이라 여기서 정하고 기록한다.
- 화면 단위 진행: 일일 입력(4건) → 대시보드(3건) → 학생·반(5건) → 알림문자. 각 단계마다 해당 테스트를 돌렸고 **기존 테스트는 한 줄도 고치지 않았다**. 의미 기반 쿼리가 마크업 전면 교체를 견딘다는 [ADR-010](./ADR-010-웹-UI-디자인-시스템.md)의 전제가 실측으로 확인됐다.
- 재작성이 제약받은 지점: `ClassesPage`의 반 목록은 `getByText('고2 윤B · 고2 · 금 18:00~22:00')`가 한 요소의 전체 텍스트를 보므로, 반 이름을 별도 요소로 분리해 강조할 수 없었다. 합친 한 줄을 유지하고 카드 안의 행으로만 정리했다. 테스트가 표현 형식을 고정하고 있는 사례이며, 형식을 바꾸려면 테스트가 먼저 바뀌어야 한다.
- 신설 공통 컴포넌트: `toggle`(눌림 상태를 색으로 구분 — 출석 success·지각 warning·결석 danger·조퇴 neutral), `select`, `field`, `stat`, `textarea`, `PageHeader`, 그리고 출결 버튼과 사유 입력을 한 칸에 묶는 `AttendanceCell`. 출결·과제등급·재검사가 모두 같은 `aria-pressed` 구조라 `Toggle` 하나로 흡수했다.
- 자체 리뷰에서 고친 것: 동일한 200자 className이 두 번 반복돼 `Textarea` 컴포넌트로 뽑았다. `accent-[var(--md-color-brand)]` 임의값을 `accent-brand` 토큰 유틸리티로 바꿨다(생성 CSS에서 `accent-color:var(--md-color-brand)` 확인). `ATTENDANCE` 상수는 모듈 밖 사용처가 없어 export를 뗐다. 대시보드의 설명 문단을 `CardDescription`으로 바꿔 TASK-44에서 만들고 쓰지 않던 컴포넌트를 실제 사용처에 연결했다.
- **미사용으로 남은 것:** `components/ui/dialog.tsx`와 `@radix-ui/react-dialog`. TASK-44의 승인된 범위로 만들었으나 TASK-47의 어느 화면도 대화상자를 쓰지 않았다. 지우지 않은 이유는 FR-40 브랜드 설정 화면(TASK-46)이 유력한 소비처이고 shadcn 패턴에서는 소스 보유가 정상이기 때문이다. **TASK-46이 쓰지 않으면 그 시점에 제거한다.**
- 검증: 웹 29건(기존 24 + 키보드 5), API 78건, `npm run build` 통과. 개발 컨테이너 재빌드 후 dev 서버 200. 번들 JS 355.96 → 362.75 kB, CSS 13.48 → 17.34 kB.
- 미수행: 화면 ①~④의 시각 확인. [계획](../../plan.md)이 자동화하지 않는 시나리오 검증으로 분류한 사용자 판단 항목이다.

### 2026-09-23 — 마스터 데이터 삭제 기능 검토 (사용자 요청 조사)

- 사용자 질문: "학생/반 관리에서 삭제 기능이 있는지 검토해줘".
- **기준선은 하드 삭제를 의도적으로 배제했다.** [FR-05](../../requirements.md#fr-05-상세)는 "퇴원 처리"와 "퇴원 학생은 기본 목록에서 제외되지만 과거 기록은 보존", [FR-07](../../requirements.md#기능-요구사항)은 "활성 여부"를 규정한다. 출결·성적·발송 이력이 학생과 반을 참조하므로 물리 삭제는 과거 기록을 깨뜨린다. 실제 `DELETE`가 허용된 곳은 [FR-08](../../requirements.md#기능-요구사항)의 수강 등록 해제 하나뿐이다.
- **그런데 기준선이 요구한 수정 경로조차 없다(실측 3건):**
  1. `PATCH /students/{id}`는 `status`(`enrolled`/`paused`/`withdrawn`)를 받도록 구현되어 있으나 **웹이 호출하지 않는다.** `apps/web/src/api.ts`의 PATCH·DELETE 호출 0건. 퇴원시킬 방법이 없다.
  2. `PATCH /classes/{id}`는 `name`·`grade`·`teacher_id`·`schedules`만 수정하고 **`is_active`를 다루지 않는다.** `ClassIn` 스키마에도 필드가 없다. FR-07의 활성 여부 수정이 API 레벨에서 미구현이다.
  3. `POST`/`DELETE /classes/{id}/enrollments/...`는 구현되어 있으나 **호출하는 화면이 없다.** 학생을 반에 넣고 빼는 UI가 없다.
- **원인:** [TASK-08](../../plan.md#task-08-마스터-데이터-화면)의 목표는 "학생·반 목록과 등록·**수정** 화면"이었는데 완료 조건이 AC-05(목록 반영)만 검사했다. **완료 조건이 목표보다 좁아서** 수정 기능 없이 통과했다. TASK-47은 이 화면들을 시각적으로만 재작성해 구멍을 그대로 두었다.
- 처리: 사용자 결정으로 [TASK-49~TASK-52](../../plan.md#task-49-마스터-데이터-수정-기능-보완)를 신설해 계획에 등록하고, 테마 작업을 먼저 한다. 하드 삭제 경로는 만들지 않는다.

### 2026-09-23 — 기준선 `v5` 발행 (DCR-004 / ADR-012)

- 계기: 사용자 요청 — "색감은 현재를 라이트모드로 두고 다크모드, 블루모드, 그린모드, 핑크모드를 추가해줘".
- **감지한 충돌:** [FR-40](../../requirements.md#기능-요구사항)이 이미 "시그니처 색을 리포트 카드와 **웹 화면**에 반영"을 규정한다. 학원 색이 빨강인데 강사가 블루모드를 고르면 웹 주색이 무엇인지 기준선이 답하지 못한다. 임의 해석이 불가능한 제품 결정이라 사용자에게 물었다.
- 사용자 결정: **테마는 개인 설정.** 원장·강사가 각자 다른 테마를 쓰고, 학원 시그니처 색은 학부모에게 가는 리포트 카드 전용.
- **재정의의 핵심:** [NFR-18](../../requirements.md#비기능-요구사항)의 일관성 근거를 색에서 **스케일**로 옮겼다. 테마가 생기면 색은 같을 수 없지만, 시각적 일관성은 실제로 타이포·간격 리듬에서 나온다. 웹(내부 도구)과 카드(학부모용 브랜드 자산)는 오히려 색이 달라야 하는 자산이다. [AC-31](../../requirements.md#인수-조건)도 같은 기준으로 개정했다.
- 결정([ADR-012](./ADR-012-테마-팔레트와-적용-방식.md)): `data-theme` 속성 전환(순수 CSS라 카드 인라인 제약 유지), **색 토큰만** 덮어쓰기(스케일은 전 테마 공통), `localStorage` 저장(개인 설정이라 스키마·API 변경 0), 카드는 테마를 따르지 않고 라이트 팔레트 + 시그니처 색, 상태색은 색조 테마에서 고정(출결 구분은 의미 전달이 목적).
- 기각한 대안: JS로 CSS 변수 런타임 주입 — 파일이 순수 CSS가 아니게 되어 카드 인라인이 깨지고 VER-30을 위반한다. `integration_setting` 저장 — 캠퍼스 단위라 개인 설정 결정과 어긋난다. 색+스케일 모두 덮어쓰기 — 테마마다 화면 밀도가 달라져 NFR-13의 표 기반 입력이 불리해진다.
- **보류한 구현 없음:** 이 변경에 해당하는 코드는 한 줄도 작성하지 않은 상태였다. 기존 `tokens.css`의 `.dark` 블록은 전환 수단이 없어 **사용처 0건**(실측)이라 `[data-theme='dark']`로 옮겨도 회귀 위험이 없다.
- 기준선 변경: FR-41·AC-33·AC-34 신설, FR-40 축소(카드 전용), NFR-18·AC-31 재정의, DES-24 상세 갱신, DES-08에 카드 팔레트 고정 명시. **스키마·API 변경 0건.**
- 계획 변경: TASK-48 신설, VER-32·VER-33·VER-34 신설, VER-30 의미 갱신.
- 재승인: 2026-09-23 사용자 응답 `승인` → 기준선 `v5` 발행, ADR-012 `approved`.
- 검증: 문서 변경만이며 코드 변경이 없다. 링크·앵커 전수 검증만 수행했다.

### 2026-09-23 — TASK-48 테마 팔레트와 선택 UI (구현 완료, 사용자 시안 확인 대기)

- TDD Red: `tokens.test.ts`에 팔레트 검사 3건을 추가했다 — (1) 라이트는 `:root`, 나머지는 `[data-theme='…']`로 전환, (2) 5개 팔레트가 **동일한 색 토큰 집합**을 정의(AC-34/VER-32), (3) 팔레트가 **타이포·간격·라운드·그림자 스케일을 재정의하지 않음**(AC-31/VER-30). 팔레트 부재로 의도한 이유로 실패했다.
- (3)이 [NFR-18](../../requirements.md#비기능-요구사항) 재정의의 집행 장치다. 스케일이 웹과 카드의 공유 기반이므로 팔레트가 스케일을 건드리는 순간 일관성 근거가 무너진다. 테스트가 그것을 막는다.
- Green: `[data-theme='dark'|'blue'|'green'|'pink']` 4벌 추가. 속성 선택자만 써서 순수 CSS 제약(카드 인라인)을 유지했다. 색조 테마는 주색뿐 아니라 배경·표면·테두리에도 같은 색조를 옅게 넣었고, 상태색은 의미 전달이 목적이라 재정의하지 않았다. 다크에서만 대비 확보를 위해 상태색 밝기를 올렸다.
- 테마 상태: `src/theme.ts`(`THEMES`·`readTheme`·`applyTheme`)와 `components/ThemeSelect.tsx`. 앱 셸 헤더에 배치했다. 저장값이 알 수 없는 문자열이면 라이트로 떨어진다(테스트로 고정).
- 첫 페인트 번쩍임: `index.html`에 인라인 스크립트를 두어 React보다 먼저 `data-theme`를 적용한다. 저장 키 문자열이 `theme.ts`와 중복되지만, React 로드 전에 실행되어야 하므로 불가피하다. 양쪽에 주석으로 연결해 두었다.
- **자체 리뷰에서 찾은 접근성 결함:** `Toggle`의 지각(warning)이 `text-fg`를 쓰는데, 다크 테마에서 `--md-color-fg`가 거의 흰색(L 0.96)이라 밝은 주황(L 0.8) 위의 흰 글씨가 된다. 명도차 0.16으로 읽히지 않는다. `--md-color-warning-fg`를 신설해 전 팔레트에서 어두운 잉크로 고정했다(다크 0.16 → 0.62).
- **AC-34 테스트가 그 수정을 검증했다.** `warning-fg`를 4개 팔레트에만 넣고 `:root`를 빠뜨렸을 때 테스트가 즉시 실패했다. 팔레트 누락 위험을 닫으려던 테스트가 실제로 누락을 잡은 사례다.
- 대비 점검: 5개 팔레트 × 6개 색 조합의 oklch 명도차를 계산해 전부 0.41 이상임을 확인했다. **수치 점검이지 WCAG 검증이 아니며, 최종 판단은 사용자 육안 확인이다.**
- 검증: 웹 36건(기존 29 + 팔레트 3 + 테마 4), API 78건, `npm run build` 통과. 개발 컨테이너 재빌드 후 200. 번들 CSS 17.34 → 19.19 kB, JS 362.75 → 363.31 kB.
- **완료(2026-09-23 20:20):** 사용자가 라이트·다크·블루·그린·핑크 5개 테마의 스크린샷으로 시안을 확인하고 완료 처리를 지시했다. 색값에 대한 수정 요청은 없었다.

### 2026-09-23 — 헤더 메뉴 줄바꿈 수정 (경량 경로)

- 계기: 사용자가 **휴대폰(약 390px)** 으로 테스트 운영 주소를 열었고, 헤더 메뉴가 한 글자씩 세로로 쪼개졌다. 스크린샷 5장으로 확인.
- 원인: nav 링크에 줄바꿈 방지가 없어 폭이 모자라면 한글이 글자 단위로 접힌다. `flex` 항목들이 축소되면서 로고·사용자 영역도 함께 눌렸다.
- 수정: nav 링크에 `whitespace-nowrap`, 헤더 행에 `overflow-x-auto`, 로고·nav·사용자 영역에 `shrink-0`. **폭이 모자라면 줄을 접지 않고 가로로 스크롤한다.** 좁은 데스크톱 창에서도 옳은 동작이라 모바일 전용 처리가 아니다.
- 분류: 경량 경로. 동작·공개 인터페이스·데이터 모델·보안에 영향이 없고 CSS 클래스 추가만이라 되돌리기 쉽다. 자명한 스타일 변경이라 테스트를 추가하지 않았고, 기존 36건으로 회귀만 확인했다.
- **기준선과의 관계(중요):** [NFR-14](../../requirements.md#비기능-요구사항)는 "최신 Chrome·Edge·Safari에서 1280px 이상 화면을 지원"으로 모바일을 명시적으로 범위 밖에 둔다. 이번 수정은 줄바꿈 방지일 뿐 모바일 지원을 추가한 것이 아니다. **사용자가 실제로는 휴대폰으로 사용한다는 사실이 확인되었으므로 NFR-14의 가정 자체를 재검토할지 물어야 한다.** 재검토한다면 DCR 대상이다.
- 남은 모바일 문제(이번 범위 밖, 미수정): 화면 제목이 2줄로 접힘, KPI 타일 4개가 좁은 폭에서 눌림, 사용자 표기 `원장(director)`가 잘림.

### 2026-09-23 — 기준선 `v6` 발행 (DCR-005, 모바일 지원 범위)

- 계기: 사용자가 휴대폰(약 390px)으로 쓰고 있다는 사실이 스크린샷으로 드러났다. [NFR-14](../../requirements.md#비기능-요구사항)는 "1280px 이상 데스크톱 전용, 모바일 반응형은 범위 밖"이었다.
- **검증되지 않은 전제였다:** 요구사항 도출 시 모바일 필요 여부를 사용자에게 확인한 기록이 없다. "업무용 도구 = 데스크톱"이라고 단정한 결과이며, [DCR-003](./DCR-003-브랜드-자산으로서의-시각-설계.md)에서 디자인 요구사항이 통째로 빠졌던 것과 같은 종류의 도출 단계 누락이다.
- 사용자 의견 요청에 대한 권고: **화면별 차등 지원.** 화면마다 폰 적합도가 근본적으로 다르다. 대시보드·알림문자는 숫자를 훑고 버튼을 누르는 화면이라 폰이 오히려 편하지만, 일일 입력은 13명 × 5열에 행마다 버튼 10개이고 [NFR-13](../../requirements.md#비기능-요구사항)이 키보드 이동을 요구한다 — 폰에는 키보드도 마우스도 없다.
- **NFR-13을 함께 고친 이유:** NFR-13에 적용 환경이 적혀 있지 않아, NFR-14를 390px로 내리는 순간 두 요구사항이 모순된다. "데스크톱에서"를 명시했다. 요구사항을 약화한 것이 아니라 원래 의도했던 적용 범위를 적은 것이다.
- 기각한 대안: 전 화면 균일 지원 — 일일 입력 표를 학생별 카드로 다시 짜야 하고, 이는 폰에서 NFR-13을 포기한다는 별개 결정과 입력 방식 두 벌 유지를 요구한다. 태블릿(768px)까지만 — 사용자가 실제 쓰는 폭을 덮지 못해 계기를 해결하지 못한다.
- **ADR을 만들지 않은 이유:** 지원 범위 조정이며 구현 수단은 [ADR-010](./ADR-010-웹-UI-디자인-시스템.md)이 정한 Tailwind 반응형 유틸리티를 그대로 쓴다. 새 기술 결정이나 되돌리기 어려운 결정이 없다.
- 기준선 변경: NFR-14 개정(최소 390px + 부류별 목표), NFR-14 상세 신설, NFR-13 적용 환경 명확화, AC-35 신설, DES-24 상세의 대상 환경 교체와 좁은 폭 레이아웃 방침 추가. **API·스키마 변경 0건.**
- 계획 변경: TASK-53 신설(**후순위** — 사용자가 리포트 카드 뒤로 지정), VER-35 신설.
- 재승인: 2026-09-23 사용자 응답 `승인` → 기준선 `v6` 발행.
- 순서에 대해 사용자에게 밝힌 우려: 리포트 카드(TASK-45·46)가 TASK-47 → TASK-48 → 모바일로 세 번 밀렸고, [DCR-003](./DCR-003-브랜드-자산으로서의-시각-설계.md)이 매출 1순위로 지목한 자산이다. 사용자가 **카드 먼저, 모바일은 문서화만 하고 후순위**로 결정했다.
- 검증: 문서 변경만이며 코드 변경이 없다. 링크·앵커 전수 검증만 수행했다.

### 2026-09-23 — TASK-45 리포트 카드 HTML 렌더러 전환 완료

- TDD Red: `tests/test_report_html.py`로 템플릿 계약 5건을 먼저 고정했다 — (1) **토큰 파일을 통째로 인라인**(VER-30 카드 측), (2) 카드가 테마를 적용하지 않음(ADR-012 결정 7), (3) 본문 내용 포함, (4) 브랜드 색이 `--md-color-brand`만 덮어씀, (5) 사용자 입력 이스케이프. `TOKENS_CSS` 부재로 의도한 이유로 실패했다.
- (1)이 핵심이다. 토큰 **값을 베껴 적으면** 웹과 카드가 조용히 갈라진다. 파일 내용이 HTML 안에 그대로 들어 있는지 검사해 그 경로를 막았다.
- 테스트 자체를 고친 건 1건: "카드가 테마를 따르지 않는다"를 `"data-theme" not in html`로 썼는데, 인라인된 tokens.css에 `[data-theme='dark']` 팔레트 선택자가 들어 있어 걸렸다. 의도는 "테마를 **적용**하지 않는다"이므로 `<style>` 블록을 뺀 마크업에서만 확인하도록 고쳤다. 구현이 아니라 테스트가 틀렸다.
- 구조 변경: Playwright는 비동기 API를 써야 하므로(동기 API는 asyncio 루프 안에서 못 돈다) `render_report_png`가 async가 되고 호출부가 `await`로 바뀌었다. 브라우저는 `ReportRenderer`로 감싸 lifespan에서 warm 유지한다 — 콜드 스타트 0.17s를 요청 경로에서 뺀다(NFR-19).
- **해상도를 올렸다(760 → 1520px).** 레이아웃은 CSS 760px 그대로 두고 2배로 촬영한다. 카톡으로 받은 카드를 폰에서 확대해 보는 일이 흔해 1배는 흐리다. 기존 테스트의 `image.width == 760`은 **Pillow 구현의 산출물 크기를 고정한 것**이지 계약이 아니었다 — [AC-16](../../requirements.md#인수-조건)은 "본문과 동일한 내용"만 규정하고 픽셀 크기를 말하지 않으며, 계획이 명시한 계약도 "PNG 반환·내용 변경 시 변화·스코프 거부"였다. 의도가 드러나게 `CARD_WIDTH * SCALE`로 고쳤다.
- **빌드 컨텍스트를 바꿨다.** 토큰 파일이 `apps/web`에 있는데 API 이미지 컨텍스트는 `./apps/api`라 닿지 않았다. `compose.yaml`의 api 빌드를 저장소 루트 컨텍스트 + `dockerfile: apps/api/Dockerfile`로 바꿔 파일을 복사한다. 토큰을 복제하지 않고 단일 소스([DES-24])를 지키기 위한 선택이다.
- **이미지 크기 문제와 해결:** `playwright install --with-deps chromium`이 전체 Chromium과 ffmpeg까지 깔아 Chromium 레이어만 1.03GB, 이미지 2.11GB가 되었다(계획 예상 +300~400MB를 크게 초과). 스크린샷에는 headless shell만 필요하므로 `--only-shell`로 바꿔 레이어 622MB, 이미지 **1.51GB**로 줄였다.
- **자체 리뷰에서 찾은 보안 결함:** 브랜드 색이 CSS 선언 안으로 들어가는데 `escape()`는 HTML용이라 CSS 주입(`red; } body { display:none`)을 막지 못한다. FR-40 설정값은 원장이 넣지만 신뢰 경계이므로 `#RGB`/`#RRGGBB` 형식을 강제하고 테스트로 고정했다. 최소 구현 원칙에서 입력 검증은 축약 대상이 아니다.
- 검증(전부 실측): **VER-31 컨테이너 30장 p50 83ms · p95 86ms · 최대 101ms**(기준 3000ms) — 호스트 p95 92ms. 이미지 평균 77KB. API 컨테이너 메모리 **216.5MiB**(warm Chromium 포함). 컨테이너에서 카드를 렌더해 꺼내 **한글 글리프 육안 확인**(NanumGothic). 테스트 운영 이미지 빌드 통과 후 토큰 로드까지 확인하고 검증용 이미지 제거. API 83건 통과(기존 78 + HTML 6 − 글리프 1).
- 제거: Pillow 직접 그리기 경로 전체와 글리프 테스트(계획대로). `pillow` 의존성은 **남겼다** — 현재 제품 코드에서는 쓰지 않지만 테스트가 PNG 검사에 쓰고 TASK-34(OMR)가 다시 필요로 한다. 지웠다 되살리는 churn을 피했다.
- **미이행: 시각 회귀 기준 이미지 비교.** [DES-08 상세](../../design.md#des-08-상세)가 규정하지만, [TASK-46](../../plan.md#task-46-카드-재설계와-브랜드-반영)이 카드를 전면 재설계하므로 지금 기준 이미지를 잡으면 곧 폐기된다. 설계가 확정되는 TASK-46에서 함께 수립한다.

### 2026-09-24 — TASK-46 카드 재설계와 브랜드 반영 완료

- 시안 3안을 렌더해 사용자가 **B 컬러 헤더형**을 확정했다. 추천 근거는 [DCR-003](./DCR-003-브랜드-자산으로서의-시각-설계.md)의 목적이다 — 학부모는 카톡 목록에서 섬네일로 먼저 보므로 그 순간 학원 아이덴티티가 드러나야 하는데 셋 중 B만 그렇다. A·C는 잘 정돈된 문서로 보이지 브랜드 자산으로 보이지 않는다.
- **정보 위계를 바꾼 것이 이번 작업의 핵심이다.** 기존 카드는 문자 본문 순서를 그대로 따라 점수가 다섯 번째 섹션에 묻혀 있었다. 학부모가 가장 먼저 보고 싶은 출결·과제·테스트를 헤더 바로 아래 요약으로 올리고, 점수에 `반평균 72.5점 · +5.5`처럼 반평균 대비를 붙였다. 원래는 두 줄로 흩어져 학부모가 직접 비교해야 했다.
- 시그니처 색은 핑크 스킨의 `oklch(0.58 0.17 355)`을 **브라우저로 실측해** `#C3457F`로 확정했다. 눈대중 변환이 아니라 렌더 픽셀값이다.
- 밝은 색 대응: 헤더가 브랜드 색 배경 위에 글자를 얹으므로 밝은 색이면 흰 글씨가 안 읽힌다. 시그니처 색은 원장이 자유롭게 고르므로(FR-40) WCAG 상대 휘도로 글자색을 뒤집는 `header_ink`를 넣고 테스트로 고정했다.
- **학원명은 `campus.name` 단일 소스를 유지했다.** [DES-08 상세](../../design.md#des-08-상세)는 "브랜드(학원명·로고·시그니처 색)는 `integration_setting`에서 읽는다"고 적지만, 학원명은 이미 `campus` 테이블에 있고 대시보드 등이 쓴다. 설정 테이블에 또 두면 같은 사실이 두 곳에 생겨 갈라진다. FR-40의 "설정할 수 있어야 한다"는 `PUT /api/settings/brand`가 `campus.name`을 고치는 것으로 충족한다. 제품 동작이 같으므로 경미한 변경으로 처리한다.
- 로고·색은 평문으로 저장한다. [DES-20](../../design.md#컴포넌트와-책임)은 **민감값만** 암호화하도록 규정하며 이 둘은 민감값이 아니다. 실제 시크릿(알리고 키 등)이 들어오는 시점에 암호화 계층이 필요하다.
- 브랜드 색은 `BrandIn`에서 `pattern`으로 hex를 강제한다. 이 값이 카드의 CSS 선언 안으로 들어가므로 형식을 막지 않으면 CSS 주입이 된다(TASK-45에서 렌더러 쪽에 넣은 방어와 같은 이유로, 입력 경계에서도 막는다).
- 자체 리뷰에서 고친 것: `SettingsPage`가 `useEffect`로 서버 값을 폼에 복사했는데, **응답이 늦게 오면 사용자가 입력 중이던 값을 덮어쓴다.** effect를 없애고 `edited ?? brand.data`로 바꿨다. 테스트가 이 순서 문제를 드러냈다.
- **타입 오류가 빌드를 깨뜨렸다.** 재개 지점에 적어 둔 "`npm test`와 `npm run build`를 함께 실행한다 — 타입 오류가 있는 테스트가 Docker 빌드를 깨뜨린 전례" 그대로였다. `mount()` 기본값에서 `brand_colour`가 `null`로 좁혀져 문자열을 넣을 수 없었다. 두 명령을 함께 돌려 잡았다.
- **시각 회귀 기준 이미지 수립**(TASK-45에서 미룬 항목): `tests/baseline/card.png`를 **컨테이너에서** 만들고 `test_report_visual.py`가 대조한다. 컨테이너 대조 결과 다른 픽셀 0. 글꼴이 호스트(Apple SD Gothic Neo)와 컨테이너(NanumGothic)에서 다르므로 호스트에서는 자동으로 건너뛴다. 갱신 명령은 테스트 머리말에 적었다.
- **미이행: 난이도 분석표 카드 템플릿(FR-30).** 이 카드가 담을 시험 분석 데이터가 아직 없다(TASK-29~36 미착수). 지금 만들면 내용 구조를 추측하게 되므로 디자인 언어만 확립해 두고 데이터가 생기는 TASK-36에서 같은 언어로 만든다.
- **후속 필요:** 시각 회귀 테스트는 컨테이너 글꼴과 `pytest`가 함께 필요한데 운영 이미지는 `--no-dev`다. 이번에는 컨테이너에 pytest를 일회성으로 넣어 통과를 확인했다. 정기 실행하려면 개발 의존성을 포함한 검증용 이미지가 필요하다.
- 검증: API 94건 + 시각 회귀 1건(호스트 스킵/컨테이너 통과), 웹 39건, `npm run build` 통과. AC-30은 시그니처 색 픽셀 대조로 확인(VER-29).

### 2026-09-24 — TASK-53 화면별 차등 모바일 대응 완료

- **검증 수단부터 만들어야 했다.** jsdom은 레이아웃을 계산하지 않아 vitest로는 가로 넘침을 잴 수 없다. 실제 브라우저로 재는 [`ops/verify/responsive.py`](../../../ops/verify/responsive.py)를 만들었고, 이것이 이 작업의 Red였다.
- 처음에는 배포된 테스트 운영 주소에 로그인해 쟀는데, 개발 DB의 원장 비밀번호가 `.env` 값과 달라(기존 계정이 있으면 비밀번호를 갱신하지 않는다) 개발 서버로는 로그인이 안 됐다. **API를 Playwright로 가로채 고정 응답을 주는 방식으로 바꿨다** — 백엔드도 자격 증명도 필요 없고 반복이 빠르다. 하네스가 실제 사이트와 같은 수치(17px·351px)를 재현해 신뢰할 수 있음을 확인했다.
- 착수 시점 실측(390px): 종합 대시보드 통과, **알림문자 17px 넘침**, **학생/반 관리 351px 넘침**, 학원 설정 통과.
- 고친 것: `PageHeader`(제목·필터 세로 쌓기), KPI 타일(`grid-cols-4` → 1/2/4열), 2단 본문(대시보드·알림문자, 1280px 이상에서만 2단), 일일 입력 메모 2열, 등록 폼(고정폭 한 줄 → 줄바꿈 + 데스크톱에서 고정폭 복귀). 표는 `Table`이 이미 `overflow-x-auto`를 가져 그대로 둔다.
- 결과: 390·768·1280px 세 폭에서 조회·발송 화면 4종 모두 넘침 0. 일일 입력은 데스크톱 전제를 지켰다(NFR-13의 키보드 이동과 충돌하지 않기 위해).
- **기존 웹 테스트 39건을 한 줄도 고치지 않았다.** [DCR-005](./DCR-005-모바일-지원-범위.md)가 "반응형 분기는 레이아웃 클래스만 바꾸고 역할·레이블을 건드리지 않는다"고 규정한 대로다.
- **"넘치지 않음"이 "쓸 만함"은 아니다.** 착수 전 대시보드는 넘침 0이었지만 사용자 스크린샷에서 KPI 타일이 눌려 `0 / 8명`이 세 줄로 접혔다. 측정만 믿지 않고 390px 스크린샷을 찍어 눈으로 확인했고, 표의 학생 이름이 중간에 끊기는 것(`학생` / `01`)도 그때 발견해 `whitespace-nowrap`으로 고쳤다.
- 검증 도구를 CI에 넣지 않았다. 웹 빌드 산출물과 Chromium이 함께 필요해 단위 테스트 체계와 결합도가 높다. 웹 레이아웃 변경 후 수동 실행하도록 스크립트 머리말과 계획에 적었다.
- 검증: VER-35 통과(3개 폭), 웹 39건 무수정 통과, `npm run build` 통과. 번들 CSS 19.47 → 19.98 kB.

### 2026-09-24 — TASK-50 학생 수정·퇴원 화면 완료

- 선행 테스트(Red) 2건을 먼저 넣었다: ① 퇴원 학생은 기본 목록에 없고 `퇴원 포함`을 누르면 보인다 ② 행의 `수정`으로 상태를 `퇴원`으로 저장하면 `PATCH /api/students/1`이 전체 필드와 함께 나가고 그 행이 목록에서 사라진다. 둘 다 "`퇴원 포함`·`수정` 버튼이 없다"로 의도대로 실패한 뒤 구현으로 통과시켰다.
- **API는 손대지 않았다.** `PATCH /students/{id}`가 이미 `status`(`enrolled`·`paused`·`withdrawn`)를 받고, 대시보드 KPI도 이미 `status == "enrolled"`만 센다([`stats.py:115`](../../../apps/api/src/mathdesk/stats.py)). 빠져 있던 것은 웹의 호출부뿐이었다(`api.ts`에 PATCH 0건).
- **퇴원 필터는 화면에서 건다.** 서버의 `GET /students?status=`는 한 상태로만 좁힐 수 있어 "퇴원 제외"를 표현하지 못한다. 전 캠퍼스 학생이 수십 명 규모라 목록을 받아 화면에서 거르는 편이 계약 변경보다 싸다. 규모가 커지면 서버 쪽 제외 파라미터가 필요하다.
- **연락처를 폼에 넣은 이유는 데이터 손실이다.** `PATCH`가 `StudentIn` 전체를 받는 전치환이라 보내지 않은 필드는 `null`이 된다. 수정 폼이 연락처를 다루지 않으면 상태만 바꿔도 연락처가 지워진다. 같은 필드 목록(`FIELDS`)을 등록 폼도 쓰므로 등록에도 연락처가 함께 생겼다 — FR-05가 요구하는 항목이라 축소하지 않았다.
- 상태 표기를 화면에서 `재원`·`휴원`·`퇴원`으로 바꿨다. 그전에는 `enrolled`가 그대로 보였다(FR-05의 상태 이름과 불일치).
- 미사용이던 `components/ui/dialog.tsx`를 수정 대화상자에서 처음 썼다. 제거 후보에서 빠진다.
- 검증: 웹 41건 통과(기존 39건 무수정 + 신규 2건), `npm run build` 통과, API 95건 통과(1 skip, 기존과 동일), VER-35(390·768·1280px) 통과. 표에 열이 하나 늘고 목록 상단에 토글 줄이 생겨 반응형을 다시 쟀다.
- API 특성화 테스트 1건을 추가했다([`test_masterdata.py`](../../../apps/api/tests/test_masterdata.py)): 퇴원 처리 후에도 그 학생의 과거 일일 기록(과제 등급 `A`)이 그대로 조회된다. VER-34의 학생 부분 중 "과거 기록 보존"은 서버 동작이라 화면 테스트로는 못 덮는다. 기존 동작을 확인한 것이므로 Red 없이 통과했다.
- 남은 것: 화면의 육안 확인 미수행. 교사 계정에도 `수정` 버튼이 보이고 서버가 403으로 막는다 — 등록 폼과 같은 기존 방식이라 그대로 뒀다(역할별 화면 가림은 이 작업 범위 밖).

### 2026-09-24 — TASK-51 반 수정·활성 여부 완료

- 계획대로 **API부터** 갔다. 선행 테스트(Red)는 "`is_active: false`로 PATCH하면 `GET /classes` 기본 목록에서 빠지고 대시보드의 활성 반 수가 0이 되며 `?include_inactive=true`로는 보인다"였고, `assert True is False`(PATCH가 `is_active`를 무시)로 의도대로 실패했다.
- `ClassIn.is_active`를 추가하고 `update_class`가 이를 반영한다. `create_class`도 함께 반영한다 — 스키마에 있는 필드를 조용히 버리는 쪽이 더 나쁘다.
- **`GET /classes`의 기본 응답을 활성 반으로 좁혔다**(`?include_inactive=true`로 전부). 학생은 화면에서 걸렀지만 반은 서버에서 거른다. 반 목록은 반 관리 화면만 쓰는 게 아니라 대시보드·일일 입력·알림문자의 **반 선택 목록**이기도 해서, 서버에서 한 번 거르면 세 화면이 자동으로 맞는다. `status`와 달리 `is_active`는 불리언이라 기본 제외를 파라미터로 표현할 수 있다는 점도 다르다. [TASK-51의 검증 방법](../../plan.md#task-51-반-수정활성-여부-api-보완-포함)이 이 동작을 명시하고 있어 계획 범위 안이다.
- **과거 기록은 그대로 열린다.** 필터를 `list_classes`에만 넣고 `_visible_classes`/`_visible_class`는 건드리지 않았다. 여기에 넣었으면 비활성 반의 지난 일일 기록과 대시보드가 403이 됐을 것이다. API 테스트가 비활성화 후 `GET /daily` 200을 함께 검사한다.
- **react-query 함정 하나.** `queryFn: fetchClasses`처럼 함수를 그대로 넘기면 첫 인자로 쿼리 컨텍스트 객체가 들어온다. `fetchClasses(includeInactive = false)`로 바꾼 순간 그 객체가 `true`로 취급돼 세 화면이 비활성 반까지 받게 된다. 대시보드·일일 입력·알림문자의 호출부를 `() => fetchClasses()`로 바꿨다. 테스트가 아니라 시그니처를 바꾸며 호출부를 훑다가 발견했다.
- 화면: 행별 `수정` 대화상자(반 이름·학년·활성 여부)와 `비활성 포함` 토글. 비활성 행에는 `(비활성)` 표시를 붙인다. 목록 위 문구는 토글 상태에 따라 `활성 N개 반` / `총 N개 반`으로 바뀐다 — 전에는 전부 보여주면서 `활성 N개 반`이라고 적고 있었다.
- **`PATCH /classes`는 시간표를 전치환한다.** 보내지 않으면 `class_schedule` 행이 지워진다. 수정 대화상자가 `teacher_id`와 `schedules`를 원본 그대로 실어 보내게 했고, 웹 테스트가 PATCH 본문 전체를 `toEqual`로 검사해 이를 고정한다. 대화상자에는 시간표를 읽기 전용으로 보여준다(시간표 편집 UI는 이 작업 범위 밖).
- 검증: API 96건 통과(1 skip), 웹 43건 통과(기존 41건 무수정 + 신규 2건), `npm run build` 통과, VER-35(390·768·1280px) 통과.

### 2026-09-24 — 기본 날짜가 UTC였다 (경량 경로 버그 수정)

- 대시보드·일일 입력·알림문자가 각자 가진 `today()`가 `new Date().toISOString().slice(0, 10)`이었다. UTC 날짜라 **KST 오전 0~9시에는 어제가 기본 선택된다.** 이 작업을 하던 시각(9/24 00:30 KST)에 앱은 9/23을 기본값으로 쓰고 있었다.
- TASK-52의 해제가 이 값을 종료일로 쓰기 때문에 먼저 고쳤다. 잘못된 날짜로 기간을 끊으면 학생이 오늘 명단에서 사라진다.
- 세 벌을 [`src/lib/date.ts`](../../../apps/web/src/lib/date.ts) 한 곳으로 모으고 로컬 달력 기준으로 바꿨다. 고정 시각(`2026-09-23T15:30Z`)에서 로컬 날짜와 일치하는지 검사하는 테스트를 붙였고, 기존 구현이 그 단언에서 `09-23` 대 `09-24`로 실패하는 것을 확인한 뒤 고쳤다.
- 한계: 머신 시간대가 UTC면 이 테스트는 두 구현 모두 통과한다(개발·검증 머신은 `Asia/Seoul`).

### 2026-09-24 — TASK-52 수강 배정·해제 화면 완료 (TASK-49 분해 완료)

- **해제를 `DELETE`로 하지 않았다.** FR-08이 배정 기간 이력 보존을 요구하고, [`daily.py`의 `_enrolled_students`](../../../apps/api/src/mathdesk/daily.py)가 `start_date`/`end_date` 범위로 그날의 명단을 재현한다. 행을 지우면 과거 수업일의 소속 반이 사라진다. `PATCH /classes/{id}/enrollments/{id}`를 신설해 종료일을 넣는 방식으로 했고, 기존 `DELETE`는 오등록 취소 전용이라고 docstring에 못박았다.
- 선행 테스트(Red, 405로 실패): 9/17로 종료하면 9/18 명단·일일 기록에서 빠지고 **9/11 일일 기록에는 그대로 남는다**. 이것이 FR-08의 "과거 수업일의 소속 반 재현"이다. 종료일이 시작일보다 빠르면 422로 거절한다(그 배정은 어느 날짜에도 안 잡혀 조용히 사라진다).
- `delete_enrollment`와 조회 로직이 같아 `_enrollment()` 헬퍼로 합쳤다.
- **종료일이 오늘이면 오늘 명단에는 아직 남는다.** `end_date >= on`이라 그렇고, 오늘 수업의 출결이 이미 잡혀 있을 수 있으므로 이게 맞는 동작이다. 문제는 화면이었다 — 해제를 눌러도 아무 변화가 없어 보인다. 명단 행이 `<종료일> 종료`를 표시하고 해제 버튼을 감추게 했다. **처음 쓴 웹 테스트 스텁이 해제 후 빈 명단을 돌려주고 있었다**(서버 동작과 다름). 스텁을 실제 규칙대로 고치고 종료 표시를 검사하도록 바꿨다.
- 화면: 반 행의 `명단` 대화상자. 배정은 오늘부터, 해제는 오늘까지. 학생 선택 목록에서 이미 배정된 학생과 퇴원 학생을 뺀다. 배정 이력에 이름이 필요해 학생 목록과 조인한다(`GET /enrollments`는 `student_id`만 준다).
- 검증: API 98건 통과(1 skip), 웹 46건 통과(기존 44건 무수정 + 신규 2건), `npm run build` 통과, VER-35(390·768·1280px) 통과.
- 이로써 [TASK-49](../../plan.md#task-49-마스터-데이터-수정-기능-보완)의 분해 3건이 모두 끝났다. VER-34의 세 조건(퇴원 학생 목록 제외·과거 보존, 비활성 반 활성 수 제외, 수강 해제 후 과거 재현)이 자동 테스트로 덮였다.

### 2026-09-24 — TASK-25 통계 집계 API와 엑셀 내보내기 완료

- 선행 테스트 3건을 먼저 썼다(AC-19·AC-20을 통합 테스트로 전환): 3주치 기록을 넣고 ① 학생 8주 시계열의 값과 같은 주 반 평균 ② 반 통계의 학생 행·점수 분포·등급 분포·비교 기간 ③ 내보낸 xlsx를 파싱해 화면 행과 같은지. `KeyError: 'student'`·`KeyError: 'period'`·`ModuleNotFoundError: openpyxl`로 실패시킨 뒤 구현했다.
- **기대값을 직접 계산해 검증했다.** 처음 쓴 기대값(기간 평균 81.0, 분포 4칸)이 틀렸다 — 점수를 잘못 골랐다. 날짜의 요일과 주 시작(월요일), 실제 점수 집합을 다시 계산해 77.0과 3칸으로 고쳤다. 테스트가 먼저 있으니 구현이 아니라 기대값이 틀렸다는 것이 드러났다.
- 엔드포인트는 설계의 REST 계약 그대로다: `GET /stats/students/{id}`, `GET /stats/classes/{id}`, `GET /stats/export`. [DES-06](../../design.md#컴포넌트와-책임)대로 저장 집계 테이블 없이 SQL 집계로 계산하고, 대시보드가 쓰던 `_completion_rate`·`_week_bounds`·`ATTENDING`·`ScopedRepository`를 그대로 재사용했다.
- **새 의존성 `openpyxl` 1건.** xlsx는 표준 라이브러리로 만들 수 없고(zip+XML을 손으로 쓰는 편이 더 길고 위험하다) 저장소에 다른 엑셀 경로가 없다. 되돌릴 수 있는 내부 선택이라 ADR을 만들지 않았다. `uv.lock`이 갱신되어 테스트 운영 이미지(`uv sync --frozen`)도 함께 받는다.
- **권한 구멍을 자체 리뷰에서 잡았다.** 학생 이력 조회가 `ScopedRepository`(캠퍼스 필터)만 거쳐서, 담당 반이 없는 강사도 남의 반 학생 이력을 200으로 받았다. [설계의 권한 표](../../design.md#권한)는 통계를 "원장 캠퍼스 전체 / 강사 담당 반 한정"으로 규정한다. 재현 테스트를 먼저 만들고(403 기대, 200 관측) `_current_class`에 강사 조건을 넣어 403으로 막았다 — 이름조차 돌려주지 않는다.
- 점수 분포는 10점 구간이며 90~100을 한 칸으로 묶었다. 만점이 1점짜리 칸으로 떨어지지 않게 하기 위함이다.
- 검증: API 102건 통과(1 skip). AC-19·AC-20은 **API 절반**만 닫혔고 화면 표시는 TASK-26이 닫는다.

### 2026-09-24 — TASK-26 통계 화면 완료 (TASK-24 분해 완료)

- 계획이 지정한 선행 테스트(표본 없음 → 빈 상태)와 완료 조건(8주 추이 표시), 그리고 엑셀 링크 3건을 먼저 썼다. 모듈이 없어 import 해석 실패로 Red를 확인했다.
- **`npm test`는 통과했는데 `npm run build`가 막았다.** 테스트 픽스처의 `test.average: null`이 추론된 `number`와 안 맞았다. 인계에 적힌 "두 명령을 함께 돌린다"가 세 번째로 값을 했다 — 픽스처에 `PeriodStats`·`StudentHistory` 타입을 달아 고쳤다.
- **차트 계열색을 브랜드색으로 쓰지 않았다.** 브랜드는 테마·학원별로 바뀌는데(블루·그린·핑크 테마와 FR-40 학원 시그니처 색) 계열 구분은 어느 테마에서나 같은 만큼 벌어져 있어야 한다. 상태색(success·warning·danger)은 출결·경고에 의미가 예약되어 있어 쓸 수 없다. `--md-color-chart-1`(파랑)·`--md-color-chart-2`(청록)를 토큰에 추가했고 `tokens.test.ts`의 필수 목록에 먼저 넣어 Red를 만들었다(5개 팔레트가 같은 색 토큰 집합을 가져야 한다는 기존 규칙이 그대로 강제된다).
- **색 선택을 눈으로 하지 않았다.** 색각 이상·정상 시각 분리와 표면 대비를 계산기로 돌려 골랐다. 첫 후보(브랜드 파랑 + 회색)는 정상 시각 분리 14.7로 기준 미달이었고, 다크에서는 라이트 값을 그대로 쓰면 두 색이 붙어 보여(분리 13.8) **다크용 단계값을 따로 잡았다**(밝기 폭을 벌린 0.55/0.66). 최종은 라이트 16.8·다크 20.4로 통과.
- **번들이 413→819 kB로 두 배가 됐다.** Recharts는 [ADR-010](./ADR-010-웹-UI-디자인-시스템.md)이 정한 라이브러리이지만 주 번들에 있을 이유는 없다. `/stats`만 지연 로딩으로 분리해 다른 화면의 첫 로딩을 원래대로 되돌렸다(주 414 kB + 통계 405 kB).
- **새 화면을 반응형 검증 대상에 넣었다.** 첫 측정에서 390px 28px 넘침. 필터 줄을 유연하게 바꿔도 그대로여서 넘치는 요소를 브라우저에서 직접 찾았더니 그리드 칸(Card)이 394px였다 — 그리드 칸의 기본 `min-width: auto`가 min-content를 따르는데 차트가 자기 폭을 고정하면 칸이 뷰포트보다 넓어진다. `min-w-0`으로 해결.
- **렌더한 결과를 눈으로 봤다.** 1280px 라이트·다크 스크린샷에서 선 끝에 점 두 개가 선과 떨어져 남아 있었다 — 마운트 애니메이션 중간 상태였다. 업무 도구에 애니메이션이 필요 없어 껐다. 비율 열(과제 완수율·출결률)이 점수 열과 구분되지 않아 `%`를 붙였다.
- 차트마다 같은 값을 담은 표를 함께 뒀다. 값이 색에만 실리지 않고, jsdom이 레이아웃을 계산하지 않아 차트 SVG를 테스트할 수 없는 문제도 이 표가 해결한다.
- 검증: 웹 49건 통과(기존 46건 무수정 + 신규 3건), API 102건 통과, `npm run build` 통과, VER-35 통과(390·768·1280px, 성적 통계 포함). 이로써 **AC-19·AC-20이 API와 화면 양쪽에서 닫혔다.**

### 2026-09-24 — TASK-28 공통 기반(Storage·업로드·TaskRunner) 완료

- 계획이 지정한 선행 테스트("작업 상태가 DB에 저장되고 재기동 후 `queued`부터 재개")를 포함해 9건을 먼저 썼다. 모듈·모델이 없어 import 실패로 Red를 확인했다.
- **재기동 재개를 어떻게 흉내 낼지가 이 작업의 핵심이었다.** 실제 프로세스를 죽일 수 없으므로 "`running`으로 끊긴 행"을 만들고 기동 경로(`TaskRunner.resume()`)를 호출한다. `resume()`은 `running`을 전부 `queued`로 되돌린 뒤 대기열을 비운다. 이것이 [RISK-09](../../design.md#위험)가 정한 완화책 그대로다.
- **실행기를 테스트 가능하게 쪼갰다.** `run_pending()`은 대기열을 끝까지 실행하고 건수를 돌려주는 평범한 awaitable이다. 기동 시에는 `asyncio.create_task`로 배경에 띄우고, 테스트는 직접 await한다. 테스트에서 sleep으로 기다리지 않아도 된다.
- **`background_task` 테이블은 [설계의 데이터 모델 목록](../../design.md#데이터-모델)에 없다.** 그러나 RISK-09의 완화책과 이 작업의 검증 방법이 "작업 상태를 DB에 저장"을 명시하고 REST 계약에 `GET /tasks/{task_id}`가 있다. 목록이 열거하지 않았을 뿐 새로운 제품 결정이 아니라고 보고 내부 구현으로 추가했다 — `user_session`과 같은 처리이며 아래 "설계와 달라진 점"에 남겼다.
- **업로드는 신뢰 경계다.** 최소화하지 않은 것 셋: ① 저장 키를 서버가 정한다(`{campus}/{kind}/{sha256}{확장자}`) — 업로드 파일명을 경로에 쓰면 `../`로 루트를 벗어나거나 서로 덮어쓴다. ② `LocalStorage`가 루트 이탈 경로를 `ValueError`로 막는다(전용 테스트 있음). ③ 크기 제한을 **읽기 전에** `upload.size`로 먼저 본다. 처음엔 다 읽고 나서 `len(data)`로 쟀는데, 그러면 큰 파일이 이미 메모리에 올라온 뒤라 제한의 의미가 없다.
- `signed_url`(DES-10)은 Phase A에서 앱 경로 `/api/files/{id}`를 준다. 같은 오리진에서 세션으로 인가하므로 서명 토큰이 필요 없고, 앱 밖에서 직접 받아 가는 Phase B에서 실제 서명 URL이 된다. 지금 토큰 machinery를 만들면 쓰는 곳 없이 유지만 해야 한다.
- **운영 구멍 하나를 자체 리뷰에서 막았다.** 업로드 파일은 DB가 아니라 파일시스템에 있는데 compose에 볼륨이 없어 재배포 때 사라진다. 개발·테스트 운영 양쪽에 `files` 볼륨과 `MATHDESK_STORAGE_ROOT`를 넣었다.
- 없는 `task_id` 조회가 404가 아니라 403이다. 저장소 규약(`ScopedRepository`)이 없는 id와 남의 캠퍼스 id를 구분해 알려주지 않기 때문이다. 처음 쓴 테스트의 기대값(404)을 규약에 맞춰 고쳤다.
- 새 의존성 1건: `python-multipart`(FastAPI 파일 업로드 필수).
- 검증: API 111건 통과(1 skip). 마이그레이션 왕복 테스트 포함. 개발 DB에 `980c6aafb97c` 적용, 개발 API 컨테이너 재빌드 후 `/api/health` 확인.
- 남은 위험: 프로세스 안에서 실행하므로 종료 시점에 진행 중이던 작업은 다음 기동에서 **처음부터** 다시 돈다. 핸들러는 멱등이어야 한다. TASK-31·TASK-34에서 핸들러를 만들 때 지킬 것.

### 2026-09-24 — TASK-30 DocumentIngest 4포맷 정규화 완료 (실파일 미확보)

- **사용자가 실제 시험지 파일이 없다고 확인했다(2026-09-24).** 계획의 완료 조건이 "픽스처 미확보 포맷은 미검증으로 명시"이므로 그대로 따랐다. 검증 범위는 아래와 같고 테스트 파일 머리말에도 같은 내용을 적었다.
  - `.pdf` **실물 검증**: Chromium 인쇄로 만든 텍스트 레이어 PDF와 Pillow로 만든 이미지 PDF 2종. 진짜 PDF라 이 경로는 실제로 동작함이 확인된다.
  - `.hwpx` **미검증**: 공개 규격(OWPML)대로 손으로 만든 최소 zip으로만 검사했다. 규격 해석이 틀렸을 가능성이 남는다.
  - `.hwp` **미검증**: `olefile`이 OLE 파일 생성을 지원하지 않아 컨테이너 픽스처를 만들 수 없다. FileHeader 속성 비트 해석만 단위로 검사했고, 암호 파일의 실제 안내 경로는 확인하지 못했다.
- **PDF 텍스트가 글자 단위로 쪼개져 나왔다.** PDF의 텍스트 개체는 글꼴·자간이 바뀔 때마다 끊기고 한글은 글자 하나가 개체 하나가 되기도 한다. 그대로 두면 블록 66개가 나온다("2026", "학", "년", "도"…). 세로로 겹치는 조각을 한 줄로 합쳐 블록 4개로 만들었다.
- **처음엔 윗변 좌표로 줄을 묶었는데 문장 끝 마침표가 제 줄에서 떨어져 나갔다**(마침표의 글자 상자가 낮다). 겹침 비율로 바꿔 해결했고 테스트가 이 경우를 고정한다 — 떨어진 마침표는 뒤 단계에서 빈 문항 조각이 된다.
- **`.hwp` 본문 추출은 공개 규격대로 썼지만 검증할 방법이 없다.** 조용히 빈 문서를 돌려주면 뒤에서 문항 0개로 흘러가므로, 아무 텍스트도 못 읽으면 사유와 대안(PDF 저장)을 알리며 실패하게 했다. [RISK-02](../../requirements.md#위험)의 완화책(PDF 변환·우선 안내)과 같은 방향이다.
- **라이브러리 선택에서 AGPL을 피했다.** PyMuPDF 하나면 텍스트·좌표·래스터화·암호 감지가 전부 되지만 AGPL이다. 이 제품이 나중에 외부에 서비스되면 §13(네트워크 사용) 의무가 생긴다. 허용적 라이선스인 `pypdfium2`(BSD-3/Apache-2.0)로 같은 범위를 덮고 `.hwp`는 `olefile`(BSD)을 썼다.
- 정규화는 라이브러리까지다. 업로드→정규화 연결과 AC-21의 "업로드하면" 부분은 [TASK-31](../../plan.md#task-31-문항-분할llmadapter분석)의 분석 작업에서 닫힌다.
- 검증: API 118건 통과(1 skip, 신규 7건). 픽스처 3개를 `tests/fixtures/`에 넣었다.

### 2026-09-24 — TASK-31 문항 분할·LlmAdapter·분석 완료

- 선행 테스트 18건을 먼저 썼다(모듈이 없어 import 실패로 Red). AC-22는 30문항 합성 PDF(`tests/fixtures/exam-30.pdf`, Chromium 인쇄)를 업로드 → 시험 등록 → 분석 작업 → 초안 조회까지 API로 돌린다. AC-23은 설정만 바꿔 구현체가 바뀌는지, AC-27은 발송 경로에서 세 어댑터의 `analyze`가 한 번도 불리지 않는지 검사한다.
- **구현체 3종이 같은 계약 테스트를 공유한다.** Anthropic은 SDK에 `httpx2.MockTransport`를, OpenAI 호환은 `httpx.MockTransport`를 끼워 외부로 나가지 않는다. 가짜 전송 계층이 요청 본문도 검사한다 — 구조화 출력(`output_config.format`), 시스템 블록의 `cache_control`, 폴백 파라미터가 실제로 실려 나가는지.
- **화이트리스트를 구조로 강제했다.** 계약이 받는 `QuestionInput`의 필드가 문항 번호·텍스트·이미지 셋뿐이고, 분석기의 `_payload()` 한 곳에서만 만든다. 테스트가 필드 집합을 고정한다. 공급자를 바꿔도 이 경계는 움직이지 않는다(ADR-009 결정 4).
- **거절(refusal)이면 본문을 읽지 않는다.** 가짜 응답이 거절과 함께 JSON이 아닌 본문을 주는데, 파싱을 시도하면 예외가 나므로 이 테스트가 "읽지 않음"을 증명한다.
- **자격 증명 부재는 첫 호출에서 알린다.** 클라이언트를 첫 호출 때 만들고, 401은 "Anthropic 자격 증명이 없거나 올바르지 않습니다"로 바꾼다. 키가 없어도 서버는 기동한다(개발 컨테이너로 확인).
- **계획 밖 추가 1건 — 서버 측 거절 폴백.** Anthropic 호출에 `fallbacks: "default"`(beta `server-side-fallback-2026-07-01`)를 켰다. 안전 분류기가 거절하면 서버가 거절 범주에 맞는 모델로 같은 요청을 다시 돌린다. 그 모델까지 거절해야 설계대로 문항 단위 실패 경로를 탄다. 실제로 응답한 모델을 `llm_call_log.model`에 남기므로 비용 재구성(NFR-15)이 깨지지 않는다. ADR-009의 거절 처리를 바꾸지 않고 앞단에 한 겹을 더한 것이라 DCR로 보지 않았지만, 사용자가 원하지 않으면 두 줄로 끈다.
- **재시도·상한·기록.** 문항 단위로 2회 재시도(오류와 거절 모두)하고 끝내 실패한 문항만 미분석·`확인 필요`로 남긴다. 실패한 호출도 `llm_call_log`에 남긴다(비용이 든다). 토큰 상한(입력 200,000·출력 30,000)을 넘으면 즉시 멈추고 사용량·비용을 사유에 담아 작업을 실패시키되, 이미 분석한 문항은 저장한다 — 쓴 비용의 결과를 버리지 않는다.
- **핸들러를 멱등으로 만들었다(TASK-28의 제약).** 초안을 통째로 지우고 다시 쓰므로 재기동으로 작업이 처음부터 돌아도 문항이 중복되지 않는다. 테스트가 같은 시험을 두 번 분석한다. 확정된 시험은 다시 분석하지 못하게(409) 막아 사용자가 고친 내용이 덮이지 않게 했다.
- 분할은 문항 번호가 1씩 늘 때만 새 문항으로 본다. 본문 속 "3." 같은 줄을 문항 시작으로 오인하지 않기 위해서다. 텍스트로 문항을 못 찾은 문서(스캔본)는 페이지 하나를 문항 하나로 보고 이미지를 보내며 항상 `확인 필요`로 둔다.
- **프롬프트 캐싱은 켰지만 지금은 걸리지 않을 가능성이 높다.** 분류 체계 프롬프트가 수백 토큰이라 모델별 최소 캐시 길이보다 짧다. 짧으면 조용히 캐시되지 않을 뿐 오류는 없다. 실측(`cache_read_input_tokens`)은 [TASK-43](../../plan.md#task-43-claude-실호출-검증)에서 한다 — 분류 체계를 늘리려고 프롬프트를 부풀리지는 않았다.
- 새 의존성: `anthropic` 1.8.0. 개발 API 컨테이너를 재빌드해 새 의존성 import와 `/api/health`를 확인했다.
- 검증: API 137건 통과(1 skip, 신규 19건). Anthropic 실호출은 미수행(이 작업의 완료 조건이 아님).

### 2026-09-24 — TASK-32 시험 등록·문항 확인 화면 완료 (M6 완료)

- 선행 테스트: API 8건(정답표 2벌 저장, 길이·범위 검증, 목록의 확인 필요 수, 난이도 집계, 문항 수정 시 플래그 해제, 확인 필요가 남으면 확정 409, 카드 PNG, 강사 읽기만)과 화면 3건(계획이 지정한 "저신뢰 문항에 `확인 필요`가 표시되고 확정 시 사라진다", 정답표 입력, 이미지 저장 링크). 전부 모듈·경로가 없어 Red로 시작했다.
- **확인의 뜻을 정했다.** FR-29는 "수정·확정"과 "확인 필요 표시"만 말한다. 사용자가 손댄 문항은 확인된 것으로 보고 플래그를 끈다. 고칠 것이 없으면 번호만 보내 초안 그대로 확인한다(행의 [확인] 버튼). 이 해석은 FR-29 안에서의 화면 동작이라 DCR로 보지 않았다.
- **확정 조건:** `확인 필요`가 하나라도 남으면 시험을 확정할 수 없다(409, 남은 개수를 사유에 담는다). 확정 뒤에는 재분석이 막혀 있으므로(TASK-31) 사용자가 고친 값이 초안으로 덮이지 않는다. [확정 해제]로 다시 열 수 있다.
- **정답표 검증은 서버가 한다.** 길이가 문항 수와 다르면 채점(TASK-37)에서 번호가 어긋나므로 422. 값은 0~999(객관식 1~5와 단답형 세 자리를 함께 수용). 입력은 칸 30개 대신 "3 5 1 …" 한 줄로 받아 화면에서 숫자 목록으로 바꾼다.
- **업로드만 `fetch`를 직접 쓴다.** 공용 `request()`가 본문이 있으면 JSON Content-Type을 붙이는데, multipart에 그걸 붙이면 경계가 깨진다.
- **렌더 중 상태 변경을 없앴다.** 분석 완료를 감지해 목록을 갱신하는 코드를 처음엔 렌더 본문에 두었다가 `useEffect`로 옮겼다(React가 부모 상태를 렌더 중에 바꾸는 것을 경고한다).
- 난이도 분석표 카드는 [DES-08 상세](../../design.md#des-08-상세)대로 리포트 카드와 같은 렌더러·토큰을 쓰고 템플릿만 다르다. `ReportRenderer.render_html()`을 공용으로 꺼냈다. 학원 시그니처 색을 윗선과 머리글에 쓴다. 표본 카드를 렌더해 눈으로 확인했다.
- 반응형 검증에 시험지 분석 화면을 추가했고 390·768·1280px 모두 통과. 1280px 스크린샷으로 화면 ④ 상단·난이도 분석표·문항 표 구성이 재현됨을 확인했다.
- 검증: API 145건(1 skip), 웹 52건(기존 49건 무수정 + 신규 3건), `npm run build`, VER-35 통과. 이로써 **TASK-29(M6 시험지 분석)의 분해 3건이 모두 끝났다.** AC-21은 `.pdf` 경로만 실물로, AC-22·23은 테스트 모드로 닫혔다.
- 남은 것: 파일 입력이 기본 브라우저 모양이다(기능 문제 없음). 실제 LLM 분석 품질은 TASK-43 전까지 미확인.

### 2026-09-24 — TASK-34 OmrReader 제품 이식 (M7 착수)

- 선행 테스트: [`test_omr.py`](../../../apps/api/tests/test_omr.py) 8건 — AC-24 합성 왜곡 판독, 임계값 설정 반영, 모서리 마크 없는 페이지의 정합 오류, 모르는 템플릿 거절, 업로드 → 페이지 분리 → `omr_scan` 저장(AC-27 포함), 재실행 멱등, FR-32 한도(30쪽 422·20MB 413·형식 415), 강사 403. 모듈이 없어 수집 단계에서 Red로 시작했다. 프로토타입의 합성 답안지 생성은 [`omr_synthetic.py`](../../../apps/api/tests/omr_synthetic.py)로 옮겼다. 빈 양식은 저장소의 [`assets/omr/…-300dpi.png`](../../../assets/omr/)다(프로토타입이 찾던 `omr300.png`와 같은 파일).
- **이식하면서 바꾼 판정** — 모두 FR-33 플래그 4종 안에 있다.
  - 복수마킹 문항의 답은 `None`이다(프로토타입은 마킹 목록을 넣었다). 답의 타입이 하나로 고정되고, 검수자는 원본 크롭을 본다.
  - 수험번호에서 저신뢰 자리도 플래그를 단다. 프로토타입은 이를 흘렸다. NFR-16은 불확실하면 플래그로 분류하라고 한다.
  - 문형은 홀·짝이 둘 다 칠해지면 `multi`, 둘 다 비면 `blank`.
  - 단답형 백·십의 자리 무마킹은 정상이다. 한 필드에 판정이 겹치면 `multi` > `blank` > `low_confidence` 하나만 남긴다.
  - 플래그 모양은 `[{"field": "3", "code": "multi"}]`이다. TASK-35가 필드 단위로 검수 화면을 그릴 수 있게 필드를 함께 둔다.
- **정합 실패 페이지(설계 OMR 흐름 6):** `omr_scan_status`에 실패 상태가 없다. 새 상태를 만드는 대신 그 페이지를 `read_payload={"error": …}`, `flags=[{"field": "sheet", "code": "low_confidence"}]`로 남겼다. 플래그가 있으니 TASK-35의 `needs_review` 전이로 자연히 검수에 들어가고, 다른 페이지는 계속 처리한다. 데이터 모델을 바꾸지 않는 표현 선택이라 경미한 변경으로 봤다.
- **성능:** 프로토타입은 버블마다 캔버스 크기 마스크를 만들었다(437 × 870만 화소). 버블 주변만 잘라 평균을 내도록 바꿨다. 판독은 `asyncio.to_thread`로 돌려 이벤트 루프를 붙잡지 않는다.
- **신뢰 경계:** PDF 쪽 크기는 올린 사람이 정하므로 렌더 긴 변을 5000px로 제한했다(200in 쪽을 300dpi로 그리면 약 14GB). 이 테스트는 Red를 돌리지 않았다 — 제한 없는 코드에서는 실제로 그 메모리를 잡으려 한다. 템플릿은 요청 값으로 경로를 만들지 않고 제품에 든 파일 중에서만 고른다.
- **`save_upload` 확장:** `max_bytes`와 저장 전 검사 훅 `validate`를 더했다. 처음에 기본값을 `MAX_UPLOAD_BYTES`로 묶었더니 모듈 상수를 바꾸는 기존 테스트(`test_tasks.py::test_upload_rejects_a_file_over_the_limit`)가 깨졌다. 기본값을 호출 시점에 읽도록 코드를 고쳤다(테스트는 그대로).
- **의존성:** `opencv-python-headless`·`numpy`를 추가했다(ADR-006이 OpenCV 판독을 정했다). API 이미지가 약 145MB 커졌다(cv2 38MB + 동반 라이브러리 49MB + numpy 57MB). 이미지 1.74GB.
- 검증:
  - VER-17(AC-24): `test_distorted_sheet_reads_every_field_and_flags_the_deliberate_errors` — 30문항·수험번호·문형 일치, 3번 `multi`·22번 `blank`만 플래그. 성공.
  - VER-22(NFR-03): [`scripts/measure_omr.py`](../../../apps/api/scripts/measure_omr.py) — 서로 다른 합성 답안지 30장 PDF(14.4MB): 호스트(Apple M4) **2.0초**, API 컨테이너 2.1초, 불일치 0건(기준 300초). 성공. DB 기록 시간은 제외다.
  - AC-27(OMR 경로): `test_pdf_pages_are_read_into_scans_and_a_bad_page_does_not_stop_the_rest` — HTTP 차단 + LLM 어댑터 3종 스파이, 호출 0. 발송 경로(TASK-19)와 합쳐 AC-27의 두 경로가 모두 닫혔다.
  - API 154건 통과(1 skip, 기존). 웹은 바꾸지 않았다. `docker compose build api` 후 컨테이너에서 `cv2 5.0.0`·템플릿 로드 확인.
- **미검증:** 실제 학생 스캔본([Q-08](../../requirements.md#가정과-미해결-질문)). 임계값(`abs_th=70`, `rel=0.5`, `margin=25`)은 합성 기준값이며 `MATHDESK_OMR_*` 환경변수로 보정한다. 현장 정확도(NFR-16)는 보증하지 못한다.
- 남은 것: 테스트용 가짜 `OmrReader`는 아직 없다(NFR-12). 쓰는 곳이 생기는 TASK-35에서 필요하면 만든다. 이미지 업로드(`.png`·`.jpg`)는 해상도 상한 없이 디코딩한다 — 원장만 올릴 수 있고 20MB 제한이 있지만 압축 폭탄 이미지는 막지 못한다.

### 2026-09-24 — 사용자 결정 3건 확정과 테스트 운영 재배포

- **결정 확정(사용자, 2026-09-24):**
  1. 서버 측 거절 폴백(`fallbacks: "default"`, TASK-31) — **유지**.
  2. 정합 실패 OMR 페이지 표현(`read_payload.error` + `sheet` 필드 `low_confidence` 플래그, TASK-34) — **유지**. 상태 추가(DCR) 없음.
  3. OMR 실스캔 미확보(Q-08) — **합성 검증으로 유지**, 실물 경로는 미검증으로 남긴다.
- **요구사항 미해결 질문(Q-02·Q-03·Q-04·Q-07)은 추후 재질문**하기로 했다. 그때까지 현재 가정·대체 검증을 유지한다.
- **Q-01(성적 통계 추정 설계)은 추정안 그대로 간다**(사용자 지시). 기준선의 FR-24~FR-26과 TASK-24~26 구현이 이미 추정안이므로 변경 없음.
- **Q-04(수험번호 부여) 문의에 답했다:** 수험번호가 없으면 매칭이 실패해 `unmatched` 플래그 → 검수 화면에서 수동 지정(FR-34)으로 처리된다. 권장은 학원이 학생마다 8자리 번호를 한 번 부여해 학생 정보에 저장하는 것(FR-05, 자리별 범위 검증 있음). 자동 부여·손글씨 성명 판독·업로드 순서 매칭은 새 요구라 DCR 대상이다. → **사용자 결정(같은 날): 수험번호는 클라이언트가 부여·관리한다. 학생마다 번호가 있는 것으로 보고 진행한다**(Q-04 가정 확인, 기준선 의미 변화 없음 — 요구사항 문서의 Q-04 표기는 다음 기준선 갱신 때 정리). 자동 부여 기능은 만들지 않는다.
- **테스트 운영 재배포(사용자 지시):** `eb335e1`. 사전 DB 덤프를 세션 임시 폴더에 받았다(합성 데이터 10KB). `docker compose -f compose.testops.yaml build app`(오류 없음) → `up -d`. 기동 로그에서 마이그레이션 `6f28fe0c3cac -> 980c6aafb97c` 적용 확인.
  - 공개 도메인: `/` 200, `/api/health` ok, 로그인 200, `/api/students`·`/api/exams` 200, `/api/stats/classes/1?start…&end…` 200, `/exams` SPA 200 (`/statistics`도 200이었으나 SPA 폴백일 뿐이고 통계 화면 경로는 `/stats`다).
  - 컨테이너: `cv2 5.0.0`, OMR 템플릿 로드, `MATHDESK_STORAGE_ROOT=/var/lib/mathdesk/files` 쓰기 가능(`files` 볼륨).
  - OMR 업로드를 실서버에서 끝까지 돌려 보지는 않았다(테스트 운영 DB에 데이터를 남기지 않으려고). 같은 경로는 로컬 통합 테스트로 확인했다.

### 2026-09-24 — TASK-35 학생 매칭·검수·라벨 교정 완료

- 선행 테스트: API [`test_omr_review.py`](../../../apps/api/tests/test_omr_review.py) 10건 — 수험번호 매칭과 검수 대기 분류(AC-25 전반부의 상태 게이트), 교정 시 `read` 전이와 교정 기록, 판독값 그대로 확인은 기록 없음, 일부만 검수하면 대기 유지, 학생 수동 지정, 수험번호 교정 후 재매칭, 인식 실패 쪽은 문형+30문항 입력으로만 해제, 입력 검증(객관식 1~5·단답 0~999·없는 문항·수험번호 형식·문형·타 캠퍼스 학생 403), 강사는 조회만, 크롭 이미지. 웹 [`OmrSection.test.tsx`](../../../apps/web/src/pages/OmrSection.test.tsx) 4건 — 목록의 검수 필요 표시, 크롭 옆 교정 저장, 학생 수동 지정, 업로드. 모두 모듈·경로가 없어 Red로 시작했다.
- **매칭 규칙:** 같은 캠퍼스에서 `student.omr_number`가 판독 번호와 같은 학생. 번호에 `?`가 있거나 학생이 없으면 `{"field": "student", "code": "unmatched"}`. 수험번호는 클라이언트가 부여·관리한다(Q-04, 사용자 확인).
- **교정 규칙:** 판독값과 다른 값을 보낸 필드만 `label_correction`(kind `omr`, `source_ref=omr_scan:{id}:{필드}`, 교정 전·후, `asset_ref`=크롭 URL, 교정자)에 남는다. 같은 값을 보내면 확인으로 보고 플래그만 푼다(문항 확인 화면 TASK-32와 같은 규칙). 학생 지정은 판독값 교정이 아니라 기록하지 않는다. 인식 실패 쪽은 문형과 30문항이 모두 들어와야 `sheet` 플래그가 풀린다.
- **원본 크롭:** 저장하지 않고 요청 때 PDF 쪽을 다시 그려 정합 후 자른다. 객관식은 왼쪽 문항 번호까지, 단답형은 위쪽 머리글(`22번 백 십 일`)까지 담고 이웃 행은 넣지 않는다 — 처음엔 대칭 여백이라 3번 크롭에 2번 행이 섞여 들어와 필드 종류별 여백으로 바꿨다. 정합하지 못한 쪽은 원본 전체를 준다. API 전역 `no-store`가 적용된다.
- **화면:** 시험지 화면의 선택한 시험 아래에 `OMR 채점` 카드. 검수 대화상자는 플래그 붙은 항목만 크롭과 입력칸을 나란히 보여준다. 단답형·수험번호 크롭이 세로로 길어 처음 높이 제한(160px)에서는 숫자가 안 읽혀 320px로 늘렸다(스크린샷으로 확인).
- **TASK-34 테스트 한 건의 기대값을 바꿨다.** `test_pdf_pages_are_read_into_scans…`는 매칭 이전에 쓰여 플래그에 `unmatched`가 없었다. 설계 OMR 흐름 2대로 매칭이 붙었으므로 기대값에 추가했다(테스트 대상 동작이 계획대로 확장된 경우).
- 검증: API 164건(1 skip, 기존), 웹 56건(기존 52건 무수정 + 신규 4건), `npm run build`, VER-35 통과(`responsive.py`에 OMR 스캔 스텁 추가). 1280·390px에서 목록·검수 대화상자를 실제 크롭 이미지로 스크린샷 확인.
- **TASK-36에 넘기는 것:** ① `apply`는 `needs_review`를 건너뛰어야 AC-25 전반부가 끝까지 닫힌다. ② 한 시험에서 두 장이 같은 학생으로 매칭될 수 있다(지금은 막지 않는다) — 반영 시 처리 규칙이 필요하다. ③ `applied` 스캔을 교정하면 상태가 `read`/`needs_review`로 돌아간다 — 재반영 시 기존 시도를 대체하는 FR-36 흐름과 맞물린다.

### 2026-09-24 — TASK-36 채점 엔진과 문항별 통계 완료 (TASK-33 M7 완료)

- **TASK-35 배포:** 사용자 지시(작업이 끝나면 바로 배포)에 따라 `a8af7be`를 테스트 운영에 배포했다. 빌드 오류 없음, 로그인 200, 없는 시험의 `omr/scans` 403(스코프 검사), 번들에 `OMR 채점` 포함. 테스트 운영에는 아직 시험이 없어 실제 업로드는 하지 않았다.
- 선행 테스트: API [`test_omr_scoring.py`](../../../apps/api/tests/test_omr_scoring.py) 12건 — 검수 대기 미반영(AC-25 전반부 완결), 배점 합·비율 점수, 문형별 정답표, 정답표 없는 문형 422, 반영 후 교정 → 재반영 시 점수·정답률 갱신(AC-25 후반부), 두 번 반영 멱등·감사 로그, 학생 재지정 시 시도 이동, 한 학생 두 장 보류, 결과 KPI, 문항 통계·단원별 오답률, 강사 조회만. 스캔은 DB에 직접 넣어 채점만 본다. `apply`가 없어 404로 Red. 웹 [`ExamResults.test.tsx`](../../../apps/web/src/pages/ExamResults.test.tsx) 4건 + OMR 카드의 반영 1건, 모듈이 없어 Red.
- **테스트 기대값을 구현 전에 다시 셈했다.** 처음 쓴 배점 목록의 합이 101이었다(2×3+3×13+4×14). 수능형 100점(2점 4·3점 12·4점 14)으로 고치고 그에 따른 점수·평균을 다시 계산했다.
- **정한 규칙(요구사항이 말하지 않는 부분, 사용자에게 보고):**
  - 배점이 모두 있으면 맞힌 문항 배점 합, 하나라도 없으면 맞힌 비율 × 만점(없으면 100). 결과에 `score_basis`로 어느 쪽인지 알리고 화면에 안내한다. OMR만 쓰는 시험은 문항 행이 없어 배점을 넣을 곳이 없으므로 비율이 기본이 된다.
  - 한 학생에 반영 가능한 답안지가 둘 이상이면 둘 다 보류하고 쪽 번호를 알린다(`exam_attempt`가 시험·학생당 하나라서 어느 쪽인지 고를 근거가 없다).
  - 반영은 매번 현재 스캔으로 이 시험의 OMR 시도 전체를 다시 계산한다. 학생을 바꿔 지정하면 이전 학생의 OMR 시도는 지운다. 같은 학생의 수기 시도(`manual`)는 OMR로 대체된다. 반영할 때마다 `audit_log`에 건수를 남긴다.
  - 정답표 칸이 비어 있으면 그 문항은 채점하지 않는다(정답률·점수 분모에서 빠진다).
  - 오답 유형 통계 = 단원별 오답률. 세부 유형(`공통 객관식 10번 — …`)은 문항마다 달라 묶이지 않는다. 오답률 높은 단원부터.
  - 집중 해설 = 정답률 40% 미만(화면 ④ 캡처의 문구).
  - 선택 분포는 두 문형을 합쳐 센다. 문형별 정답이 다른 문항은 분포 해석에 주의가 필요하다(표에 홀/짝 정답을 함께 보인다).
- **기존 웹 테스트 2건이 깨졌다가 코드로 고쳤다.** `ExamsPage.test.tsx`의 스텁이 모르는 경로에 `[]`를 주는데 결과 카드가 `summary`를 가정해 렌더 중 예외가 났다. 결과 모양이 다르면 카드를 빼도록 고쳤고 기존 테스트는 무수정.
- **연결 통합 테스트 1건 추가**(`test_omr_review.py::test_uploaded_sheets_reach_scores_only_after_review`) — 실제 판독 결과가 검수 → 반영 → 결과로 흐르는지. 구현 뒤에 쓴 연결 검증이라 처음부터 통과했다(TDD 대상 동작은 위 12건).
- 화면: 1280·390px 스크린샷으로 KPI·탭을 확인했다. 390px에서 `홀수형`이 글자 단위로 줄바꿈되던 것을 고쳤다.
- 검증: API 177건(1 skip, 기존), 웹 61건(기존 52건 무수정 + 신규 9건), `npm run build`, VER-35 통과.
- 제한: 시행일이 없는 시험의 재원 수는 서버의 오늘(UTC) 기준이라 자정 무렵 하루 어긋날 수 있다(백엔드에 KST 날짜 도우미가 없다). 시험 결과 이미지 카드·엑셀 내보내기는 FR-36 범위 밖이라 만들지 않았다.
- **TASK-33 M7 완료:** 분해 3건 완료, AC-24(합성)·AC-25 통과. 실스캔 미검증(Q-08)은 그대로다.

### 2026-09-24 — TASK-27 M9 상담일지 완료

- **TASK-36 배포:** `067e4a8`을 테스트 운영에 배포했다. 빌드 오류 없음, 로그인 200, 새 경로 3개(`results`·`question-stats`·`omr/apply`) 스코프 403 응답, 번들에 `채점 반영`·`오답 유형 통계` 포함.
- 선행 테스트: API [`test_consult.py`](../../../apps/api/tests/test_consult.py) 5건 — 등록·최신순 조회·작성자·수정, 내용 검증(빈 값·공백·5000자 초과·날짜 형식), 다른 학생 경로로 접근 404, 다른 캠퍼스 403, 강사는 담당 반 학생만·자기 기록만 수정. 경로가 없어 404로 Red. 웹 [`ConsultDialog.test.tsx`](../../../apps/web/src/pages/ConsultDialog.test.tsx) 3건(목록·새 기록 오늘 날짜 기본값·제자리 수정), 모듈이 없어 Red.
- **"학생 상세"의 자리:** 학생 상세 화면이 없어 학생 목록 행에 [상담]을 두고 대화상자로 열었다. 새 화면을 만드는 것보다 기존 행별 대화상자 패턴(TASK-50~52)과 맞다.
- **정한 규칙(권한 매트릭스가 정하지 않은 부분, 사용자에게 보고):** 강사는 담당 반 학생의 상담을 보고 쓰되 **자기가 쓴 기록만 고친다**. 원장은 모두 고친다. 삭제는 FR-39가 요구하지 않고 상담 이력은 지도 판단의 근거라 두지 않았다(하드 삭제 배제 원칙과도 맞다).
- **리팩터:** 강사의 "담당 반 학생" 필터가 학생 목록 핸들러 안에 있어 `masterdata.visible_students()`로 꺼내 목록과 상담일지가 함께 쓴다. 기존 학생·스코프 테스트 무수정 통과.
- 검증: API 182건(1 skip, 기존), 웹 64건(기존 61건 무수정 + 신규 3건), `npm run build`, VER-35 통과(`responsive.py`에 상담 스텁 추가). 1280·390px 대화상자 스크린샷 확인.
- 범위 밖 관찰: 390px 학생 표에서 학교명이 글자 단위로 줄바꿈된다. 이번 변경 전부터 있던 모양이며(학생/반 관리는 가로 넘침만 AC-35 대상) 손대지 않았다.

### 2026-09-24 — TASK-37 M8 카카오 알림톡 완료 (실발송 미검증)

- **TASK-27 배포:** `fd28503`을 테스트 운영에 배포했다(빌드 오류 없음, 상담 API 200, 번들에 `상담일지`).
- **Q-03 재질문 결과:** 사용자는 준비 여부 대신 "준비할 것·비용·절차"를 물었다. 조사 결과를 아래 [알림톡 준비 사항](#알림톡-준비-사항-2026-09-24-조사)에 남기고 사용자에게 전달했다. 실발송은 채널 인증·템플릿 승인 뒤 가능하므로 이번 작업은 가짜 어댑터·가짜 HTTP로 닫았다.
- 선행 테스트: API [`test_alimtalk.py`](../../../apps/api/tests/test_alimtalk.py) 11건 — 템플릿·폴백 설정 저장, 변수 매핑 검증(누락·모르는 값·빈 코드·중복 코드), 강사 403, 테스트 모드 알림톡(외부 호출 없음, 변수 채움), 없는 템플릿 422, **AC-26 폴백**(알림톡 실패 → 같은 문구 문자 대체, 두 시도 로그), 폴백 끔, 알리고 요청 모양 2건, 실발송 모드의 발신프로필 키 부재, 템플릿 미리보기. 경로·메서드가 없어 Red. 웹 [`AlimtalkTemplates.test.tsx`](../../../apps/web/src/pages/AlimtalkTemplates.test.tsx) 3건 + 알림문자 화면의 알림톡 발송 1건.
- **폴백을 둘로 나눴다(구현 중 판단).** 알리고 응답 `code 0`은 *접수*다. 카카오톡 미사용자 같은 실패는 전달 단계에서야 드러나 우리 서버는 모른다. 처음엔 알리고 대체 발송을 끄고 우리가 전부 대체하려 했으나, 그러면 접수 뒤 실패한 학부모는 아무것도 못 받는다. 그래서:
  - 접수 거절(코드 ≠ 0) → 우리가 같은 문구를 SMS/LMS로 다시 보내고 두 시도를 `message_log`에 남긴다(AC-26).
  - 폴백 설정이 켜져 있으면 알리고 `failover=Y`·`fmessage_1`도 보낸다 → 전달 단계 실패는 알리고가 문자로 대체한다. **이 대체는 알리고 발송 내역에만 남는다.** 거절 시 알리고는 아무것도 보내지 않으므로 이중 발송은 없다.
- **저장 자리(경미한 변경, 사용자 보고):** 설계 데이터 모델에 알림톡 템플릿 코드·변수 매핑 칸이 없어 `message_template`에 nullable `code`·`variables`를 더했다(`kind="alimtalk"`). 문자 대체 설정은 설계의 `integration_setting`(`alimtalk_fallback`=`sms`|`off`, 기본 대체). 발신프로필 키는 다른 알리고 자격 증명처럼 환경변수 `ALIGO_SENDER_KEY`(NFR-05). REST 계약의 `GET/PUT /messages/templates`를 이번에 처음 구현했다(그동안 비어 있었다).
- 변수에 넣을 수 있는 값은 일일 피드백 문구와 같은 값·같은 모양(학생 이름·수업일 `9월 18일`·출결 한글·진도·과제 등급·등급 문구·테스트·점수·반 평균·과제·영상 링크·일일 피드백 전체)이다. 본문에서 `#{이름}`만 바꾸고 나머지 글자는 그대로 둔다(한 글자라도 다르면 카카오가 거절).
- **미리보기도 템플릿을 따른다.** 알림톡을 고르면 왼쪽 미리보기가 실제로 나갈 문구로 바뀐다(`preview?template_code=`, 테스트 먼저).
- 발송 내역의 채널·상태를 한글로 표시했다(`알림톡`·`대체 발송`·`접수`·`실패`).
- 검증: API 193건(1 skip, 기존. 마이그레이션 왕복 포함), 웹 68건(기존 64건 기대값 무수정 — 알림문자 테스트 스텁에 템플릿 경로 한 줄 추가 + 신규 4건), `npm run build`, VER-35 통과. 1280·390px 스크린샷 확인(390px 변수 열 줄바꿈 수정).
- **미검증·제한:** 실제 카카오 발송·템플릿 일치 검사·알리고 IP 화이트리스트(Q-03). 전달 단계 대체 발송은 우리 로그에 없다(후속: 알리고 전송 결과 조회 API로 동기화 가능). 버튼·강조 제목 템플릿은 지원하지 않는다.

#### 알림톡 준비 사항 (2026-09-24 조사)

조사 에이전트가 공식 문서·딜러사 자료로 확인한 내용. 출처는 조사 당시 URL(알리고 FAQ seq 146·155·157, `smartsms.aligo.in/alimapi.html`, 카카오비즈니스 가이드 `kakaobusiness.gitbook.io/main/ad/infotalk`·`/audit`·`/channel/start`, 솔라피 요금표).

- 비용: 카카오톡 채널 개설·유지 무료. 알리고 알림톡 **건당 6.5원**(VAT 별도, 선충전 최소 5.5만원·5년 유효), 대체 문자 SMS 8.4원·LMS 25.9원. 알림톡 실패분은 환불되고 대체 문자 요금만 부과. 월 기본료·가입비·템플릿 심사비는 공식 문구 미확인. 참고: 솔라피 알림톡 13원.
- 절차: ① 카카오비즈니스 파트너센터 채널 개설 → ② 비즈니스 인증(사업자등록증 등, 1~5영업일) → ③ 알리고 발신번호 확인(기존) → ④ 알리고 API 키·발송 서버 IP 등록 → ⑤ 알리고에서 발신프로필 등록(검색용 아이디·관리자 휴대폰 인증·카테고리) → `senderkey` 발급 → ⑥ 템플릿 등록·검수 요청(2~5영업일, 반려 시 수정 재요청) → ⑦ 알리고 테스트 모드로 시험 발송. 전체 1~2주 예상.
- 주의: 알림톡은 **정보성만** 가능(원생 모집·이벤트·할인 문구가 섞이면 반려). 채널 친구가 아니어도 전화번호로 받는다. 학원 공지·성적 안내가 통과한다는 공식 사례는 확인 못 함(정보성 요건에는 맞는다).
- **사업자등록 필수 여부(2026-09-24 추가 확인):** 사용자 확인으로 클라이언트는 원장이 아니며 사업자등록증이 없다. 카카오 공식 가이드(`kakaobusiness.gitbook.io/main/ad/infotalk`)는 알림톡 발송 조건으로 "비즈니스 채널로 전환"을 요구하고, 비즈니스 인증은 사업자등록증(또는 고유번호증)으로만 신청할 수 있다(`/channel/start` — 개인사업자 대표·법인 대표·직원·대행사 경로뿐). **사업자등록번호·고유번호가 없는 개인은 알림톡을 보낼 수 없다.** 가능한 길: 소속 학원의 사업자등록증으로 "직원" 신청(원장 협조 필요, 채널은 학원 명의), 클라이언트 본인의 사업자등록, 또는 알림톡을 쓰지 않고 문자만 사용. 문자(알리고)는 개인 회원으로 가입해 **본인 명의 휴대폰 번호를 본인인증만으로** 발신번호 등록할 수 있다(알리고 FAQ seq 101, 2022-10-26). 결정은 사용자 몫 — 코드는 알림톡이 없어도 문자로 그대로 동작한다.

### 2026-09-24 — TASK-38 전체 통합·비기능 검증 완료

- 사전 정리: 문자·알림톡 준비 문서 [`ops/messaging-setup.md`](../../../ops/messaging-setup.md)를 쓰면서 **테스트 운영 compose가 `MATHDESK_MESSAGING_MODE`·`ALIGO_*`를 앱 컨테이너에 넘기지 않아 실발송으로 바꿀 수 없던 것**을 발견해 고쳤다(빈 값이면 테스트 모드, 재기동 후 `test` 확인). 저장소의 `.env.example`은 `.gitignore`의 `.env.*`에 걸려 한 번도 커밋된 적이 없다 — 로컬 파일만 갱신했고 추적 여부는 손대지 않았다(README가 이 파일을 가리키므로 후속 판단 필요).
- **NFR-11 백업(VER-24):** 단일 명령 [`ops/backup.sh`](../../../ops/backup.sh)(DB `pg_dump -Fc` + `files` 볼륨 tar + SHA256SUMS, 폴더 700)와 [`ops/restore.sh`](../../../ops/restore.sh)(체크섬 확인 → 앱 정지 → `pg_restore --clean --if-exists` → 볼륨 비우고 풀기 → 앱 기동, `RESTORE` 입력 확인)를 만들었다. 운영 중인 테스트 운영을 덮어쓰지 않으려고 **별도 compose 프로젝트 `mathdesk-restorecheck`에 복원**해 검증했다.
  - DB: 테스트 운영 백업 → 복원 후 정확 행 수(학생 47·일일 기록 9·발송 로그 1·사용자 1), `alembic_version` `492d52940879`, 학생 이름·수험번호 md5 모두 일치.
  - 파일: 테스트 운영에 업로드 파일이 없어(빈 볼륨) 복원 확인용 프로젝트에 200KB 무작위 파일을 넣고 백업 → 삭제 → 복원 → sha256 일치.
  - 확인 후 `down -v`로 흔적을 지웠다.
- **NFR 재측정:** `scripts/measure_perf.py`(반 10·학생 200·기록 10,400) — NFR-01 대시보드 p95 **17ms**(기준 1500), NFR-02 일괄 저장 p95 **11ms**(기준 500). `scripts/measure_omr.py` — NFR-03 30쪽 **2.0초**(기준 300초), 불일치 0. 모두 Apple M4 호스트.
- **NFR-09(VER-23):** `test_migrations.py` 2건 통과(빈 DB `upgrade head` → `downgrade base` 왕복, 오늘 추가한 `492d52940879` 포함).
- **NFR-07:** `test_scope.py::test_every_api_route_enforces_campus_scope`가 라우트를 순회하므로 오늘 추가한 OMR·채점·상담·템플릿 경로도 자동으로 포함되어 통과.
- 전체: API 193건 통과(1 skip — 호스트 글꼴 차이로 시각 회귀를 컨테이너에서만 돌린다, 기존), 웹 68건·18파일, `npm run build`, VER-35(390·768·1280px) 통과.

#### 인수 조건 전항 판정 (AC-01~AC-27)

| AC | 근거 | 결과 |
|---|---|---|
| AC-01 로그인 | `test_auth.py::test_login_then_me_then_logout_blocks_protected_access` | 성공 |
| AC-02 권한 격리 | `test_scope.py::test_teacher_cannot_manage_users`, `test_masterdata.py::test_teacher_cannot_read_a_class_they_do_not_teach`, `test_daily.py::test_teacher_cannot_touch_daily_records_of_another_class`, 라우트 순회 | 성공 |
| AC-03 캠퍼스 격리 | `test_scope.py::test_campus_list_only_returns_accessible_campuses`, `::test_request_for_another_campus_is_forbidden` (+ 오늘 추가된 상담·OMR 타 캠퍼스 403 테스트) | 성공 |
| AC-04 학생 등록 | `test_masterdata.py::test_omr_number_range_per_digit`, `::test_student_with_out_of_range_omr_number_is_rejected` | 성공 |
| AC-05 마스터 데이터 시나리오 | 웹 `Roster.test.tsx`, 시드 e2e(학생 47·반 4) | 성공 — **브라우저 육안 확인 미수행** |
| AC-06 출결 입력 | `test_attendance.py::test_attendance_toggles_back_to_unchecked`, `::test_confirmed_attendance_is_locked_until_unlocked` | 성공 |
| AC-07 등원 집계 | `test_dashboard.py::test_attendance_shows_attending_over_enrolled` | 성공 |
| AC-08 반 단위 기록 | `test_daily.py::test_saving_records_keeps_unsaved_notes_and_the_reverse` | 성공 |
| AC-09 재검사 판정 | `test_attendance.py::test_recheck_target_comes_from_the_previous_session_grade` | 성공 |
| AC-10 즉시 저장 | `test_attendance.py::test_recheck_result_is_saved_immediately` | 성공 |
| AC-11 저장 단위 독립 | `test_daily.py::test_saving_records_keeps_unsaved_notes_and_the_reverse`, 웹 `DailyPage.test.tsx` | 성공 |
| AC-12 테스트 평균 | `test_daily.py::test_class_test_average_is_computed_from_saved_scores` | 성공 |
| AC-13 과제 완수율 | `test_dashboard.py::test_weekly_homework_rate_and_delta_against_last_week` | 성공 |
| AC-14 메시지 병합 | `test_message_render.py` 7건 | 성공 |
| AC-15 등급 문구 | `test_messages_api.py::test_editing_a_grade_comment_changes_the_preview` | 성공 |
| AC-16 리포트 이미지 | `test_report_image.py`, `test_report_html.py` | 성공 |
| AC-17 테스트 모드 발송 | `test_message_send.py::test_test_mode_sends_without_calling_the_provider` | 성공 — 알리고 실발송 미검증(Q-02) |
| AC-18 발송 로그 | `test_message_send.py::test_send_writes_a_log_with_an_immutable_body_snapshot` | 성공 |
| AC-19 학생 통계 | `test_statistics.py::test_student_history_gives_eight_weeks_with_the_class_average` | 성공 |
| AC-20 내보내기 | `test_statistics.py::test_export_contains_the_same_rows_as_the_class_stats_screen` | 성공 |
| AC-21 시험지 정규화 | `test_ingest.py`(PDF 텍스트·이미지 폴백, `.hwpx`, `.hwp` 보호 비트·비OLE 안내) | 성공 — `.hwp`·`.hwpx`는 **합성 픽스처만**(실파일 미확보) |
| AC-22 문항 분석 초안 | `test_analysis.py::test_thirty_question_exam_produces_thirty_draft_questions`, 웹 `ExamsPage.test.tsx` | 성공 — 테스트 모드. 실제 분석 품질은 TASK-43 |
| AC-23 LLM 공급자 교체 | `test_analysis.py::test_provider_is_chosen_by_configuration_not_code`, `::test_every_adapter_honours_the_same_contract` | 성공 — Anthropic 실호출은 TASK-43 |
| AC-24 OMR 판독 정확도 | `test_omr.py::test_distorted_sheet_reads_every_field_and_flags_the_deliberate_errors` | 성공 — **합성 답안지만**(Q-08) |
| AC-25 OMR 검수·반영 | `test_omr_scoring.py::test_scans_waiting_for_review_are_not_scored`, `::test_correcting_an_applied_scan_updates_score_and_question_rate`, `test_omr_review.py::test_correcting_every_flag_readies_the_scan_and_records_each_change`, `::test_uploaded_sheets_reach_scores_only_after_review` | 성공 |
| AC-26 알림톡 폴백 | `test_alimtalk.py::test_failed_alimtalk_falls_back_to_sms_and_both_attempts_are_logged` | 성공 — 가짜 어댑터. 실발송 미검증(Q-03, 사업자등록 필요) |
| AC-27 외부 전송 경계 | `test_message_send.py::test_message_path_never_calls_an_llm`, `test_omr.py::test_pdf_pages_are_read_into_scans_and_a_bad_page_does_not_stop_the_rest` | 성공 |

AC-28~AC-35(기준선 v2~v6 추가분)는 각 작업에서 판정했다: AC-28·29(TASK-40~42), AC-30(VER-29), AC-31·34(VER-30·32), AC-32(VER-31), AC-33(VER-33), AC-35(VER-35 — 오늘 재확인).

**실패한 인수 조건은 없다.** 미수행은 모두 외부 조건(실발송·실스캔·실파일·API 키·사람의 눈)에 묶여 있고 위 표와 [미완료 항목](#미완료-항목)에 적었다.

### 2026-09-24 — TASK-39 최종 사이클 완료 승인 요청

- 사용자 지시: Claude 실호출(TASK-43)은 보류(`blocked`)하고 최종 승인으로 간다. `.env.example`을 저장소에 포함(`.gitignore` 예외).
- TASK-39 정의가 기준선 `v3`·AC-01~29로 적혀 있어 현행 `v6`·AC-01~35로 갱신했다.
- 제시한 승인 자료:
  - 인수 조건: AC-01~AC-27은 [TASK-38 판정표](#2026-09-24--task-38-전체-통합비기능-검증-완료), AC-28~AC-35는 각 작업(VER-25·26·29·30·31·32·33·35) — **35건 모두 성공, 실패 0**. 단 외부 조건으로 좁혀 검증한 것: AC-17(문자 테스트 모드), AC-21(`.hwp`·`.hwpx` 합성), AC-22·23(가짜 LLM), AC-24(합성 답안지), AC-26(가짜 어댑터), AC-05(육안 미확인)
  - 작업: 53건 중 51건 완료, TASK-43 보류, TASK-39 이 관문. 집계 중 **TASK-01(M0 기반)이 `in-progress`로 남아 있던 것을 발견**했다 — 자식 5건이 모두 완료되고 AC-01~03이 통과해 2026-09-22 14:31(TASK-40 완료)에 완료 조건을 충족했으나 상태 갱신이 빠졌다. 바로잡았다. 앞서 보고한 "49건"은 이 누락을 포함한 잘못된 집계였다
  - 사용자 확인이 남은 구현 판단 3묶음: ① 채점 규칙(배점 없으면 비율 점수, 한 학생 두 장 보류, 반영 시 같은 학생의 수기 성적을 OMR로 대체) ② 상담일지(강사는 자기 기록만 수정, 삭제 없음) ③ 알림톡(저장 칸 추가, 전달 단계 대체 발송은 알리고 내역에만)
  - 남은 위험: 테스트 운영 자격 증명 `director`/`director`와 합성 데이터 전제, OMR 임계값 미보정, Claude 품질·비용 미실측, 자동 주기 백업 없음

### 2026-09-24 — TASK-39 최종 사이클 완료 승인 (사이클 2 완료)

- **사용자 승인: 2026-09-24 13:46, 무조건 승인.** 제시한 승인 자료는 [승인 요청 기록](#2026-09-24--task-39-최종-사이클-완료-승인-요청). 미검증 항목은 알려진 제한으로 남기고 TASK-43은 API 키 제공 시 재개한다.
- 승인으로 확정된 것: 사용자 확인이 남아 있던 구현 판단 3묶음(채점 규칙, 상담일지 수정 권한·삭제 없음, 알림톡 저장 칸·폴백 경로)도 승인 자료에 포함되어 있었으므로 **현행대로 확정**으로 본다.
- 상태 갱신: TASK-39 `completed`, 사이클 2 `completed`(17/18, TASK-43 보류), 계획 전체 52/53. 사이클 2 트리 스냅숏을 [계획 트리](#계획-트리)에 남겼다.
- 배포·게시 같은 새 외부 작업은 이 승인과 별개다(테스트 운영은 이미 최신 `d6a80e0` 이후 앱 변경 없음).

### 2026-09-24 — 사이클 3(운영 이관) 계획 수립

- 사용자 계획: ① 클라이언트 추가 요구의 수정·테스트는 현재 환경(맥미니 테스트 운영) 유지 ② 클라이언트 승인 뒤 AWS 배포 ③ 배포 때 신규 도메인·문자 계정·(가능하면) 카카오 계정 설정.
- AWS 조사(2026-09-24, 서울 리전 공식 요금표, USD·VAT 10% 별도): Lightsail 2GB 1대 **월 $13.5**(서버 $12 + 스냅샷 약 $1 + Route 53 $0.5), EC2 t4g.small 구성 $22.2, Fargate+RDS+ALB 구성 $59~76. 현재 사용 메모리 약 310MB(앱 239·DB 40·터널 27MB). 권장: Lightsail 2GB + 현행 compose + Cloudflare 터널(코드 변경 없음, 입력 포트는 SSH만). 신규 계정 크레딧($100~200)은 6개월 무료 플랜 종료 시 계정이 닫히므로 유료 전환 필요. 한국 계정은 국내 카드·원화 결제·VAT 10%(AWS Korea).
- 계획에 넣은 것: 사이클 3 — TASK-54(피드백 반영, 반복) · TASK-55(외부 계정·도메인 준비, 병행) · TASK-56(운영 배포처 DCR) · TASK-57(운영 구성: 운영 compose·amd64 빌드·자동 백업·절차서) · TASK-58(★ 클라이언트 인수 승인) · TASK-59(이관 실행·검증, TASK-43 흡수) · TASK-60(운영 안정화). 
- 짚은 것: **운영 DB는 테스트 운영에서 옮기지 않는다**(합성 데이터). 빈 DB + 초기 원장 계정으로 시작하고 학생·반은 운영에서 입력한다. 시드는 수동 실행이라 코드 변경 없이 가능. 운영에서 시험지 분석을 쓰려면 Anthropic 키가 필요하다(없으면 테스트 모드 가짜 결과). 테스트 운영·AI 설정의 compose 전달 누락은 TASK-57에서 해소.
- **월 비용 산출(2026-09-24, 사용자 가정: 반당 20명·주 8회 발송·시험지 분석 하루 1회):** 반당 월 693건(학부모 1명/학생, 주 4.33). VAT 포함 반당 LMS 약 1.98만·SMS 0.64만·알림톡 0.64만원(대체 10%·실패분 환불 가정). 고정비 AWS 약 2.1만(1,400원/$ 가정)·도메인 약 0.13만원. **Claude 분석은 시험지 1건 735~2,570원**: 기존 추정(740원)은 문항당 출력 300토큰 가정인데, `llm.py`가 thinking·effort를 지정하지 않아 `claude-opus-5`가 기본 adaptive thinking(effort high)으로 돌고 추론 토큰이 출력 요금으로 청구되므로 문항당 최대 `max_tokens` 2,048까지 늘 수 있다(단가 $5/$25는 claude-api 스킬로 확인). 월 30건 VAT 포함 2.4만~8.5만원. 합계 예: 4개 반 LMS 약 12.5만원(Claude 상한이면 +6.1만). **사용자 확인: 반 8개(160명)** → 월 발송 5,547건, VAT 포함 월 합계 LMS 약 20.4만~26.5만원, SMS 또는 알림톡 약 9.8만~15.8만원(범위는 Claude 하한~상한). 실측은 TASK-59(TASK-43 흡수)에서 하고, 비싸면 effort 하향·모델 변경을 검토한다(코드 변경 — 그때 결정).
- **OpenAI 요금 비교(2026-09-24, 공식 요금표 `developers.openai.com/api/docs/pricing` Standard, 추론 가이드):** 추론 토큰은 OpenAI도 출력 요금으로 청구된다. 같은 가정(30문항, 문항당 입력 2,000·출력 300~2,048토큰, 1,400원/$, VAT 10%)의 월 30건 비용: gpt-6-astra 4.9만~17.0만, gpt-5.5 2.6만~9.9만, **gpt-6-sol 0.97만~3.4만(= Claude Sonnet 5와 같은 단가 $2/$10)**, gpt-5.6-terra 1.1만~4.0만, gpt-5.4-mini 0.4만~1.5만, gpt-6-luna 0.05만~0.17만원. 참고 Claude Opus 5 2.4만~8.5만, Sonnet 5 0.97만~3.4만, Haiku 4.5 0.49만~1.7만. 전환은 설정만으로 가능(`MATHDESK_LLM_PROVIDER=openai_compat`, `_BASE_URL=https://api.openai.com/v1`, `_MODEL`, `_API_KEY`) — 단 `OpenAICompatLlm`은 Chat Completions에 출력 상한·추론 강도를 보내지 않아 상한이 보장되지 않고, `PRICES`에 OpenAI 단가가 없어 호출 기록의 비용이 비며, 신모델의 Chat Completions 지원·품질은 미확인. 공급자·모델 결정은 실측(TASK-59) 때.

### 2026-09-24 — 학생·반을 목록에서 바로 빼는 버튼 (경량 경로)

- 사용자 문의: "학생과 반 목록을 삭제하는 기능이 보이지 않는다". **버그가 아니다** — 하드 삭제는 기준선이 배제했고(2026-09-23 검토) 대체 수단(학생 퇴원, 반 비활성)은 동작한다. 다만 그 수단이 [수정] 대화상자 안에만 있어 찾기 어렵다는 **사용성 문제**를 확인했다.
- 사용자 결정: ① 목록 행에 바로 빼는 버튼 ② 기록이 없는 잘못 등록한 학생·반만 실제 삭제 — **둘 다.** ②는 요구사항 변경이라 DCR로 따로 진행한다.
- ① 구현: 학생 행 [퇴원](이미 퇴원이면 숨김), 반 행 [비활성](이미 비활성이면 숨김). 브라우저 확인창(`window.confirm`)에 "과거 기록은 남습니다"를 알린 뒤 기존 `PATCH`(전치환이라 나머지 필드를 그대로 실어 보냄)를 부른다. 동작·API·데이터 변경 없음 → 경량 경로. 행 버튼 오류는 수정 대화상자가 아니라 목록 아래에 보인다.
- 선행 테스트: 웹 5건(학생 행 퇴원·취소 시 무변경·퇴원 학생엔 버튼 없음, 반 행 비활성·비활성 반엔 버튼 없음). 확인창 경로 3건이 Red로 시작했다(버튼 없음 2건은 처음부터 참).
- 검증: 웹 73건(기존 68건 무수정), `npm run build`, VER-35 통과.
- ② [DCR-006: 퇴원·비활성 학생과 반의 삭제](./DCR-006-퇴원-비활성-학생과-반의-삭제.md)를 작성해 승인 요청(`awaiting-approval`). 조사에서 **일일 입력 화면이 조회만으로 빈 수업 세션을 만든다**는 점을 반영해, 반의 "기록"은 입력 내용이 있는 세션으로 정의했다. 원래 TASK-56에 붙여 둔 "DCR-006" 이름은 이 DCR이 먼저 쓰게 되어 "운영 배포처 DCR(번호는 작성 시 발행)"로 바꿨다.

### 2026-09-24 — 기준선 `v7` 발행 (DCR-006)

- 사용자 문답: 최초안(기록 없을 때만 삭제)에 "활성 기록이 있으면 비활성을 거쳐 삭제해야 하나"를 물었고, 사용자는 1번(최초안)을 선택지에서 제외했다. 2번(퇴원·비활성 선행 + 기록 없을 때만)과 3번(퇴원·비활성 선행 + 기록째 삭제)을 과거 수치 변화 예시로 비교한 뒤 **3번**을 골랐다. 수정한 DCR-006을 **승인(2026-09-24)**.
- 내가 정한 세부(DCR에 명시·승인 범위): 반 삭제 시 연결된 시험·응시 결과는 남기고 `class_id`만 비운다(학생 성적이라서). OMR 원본 PDF(`stored_file`)는 남긴다(다른 학생 답안과 한 파일). 삭제 전 미리보기(건수·영향), 이름 입력 확인, 감사 로그에 이름 미기록.
- 반영: [REQ-mathdesk](../../requirements.md)·[DESIGN-mathdesk](../../design.md) `v7`(FR-05 상세·FR-07, AC-36, DES-04 상세, REST 4개), 등록부 `approved`, 계획에 [TASK-62](../../plan.md#task-62-학생반-삭제-dcr-006)·VER-36. 파일명을 `DCR-006-퇴원-비활성-학생과-반의-삭제.md`로 바꿨다.

### 2026-09-24 — TASK-62 학생·반 삭제 완료 (DCR-006, 기준선 v7)

- 선행 테스트: API [`test_deletion.py`](../../../apps/api/tests/test_deletion.py) 9건 — 재원 학생 삭제 409·불변(미리보기 사유), 미리보기 건수, 이름 불일치 422·불변, 퇴원 학생 삭제 시 7종 기록·답안지 교정 기록 삭제 + **다른 학생 기록 불변** + 시험 결과가 남은 학생 기준 + 수험번호 재사용, 감사 로그(이름·연락처 미포함), 활성 반 409, 비활성 반 삭제 시 수업·일일 기록 삭제·시험 보존(`class_id` 비움)·학생 보존, 강사·타 캠퍼스 403, **모델 외래키 전수 분류**(삭제 대상 행을 가리키는 모든 테이블이 삭제·연결 해제 목록에 있어야 한다). `deletion` 모듈이 없어 수집 단계에서 Red. 웹 4건(퇴원 학생 삭제 흐름·재원 학생엔 버튼 없음, 비활성 반 삭제·활성 반엔 버튼 없음) Red 2건.
- 구현 판단:
  - 삭제 규칙을 모듈 상수로 두고 테스트가 모델 외래키와 대조한다. 새 테이블이 학생·반·삭제 대상 테이블을 참조하면 테스트가 먼저 실패한다(DCR의 "누락 방지").
  - 답안지 교정 기록(`label_correction`)은 외래키가 아니라 `omr_scan:{id}:필드` 문자열로 답안지를 가리켜 전수 분류 테스트가 못 잡는다. 삭제 코드에서 명시적으로 지우고 테스트로 확인했다.
  - 선행 조건은 **저장된 상태** 기준이다. 수정 대화상자에서 상태를 퇴원으로 고르기만 하고 저장하지 않았으면 [삭제]가 나오지 않는다(서버도 다시 확인).
  - 확인 이름은 서버가 앞뒤 공백만 무시하고 정확히 비교한다. 화면은 입력이 이름과 같을 때만 [영구 삭제]를 켠다.
  - 수정 대화상자를 닫고 삭제 대화상자를 연다(대화상자 중첩 방지).
- 검증: API 202건(1 skip, 기존), 웹 77건(기존 73건 무수정 + 신규 4건), `npm run build`, VER-35 통과(`responsive.py`에 미리보기 스텁 추가). 1280·390px 삭제 대화상자 스크린샷 확인.

### 2026-09-24 — TASK-61 클라이언트 안내문 초안

- 위치: [`docs/client/운영-이관-안내.md`](../../client/운영-이관-안내.md) — 사용자 지정(docs 하위, 형식 자유).
- 독자: 클라이언트(원장 아님, 사업자등록증 없음, 비개발자). 내부 용어(TASK·DCR·기준선)를 쓰지 않았다.
- 내용: 전체 흐름(기능 확인 → 계정 준비 병행 → 승인 → 이전 → 안정화), 월 비용(반 8개·주 8회·시험지 하루 1회, VAT 포함: 합계 약 20만~27만원, 짧은 문자·알림톡이면 약 10만~16만원), 준비 체크리스트 7개(도메인·Cloudflare·알리고 개인 회원·AWS·알림톡(사업자 필요, 원장 협조 경로)·AI 결제 주체·승인 전 실사용 순서 확인), 이전 당일 할 일, 주의점(학부모 개인정보 동의·백업·삭제 비가역·첫 달 비용 재안내).
- 안내문이 약속한 것: **정식 서버 매일 자동 백업** — TASK-57(운영 구성 준비)에서 반드시 구현해야 한다. 비밀값은 메신저로 받지 않는다.
- 완료 조건은 사용자 확정. 검토 의견을 반영한다.
- 검토 반영(2026-09-24): 보내는 사람 용스·받는 사람 핑수. **시험지 분석(AI) 비용은 클라이언트 부담**(사용자 확인) — "누가 낼지 정하기" 항목을 삭제했다.
- 사용자 요청으로 3장 ⑤ "시험지 분석(AI) 서비스 계정 만들기"를 추가했다(Claude Console `platform.claude.com`, 공식 get-started 문서로 주소 확인). 결제는 달러라 해외 결제 카드, 선충전·자동 충전·월 한도 권장. 기존 ⑤ 알림톡·⑥ 승인 확인은 ⑥·⑦로 밀었다.
- 사용자 요청으로 ⑤를 "Claude 또는 OpenAI"로 넓혔다 — 이전 전 실측 비교 뒤 용스가 골라 알려 주고 클라이언트가 그쪽에 가입(platform.claude.com / platform.openai.com). 2장 AI 비용 설명에 한 단계 작은 모델 범위(약 1만~3.4만 원)를 덧붙였다.
- **사용자 확정(2026-09-24 19:55) — TASK-61 완료.** 전달용 HTML 버전(`docs/client/운영-이관-안내.html`)도 함께 만든다(사용자 요청).

### 2026-09-24 — 반 시간표 문의와 DCR-007 제안

- 사용자가 휴대폰 캡처로 반 목록의 "시간표 없음"을 물었다. **화면에 시간표 입력 경로가 없다**(등록은 빈 시간표, 수정은 읽기 전용). API는 받을 수 있고 시간표가 있는 반은 시드뿐이다. **FR-07이 요구하는 시간표 등록·수정이 미구현**이었다 — TASK-51 완료 조건이 이를 검사하지 않았고, 미완료 항목에는 "기능 공백 — 후속 후보"로 잘못 분류했었다.
- 사용자 결정: 수업 길이가 같으므로 **시작 시각만** 입력·표시. `class_schedule.end_time`이 필수(NOT NULL)이나 어디서도 쓰이지 않아 방안 A(종료 시각 선택 항목)·B(수업 시간 설정으로 자동 계산)·C(시작 시각 복사)를 비교했고 사용자가 **A**를 골랐다.
- [DCR-007: 시작 시각만 쓰는 반 시간표](./DCR-007-시작-시각만-쓰는-반-시간표.md) 작성, 승인 요청(`awaiting-approval`).
- **사용자 승인(2026-09-24 21:35) → 기준선 `v8` 발행.** 요구사항 FR-07 명확화·AC-37, 설계 데이터 모델 `end_time` 선택화, 등록부 `approved`, 계획 [TASK-63](../../plan.md#task-63-반-시간표-입력-dcr-007)·VER-37.
- 이 문답 중 영어로 선택지를 냈다가 사용자에게 강하게 지적받았다. 모든 출력은 한국어(메모리 갱신).

### 2026-09-24 — TASK-63 반 시간표 입력 완료 (DCR-007, 기준선 v8)

- 선행 테스트: API [`test_class_schedule.py`](../../../apps/api/tests/test_class_schedule.py) 4건 — 종료 시각 없이 저장·재조회(`end_time` null), 종료 시각을 보내도 저장(하위 호환), 수정 시 시간표 교체, 요일+시작 중복 422(등록·수정). 2건이 Red(종료 시각 필수). 중복 테스트는 처음엔 **다른 이유(종료 시각 누락)로 422**가 나 통과했기에, 구현 뒤 실제 중복 검증으로 통과하는지 다시 확인했다. 웹 2건(등록 폼 두 줄 입력 → 요청 본문, 수정 대화상자 줄 추가·삭제 → PATCH) Red.
- **의도된 기대값 변경 3건**(DCR-007 영향 범위에 예고): `describeSchedules` 단위 테스트 2건(`금 18:00~22:00` → `금 18:00`, 구분자 `, ` → ` · `), `Roster.test.tsx`의 목록 문자열, 수정 대화상자 저장 요청의 시간표 모양(`end_time` 제외). 마지막은 테스트 작성 당시 예고하지 못했던 것으로, **수정 대화상자에서 저장하면 기존 시드 반의 종료 시각이 비워진다**. 종료 시각은 쓰이지도 표시되지도 않으므로 일관성을 택했다. 목록 행의 [비활성]은 시간표를 그대로 보내 종료 시각을 건드리지 않는다.
- 내 실수 1건: 새 테스트에서 요일 번호 4를 "목"으로 적었다(실제 "금"). 테스트를 고쳤다.
- 스크린샷(1280·390px)에서 등록 폼의 [반 등록]이 시간표 위에 있어 입력 순서가 어색해 시간표 뒤로 옮겼다. 시각 입력은 브라우저 언어를 따른다(한국어 브라우저는 "오후 06:00").
- 검증: API 206건(1 skip, 기존. 마이그레이션 왕복 포함), 웹 79건, `npm run build`, VER-35 통과.

### 2026-09-24 — 반 목록 시간표를 둘째 줄로 (경량 경로)

- 사용자 요청: 반 목록에서 시간표를 한 줄 내려 둘째 줄에 표시. 두 방식을 비교해 문제없으면 둘째 줄로.
- 비교(시간표 3개·2개·없음인 반, 390·1280px 스크린샷): 한 줄 방식은 390px에서 시간표가 "수 / 19:30"처럼 요일과 시각 사이에서 끊기고, 반 이름·학년과 시간표가 같은 ` · `로 이어져 경계가 안 보였다. 두 줄 방식은 반 이름 줄이 늘 같은 자리에 있고 시간표는 작은 회색 글씨로 구분된다. 행 높이가 조금 늘어나는 것 외에 문제가 없어 **두 줄로 결정**.
- 추가로 390px에서 "토 / 10:00"이 끊기는 것을 보고 수업 하나(`요일 시각`)는 줄바꿈되지 않게 묶었다.
- 표시만 바뀌어 경량 경로. `Roster.test.tsx`의 한 줄 문자열 기대값을 두 요소(`고2 윤B · 고2`, `금 18:00`)로 바꿨다 — 사용자 요청에 따른 의도된 UI 변경(먼저 바꿔 Red 확인 후 구현).
- 검증: 웹 79건, `npm run build`, VER-35 통과.

### 2026-09-24 — 주간 시간표 검토와 DCR-008 제안

- 사용자 요청: 반별 시간표를 모은 주간 시간표 탭(강사·원장만, 강사는 자기 시간표, 원장은 전체).
- 조사: `GET /classes`가 이미 역할로 거른다(강사는 담당 반). 그런데 **FR-02 계정 관리 화면과 FR-07 담당 강사 선택이 없다** — API만 있다. 이대로면 담당 강사가 비어 강사 화면이 늘 빈다. 둘 다 승인된 요구사항 미구현이라 DCR 없이 선행 작업 TASK-64·65로 넣었다. FR-02는 비밀번호 재설정을 요구하지 않아 API에도 없다(사용자에게 보고).
- 사용자 결정: 표시 형태 "시간 축 격자(달력형)"(내 권장은 요일별 카드였다), 원장 화면 "강사 이름 + 강사별 보기", 선행 작업 "함께 진행", 수업 길이 **120분**(학원 설정에서 변경).
- [DCR-008: 주간 시간표](./DCR-008-주간-시간표.md) 작성, 승인 요청. 계획에 TASK-64·65·66 등록(66은 승인 대기).
- **사용자 승인(2026-09-24 22:26) → 기준선 `v9` 발행.** FR-42·AC-38, REST 2개, 등록부 `approved`, VER-38. TASK-64부터 착수.

### 2026-09-24 — 비밀번호 재설정 요청과 DCR-009 제안

- 사용자 요청: "비밀번호 재설정도 함께 추가"(TASK-64 착수 직전 중단 후).
- 조사: 비밀번호를 바꾸는 경로가 **웹·API 모두 없다**. 원장 비밀번호는 설정값으로 최초 1회만 정해진다. 클라이언트 안내문의 "이전 날 핑수님이 직접 비밀번호를 새로 정해 주세요"를 지킬 수 없는 상태였다.
- 사용자 결정: 임시 비밀번호 **변경 강제**(`app_user.must_change_password` 추가).
- [DCR-009](./DCR-009-비밀번호-변경과-재설정.md) 작성, 승인 요청. 본인 변경·원장 재설정·변경 강제(서버 공통 스코프 검사에서 거부)·세션 무효화·잠금 해제·감사 로그.
- **사용자 승인(2026-09-24 22:34) → 기준선 `v10` 발행.** FR-02 보강·AC-39, REST 2개, `app_user.must_change_password`, VER-39. TASK-64에 포함해 구현.

### 2026-09-24 — TASK-64 계정 관리·비밀번호 완료 (FR-02, DCR-009, 기준선 v10)

- 선행 테스트: API [`test_password.py`](../../../apps/api/tests/test_password.py) 12건 — 본인 변경(틀린 현재 비밀번호 400, 성공 후 이전 비밀번호 401, 짧거나 같은 비밀번호 422, 다른 세션만 끊김), 원장 재설정(기존 로그인 끊김 → 임시 비밀번호 로그인 → 다른 API 403 → 변경 후 정상), 재설정의 잠금 해제, 강사·다른 캠퍼스 403·본인 422, 감사 로그에 값 없음, `POST /users` 새 계정과 설정값 최초 원장의 변경 강제, 기존 계정은 강제 없음, 마지막 활성 원장 강등·비활성 409. 12건 모두 Red(404·칸 없음·200) 확인 후 구현.
- 웹 선행 테스트 11건 Red(모듈 없음) → Green: `PasswordChange.test.tsx`(요청 본문, 확인 불일치 시 미전송, 서버 메시지, **강제 화면에서 메뉴가 안 보이다가 변경 후 보임**, 상단 버튼), `AccountsSection.test.tsx`(목록, 추가 본문, 수정 본문, 409 메시지, 재설정 본문·안내, 본인 행에 재설정 버튼 없음).
- **테스트 방법 변경 1건:** "다른 기기의 세션"을 두 번째 `TestClient`로 흉내 냈더니 두 클라이언트가 서로 다른 이벤트 루프에서 같은 DB 연결 풀을 써 `attached to a different loop` 오류·멈춤이 났다. 한 클라이언트에서 세션 쿠키를 받아 두고 바꿔 끼우는 방식으로 바꿨다.
- 구현 결정(기준선 안): 틀린 현재 비밀번호는 로그인 실패 횟수에 넣는다(DCR-009 "로그인 실패 지연 규칙 적용" — 로그인과 같은 `_record_failure` 공유). 최초 원장의 변경 강제는 설정값으로 **새로 만든** 경우만(비밀번호가 비어 있던 기존 계정에 설정값을 넣는 경우는 제외 — DCR 문구대로). 원장 0명 방지는 계획의 위험 항목에 따라 API 409 + 화면 메시지로 막았다. `POST /auth/password`는 변경 강제 중에도 불러야 하므로 공통 스코프 검사를 거치지 않고, 라우트 순회 테스트의 예외 목록(`/auth/me` 등과 같은 부류)에 넣었다.
- 계정 관리는 학원 설정 화면 아래 카드(원장만). 1280·390px 스크린샷에서 390px의 역할·상태 글자가 한 자씩 줄바꿈되어 `whitespace-nowrap`을 줬다(표는 카드 안에서 가로 스크롤). `ops/verify/responsive.py` 응답 스텁에 계정 목록과 `must_change_password`를 추가했다.
- 검증: API 218건 통과(1 skip, 기존. 마이그레이션 왕복 포함), 웹 90건, `npm run build`(tsc 포함), VER-35 통과.
- 테스트 운영 영향: 기존 `director` 계정은 강제 대상이 아니다(칸 기본값 거짓). 이후 원장이 새로 만든 계정은 첫 로그인에서 비밀번호를 정해야 한다.
- 배포: 백업 `~/mathdesk-backups/20260924-225811` 후 `compose.testops.yaml up -d --build`, 마이그레이션 `52183a89ef87 → b7e4c1d2a9f0` 적용. 공개 주소에서 `director` 로그인 → `/auth/me`의 `must_change_password: false`, `GET /users` 200, 틀린 현재 비밀번호 400 확인(실패 횟수는 재로그인으로 0 복귀). 테스트 운영에 계정을 새로 만들지는 않았다.

### 2026-09-24 — TASK-65 반 담당 강사 지정 완료 (FR-07)

- 선행 테스트: API [`test_class_teacher.py`](../../../apps/api/tests/test_class_teacher.py) 4건 — 같은 캠퍼스 강사 지정 후 그 강사의 반 목록에 보임, 다른 캠퍼스 원장·같은 캠퍼스 원장·없는 ID·사용 안 함 강사 422, 나중에 사용 안 함이 된 기존 담당은 반 수정 시 유지, 수정으로 다른 캠퍼스 사용자 지정 422. 2건 Red(201·200 — 검증 없음 확인). 웹 `ClassesPage.test.tsx` 4건 추가 — 선택지(지정 안 함·사용 중인 강사만), 등록 본문 `teacher_id`, 목록의 강사 이름과 수정 본문 `teacher_id: null`, 사용 안 함 기존 담당 유지, 강사 로그인 시 선택 없음·`/users` 미호출. 3건 Red.
- 내 실수 1건: 목록 이름 확인을 `/김강사/`로 찾아 선택지의 같은 글자와 겹쳤다. 목록 문자열 전체로 찾게 고쳤다.
- 구현 결정(기준선 안): 담당은 "강사" 역할만(계획 목표의 "캠퍼스의 활성 강사 목록"). 원장이 직접 가르치는 반이 필요하면 원장 계정은 이미 모든 반을 보므로 지정이 필요 없다. 422 메시지는 다른 캠퍼스 정보를 드러내지 않는다. 같은 변경에서 `auth.py`·`users.py`의 폐기 예정 상수 `HTTP_422_UNPROCESSABLE_ENTITY`를 저장소 관례(`_CONTENT`)로 맞췄다.
- 검증: API 222건 통과(1 skip, 기존), 웹 94건, `npm run build`, VER-35 통과, 1280px 스크린샷(반 등록 폼의 담당 강사 칸, 목록 `고3 윤A · 고2 · 강사01`).

### 2026-09-24 — TASK-66 주간 시간표 완료 (DCR-008, FR-42)

- 선행 테스트: API [`test_timetable.py`](../../../apps/api/tests/test_timetable.py) 7건 — 원장은 모든 활성 반+강사 이름·요일→시각 순·`end_time` 계산, 강사는 담당 반만(미등록 담당 반은 `unscheduled`), 다른 캠퍼스 반 없음, 미등록·비활성 처리, 수업 길이 90분으로 바꾸면 끝 시각이 따라 바뀜(23:00+90분 → 00:30), 수업 길이 원장 전용·30~480 범위, 캠퍼스별 값. 7건 Red(404) 확인. 웹 8건 Red(모듈 없음) → Green: 블록 위치(`top`)·길이(`height`=120px)·시간 축, 겹친 수업 50% 폭, 미등록 묶음, 좁은 화면 요일별 목록, 강사 화면엔 선택·이름 없음, 원장 강사별 거르기(담당 없음 포함), 빈 상태, 수업 길이 저장 본문.
- AC-38 대응: ① 강사 담당 반만 — API 역할 스코프(기존 `_visible_classes` 재사용) ② 원장 전체+강사 이름+강사별 — API·웹 ③ 수업 길이 변경 → 블록 길이 — API `end_time`·웹 `height`가 `class_minutes`를 따름 ④ 미등록 — API·웹 ⑤ 비활성 제외 — API.
- 구현 결정(기준선 안): 강사 선택지는 `/users` 대신 시간표 응답의 강사 이름에서 만든다(DCR-008 — 강사가 `/users`를 부를 필요가 없게 서버가 이름을 붙임). 격자는 768px(`md`) 이상, 그 아래는 요일별 목록. 자정을 넘기는 수업은 격자에서 24시로 자른다.
- 스크린샷(1280·390px, 합성 7개 수업): 겹친 두 수업이 나란히 설 때 "18:00~20:0"처럼 시각이 잘려, `~` 뒤에서 줄이 바뀌게 고쳤다. `ops/verify/responsive.py`에 화면과 응답 스텁 추가.
- 검증: API 229건 통과(1 skip, 기존), 웹 102건, `npm run build`, VER-35 통과(주간 시간표 390·768·1280px 포함).

### 2026-09-24 — 수업 길이 기본값 4시간 (DCR-010, 기준선 v11)

- 사용자 지시: "수업시간은 클래스당 4시간으로 수정해줘. 2시간이 아니라 4시간이래"(클라이언트 확인). DCR-008의 "2시간(120분)"을 정정한다.
- 승인된 FR-42의 기본값이 바뀌므로 [DCR-010](./DCR-010-수업-길이-4시간.md)으로 기록하고 사용자 지시를 승인 근거로 기준선 `v11` 발행. 구조·계약·데이터 모델은 그대로다.
- TDD: `test_timetable.py`의 기본값 기대치 240·끝 시각 22:00으로 바꿔 2건 Red(`120 == 240`) → `DEFAULT_CLASS_MINUTES = 240`으로 Green. 웹의 응답 없을 때 대체값도 240. VER-35 스텁을 4시간 수업으로 바꿔 격자 스크린샷 확인(겹친 수업 배치 정상).
- 테스트 운영은 수업 길이를 저장한 적이 없어 배포만으로 240분이 된다.
- 검증: API 229건 통과(1 skip, 기존), 웹 페이지 테스트 77건, `npm run build`, VER-35 통과.

### 2026-09-24 — 반 이름 검토와 DCR-011 제안

- 사용자 질문: 반 이름이 "고1 인A"로 보이는 이유. 조사 결과 테스트 운영 DB의 반 5·6은 **이름 칸에 "고1 인A"·"고1 인B", 학년 칸에 "1"로 입력된 것**이다(시스템이 합치지 않는다). 반 관리 목록만 `이름 · 학년`, 나머지 화면은 이름만 보인다. 이름을 "인A"로 바꿔도 모든 기록은 반 ID로 연결되어 유지되고, 학부모 발송·리포트에는 반 이름이 없다. 다만 학년이 다른 같은 이름의 반이 생기면 이름만 보이는 화면에서 구분되지 않는다고 보고했다. 테스트 운영 데이터는 바꾸지 않았다.
- 사용자 요청: 원장이 반 이름을 바꿀 수 있는지, 강사도 가능해야 한다. 조사: 원장은 가능, 강사는 서버가 막는다(`require_director`). 권한 매트릭스는 모호("반 생성·삭제 불가"만). **강사 화면에 반 등록 폼·[수정]·[비활성]이 보이는데 누르면 오류만 난다**(결함).
- 사용자 결정: 강사 수정 범위 "이름·학년·시간표"(담당 반 한정, 담당 지정·활성·삭제는 원장만).
- [DCR-011](./DCR-011-강사의-담당-반-수정.md) 작성, 승인 요청.
- **사용자 승인(2026-09-24 23:45) → 기준선 `v12` 발행.** FR-07·역할별 권한 보강, AC-40, 권한 매트릭스, VER-40. TASK-67로 구현.

### 2026-09-24 — TASK-67 강사의 담당 반 수정 완료 (DCR-011, 기준선 v12)

- 선행 테스트: API [`test_class_teacher_edit.py`](../../../apps/api/tests/test_class_teacher_edit.py) 6건 — 강사가 담당 반 이름·학년·시간표 수정 200·반영, 담당 아닌 반 403·무변경, 담당 반의 `teacher_id`·`is_active` 변경 403·무변경(2건), 반 등록·삭제 403 유지, 감사 로그 `class.update`(detail `name`, target `class:{id}`). 2건 Red(403·로그 없음) — 나머지 4건은 기존 원장 전용 검사로 이미 통과하던 거부 규칙이며 새 구현 뒤에도 유지되는지 지키는 테스트다. 웹 3건 추가(강사 화면에 등록 폼·[비활성]·활성 여부·담당 강사 없음, 비활성 반에서도 삭제 없음, 이름 수정 본문에 현재 담당·활성 값) — 2건 Red.
- **기존 웹 테스트 조정:** `ClassesPage.test.tsx`의 `renderPage()` 기본값을 원장 화면(`isDirector`)으로 바꿨다. 기존 테스트는 반 등록·비활성·삭제 같은 원장 기능을 다루므로 의미는 같다. 강사 로그인 시 `/users`를 부르지 않는 기존 테스트만 강사 화면으로 명시했다.
- 구현 결정(기준선 안): 강사의 감사 로그 detail은 바뀐 칸 이름만 적는다(값은 적지 않음). 원장의 반 수정은 기존처럼 감사 로그를 남기지 않는다(DCR 범위 밖). 등록 폼의 담당 강사 칸은 이제 원장 블록 안에 있어 중복 조건을 없앴다.
- 검증: API 235건 통과(1 skip, 기존), 웹 105건, `npm run build`, VER-35 통과.

### 2026-09-25 — 로그인 12시간 만에 끊기는 버그와 끊김 안내 (경량 경로, 버그 수정)

- 사용자 보고: 강사 계정을 만들 때 "인증이 필요합니다". 테스트 운영 조사: 쓰던 세션 33은 02:35:08(UTC) 로그인, 마지막 정상 요청 14:35:05 — **로그인 후 정확히 12시간 직전**. 이후 `GET/POST /api/users`가 쿠키 없이 401. 서버 세션은 살아 있었다.
- 원인: 설계는 "유휴 만료 12시간"인데 쿠키 `Max-Age`를 **로그인 때만** 줘서 브라우저 쿠키가 로그인 12시간 뒤에 무조건 사라졌다(서버의 유휴 검사와 불일치). 함께 발견: 사용 중 401이 나도 화면이 그대로 남아 서버 메시지만 보였다.
- 재현 테스트 먼저: API `test_auth.py` — 로그인 뒤 `GET /auth/me`·`GET /students` 응답이 같은 토큰의 쿠키를 `Max-Age=43200`·HttpOnly·SameSite=Lax로 다시 주는지(Red: set-cookie 없음), 거부된 요청은 쿠키를 주지 않음. 웹 `App.test.tsx` — 로그인 확인 뒤 다른 요청이 401이면 로그인 화면 + "로그인이 만료되었습니다. 다시 로그인해 주세요."(Red), 처음부터 미로그인이면 안내 없음, 로그인 실패(401) 메시지는 그대로.
- 수정: `auth._set_session_cookie`로 쿠키 설정을 한곳에 모으고 `current_user`가 통과할 때마다 다시 설정(슬라이딩). 웹 `api.ts`가 `/auth/login`·`/auth/me` 외의 401에서 `mathdesk:session-expired` 이벤트를 알리고(`request`와 파일 업로드 2곳), `App`이 받아 로그인 화면으로 돌아가며 안내를 띄운다.
- 동작·계약 변경 없이 설계(유휴 12시간)대로 되돌리는 버그 수정이라 경량 경로. 파일을 직접 돌려주는 응답(이미지·다운로드)은 쿠키를 다시 주지 않지만 같은 화면의 다른 요청이 늘려 준다.
- 검증: API 237건 통과(1 skip, 기존), 웹 108건, `npm run build`, VER-35 통과, 만료 안내 화면 스크린샷 확인.

### 2026-09-25 — 테스트 운영 점검: 등원 0/0명, 반 배정 방법, 출결 잠금 (조사만, 코드 변경 없음)

- **"등원 현황 0/0명":** 활성 반 고1 인A·인B에 배정(enrollment)이 0건이었다. 학생 47명은 모두 비활성으로 돌린 옛 합성 반(고2 윤B·윤C·고1 윤D)에 배정. 코드 결함 아님 — 원인은 데이터. 사용자에게 [명단] 배정 방법, 배정 시작일이 항상 오늘이라 지난 수업일엔 안 보이는 점, 빈 반 안내가 없는 점을 보고.
- **반 배정·변경 방법 질문:** 학생 화면엔 반 선택이 없고 반 목록의 [명단]에서 배정·해제(원장 전용). 이동은 이전 반 [해제] + 새 반 [배정] 두 단계, 한 학생이 여러 반에 동시 배정 가능(해제를 빠뜨리면 두 반 모두에 나온다), 비활성 반 명단은 [비활성 포함]을 켜야 보인다.
- **"출결 버튼이 눌리지 않음":** 고1 인A 9/25 수업이 9/25 00:08(KST)에 `director`가 [확인]을 눌러 출결 확정(`attendance.confirm`) 상태였다 — FR-09 설계대로의 잠금. 잠금 표시는 버튼이 약간 흐려지는 것과 표 아래 [편집] 버튼 이름뿐이고, 비활성 버튼이라 눌러도 반응이 없었다(스크린샷으로 확인). 사용자도 "눈치채기 쉽지 않았다".
- **사용자 결정·요청(2026-09-25):**
  - 학생/반 관리를 [학생]·[반] 하위 탭으로 분리 → TASK-68(내 의견: 찬성, 주소별 탭 권장)
  - 빈 반 안내 → TASK-69, 반 배정 시작일 선택 → TASK-71(FR-08 안의 화면 미구현분이라 DCR 없음)
  - 출결 잠금 알림은 권고안(안내 띠 + 잠긴 칸 클릭 피드백 + 버튼 이름·열 🔒) 그대로, **확정한 사람 이름은 표시 안 함** → TASK-70
  - 권장 순서 3→1→4→2 = **TASK-68 → 69 → 70 → 71**
  - 결정 전 제안: 학생 목록에 "반" 칸, 명단 다중 배정·반 옮기기 한 동작(아래 인계 절)
- 테스트 운영 데이터(클라이언트 입력 가능성)는 바꾸지 않았다.

### 2026-09-25 — TASK-68 학생/반 관리 탭 분리 완료

- 선행 테스트: 웹 [`App.test.tsx`](../../../apps/web/src/App.test.tsx) 3건 — `/students`에서 학생 관리만 보이고 [학생] 탭·상단 "학생/반 관리"가 선택 상태, `/students/classes`에서 반 관리만 보이고 [반] 탭·상단 메뉴가 선택 상태, 탭을 눌러 오가기. 3건 Red(두 화면이 한 주소에 함께 있음·반 주소 없음·탭 없음) → Green. `mountApp`에 시작 주소 인자를 더했다.
- 구현: [`components/ManageTabs.tsx`](../../../apps/web/src/components/ManageTabs.tsx)가 탭 링크(`NavLink`) + `Outlet`을 그리는 레이아웃 라우트다. `App.tsx`에서 `/students` 아래 `index`(학생)·`classes`(반)로 나눴다. 두 화면 사이 간격이던 `StudentsPage`의 `mb-8`은 뺐다.
- **계획과 다른 점(내부 세부):** 계획은 반 탭 주소를 `/classes`로 적었으나 `/students/classes`로 정했다. 상단 메뉴 `NavLink('/students')`가 하위 주소에서 저절로 선택 상태가 되어 `AppShell` 변경이 필요 없다(최소 diff). 사용자에게 보이는 동작(탭별 주소, 새로 고침·뒤로 가기 유지, 메뉴 선택 표시)은 같다. TASK-69의 안내 링크는 이 주소를 쓴다.
- 설계 문서: `docs/design.md`에 라우트·화면 구성 표기가 없어 갱신할 곳이 없었다(기준선 의미 변경 없음).
- 검증: 웹 111건 통과(23 파일), `npm run build`, VER-35 통과 — BROWSE에 "학생 관리 `/students`"·"반 관리 `/students/classes`"를 나눠 넣고 390·768·1280px 모두 넘침 없음. 1280·390px 스크린샷으로 탭 모양 확인(390px 학교명 줄바꿈은 기존 기능 공백 항목 그대로).
- 배포: 백업 `~/mathdesk-backups/20260925-003503` 후 `docker compose -f compose.testops.yaml up -d --build`. 공개 주소 `/api/health` ok, `/students/classes` 200, 제공 번들 `index-BRr0eOPi.js`가 로컬 빌드와 같음.

### 2026-09-25 — TASK-69 빈 반 안내 완료

- 선행 테스트: 웹 [`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx) 2건 — 그 수업일 명단이 0명이면 "이 날짜에 이 반에 배정된 학생이 없습니다" 안내와 `/students/classes` 링크, 학생이 있으면 안내 없음. 앞 1건 Red(안내 없음) → Green, 뒤 1건은 안내가 엉뚱하게 뜨지 않는지 지키는 테스트라 처음부터 통과. 링크 때문에 `renderPage()`를 `MemoryRouter`로 감쌌다.
- 구현: `DailyPage.tsx` 표 카드 안, 표 바로 아래에 안내 문단(`records.length === 0`일 때). 문구는 계획대로 "이 날짜에"를 넣어 배정은 있으나 시작일이 수업일 뒤인 경우도 틀리지 않게 했다. "0 / 0명" 표시는 그대로 둔다.
- 확인한 것: [명단] 버튼은 강사 화면에도 보여 링크 대상은 역할과 관계없이 같다(배정 자체는 원장 전용 — 기존 규칙).
- 검증: 웹 113건 통과, `npm run build`, VER-35 통과, 빈 반 일일 입력 1280px 스크린샷 확인.
- 배포: 백업 `~/mathdesk-backups/20260925-003813` 후 `up -d --build`, `/api/health` ok, 제공 번들 `index-DWf6TXZ9.js` = 로컬 빌드. 테스트 운영의 고1 인A·인B(배정 0건)에 이 안내가 보이게 된다.

### 2026-09-25 — TASK-70 출결 잠금 알림 강화 (배포, 사용자 육안 확인 대기)

- **범위: 대시보드에도 적용.** 계획의 변경 대상은 일일 입력뿐이었으나 대시보드의 "반별 출결 체크"도 같은 출결 칸·[확인]/[편집]·잠금을 쓴다(사용자가 겪은 화면이 어느 쪽인지 기록에 없음). 한쪽만 바꾸면 화면마다 버튼 이름이 달라지므로 공용 컴포넌트에 넣어 두 화면 모두 적용했다. 동작 규칙(FR-09)은 그대로다.
- 선행 테스트: 웹 [`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx) 3건 — 잠김 시 띠("9/18 출결이 확정되어 잠겨 있습니다(M/D HH:MM 확정). 과제·테스트는 그대로 입력할 수 있습니다.")·열 제목 "출결 상태 🔒"·띠의 [확정 해제]가 `unlock` 호출, 잠긴 칸의 [출석] 클릭·사유 입력이 값을 바꾸지 않고 칸 옆에 "확정됨 · [확정 해제] 후 수정", 잠금 전 버튼 이름 [출결 확정]·열 제목에 🔒 없음. [`DashboardPage.test.tsx`](../../../apps/web/src/pages/DashboardPage.test.tsx)의 기존 확정 테스트를 새 이름·`aria-disabled`·띠·칸 옆 안내로 갱신. 4건 Red → Green.
- 구현: [`AttendanceButtons.tsx`](../../../apps/web/src/components/AttendanceButtons.tsx) — 잠긴 칸은 `disabled` 대신 `aria-disabled`(버튼)·`readOnly`(사유)로 두어 클릭을 받고, 클릭 시 칸 옆 안내 + `onLocked`. `AttendanceLockBanner`(경고색 띠, 잠긴 칸을 누를 때마다 1.2초 `animate-pulse`+테두리 강조, [확정 해제]). 확정한 사람 이름은 없다(서버 변경 없음). 확정 시각은 브라우저 로컬 시각 `M/D HH:MM`. 버튼 이름 [확인]/[편집] → [출결 확정]/[확정 해제], 요청 중에는 비활성. 대시보드 설명 문구도 "[출결 확정]"으로.
- **함께 고친 기존 결함(`ui/toggle.tsx`):** 눌린 토글(출석·B 등급 등)에 마우스를 올리면 outline의 `hover:bg-accent`가 남아 흰 글자만 남고 버튼이 사라져 보였다(잠금 전에도 재현, 스크린샷 확인). 잠긴 버튼이 이제 hover를 받아 더 자주 보이게 되므로 원인인 `TONE`에 같은 색의 `hover:`를 더했다. CSS hover라 jsdom 테스트 대신 스크린샷으로 확인.
- 검증: 웹 116건 통과, `npm run build`(tsc 포함), VER-35 통과. 스크린샷: 일일 입력 1280px(띠·🔒·칸 옆 안내·강조 테두리), 대시보드 390px(띠 줄바꿈 정상), 잠금 전 눌린 버튼 hover 전후.
- 배포: 백업 `~/mathdesk-backups/20260925-004537` 후 `up -d --build`, `/api/health` ok, 번들 `index-DL_DYCVq.js` = 로컬 빌드.
- 남은 것: 사용자 육안 확인(계획의 완료 조건). 테스트 운영의 고1 인A 9/25 수업이 확정 상태라 바로 볼 수 있다.

### 2026-09-25 — TASK-71 반 배정 시작일 선택 완료

- 선행 테스트(웹 [`ClassesPage.test.tsx`](../../../apps/web/src/pages/ClassesPage.test.tsx) 3건): 시작일 칸(기본 오늘)에서 고른 날짜로 `POST` 본문 `start_date`, 명단에 시작 전인 배정은 남고 끝난 배정은 빠짐(목이 서버의 `on` 필터를 그대로 흉내), 시작 전인 배정은 [해제] 대신 [취소] → `DELETE`. 모두 Red → Green. 기존 "오늘 배정" 테스트는 기본값 확인으로 그대로 통과.
- 구현: `RosterDialog`에 "시작일" 날짜 칸. 명단 조회를 `?on=오늘` 대신 전체 조회 + 화면에서 `end_date` 없음 또는 `>= 오늘`만 남기기로 바꿨다 — 오늘 기준 조회는 미래 시작 배정을 숨겨 학생 선택지에 다시 나오고 중복 배정을 부른다(계획의 위험 항목). 시작 전인 배정은 종료일(오늘)이 시작일보다 앞서 해제가 422로 거절되므로 서버의 "오등록 취소" `DELETE`를 쓰는 [취소]를 보인다(`api.ts` `cancelEnrollment`) — 시작 전이라 지울 이력이 없다.
- **서버 입력 검증 추가(`masterdata.create_enrollment`):** 같은 반·같은 학생에 기간이 겹치는 배정을 422 "이 반에 기간이 겹치는 배정이 이미 있습니다."로 거절. 겹치면 일일 명단 조인에서 학생이 두 번 나온다. 시작일을 고를 수 있게 되며 화면에서도 만들 수 있게 되어 신뢰 경계에서 막았다. 재현 테스트 [`test_masterdata.py`](../../../apps/api/tests/test_masterdata.py) `test_enrollment_cannot_overlap_an_existing_period` Red(`201 == 422`) → Green. 테스트 운영 DB의 기존 겹침 배정은 0건(읽기 전용 조회).
- 해제 종료일 선택은 **검토 후 보류**: 해제의 주 용도는 반 이동이며, 사용자 결정 대기 중인 제안 ②(반 옮기기 한 동작)가 날짜를 함께 다룬다. 그 결정 때 같이 정한다. 기능 공백 항목은 그대로 둔다.
- 완료 조건 "과거 날짜 배정이 해당 수업일 일일 입력에 보임": 서버는 이미 `start_date <= 수업일`로 명단을 만들며 기존 `test_daily_lists_students_enrolled_on_that_date`(03-02 시작 배정이 09-18 명단에)가 보장한다. 화면은 그 `start_date`를 보낼 수 있게 된 것이다.
- 검증: API 238건 통과(1 skip, 기존 — 겹침 검사 전 전체 실행, 뒤이어 생성 시 종료일 검사를 빼고 관련 33건 재실행), 웹 119건, `npm run build`, VER-35 통과, 명단 대화상자 1280·390px 스크린샷(한 줄 배치 정상).
- 배포: 백업 `~/mathdesk-backups/20260925-005432` 후 `up -d --build`(마이그레이션 없음), `/api/health` ok, 번들 `index-Di57t3s1.js` = 로컬 빌드.

### 2026-09-25 — 사용자 결정: 제안 ①·② 진행

- 사용자: "2번 진행하자" → 확인 질문에 "제안 ①·② 둘 다". ① 학생 목록 "반" 칸 = TASK-72, ② 명단 다중 배정·반 옮기기 = TASK-73(해제 종료일은 옮기기가 시작일 전날로 정함).
- DCR 판단: 둘 다 기존 API(`GET /classes?include_inactive=true`, `GET/POST/PATCH /classes/{id}/enrollments`) 조합으로 되며 요구사항(FR-05 표시, FR-08 배정·해제)·데이터·권한 변경이 없다 → DCR 없이 경량 경로. 서버 집계 필드나 일괄 배정 엔드포인트는 계약 추가라 택하지 않았다.

### 2026-09-25 — TASK-72 학생 목록 "반" 칸 완료

- 선행 테스트: 웹 [`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) 1건 — "반" 열 제목, 두 반 배정 학생 "고1 인A, 고1 인B", 비활성 반 "고2 윤B (비활성)", 미배정 "—". Red(열 없음) → Green.
- 구현: [`lib/currentClasses.ts`](../../../apps/web/src/lib/currentClasses.ts) `useCurrentClasses()` — 반 목록(비활성 포함, 쿼리 키 `['classes', true]`는 반 탭과 공유) + 반마다 `?on=오늘` 명단(`['enrollments', 반 id, 오늘]` — 명단 대화상자의 `['enrollments', 반 id]` 무효화에 함께 걸린다). TASK-73이 같은 훅을 쓴다. 강사는 서버가 주는 담당 반 범위만 보인다.
- 함께 해결: 390px 학교명 글자 단위 줄바꿈(기능 공백 항목) — 학교·반 칸에 `break-keep`(한국어 단어 단위 줄바꿈).
- 검증: 웹 120건, `npm run build`, VER-35 통과, 1280·390px 스크린샷.
- 배포: 백업 `~/mathdesk-backups/20260925-123143` 후 `up -d --build`, `/api/health` ok, 번들 `index-Bg_fpzcD.js` = 로컬 빌드.

### 2026-09-25 — TASK-73 명단 다중 배정·반 옮기기 (배포, 사용자 확인 대기)

- 선행 테스트(웹 [`ClassesPage.test.tsx`](../../../apps/web/src/pages/ClassesPage.test.tsx)): 신규 3건 — [전체 선택]으로 후보 3명 → 학생별 `POST` 3건·"3명 배정했습니다", 가져올 반(비활성 반 9) 선택 시 그 반 학생만 후보, 옮기기 켜고 시작일 2026-09-01 → 학생마다 `POST` 뒤 이전 반 `PATCH end_date=2026-08-31`(순서까지 확인), 한 학생의 `POST`가 422면 그 학생의 이전 반은 건드리지 않고 "김정현: …" 실패 목록·"1명 옮겼습니다". 기존 단일 선택 테스트 3건은 체크 목록 조작으로 갱신(검증 내용은 같음). 6건 Red → Green.
- 구현(`RosterDialog`): 단일 학생 선택을 체크 목록(현재 반 함께 표시 — TASK-72의 `useCurrentClasses` 재사용)·[전체 선택]·"가져올 반"(전체 학생 / 다른 반, 비활성 포함)으로 바꿨다. 가져올 반을 고르면 "○○ 배정은 {시작일 전날}까지로 끝냅니다(반 옮기기)" 체크 칸. 실행은 학생마다 순차로 새 배정 → 성공 시 이전 반 종료(요청 사이 실패해도 학생이 어느 반에서도 빠지지 않고 두 반에 남아 보인다). 진행 중 버튼은 "처리 중…", 끝나면 완료 수와 실패 학생·사유. `lib/date.ts`에 `dayBefore`(로컬 달력 기준 전날)를 더하고 `today`와 날짜 형식을 공유하게 정리.
- TASK-71에서 보류한 해제 종료일은 옮기기가 "시작일 전날"로 정한다. 단독 [해제]의 종료일은 여전히 오늘(기능 공백 항목 유지).
- 검증: 웹 123건, `npm run build`(tsc 포함), VER-35 통과, 비활성 반 47명 옮기기 화면 1280·390px 스크린샷.
- 배포: 백업 `~/mathdesk-backups/20260925-123842` 후 `up -d --build`, `/api/health` ok, 번들 `index-C5tFVFAd.js` = 로컬 빌드.
- 남은 것: 사용자 확인(계획의 완료 조건). 테스트 운영에서 고1 인A [명단] → 가져올 반 "고2 윤B (비활성)" 등으로 실제 이동해 볼 수 있다(실데이터가 바뀌므로 사용자가 직접).

### 2026-09-25 — TASK-70 사용자 확인 완료

- 사용자: "Task70은 확인완료야. 73은 확인해볼게" → TASK-70 `completed`(2026-09-25 18:55). TASK-73은 사용자 확인 중.

### 2026-09-25 — 대시보드 항목 링크 검토 (조사만, 코드 변경 없음)

- 사용자 요청: 종합 대시보드 항목을 누르면 해당 화면으로 이동하는 링크 — 검토 후 구현 결정.
- 목적지안: 총 재원생 → 학생 탭 `/students`, 활성 N개 반 → 반 탭 `/students/classes`, 등원 현황·반별 출결 체크 → 일일 입력(같은 반·날짜), 금주 과제 완수율·주간테스트 평균 → 성적 통계(같은 반, 그 주 월~일 — 두 KPI는 선택 반·선택 날짜의 주 기준이고 통계 화면에 학생별 테스트 평균·과제 완수율이 있다), 지난 수업 진도 & 과제 → 일일 입력(그 수업일).
- 발견: ① 일일 입력·성적 통계·대시보드 모두 반·날짜를 화면 내부 상태로만 가져 주소로 받을 수 없다(`useSearchParams` 사용처 없음) — 링크만 달면 첫 번째 반·오늘로 열려 보던 반과 달라지고, 뒤로 가기 때 대시보드 선택도 초기화된다. 세 화면이 `?class=&date=`(통계는 `?class=&start=&end=`)를 초기값으로 읽어야 한다. ② 대시보드 출결 체크의 미저장 입력은 이동 시 사라진다(일일 입력에만 확인 창이 있다). ③ 대시보드는 휴대폰 지원 화면이지만 일일 입력은 데스크톱 전제. ④ 강사는 담당 반만 보이므로 권한 문제 없음. ⑤ FR-15는 KPI 표시만 정해 링크는 화면 탐색 추가 — DCR 불필요, 서버 변경 없음.
- 사용자 결정 대기: 구현 여부, 과제 완수율 목적지(통계 권장), 대시보드 자체 주소 유지(권장), 클릭 방식(타일 전체 권장).

### 2026-09-25 — TASK-74 대시보드 항목 링크 완료

- 사용자: 검토 결과를 보고 "진행시켜" → 권장안(타일 전체 클릭, 과제 완수율 → 성적 통계, 대시보드 주소에 반·날짜 유지)으로 진행.
- 선행 테스트 5건(모두 Red → Green): [`DashboardPage.test.tsx`](../../../apps/web/src/pages/DashboardPage.test.tsx) — `/?class=1&date=2026-09-20`으로 열면 그 값으로 조회하고, 47명 → `/students`, 활성 4개 반 → `/students/classes`, 등원 현황·"일일 입력에서 열기" → `/daily?class=1&date=2026-09-20`, 과제 완수율·테스트 평균 → `/stats?class=1&start=2026-09-14&end=2026-09-20`(그 주 월~일), "2026-09-18 수업 열기" → 그 수업일 일일 입력. 출결 미저장 입력이 있으면 확인 창(취소 시 머묾, 확인 시 이동), 없으면 묻지 않음. [`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx)·[`StatsPage.test.tsx`](../../../apps/web/src/pages/StatsPage.test.tsx) — 주소의 반·날짜(통계는 시작·종료)로 조회. 대시보드·통계 테스트를 `MemoryRouter`로 감쌌다.
- 구현: `Stat`에 `to`·`onClick` — 타일 전체가 링크(마우스를 올리면 테두리 강조, 제목 줄 "→", 키보드 포커스 테두리). 재원생 타일은 두 목적지라 "47명"·"활성 N개 반"을 각각 텍스트 링크로. 대시보드의 반·날짜는 `useSearchParams`(선택 변경은 `replace`라 방문 기록이 쌓이지 않는다). 일일 입력·통계는 주소 값을 초기값으로만 읽는다(화면 안에서 바꾼 값은 주소에 남기지 않음). `lib/date.ts`에 `weekOf`(서버 `_week_bounds`와 같은 월~일). 출결 카드 설명에 `break-keep`(390px에서 링크 옆으로 좁아져 글자 단위로 끊겼다).
- 범위 밖으로 남긴 것: 상단 메뉴로 이동할 때의 미저장 확인은 기존에도 없다(`BrowserRouter`라 `useBlocker`를 쓸 수 없다). 대시보드에서 반·날짜를 바꿀 때의 미저장 확인도 기존대로 없다.
- 검증: 웹 128건, `npm run build`(tsc 포함), VER-35 통과. 실제 브라우저 실측: `/?class=2&date=2026-09-23`에서 과제 완수율 클릭 → `/stats?class=2&start=2026-09-21&end=2026-09-27`, 반·시작·종료 칸이 그 값, 뒤로 가기 → 대시보드가 반 2·9/23 유지. 1280·390px 스크린샷.
- 배포: 백업 `~/mathdesk-backups/20260925-192248` 후 `up -d --build`, `/api/health` ok, 번들 `index-B_VZdlhq.js` = 로컬 빌드.

### 2026-09-28 — OMR 실사진 판독 2건 점검 (조사만, 코드 변경 없음)

- 사용자가 테스트 운영에서 휴대폰 사진(JPEG) 2장을 올렸다(시험 1, `omr_scan` 1·2, 둘 다 `needs_review`·미매칭). 첫 실사진이다(Q-08).
- 스캔 1 — 90° 회전: 원본은 EXIF Orientation 6이다. `cv2.imdecode`가 EXIF를 적용해 세로 이미지(5712×4284)가 되고, 그 안에서 답안지가 옆으로 누워 있다. `_corner_marks`는 이미지 기준 좌상·우상·좌하·우하 극값을 고르므로 모서리 이름이 90° 어긋난 채 가로 캔버스로 호모그래피된다 → 버블 좌표가 엉뚱한 곳을 읽어 거의 전 문항 `multi`·`blank`, 결시 `true`. 현재 판독기는 소폭 회전(AC-24의 3°)만 다루고 90°·180° 회전을 판별하지 않는다.
- 스캔 2 — 복수 마킹: 정합은 정확했다(템플릿 버블 겹침 확인). 버블 농도(0=흰색, 255=검정)는 마킹 186~222, **마킹 안 한 버블 64~163**, 빈 여백 약 101. 판정 규칙(농도 ≥ 70 그리고 ≥ 행 최댓값의 50%)은 R채널 드롭아웃으로 빈 버블이 0 근처가 되는 합성본 기준이라, 인쇄가 검정으로 남고 실내 조명으로 종이 자체가 어두운 사진에서는 빈 버블 일부(예: 6번 3·5번 선택지 102.7·103.4 ≥ 201.5×0.5)가 마킹으로 잡혔다. 무마킹 문항(20·21·22·29·30번)은 행 전체가 70을 넘어 `blank`가 아니라 `multi`가 됐다. 오른쪽 아래로 갈수록 빈 버블이 어둡다(조명 기울기).
- 시험 적용: 판정만 "행 중앙값보다 50 이상 진한 칸"으로 바꿔 스캔 2를 다시 읽으면 30문항·수험번호 `76173810`·홀수형이 사진과 모두 일치하고 플래그는 무마킹 5문항(`blank`)만 남았다. 사진 1장 기준이며 임계값은 확정값이 아니다.
- 기타: 수험번호 `76173810`인 학생이 테스트 운영에 없어 매칭 실패는 정상 동작이다. 시험 1에 정답표가 없어 채점 반영은 아직 불가.
- 사용자 확인 필요: 용지(흑백 인쇄본인지), 실제 운영의 촬영 방식(휴대폰·스캐너), 사진 추가 확보. 수정안(회전 판별, 조명 보정 + 행 기준 판정)은 결정 대기.

### 2026-09-28 — 사용자 결정: OMR 수정안 전량 승인

- 수정안 전량 승인 → [TASK-75](../../plan.md#task-75-omr-방향-자동-판별)(방향 판별)·[TASK-76](../../plan.md#task-76-omr-판정-기준--조명-보정)(판정 기준) 등록. RISK-01 완화책("샘플 확보 후 보정") 범위라 DCR 없음.
- 클라이언트 답: ① 양식은 PDF를 **흑백 프린터**로 출력하며 대부분 이렇게 쓸 예정 ② 운영은 **스캐너**, 다만 휴대폰 사진도 예외 처리로 읽을 수 있어야 함 ③ 추가 사진은 클라이언트에게 요청됨(며칠 소요) ④ 수험번호 `76173810`은 인식값이 맞음(DB에는 없는 번호) ⑤ 정답표는 없음 — 이번에는 판독값이 육안 판정값과 같은지만 본다.
- **실사진은 커밋하지 않는다.** 저장소가 공개(PUBLIC)이고 사진에 학생 이름·필적이 있다. 테스트는 실사진 조건을 흉내 낸 합성본으로 하고, 실사진 2장은 로컬 검증에만 쓴다.

### 2026-09-28 — TASK-75 OMR 방향 자동 판별 완료

- 선행 테스트([`test_omr.py`](../../../apps/api/tests/test_omr.py) `test_sideways_or_upside_down_sheet_reads_the_same`): AC-24 합성본을 90°·180°·270° 돌려 판독 → 3건 Red(수험번호 `????????`) → Green.
- 구현(`_register`): 모서리 마크 4개를 시계 방향으로 한 칸씩 돌려 네 가지 대응을 만들고, 각 변환의 역행렬로 윗변 타이밍 마크 40개 위치를 원본에서 찍어 가장 진한 방향을 고른다. 윗변에만 타이밍 마크 줄이 있어 방향이 하나로 정해진다. 캔버스 전체 변환은 고른 방향으로 한 번만 한다.
- 실사진: 스캔 1(EXIF 세로)이 정방향으로 정합됨(템플릿 버블 겹침 확인). 남은 복수 마킹 표시는 판정 기준 문제라 TASK-76에서 다룬다.
- 검증: `pytest tests/test_omr.py tests/test_omr_review.py tests/test_omr_scoring.py` 35건 통과(개발용 postgres 기동). 배포는 같은 파일을 고치는 TASK-76과 함께 한다.

### 2026-09-28 — TASK-76 OMR 판정 기준(조명 보정) 완료

- 합성 조건 추가([`omr_synthetic.py`](../../../apps/api/tests/omr_synthetic.py)): `monochrome`(흑백 출력 — 분홍 인쇄가 회색으로 남음), `dim`(누런 종이, 밝기 0.75→0.5 기울기). 빈 여백 농도 118(실사진 101)로 실사진보다 약간 가혹하다. 현재 코드로 실사진과 같은 전 문항 `multi`가 재현됐다.
- 선행 테스트 `test_black_and_white_print_photographed_under_uneven_light`: Red(수험번호 `????????`) → Green.
- 구현: 정합 뒤 R 채널을 종이 밝기로 나눈다(`_darkness` — 61px 창 닫힘 연산으로 종이 밝기 추정). 그 위에서 기존 규칙(절대 임계값·행 최댓값 비율·1·2위 차)을 그대로 쓰고 절대 임계값 기본값만 70 → **120**.
  - 기각: 조사 때 시험한 "행 중앙값 + 50" 규칙은 한 행에서 절반 이상 칠하면(5칸 중 3칸) 중앙값이 칠한 값이 되어 복수 마킹을 무마킹으로 놓친다. 배경 평탄화 뒤에는 절대 임계값이 다시 성립해 기존 규칙을 유지했다.
  - 평탄화 후 버블 농도(빈 칸 최대 / 칠한 칸 최소): 실사진 1·2 97·98 / 147, 합성 스캔 34 / 202, 합성 흑백·조명 67 / 206. 120은 가장 좁은 실사진 경계의 가운데다.
- 실사진 확인(로컬 전용, 커밋 안 함): 두 사진 모두 30문항·수험번호 `76173810`·홀수형·결시 아님이 육안 판정값과 일치, 표시는 무마킹 5문항(20·21·22·29·30번 — 실제로 비움)만.
- 검증: API 전체 `uv run pytest` 242 통과·1 건너뜀(기존 `test_report_visual.py`, 컨테이너 밖 글꼴). 30쪽 판독 1.96s → 2.71s(NFR-03 5분 이내).
- 남은 위험: 실사진은 한 장(같은 용지 2장)뿐이다. 더 진한 프린터·더 어두운 사진은 경계가 좁아질 수 있다 — `MATHDESK_OMR_ABS_TH`로 조정 가능, 클라이언트 추가 사진으로 재확인.
- 배포(TASK-75·76 함께): 백업 `~/mathdesk-backups/20260928-175618` 후 `up -d --build`, 마이그레이션 변경 없음, `/api/health` ok. 배포된 컨테이너에서 저장된 사진 2장을 읽기 전용으로 재판독 → 위 로컬 결과와 동일(`abs_th=120.0`). 기존 `omr_scan` 1·2의 판독 기록은 옛 결과 그대로다(재판독 기능 없음) — 화면에서 보려면 사진을 다시 올린다.

### 2026-09-28 — TASK-73 부분 확인과 해제 동작 검토

- 사용자: 다중 배정은 확인. 명단에서 [해제]하면 학생이 빠지지 않고 "종료"로 남는 것이 의도인지 질문 — 해제하면 전체(후보) 목록으로 돌아가고 해제 상태여야 한다는 의견.
- 원인: 해제가 종료일 = 오늘(당일 포함)이라 오늘 수업 명단에 남고, 명단 창은 `end_date >= 오늘`인 행을 보여 줘 내일에야 빠졌다. 그동안 후보 목록에도 돌아오지 않았다.
- 제안(승인됨): A. 해제 = "오늘 수업부터 이 반이 아님"(종료일 = 어제, 반 옮기기의 "시작일 전날"과 같은 규칙) + 확인 창 + 반 없는 학생 "미배정" 표기. 별도 "해제 상태" 값은 두지 않는다 — 학생 상태(재원·휴원·퇴원)는 반 소속과 별개이고 소속은 배정 기간에서 계산된다(데이터 모델 변경·DCR 불필요). 기각: B. 해제 종료일 직접 선택(대화상자가 복잡해지고 A로 요청이 해결됨).

### 2026-09-28 — TASK-77 해제 즉시 명단에서 빼기 완료

- 선행 테스트(웹 [`ClassesPage.test.tsx`](../../../apps/web/src/pages/ClassesPage.test.tsx)): 확인 후 `PATCH end_date=어제` → 명단에서 빠지고 후보 체크 목록에 나타남, 확인 취소 시 요청 없음, 오늘 시작한 배정은 `DELETE`. 기존 "오늘 종료로 남음" 테스트는 이 테스트로 바꿨다. [`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) "—" → "미배정". 4건 Red(확인 창 없음·PATCH 발생·DELETE 대신 PATCH·"미배정" 없음) → Green.
- 구현: `RosterDialog` 해제가 시작일이 오늘 이후면 `cancelEnrollment`, 아니면 `endEnrollment(어제)`. [해제]는 `window.confirm`(학생 목록의 퇴원·반 비활성과 같은 방식). `describeClasses`의 빈 값 "미배정" — 학생 목록 "반" 칸과 명단 후보의 현재 반 표시에 함께 쓰인다.
- 계획과 다른 점: 확인 창은 오늘 기록 유무와 관계없이 **항상** 뜬다. 유무를 알려면 새 API가 필요하고 기존 `GET /api/daily`는 조회 시 수업 기록을 만든다. 잘못 누른 해제도 막는다.
- 기능 공백 갱신: 단독 [해제]의 종료일은 이제 항상 어제(오늘 시작 배정은 삭제). 과거 날짜 종료는 여전히 API만.
- 검증: 웹 130건, `npm run build`(tsc 포함), VER-35 통과.
- 배포: 백업 `~/mathdesk-backups/20260928-181153` 후 `up -d --build`, `/api/health` ok, 번들 `index-7u__CXvO.js` = 로컬 빌드.
- 테스트 운영 데이터: 배포 전 방식으로 오늘 해제된 배정 2건(고1 인A, 배정 49·50, 종료일 2026-09-28)은 오늘까지 "종료"로 남고 내일 빠진다. 사용자 지시 없이 고치지 않았다.

### 2026-10-09 — TASK-73·77 사용자 확인 완료

- 사용자: 다중 배정(2026-09-28)에 이어 해제 동작(TASK-77)까지 "확인했어. 정리해줘" → TASK-73 `completed`(2026-10-09 12:00), TASK-77 완료 조건(사용자 확인) 충족.
- 배포 전 방식으로 해제됐던 배정 2건(고1 인A, 배정 49·50, 종료일 2026-09-28)은 기간이 지나 명단에서 자동으로 빠졌다. 오늘 이후 종료 배정 0건 확인 — 데이터 정리 불필요.

### 2026-10-11 — TASK-78 학생 목록에서 반 배정 완료

- 요청: 클라이언트가 학생 관리 탭에서 학생을 눌러 반을 배정하길 원함. 사용자 제안(반을 누르면 현재 반 목록 드롭다운) → 결정: **여러 반 체크 목록**(다중 배정을 이미 지원), **반 칸 클릭**으로 바로 펼침(학생 → 메뉴 → 반의 두 단계보다 한 번 적음). 기각: 단일 선택(다른 반 고르면 옮기기 — 두 반 이상인 학생 표시가 따로 필요), 이름·행 전체 클릭.
- 경량 경로: 기존 배정 API·원장 전용 권한을 그대로 쓰고 서버·데이터 변경이 없다. FR-08 화면 진입점 추가.
- 선행 테스트([`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) `class picker`): 운영 중 반 목록과 현재 배정 체크(비활성 미배정 반 제외), 체크 시 `POST start_date=오늘`, 해제 확인 후 `PATCH end_date=어제`, 오늘 시작 배정은 `DELETE`, 확인 취소 시 요청 없음, 강사·퇴원 학생은 열리지 않음. 5건 Red(반 칸에 버튼 없음) → Green. 강사 경우는 원래 없음이 기대값이라 처음부터 통과.
- 구현: `StudentsPage`의 `ClassPicker` — 체크는 `createEnrollment(오늘)`, 해제는 그 반의 오늘 명단에서 배정 행을 찾아 `releaseFromToday`. 해제 규칙과 확인 문구를 [`lib/currentClasses.ts`](../../../apps/web/src/lib/currentClasses.ts)의 `releaseFromToday`·`releaseNotice`로 옮겨 반 명단(`RosterDialog`)과 공유. `App.tsx`가 원장 여부를 넘긴다.
- 구현 세부 결정: 표 감싸개가 `overflow-x-auto`라 띄우는 드롭다운은 잘려서 **칸 안에서 펼친다**. 새 의존성 없음(아이콘은 `▾` 문자). 같은 반에 미래 시작 배정이 있으면 체크가 서버 422로 실패하고 그 메시지를 칸 아래에 보인다.
- 검증: 웹 136건 통과, `npm run build`(tsc 포함) 통과, VER-35(390·768·1280px) 통과. 펼친 상태를 Playwright로 390·1280px 촬영(가로 넘침 0, 체크 표시 정상).
- 배포: 백업 `~/mathdesk-backups/20261011-120309` 후 `up -d --build`, 마이그레이션 변경 없음, `/api/health` ok, 번들 `index-CwMpsx93.js` = 로컬 빌드.
- 남은 위험: 공개 주소에서 실제 클릭 확인은 하지 않았다(테스트 운영 데이터를 바꾸므로). 사용자·클라이언트 확인 대기.

### 2026-10-11 — TASK-79 학년·상태 드롭다운 완료

- 요청(클라이언트): ① 학년 드롭다운(예비고1·고1·고2·고3) ② 상태 드롭다운(재원·휴원·퇴원) ③ 행의 상담/퇴원/수정 옆에 [삭제]. 사용자 결정: ①② 등록 양식·수정 창과 목록 칸 둘 다, ③ **모든 학생 바로 삭제** — DCR-006(퇴원 학생만 삭제)을 바꾸므로 DCR로 분리했다(아래 DCR-012).
- 경량 경로: 학년은 서버에서 자유 문자열 그대로, 학생 수정 권한(원장)도 그대로. 테스트 운영 학년 값은 고1·고2·고3뿐(조회 2026-10-11)이라 기존 값과 충돌 없음. 목록 밖의 값이 있으면 그 학생의 선택지에 남긴다.
- 선행 테스트([`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) `grade and status dropdowns`): 등록 학년 선택지·POST 값, 목록 학년·상태 변경 PATCH, 목록에서 퇴원은 확인 후 PATCH·취소 시 요청 없음 3건 Red → Green. 수정 창의 목록 밖 학년 유지·강사는 표시만 2건은 현재 동작 고정(처음부터 통과).
- 구현: `StudentFields`의 학년을 `Select`로, 목록 학년·상태 칸은 원장일 때 글자처럼 보이는 `Select`(가리키면 테두리). 기존 [퇴원] 버튼 mutation을 학년·상태 공용(`quick`)으로 넓히고, 퇴원 확인은 버튼과 드롭다운이 같은 함수(`changeStatus`)를 쓴다.
- 검증: 웹 141건, `npm run build`, VER-35 통과, 390·1280px 촬영 확인.
- 배포: 백업 `~/mathdesk-backups/20261011-121347` 후 `up -d --build`, `/api/health` ok, 번들 `index-CB0y_34_.js` = 로컬 빌드.

### 2026-10-11 — DCR-012 승인, TASK-80 재원 학생의 바로 삭제 완료

- 사용자 재승인 `승인` → [DCR-012](./DCR-012-재원-학생의-바로-삭제.md) `approved`, 요구사항·설계 기준선 `v13`(FR-05 상세 삭제·AC-36·DES-04 상세). 계획의 TASK-62 링크는 바뀐 DES-04 제목 앵커로 고쳤다.
- 선행 테스트 — API([`test_deletion.py`](../../../apps/api/tests/test_deletion.py)): `test_a_student_in_class_is_deleted_without_withdrawing_first[enrolled|paused]`(미리보기 `deletable=true`, 204, 기록 전부 삭제, 다른 학생 불변, 감사 로그 `status=`), 감사 로그 테스트에 `status=withdrawn`. 기존 `test_an_enrolled_student_cannot_be_deleted`는 새 기준선에서 의미가 뒤집혀 위 테스트로 바꿨다. 3건 Red → Green. 웹([`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx)): 재원 학생 행 [삭제] → 경고 → 이름 입력 → `DELETE`, 원장은 모든 행·수정 창에 [삭제], 강사는 없음. 기존 "재원 학생에게 삭제 없음" 테스트는 이 테스트로 바꿨고 퇴원 학생 삭제 테스트는 원장으로 렌더하도록만 고쳤다. 2건 Red → Green.
- 구현: `deletion.py`에서 학생 선행 조건(`_student_blocker`) 제거, 감사 로그 detail 앞에 `status=`. `DeleteDialog`에 선택 `warning`(건수보다 먼저, 낱말 단위 줄바꿈), `StudentsPage` 행 끝 [삭제](원장만)·수정 창 [삭제] 조건을 원장 여부로.
- 검증: API 전체 `uv run pytest` 243 통과·1 건너뜀(기존 `test_report_visual.py`), 웹 142건, `npm run build`, VER-35 통과, 행 버튼·삭제 창 390·1280px 촬영 확인.
- 배포: 백업 `~/mathdesk-backups/20261011-122705` 후 `up -d --build`, `/api/health` ok, 번들 `index-N5VOBm0v.js` = 로컬 빌드. 공개 주소에서 재원 학생 삭제 미리보기 `deletable=True`(조회만, 삭제하지 않음).
- 남은 위험: 실수 삭제는 백업 복원으로만 되돌린다. 테스트 운영에 자동 백업 없음 — 실제 데이터 전에 TASK-57.

### 2026-10-11 — DCR-013 승인(안 A), TASK-81 학생 즉시 삭제 완료

- 사용자 지시 "학생 삭제 버튼은 2단 확인 없이 삭제와 동시에 HARD 삭제" → 조사: 삭제는 이미 하드 삭제(행과 기록을 DB에서 지움, OMR 원본 PDF·백업만 남음)라 실체는 확인 절차(미리보기 창 + 이름 입력) 제거. 기준선(AC-36·학생 `DELETE` `confirm_name`)을 바꾸므로 [DCR-013](./DCR-013-학생-즉시-삭제.md). 안 A(즉시)·B(확인 창 한 번, 권장) 제시 → 사용자 **"a로 승인"** → 기준선 `v14`.
- 선행 테스트 — API: `test_a_student_is_deleted_without_a_confirmation_name`(본문 없이 204·기록 전부 삭제·다른 학생 불변) Red(422) → Green. 학생 이름 불일치 422 테스트는 새 기준선에서 없어진 동작이라 이 테스트로 바꿨고, 반 이름 불일치 422를 고정하는 테스트가 없어 `test_a_wrong_class_name_changes_nothing`을 더했다(처음부터 통과). 웹: 행 [삭제] 즉시 `DELETE`(본문 없음, 확인 창·대화상자 없음), 수정 창 [삭제] 즉시 삭제 2건 Red → Green. TASK-80의 학생 삭제 창 테스트 2건은 이 테스트로 바꿨다.
- 구현: 서버 `delete_student`에서 `DeleteIn`·이름 비교 제거(반은 그대로). 웹 `deleteStudent(id)` 본문 없음, 쓰지 않게 된 `fetchStudentDeletionPreview`·학생 삭제 라벨 제거(API의 미리보기 경로는 계약대로 남김), `StudentsPage`는 `remove` mutation으로 바로 삭제·실패 시 목록 아래 메시지. TASK-80에서 더한 `DeleteDialog`의 `warning`은 쓰는 곳이 없어져 제거 — 삭제 창은 TASK-80 이전과 같다(반 삭제 전용).
- 검증: API 244 통과·1 건너뜀(기존), 웹 142건, `npm run build`, VER-35 통과.
- 배포: 백업 `~/mathdesk-backups/20261011-132822` 후 `up -d --build`, `/api/health` ok, 번들 `index-BzMHeV0h.js` = 로컬 빌드, 컨테이너의 `delete_student` 서명이 본문 없음. 공개 주소에서 실제 삭제는 하지 않았다.
- 남은 위험: 오클릭 보호 없음(사용자 수용, 안 A). 복구는 DB 전체 백업 복원뿐이며 테스트 운영에 자동 백업 없음 — 실데이터 전에 TASK-57.

### 2026-10-11 — DCR-014 승인, TASK-82 학부모 연락처와 성적 칸 완료

- 요청(클라이언트): ①학부모 연락처 등록·수정·관리(학부모 문자·카톡용) ②성적 텍스트 칸(비고로 활용) ③둘 다 등록 한 줄에서 입력하고 목록 열에 표시. 조사: 보호자 테이블·API·발송 경로는 있으나 **화면이 없었다**(테스트 운영 보호자 26건은 시드, 설계의 보호자 `PATCH`는 미구현). 사용자 선택: 학부모 칸은 연락처 하나만, 칸 이름 "성적", 학생 연락처 열도 표시. [DCR-014](./DCR-014-학부모-연락처와-성적-칸.md) 승인 → 기준선 `v15`.
- 설계 핵심: 학생 입출력에 `guardian_phone`·`score_note`. 학부모 연락처는 **대표 보호자**(가장 먼저 등록된 보호자)에 학생 저장과 같은 트랜잭션으로 맞춘다 — 있으면 번호만, 없으면 관계 "학부모"·이름 빈칸·통보 대상으로 생성, 빈 값이면 삭제. **필드를 보내지 않으면 보호자·성적을 건드리지 않는다**(`model_fields_set`로 구분 — 학생 `PATCH`는 다른 칸이 전치환이라 기존 호출이 성적을 지우지 않게). 목록은 보호자 번호를 한 번의 조회로 읽는다. 기각: 화면이 보호자 API를 따로 부름(두 번 저장·N건 조회), `student`에 번호 열 신설(번호가 둘로 갈림).
- 선행 테스트 — API([`test_masterdata.py`](../../../apps/api/tests/test_masterdata.py) AC-41 ①②③⑤·필드 생략 시 불변 5건, [`test_message_send.py`](../../../apps/api/tests/test_message_send.py) AC-41 ④ 1건) 6건 Red → Green. 웹([`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx)) 등록 한 줄·수정 창·목록 열 3건 Red → Green. 저장 본문을 통째로 비교하던 기존 테스트 3건은 본문에 새 필드 두 개가 붙어 기대값만 고쳤다.
- 구현: `student.score_note`(text) + 마이그레이션 `c4a8e2f6b1d3`, `masterdata.py` `_guardian_phones`·`_sync_guardian`, 웹 `Student` 타입·등록 칸(기존 "연락처" → "학생 연락처")·목록 열(성적은 두 줄 말줄임 + `title`), 반 칸 `min-w-24`(열이 늘어 390px에서 화살표가 줄바꿈되던 것). VER-35 점검 데이터에 학생·학부모 번호와 성적을 넣었다.
- 검증: API 전체 250 통과·1 건너뜀(기존), 웹 145건, `npm run build`, VER-35 통과, 390·1280px 촬영(1280px에서 등록 칸 한 줄).
- 배포: 백업 `~/mathdesk-backups/20261011-135141` 후 `up -d --build`, 기동 로그 `Running upgrade b7e4c1d2a9f0 -> c4a8e2f6b1d3`, `/api/health` ok, 번들 `index-BpQ2ZHWG.js` = 로컬 빌드. 공개 주소 학생 목록에 `guardian_phone`(26명 모두 시드 보호자 번호)·`score_note` 키 확인(조회만).
- **발견(조치 안 함):** 테스트 운영 학생이 44명 → 26명. 감사 로그 `student.delete` 오늘 18건(모두 `status=enrolled`, 마지막 13:33 KST — TASK-80·81 배포 뒤). 사용자 측 시험 삭제로 보이며 사용자 지시 없이 복원하지 않았다. 삭제 전 상태는 백업 `20261011-122705`(TASK-80 배포 직전)에 있다.
- 남은 위험: 보호자가 둘 이상이면 화면은 첫 번째만 다룬다(현재 없음). 번호 형식은 길이만 본다.

### 2026-10-11 — DCR-015 승인, TASK-83 학교 관리와 학교 드롭다운 완료

- 요청(사용자): 학생 등록의 학교를 텍스트 대신 드롭다운으로 고르고, 그 목록을 관리하는 기능. 조사: 학교는 `student.school` 자유 텍스트, 학교를 읽는 곳은 학생 API·화면·시드뿐, 테스트 운영 값은 시드 3종(고1학교 9·고2학교 11·고3학교 6). 사용자 선택: 항목은 이름만, 관리 화면은 학생/반 관리의 [학교] 탭, 학생이 있는 학교도 **확인 없이 삭제하고 학생의 학교를 비움**, 드롭다운에서 바로 추가하지 않고 학교 탭에서 먼저 등록. [DCR-015](./DCR-015-학교-관리와-학교-드롭다운.md) 승인 → 기준선 `v16`.
- 설계 핵심: `school(campus_id, name)` 유일 + `student.school_id` FK(`ON DELETE SET NULL`), `student.school` 문자열은 삭제(이름이 두 곳에 갈라지지 않게). 학생 출력은 `school_id`와 조인한 `school`(이름)이라 다른 화면의 학교 표시는 그대로다. 학교 API 4개는 원장 전용. 기각: 학생은 텍스트 그대로 두고 목록만 관리(이름 변경·삭제가 학생에 반영 안 됨), 설정 값 하나에 JSON 목록.
- 구현 중 결정(경미): ① 학생 `PATCH`에서 `school_id`를 **보내지 않으면 학교를 그대로 둔다**(`score_note`와 같은 `model_fields_set` 처리) — 기존 호출이 학교를 지우지 않게. ② DCR·설계 초안의 "다른 캠퍼스·없는 학교 id 404"는 REST 공통 규칙("권한 없음은 404가 아닌 403으로 통일, 존재 여부 비노출")과 어긋나 403으로 구현하고 DCR·설계 문구를 고쳤다. AC-42는 "거부"만 정하므로 의미 변경 없음. ③ 강사 화면은 학교 목록을 요청하지 않는다(`enabled: isDirector`). 수정 창에서 목록에 없는 현재 학교는 선택지에 남긴다(학년 드롭다운과 같은 방식).
- 선행 테스트 — API([`test_schools.py`](../../../apps/api/tests/test_schools.py)) 11건 Red(엔드포인트·테이블 없음) → Green: 이름순·학생 수, 중복(공백 차이)·빈 이름·101자 거부, 다른 캠퍼스 같은 이름 허용, 학생 학교 선택·다른 캠퍼스/없는 id 422, `school_id` 생략 시 불변, 이름 변경 반영·중복 이름 409, 삭제 시 그 학생들만 비움·다른 필드 보존·감사 로그 `"한영고, 학생 1명"`, 다른 캠퍼스 학교 수정·삭제 403, 강사 403, 마이그레이션 왕복(공백·빈 값·NULL·캠퍼스 2곳). 웹([`SchoolsPage.test.tsx`](../../../apps/web/src/pages/SchoolsPage.test.tsx) 6건, [`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) 드롭다운 5건, [`App.test.tsx`](../../../apps/web/src/App.test.tsx) 탭 2건) Red → Green. 저장 본문을 비교하던 기존 테스트 4건은 `school` → `school_id`로 기대값만 고쳤고, 모든 URL에 학생 배열을 주던 삭제 테스트 스텁은 `/api/schools`에 빈 배열을 주게 했다(학생 이름이 학교 선택지로 나와 "사라짐" 단언이 깨졌다).
- 구현: `School` 모델·마이그레이션 `d5b9f3a7c2e4`(캠퍼스별 `btrim` 이관), `masterdata.py` 학교 라우터·`_school_name`·학생 목록 조인, `seed.py`(학교 먼저 생성), `scripts/measure_perf.py`(학교 열 제거), 웹 `api.ts` 학교 함수, 새 `SchoolsPage`(등록 한 줄·행 안 이름 수정·즉시 삭제), `StudentsPage` 학교 드롭다운·학교 없을 때 안내 링크, `ManageTabs`(원장에게 [학교]), `App.tsx` 경로(원장만). VER-35 점검에 학교 탭과 학교 데이터를 더했다.
- 검증: API 전체 261 통과·1 건너뜀(기존 — 컨테이너 밖 글꼴 기준 이미지), 웹 158건, `tsc -b`, `npm run build`, VER-35 390·768·1280 통과(학교 관리 포함).
- 배포: 백업 `~/mathdesk-backups/20261011-142152` 후 `up -d --build`, 기동 로그 `Running upgrade c4a8e2f6b1d3 -> d5b9f3a7c2e4`, `/api/health` 200, 번들 `index-DdGM4ZET.js` = 로컬 빌드. DB: 학교 3건(고1학교 9·고2학교 11·고3학교 6), 학생 26명 모두 연결. 공개 주소 `GET /api/schools`·`GET /api/students`(`school_id`·`school`) 확인(조회만).
- 남은 위험: 학교 삭제는 확인 없이 학생들의 학교를 비운다(사용자 결정). 다운그레이드 시 학생 없는 학교는 사라진다. 화면 육안 확인은 사용자 대기. 테스트 운영의 학교 이름 3건은 시드 값이라 원장이 [학교] 탭에서 실제 이름으로 바꾸면 된다.

### 2026-10-11 — DCR-016 승인, TASK-84 반 바로 삭제 완료

- 요청(사용자): 반 삭제가 [수정] → [삭제]로 두 단계 들어가야 하니 [수정] 오른쪽에 [삭제]를 두고, 학생처럼 누르면 바로 삭제. 조사: 반 삭제는 비활성 반만(활성 409), 미리보기 창 + 이름 입력(불일치 422), `DeleteDialog`를 쓰는 곳은 반뿐. 테스트 운영 반 5개 모두 활성(고1 인A 수업 12회·일일 기록 9건). 사용자 선택: **활성 반도 바로 삭제**, **수정 창에서도 바로 삭제**. [DCR-016](./DCR-016-반-바로-삭제.md) 승인 → 기준선 `v17`.
- 설계 핵심: 반 `DELETE`는 본문 없음(와도 무시)·활성 반도 204, 미리보기는 계약만 유지(`deletable` 항상 참), 감사 로그 `class.delete`에 `is_active=`(학생의 `status=`와 같은 이유). 함께 지우는 범위(DCR-006)는 그대로. 기각: 비활성 반만 즉시(사용자 선택), 확인 창 한 번.
- 선행 테스트 — API([`test_deletion.py`](../../../apps/api/tests/test_deletion.py)): "활성 반 409"·"이름 불일치 422"를 새 기준선의 "활성 반 본문 없이 204·다른 반 불변·감사 로그 `is_active=true`"·"틀린 이름 본문에도 삭제"로 바꾸고, 비활성 반 삭제에 `is_active=false`, 권한 테스트에 반 강사·타 캠퍼스 403을 더했다 — 4건 Red → Green. 웹([`ClassesPage.test.tsx`](../../../apps/web/src/pages/ClassesPage.test.tsx)): 미리보기·이름 입력 테스트와 "활성 반에 삭제 없음"을 행 즉시 삭제·[수정] 오른쪽 배치(활성·비활성)·수정 창 즉시 삭제 3건으로 바꾸고, 강사 화면 행 [삭제] 없음 단언을 더했다 — 3건 Red → Green.
- 실수와 복구: 웹 테스트 교체 스크립트가 끝 지점을 잘못 잡아(`stubClasses`의 첫 위치가 강사 화면 블록) 반 등록·담당 강사·강사 화면 테스트 7건까지 지웠다. 파일별 테스트 수 비교(27 → 22)로 발견해 되돌리고 범위를 고쳐 다시 적용했다(반 파일 27 → 28건, 전체 158 → 159건).
- 구현: `deletion.py`(`_class_blocker`·`DeleteIn` 제거, 감사 로그), 웹 `api.ts`(`deleteClass` 본문 제거, 미리보기 함수·타입 제거), `ClassesPage`(행 [수정] 오른쪽 [삭제]·수정 창 [삭제] 즉시, 오류는 목록 아래 알림), `DeleteDialog.tsx` 삭제(쓰는 곳 없음).
- 검증: API 전체 261 통과·1 건너뜀(기존), 웹 159건, `tsc -b`, `npm run build`, VER-35 통과.
- 배포: 백업 `~/mathdesk-backups/20261011-144541` 후 `up -d --build`, 기동 정상(스키마 변경 없음), `/api/health` 200, 번들 `index-1jAyok9d.js` = 로컬 빌드. 공개 주소 활성 반 미리보기 `deletable=true` 확인(조회만 — 실제 삭제는 하지 않았다).
- 남은 위험: 오클릭 보호 없음(사용자 선택). 반을 잘못 지우면 수업·일일 기록은 백업 복원으로만 돌아온다. 테스트 운영 자동 백업 없음(TASK-57).

### 2026-10-11 — TASK-85 학교 칸 드롭다운 완료

- 요청(사용자): 이미 등록된 학생의 학교를 [수정]에 들어가지 않고 목록에서 드롭다운으로 바꾸기. 경량 경로: 기존 학생 `PATCH`(`school_id`)·원장 전용 권한 그대로, 서버·데이터 변경 없음. TASK-79 학년 칸과 같은 방식.
- 고려해 정한 동작: ① 원장만 드롭다운, 강사는 이름만(학교 목록도 요청하지 않음 — TASK-83 그대로). ② 선택지 "—" + 등록된 학교 — "—"로 학교를 비울 수 있다(학년 칸과 같음). ③ 목록에 없는 현재 학교는 그 학생의 선택지에 남긴다(`schoolOptions` 재사용). ④ 고르는 즉시 저장하고 나머지 칸은 그 학생의 현재 값을 그대로 보낸다(`quick` mutation 공유 — 요청 중에는 학년·상태와 함께 잠김). ⑤ 확인 창 없음 — 되돌리기 쉽다. 학교 탭의 학생 수는 탭을 열 때 다시 읽으므로(기본 `staleTime` 0) 따로 무효화하지 않았다. 퇴원 학생도 학년처럼 바꿀 수 있다.
- 선행 테스트([`StudentsPage.test.tsx`](../../../apps/web/src/pages/StudentsPage.test.tsx) `school dropdown`): 행에서 학교 변경 시 다른 칸 그대로 `PATCH`, "—"로 `school_id: null`, 목록 밖 현재 학교 유지 3건 Red(칸에 드롭다운 없음) → Green. 강사 테스트에 행 드롭다운 없음 단언을 더했다(처음부터 통과).
- 검증: 웹 162건, `npm run build`(tsc 포함), VER-35(390·768·1280) 통과. 긴 이름(한영외국어고등학교)·학교 없음 학생을 섞어 390·1280px 촬영 — 한 줄로 보이고 390px는 기존처럼 표 안 가로 스크롤.
- 배포: 백업 `~/mathdesk-backups/20261011-145315` 후 `up -d --build`, 스키마 변경 없음, `/api/health` 200, 번들 `index-zFVGc-zO.js` = 로컬 빌드. 공개 주소에서 실제 변경은 하지 않았다.
- 남은 위험: 오클릭 시 바로 저장된다(드롭다운에서 원래 학교로 다시 고르면 된다). 화면 육안 확인은 사용자 대기.

### 2026-10-11 — 테스트 운영 고1 인A 테스트 데이터 생성 (데이터만, 코드 변경 없음)

- 요청(사용자): 고1 인A 학생들의 배정 시점을 2달 전으로 옮기고, 그 사이 수업일마다 등원·테스트 기록 생성.
- 조사: 시간표 화(18:00)·토(14:00). 열린 배정 7명(오인성 09-25~, 나머지 6명 10-11~), 끝난 배정 2건(김철수 49: 09-25~09-28, 임재승 50: 09-28~09-28). 기존 입력은 09-25(금)·10-11(일)의 수동 기록뿐, 나머지 수업 행은 비어 있었다.
- 생성(저장소 밖 일회성 스크립트, 앱 모델·`daily._previous_grades`를 써서 컨테이너 안 한 트랜잭션, 먼저 되돌리는 점검 실행): ① 열린 배정 7건 시작일 → 2026-08-11, 그 기간과 겹치는 끝난 배정 49·50 삭제(겹치면 명단 중복). ② 08-11~10-10의 화·토 18회 수업 — 진도 4교시(공통수학1 단원 순서), 과제, 테스트 "N회 일일 테스트(단원)"·만점 100, 출결 확정(수업 끝 +10분, 원장). 기존 빈 수업 행(09-22 등 6개)은 재사용. ③ 학생별 성향(기준 점수·과제 성실도·결석 경향)으로 출결(출석·지각·조퇴·결석+사유), 과제 등급, 테스트 점수(회차 난이도·약한 상승 추세), 재검사 결과(직전 등급 B 이하일 때만 — 서버 규칙과 같은 함수) 126건. 시드 고정(20261011)이라 같은 결과를 다시 만들 수 있다.
- **발견: 반 출결률 52.8%.** 원인은 일일 입력이 날짜를 열기만 해도 수업 행을 만들고 통계가 그 빈 수업을 분모에 넣는 것 → 아래 TASK-86. 사용자 결정: ① 모든 반의 빈 수업 삭제 ② 09-25 수동 테스트 수업 삭제 ③ 원인은 버그로 수정.
- 정리: 09-25 수업(기록 2·진도 4) 삭제, 기록·진도·과제·확정이 모두 없는 수업 26개 삭제(인A 17·인B 5·인C 2·인D 1·특강 1). `class_session`을 참조하는 FK는 진도·기록 둘뿐임을 확인했다.
- 백업: 생성 전 `~/mathdesk-backups/20261011-151049`, 정리 전 `20261011-151315`.
- 결과(공개 주소, TASK-86 배포 뒤): 반 08-11~10-10 출결률 96.0%·테스트 평균 76.2(121건)·과제 완수율 93.4%. 학생별 평균 오인성 90.9 ~ 황원중 57.1. 10-11(일) 수동 기록 7건은 그대로 두었다.

### 2026-10-11 — TASK-86 출결률 분모 버그 수정 완료

- 증상: 반·학생 통계 출결률이 실제보다 낮다. 원인: `_session_count`가 기간 안의 수업 행을 모두 세는데, `GET /api/daily`가 조회만으로 수업 행을 만든다(설계와 달라진 점의 "`GET /api/daily`의 세션 생성"). 경량 경로 버그 수정 — 출결률의 의미(FR-24·25)는 그대로이고 API·데이터 변경 없음.
- 수정 방향: 분모를 **출결이 하나라도 입력된(`unchecked`가 아닌 기록이 있는) 수업**으로 바꿨다. 기각: 조회 때 수업 행을 만들지 않기 — 화면이 저장 경로에 수업 id를 쓰므로 변경이 크고, 진도만 적은 날이 결석으로 잡히는 문제는 그대로 남는다. 공용 함수 한 곳이라 반 통계·학생 주간 통계·엑셀 내보내기가 함께 고쳐진다.
- 재현 테스트([`test_statistics.py`](../../../apps/api/tests/test_statistics.py) `test_a_day_without_attendance_input_is_not_counted_as_a_class`): 기존 3주 데이터에 열어 보기만 한 날·과제만 저장한 날을 더해도 반 통계 김나윤 100·김태호 50, 학생 주간 100. Red(`50.0 == 100.0`) → Green.
- 검증: API 전체 262 통과·1 건너뜀(기존). 웹 변경 없음.
- 배포: 백업 `~/mathdesk-backups/20261011-151727` 후 `up -d --build`, 스키마 변경 없음, `/api/health` 200, 공개 주소 고1 인A 반 출결률 96.0%(이후 빈 수업이 다시 생겨도 영향 없음).
- 남은 위험: 빈 수업 행은 계속 생긴다(통계에는 이제 영향 없음). 일부 학생만 출결을 입력한 수업은 입력하지 않은 학생을 출석으로 보지 않는다(기존과 같음).

### 2026-10-11 — DCR-017 승인, TASK-87 학생별 코멘트와 문자 공통·개별 구조 완료

- 요청(사용자): 문자 = 공통 데이터 + 학생별 피드백. 일일 입력 표 맨 오른쪽(테스트 다음)에 학생별 코멘트 칸, 그날의 "오늘 진도 & 코멘트"를 공통으로 채우고 그 아래 개별 코멘트를 붙여 발송. 학생/학부모/둘 다 선택 시 각 번호로 발송.
- 조사: 문자는 이미 학생별로 렌더(7구획), **학생별 코멘트 칸 없음**, 카드의 **강사 첨언은 문자에 안 들어감**(테스트 운영 첨언 0건), **수신자 선택은 이미 구현**(`_recipients_for` — 학생 번호·통보 대상 보호자 번호·둘 다). 사용자 선택: 첨언을 공통 코멘트로 문자에 넣음, 본문 **공통 먼저·개별 나중**, 코멘트는 **한 줄 입력**. [DCR-017](./DCR-017-학생별-코멘트와-문자-공통-개별-구조.md) 승인 → 기준선 `v18`(FR-44·AC-43 신설, FR-14·FR-18 상세, AC-14 개정).
- 선행 테스트 — API 14건 Red → Green: 렌더러 9구획 순서·코멘트 생략(None·빈 값)([`test_message_render.py`](../../../apps/api/tests/test_message_render.py)), 학생별 코멘트 저장·다른 필드 저장 시 유지·공백만이면 비움·앞뒤 공백 제거·501자 422·확정 후 저장([`test_daily.py`](../../../apps/api/tests/test_daily.py)), 같은 날 두 학생 공통 같음·개별 다름([`test_messages_api.py`](../../../apps/api/tests/test_messages_api.py)), 알림톡 `teacher_note`·`student_comment` 변수([`test_alimtalk.py`](../../../apps/api/tests/test_alimtalk.py)), 카드 HTML 두 코멘트([`test_report_html.py`](../../../apps/api/tests/test_report_html.py)), 마이그레이션 열 생성·다운그레이드 제거([`test_migrations.py`](../../../apps/api/tests/test_migrations.py)). 수신자 유형별 발송(학생만·학부모만·둘 다, 같은 본문, 로그 유형) 3건은 기존 동작 고정이라 처음부터 통과([`test_message_send.py`](../../../apps/api/tests/test_message_send.py)). 공백만 입력한 코멘트가 빈 구획으로 나가는 문제는 자체 리뷰에서 찾아 테스트를 먼저 더했다(Red → Green). 웹([`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx)) 4건 Red → Green: 맨 오른쪽 코멘트 열·학생별 다른 코멘트가 [표 저장] 본문에, Enter로 다음 학생 코멘트, 확정 후 입력, 카드 칸 이름. 잠금 띠 문구 테스트는 "과제·테스트·코멘트"로 기대값만 고쳤다. 첫 웹 테스트가 데이터 로드 전에 칸을 찾던 테스트 쪽 실수는 학생 칸을 기다리게 고쳤다.
- 구현: `student_daily_record.comment` + 마이그레이션 `e6c0a4b8d2f5`, `daily.py` `RecordIn.comment`(500자, 앞뒤 공백 제거·빈 값 NULL)·`RecordOut.comment`, `messaging.py` 컨텍스트 `teacher_note`·`student_comment`·렌더 순서·알림톡 변수 2개, `report.py` 카드(요약 아래 개별 코멘트, 상세 끝 선생님 코멘트 — ADR-011 레이아웃 유지), 쓰지 않던 `report._sections` 삭제(문자와 순서가 갈라진 채 남으면 오해를 부른다), 웹 `DailyPage` 코멘트 열(`Input` `maxLength` 500, `min-w-64`)·카드 칸 이름 [선생님 코멘트 (문자 공통)]·잠금 띠 문구, `api.ts` 타입, 대시보드 테스트 픽스처. 알림문자 화면은 바꾸지 않았다(미리보기가 새 본문을 보여 준다).
- 검증: API 전체 276 통과·1 건너뜀(기존), 웹 166건, `npm run build`(tsc 포함), VER-35 통과. 일일 입력 1280·1600px 촬영 — 코멘트 열이 표 오른쪽에 넓게 들어가고 긴 코멘트는 칸 안에서 가로 스크롤.
- 배포: 백업 `~/mathdesk-backups/20261011-153801` 후 `up -d --build`, 기동 로그 `Running upgrade d5b9f3a7c2e4 -> e6c0a4b8d2f5`, `/api/health` 200, 번들 `index-DMsU4I4y.js` = 로컬 빌드. 공개 주소 고1 인A 10-10 일일 기록에 `comment` 키, 오인성 미리보기가 공통(진도·과제) → 개별(출결·과제피드백·테스트) 순서임을 확인(조회만 — 코멘트를 넣거나 발송하지 않았다).
- 남은 위험: 공통·개별 코멘트가 모두 길면 LMS 2,000바이트를 넘어 발송이 실패할 수 있다(기존 위험, 바이트 경고 없음). 코멘트만 있고 출결·과제·테스트가 없는 학생의 카드는 "오늘 기록된 내용이 없습니다" 아래에 코멘트가 붙는다(드문 경우). 실제 문자 발송은 미검증(Q-02, 테스트 모드). 화면 육안 확인은 사용자 대기.

### 2026-10-11 — 일일 입력 카드 제목 "오늘 진도" (경량 경로, 문구만)

- 요청(사용자): "오늘 진도 & 코멘트"에서 "& 코멘트"를 빼고 "오늘 진도"를 제목으로. 코멘트는 이제 표의 학생별 칸과 카드 안 [선생님 코멘트 (문자 공통)] 칸이 맡는다.
- 변경: `DailyPage.tsx` `CardTitle` 한 줄. 자명한 문구 변경이라 테스트를 더하지 않았다(제목을 단언하는 테스트 없음). 참조 프로그램 캡쳐 설명(`SPEC-mathdesk-outline`)과 DCR-017·과거 작업 기록의 옛 제목은 당시 사실이라 그대로 둔다.
- 검증: 웹 166건, `npm run build`. 배포: 스키마 변경 없음(백업 생략), `up -d --build`, `/api/health` 200, 번들 `index-CKncJbZk.js` = 로컬 빌드, 번들에 옛 제목 없음.

### 2026-10-11 — DCR-018 승인, TASK-88 성적 통계 회차별 추이 완료

- 요청(사용자): 반 통계의 점수 분포 그래프 삭제. "학생 주간 추이"를 회차별 성적 추이로, 가로축은 10개·20개 중 선택, 전체 회차가 10 이하이면 10개 고정.
- 조사: 점수 분포(`period.test.distribution`)와 학생 주간 API는 성적 통계 화면만 쓴다. 테스트 점수는 일일 입력(수업당 1개)과 OMR 채점 시험(`exam_attempt`) 두 곳에 있다. 테스트 운영 고1 인A는 19회 수업 모두 점수가 있고 채점된 OMR 시험은 없다. 사용자 선택: 회차 = **테스트 점수 1개**(수업 1회에 2개일 수도, 없을 수도), 2개 = **일일 테스트 + 같은 날 OMR 시험**, 범위 = **종료일 기준 최근 N회**, 표에 **과제 등급·출결**. [DCR-018](./DCR-018-성적-통계-회차별-추이.md) 승인 → 기준선 `v19`(FR-24·FR-25·AC-19 개정).
- 선행 테스트 — API([`test_statistics.py`](../../../apps/api/tests/test_statistics.py)) 3건 Red(`KeyError: 'total'` 2, `distribution` 남음 1) → Green: 일일 테스트·OMR 시험 회차 구성과 순서(같은 날 일일 → 시험), 테스트 없는 수업·종료일 뒤 시험·시험일 없는 시험·미채점 시험 제외, 회차 날짜의 과제 등급·출결, 미응시 회차 점수만 빔 / 12회차에서 10·20회와 `total`, 15는 422 / 반 통계에 `distribution` 없음. 주간 테스트 1건은 대체, TASK-86 테스트의 주간 출결률 단언은 회차에 출결률이 없어져 뺐다(반 통계 단언은 유지). 웹([`StatsPage.test.tsx`](../../../apps/web/src/pages/StatsPage.test.tsx)) 4건 Red → Green: 회차 표 행(날짜·시험명·점수·반 평균·등급·출결), 점수 분포 없음, `total` 10이면 [회차] 10회 고정·비활성, 11이면 20회 선택 시 `rounds=20` 조회.
- 구현: `stats.py` `student_history`를 회차 단위로 대체(`StudentRound`, `total`, `rounds`) — 반의 일일 기록과 OMR 응시를 각각 조회해 `{학생: 점수}`로 묶고 (날짜, 0 또는 시험 id)로 정렬. `_bucket`·`Bucket`·분포 계산 삭제. `rounds`를 `Literal[10, 20]`로 받으면 쿼리 문자열 `"20"`이 int 리터럴로 변환되지 않아 422가 나서 `int` + 명시 검사로 바꿨다. 웹 `StatsPage` 점수 분포 그래프 삭제, 카드 "회차별 성적 추이" + [회차] 선택, 그래프는 고른 칸 수만큼(적으면 왼쪽부터 채우고 남은 칸 비움), 출결 이름은 `AttendanceButtons`의 `ATTENDANCE`를 export해 재사용. 반·학생을 바꾸면 10회로 되돌리고, 종료일만 바뀌어 `total ≤ 10`이 되면 표시는 10회로 고정된다(그때 받은 회차가 `total`개 이하라 10회 조회와 같은 내용). `ops/verify/responsive.py` 고정 응답을 새 형식으로.
- 검증: API 전체 277 통과·1 건너뜀(기존) — 처음엔 백그라운드 실행과 겹쳐 같은 테스트 DB를 동시에 써서 오류 85건이 났고, 단독 재실행으로 통과. 웹 169건, `npm run build`(tsc 포함), VER-35(390·768·1280) 통과. 1280px(19회·7회)·390px 촬영 — 7회면 10칸 중 왼쪽 7칸, [회차] 비활성. 390px 표는 기존처럼 카드 안 가로 스크롤.
- 배포: 스키마 변경 없음(백업 생략), `up -d --build`, `/api/health` 200, 번들 `index-BKIxfuQ-.js` = 로컬 빌드. 공개 주소(조회만): 반 통계에 `distribution` 없음, 고1 인A 종료일 10-10 기준 `total` 18(10-11 수업은 종료일 뒤), 10회 → 10개·20회 → 18개, 마지막 회차 10-10 95점·반 평균 88.3, `rounds=15` 422.
- 남은 위험: 원점수 그대로 그린다(세로축 0~100) — 만점이 다른 시험이 섞이면 선이 들쭉날쭉. 반 통계 표의 테스트 평균은 일일 테스트만 세서 OMR 시험이 생기면 회차 추이와 기준이 다르다. OMR 시험 회차 경로는 테스트 운영에 채점된 시험이 없어 자동 테스트로만 확인했다. 화면 육안 확인은 사용자 대기.

### 2026-10-11 — TASK-92 반 단위 일괄 발송 완료 (DCR-023)

- 선행 테스트 — API [`test_message_batch.py`](../../../apps/api/tests/test_message_batch.py) 7건 신설(미리보기 대상·연락처 없음 제외, 테스트 모드 학생별 본문·외부 호출 0·로그 `session_id`, 실발송 흉내 뒤 이미 보냄 제외·포함 체크·대상 0명 422, 일부 실패 결과와 실패 학생만 재발송, 501명 422, 재개 시 작업 생성 뒤 성공 로그 있는 학생 건너뜀(작업 행 직접 삽입 + `run_pending`), 담당 외 403): 6 failed·1 error → 구현 뒤 7 passed. 웹 [`MessagesPage.test.tsx`](../../../apps/web/src/pages/MessagesPage.test.tsx) 3건 신설(확인 창 대상·제외 사유, 등록 본문·폴링 결과 표·실패만 다시 보내기 본문, 단건 실패 [다시 보내기]): 3 failed → 9 passed.
- **설계와 달라진 점(보정 승인):** 발송 로그에 수업 참조가 없어 "이미 보냄"·재개 건너뜀을 판정할 수 없었다 → 사용자 승인으로 `message_log.session_id`(nullable, FK, 인덱스) 추가, 마이그레이션 `f7d1a5c9e3b6`. DCR-023·설계 데이터 모델·FR-47 상세 갱신. 명확화: 이미 보냄은 **성공 로그(sent·fallback_sent)**만 센다(실패는 재발송 가능). 재개 건너뜀은 "작업 생성 시각 이후의 성공 로그"로 판정해 [이미 보낸 학생도 포함] 재발송과 구분한다.
- 구현: `messaging.py` — `_send_one(session, scope, session_id, student_id, kinds, template_code, adapter)`로 단건 본문 분리(`MessageLog.session_id` 기록), `_already_sent`·`_plan_batch`, `GET /send-batch/preview`, `POST /send-batch`(500명 상한, 대상 0명 422, `message_batch` 작업 등록 후 `run_pending` 기동 — `omr.py`와 같은 꼴), `@task_handler("message_batch")`(학생마다 `_send_one`, 학생별 커밋·진행률·`result` 갱신, `HTTPException`은 그 학생 실패로), `MessageLogOut.session_id`. `deletion.py` — 반 삭제 시 `message_log.session_id`를 NULL(새 FK로 삭제 테스트 3건이 깨진 것을 재현 테스트 삼아 수정). `test_migrations.py` — comment 열 테스트의 `downgrade -1`을 리비전 지정으로 바꾸고(head가 바뀌면 다른 열을 지움) `session_id` 테스트 추가. 웹 — `api.ts`(`previewBatch`·`startBatch`·타입), `pages/BatchSendDialog.tsx`(확인 → 등록 → 1.5초 폴링 → 결과 표·[실패만 다시 보내기]), `MessagesPage`([반 전체 발송] 버튼은 발송 카드의 수신 대상·발송 방식을 그대로 씀, 단건 실패 [다시 보내기]).
- 검증: API 전체 302 통과·1 건너뜀(기존), 웹 187 통과, `npm run build`(tsc 포함) 통과.
- 배포: 스키마 변경 → 백업 `~/mathdesk-backups/20261011-194725` 뒤 `up -d --build`, 기동 로그 `Running upgrade e6c0a4b8d2f5 -> f7d1a5c9e3b6`, `/api/health` 200, 번들 `index-C41LDNNo.js` = 로컬 빌드. 로그인 뒤 고1 인A 10-10 세션: 미리보기 대상 7명·제외 0 → 등록 task 4 → 4초 뒤 `done 100`, `test 7`, 학생 7명 모두 `test`/`lms` → 발송 내역에 그 세션 로그 7건(모두 테스트) — AC-49 ②⑤의 테스트 모드판. 화면 대화상자 육안 확인은 사용자 대기.
- 남은 위험: 작업 큐 단일 실행(분석 중이면 대기). 실발송 시험은 알리고 사업자 인증(갈래 A) 뒤. 알리고 응답은 접수까지(`msg_id` 보완 보류).

### 2026-10-11 — DCR-022 운영 배포처(ADR-013)·DCR-023 반 단위 일괄 발송 승인 (TASK-56 완료)

- 요청(사용자): 작업 기록의 "DCR 필요" 항목 확인 → TASK-56(운영 배포처 DCR, 클라이언트 2명 기준 보류분)과 일괄 발송(10-11 결정)을 **함께 작성**.
- 작성: [ADR-013](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md)(대안 5개: 서버 1대에 두 클라이언트·Kubernetes·맥미니 계속·PaaS 기각), [DCR-022](./work/20260922-mathdesk-baseline/DCR-022-운영-배포처-클라이언트별-Lightsail.md)(범위에 Phase B 운영 포함, NFR-08·11·17 변경, NFR-20·AC-48·DES-25 신설, 가정 1 두 서버 구성 동일·가정 2 백업은 클라이언트 계정 안에만), [DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md)(FR-47·AC-49, REST 2건, `message_batch` 작업, 대안: 동기 반복·알리고 `send_mass`·화면 반복 기각).
- 승인(사용자, 2026-10-11): 둘 다 승인, 가정 1·2 그대로 → 기준선 `v23`(DCR-022)·`v24`(DCR-023). ADR-013 `approved`. TASK-56 완료, TASK-57·59·60을 클라이언트 2명·DES-25 기준으로 갱신, TASK-92(일괄 발송) 신설.
- 다음: TASK-92 구현(TDD). TASK-57(운영 구성 준비)은 DCR-022로 선행 조건이 풀렸으나 착수는 사용자 지시 대기. 클라이언트 안내문(운영-이관-안내 ③·문자 안내문 ⑤)의 갈래 A 개정은 보류 그대로.

### 2026-10-11 — 문자 발송 연결 현황 검토와 발송 서비스 후보·가입 안내문 (문서만)

- 요청(사용자): ① 실제 문자 발송 시스템 연결 기능의 현재 구현 상태 검토(구현 없이) ② 연결할 발송 서비스 후보 선정과 가입 안내 문서 작성.
- 검토 결과(코드·설계 대조): 구현된 것과 빈틈 10건을 [`ops/messaging-setup.md` 0장](../../../ops/messaging-setup.md#0-발송-서비스-후보-비교-2026-10-11)에 정리했다. 요지 — 어댑터·테스트 모드·알리고 문자/알림톡·채널 선택·로그 스냅샷·폴백·잔액 API·환경변수 배선·테스트는 있다. 실발송 전 손볼 것은 **잔액 표시 화면 없음(FR-23 상세 미충족)**, **전화번호 정규화 없음**, **`msg_id` 미저장(접수까지만)**, 실패 재시도 버튼 없음, MMS 첨부 미구현, 학생 1명 단위 발송만, 설정 환경변수 전용, 문자 요청 형식 테스트 없음, 발송 서버 IP 등록(맥미니 유동 IP), 개인 회원 1일 500통. 실제 알리고 호출은 0회(Q-02).
- 후보 조사(웹, 2026-10-11): 알리고(개인 가입·본인인증·8.4/25.9원·500통/일) **채택**, 솔라피(개인 가입 가능하나 50~500건/일·18/45원) 예비, 뿌리오(API는 기업 회원만)·NHN Cloud(개인 SMS 불가) 제외, 가비아·문자나라 미확인 보류, 알림톡은 사업자 조건 뒤. 2026-09-24의 알리고 권장과 결론이 같다.
- 결과: [`docs/client/문자-서비스-준비-안내.html`](../../client/문자-서비스-준비-안내.html) 신설(핑수님 단계 ①~⑥ 체크리스트, 후보 비교표, 비용, 용스 단계와 실발송 전 보완 목록, 막힐 때). 기존 안내문·이관 안내의 숫자(월 5,500건·15.8만 원·첫 충전 5.5만 원)와 맞췄다. 공유용 비공개 페이지로도 게시.
- 결정 없음: 빈틈 10건의 보완은 사용자 결정 뒤 TASK로 등록한다(잔액 표시·번호 정규화·`msg_id`·재시도는 실발송 전 권장, MMS·일괄 발송·설정 화면은 요구 확인 필요).
- 미확인 → 해소(2026-10-11, 클라이언트 가입 중 "API 키 메뉴가 안 보인다"): 알리고 API 키는 PC 화면 왼쪽 메뉴 [문자API] → [신청/인증](`/admin/api/auth.html`)의 [API KEY 발급신청]으로 즉시 발급되고 같은 화면에서 발송 서버 IP를 등록한다. 모바일 화면(홈·내정보·결제정보)에는 메뉴가 없다. 사업자 인증 불필요. 안내문 ⑤와 막힐 때 표, `ops/messaging-setup.md` 절차 4를 고쳤다. 남은 미확인: 개인 회원 500통 제한의 실제 적용 여부.
- **정정(2026-10-11 저녁):** 클라이언트 2명이 알리고 개인 회원으로 가입한 뒤 API 신청 화면에서 **개인 회원은 이용 불가(사업자 인증 필요)** 안내를 봤다. 가입 페이지의 회원 분류도 "사업자(개인/법인/단체)·공직선거"뿐이라 알리고의 "개인"은 개인사업자를 뜻한다. 9-24·10-11 문서의 "개인 회원 API 가능" 전제는 틀렸다(로그인 뒤 화면이라 공개 자료로 못 봤고 제3자 연동 안내를 믿었다). 재조사: 솔라피는 개인 계정도 API 키 발급(공식 시작 가이드·제3자 가이드 2건, 발신번호는 가입 본인인증 번호 자동 등록, 50→500건/일), 알리고 사업자 인증은 사업자등록증 + 재직증명서(3개월 이내)로 직원도 가능(알리고 사업자 인증 안내), NCP·가비아는 개인 조건 미확인. 안내문에 정정 상자·세 갈래 비교표(A 학원 사업자 인증 경유 / B 솔라피 개인 / C 본인 사업자등록)를 넣고 ⑤를 보류 표시, `ops/messaging-setup.md` 0장·전제를 고쳤다. **사용자 결정(2026-10-11): 갈래 A** — 학원 사업자등록증 + 재직증명서로 알리고 사업자 인증(직원 경로). 코드 변경 없음, 알리고 어댑터 그대로. 안내문 ⑤를 사업자 인증 절차로 고쳐 쓰는 일과 보완 5건·일괄 발송 DCR은 보류 그대로. 다음 재개 시: 안내문 ⑤ 개정(사업자 인증 → API 키) → 클라이언트 서류 준비 → 실발송 시험.
- 사용자 결정(2026-10-11, 검토 보고 뒤): ① 클라이언트는 2명이고 둘 다 알리고(개인 회원) 가입 준비 중 ② **반 단위 일괄 발송은 필요** → 요구사항 변경이므로 DCR 대상 ③ 발송 설정은 **배포 서버마다 환경변수 한 벌**만 쓴다(클라이언트별 서버 분리). 캠퍼스별 발송 계정·설정 화면(빈틈 7)은 만들지 않는다. ④ 일괄 발송 DCR과 보완 5건(잔액 표시·번호 정규화·`msg_id`·재시도·문자 요청 테스트)은 **지금은 보류** — 재개 시 일괄 발송은 DCR-022, 보완은 TASK로 등록한다.

### 2026-10-11 — DCR-021 승인, TASK-91 학생별 정보 이미지 저장 완료

- 요청(사용자): [학생별 정보] 탭의 내용을 이미지 파일로 저장 — 알림 문자의 [리포트 이미지 저장]과 같은 기능, 범위는 학생 이름부터 표 끝까지.
- 조사: 리포트 이미지는 서버 `report.py`(HTML + `tokens.css` 인라인 → warm Chromium `ReportRenderer`, 760px×2)가 만들고 웹은 `downloadImage`·`copyImage`(`clipboard.ts`)로 받는다. 렌더러는 이미 템플릿 2종(리포트·난이도표)을 쓰고 `render_html`이 공개라 템플릿 하나 더하면 된다. 표가 6열이라 760은 좁다. [DCR-021](./DCR-021-학생별-정보-이미지-저장.md) 승인 → 기준선 `v22`(FR-45 상세 보강, AC-47 신설, DES-08 상세·REST 1건).
- 결정(Claude, DCR 기록): 서버 템플릿(대안 A). 폭 960. 머리말 "<학생> 학습 기록 / <반> · <날짜>까지 최근 N회", 요약 2개는 서버가 웹과 같은 규칙으로 계산. 버튼은 학생 선택 옆 [이미지 복사]·[이미지 저장], 파일명 `학생별정보-<학생>-<날짜>.png`. html2canvas류(새 의존성·테마 종속)와 인쇄는 기각.
- 선행 테스트 — API [`test_history_image.py`](../../../apps/api/tests/test_history_image.py) 5건 신설(템플릿: 학원명·학생·반·기간·요약·행 값·최신 순·폭 960·이스케이프, 빈 행 안내·`<table` 없음, 브랜드 색만 덮고 `data-theme` 없음·잘못된 색 ValueError; 엔드포인트: `image/png`·폭 1920, 비로그인 401·담당 외 403): import 오류로 수집 실패 → 구현 뒤 통과. 웹 [`StudentDailyPage.test.tsx`](../../../apps/web/src/pages/StudentDailyPage.test.tsx) 2건(저장 시 `downloadImage(url, 파일명)`·복사 시 `copyImage(url)`, 명단 없으면 비활성): 버튼 없음으로 실패 → 통과.
- 구현: `report.py` — `HISTORY_WIDTH=960`, `HISTORY_CSS`(표·출결 배지, 토큰만 사용), `render_history_html(history, to, campus_name, brand_colour, logo)`(리포트 카드의 `.hero`·`.facts`·`CARD_CSS`·`HEX_COLOUR`·`header_ink` 재사용), `render_html(html, width=CARD_WIDTH)` 폭 인자(기존 호출 불변). `daily.py` — 이력 조립을 `_history()`로 분리, `GET /daily/history-image`(`Campus.name`·`load_brand`, 렌더러 호출). **순환 import**(messaging → daily, report → messaging)라 daily는 엔드포인트 안에서 report·branding을 들여오고 report는 `TYPE_CHECKING`으로만 daily 타입을 참조한다. 웹 — `api.ts` `dailyHistoryImageUrl`, `StudentDailyPage` 버튼 2개.
- 검증: API 전체 294 통과·1 건너뜀(기존), 웹 184 통과, `npm run build`(tsc 포함) 통과. 자체 리뷰에서 `HISTORY_CSS`의 `100%%`(포맷하지 않는 문자열인데 `%`를 이스케이프)를 `100%`로 고쳤고(해당 파일 5건 재통과), 테마 단언을 기존 테스트처럼 스타일 블록을 뺀 마크업 기준으로 바꿨다.
- 설계와 달라진 점: 없음.
- 배포: 백업 `~/mathdesk-backups/20261011-173956` 뒤 `up -d --build`, 기동 정상, `/api/health` 200, 번들 `index-N45MpVHM.js` = 로컬 빌드, 새 API 비로그인 401. 로그인 뒤 고1 인A 오인성(to 10-10) PNG 1920×3008(334KB) 수신 — 머리말(학원명·"오인성 학습 기록"·"고1 인A · 2026-10-10까지 최근 18회", 시그니처 색 배경), 요약 "18 / 18회"·"90.9점 (18회)", 18행 표(출석 배지, 09/15 "직전 B · 09/12 불합격", 테스트명과 "95 / 88.3")를 눈으로 확인 — AC-47 ②③④(색). 화면 버튼 동작은 자동 테스트로 확인, 사용자 육안 확인 대기.
- 남은 위험: 긴 코멘트는 행을 높여 이미지가 길어진다(20행 상한). 이 카드에는 시각 회귀 기준 이미지를 두지 않았다.

### 2026-10-11 — DCR-020 승인, TASK-90 일일 입력 학생별 정보 탭과 수업일 달력 완료

- 요청(사용자): 일일 입력 화면을 [반별 정보](기존)·[학생별 정보] 탭으로 나누고, 학생별 날짜별 출결·이전 과제 재검사·과제피드백·테스트·코멘트를 보이며, 달력에서 수업일을 굵게 표시해 달라. 세부는 Claude 의견으로.
- 조사: 날짜 칸이 브라우저 기본 `<input type="date">`라 날짜 강조가 불가능하고 달력 라이브러리가 없다. `GET /daily`는 조회만 해도 세션을 만들어 **세션 존재 ≠ 수업**이고, 학생 기록 행은 편집된 학생만 생긴다 → 달력·이력은 "기록이 있는 세션"(학생 기록·진도·메모·확정 중 하나) 기준으로 정의해야 했다. 기존 `GET /stats/students/{id}`는 점수 있는 날만 회차라 부적합. [DCR-020](./DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md) 승인 → 기준선 `v21`(FR-45·FR-46·AC-45·AC-46 신설, DES-05 상세·REST 2건·DES-24 월 달력).
- 결정(Claude, DCR에 기록): 학생별 표는 선택 날짜까지 **최근 20회·최신 순·읽기 전용**(날짜 링크로 반별 탭에서 수정), 요약 2개(출석 N/M회·테스트 평균). 달력은 팝오버, 굵게 = 시간표 요일 ∪ 기록일, 기록일은 점. 선택값(반·날짜·학생)의 정본은 주소 쿼리. 미저장 경고는 반별 탭이 `guard` ref로 레이아웃에 등록.
- 선행 테스트 — API [`test_daily.py`](../../../apps/api/tests/test_daily.py) 6건(달력: 기록일만·조회만 한 날 제외·메모만/확정만 포함·`month` 형식 422·담당 외 403; 이력: 세션 기준 행과 빈 행·최신 순·`to` 이후 제외·날짜별 재검사 판정·`class_average`·배정 전 제외·`limit` 절단·51은 422·배정 없는 학생/담당 외 403): 6 failed → 구현 뒤 18 passed(파일 전체). 웹 [`month-calendar.test.tsx`](../../../apps/web/src/components/ui/month-calendar.test.tsx) 4건, [`StudentDailyPage.test.tsx`](../../../apps/web/src/pages/StudentDailyPage.test.tsx) 4건, [`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx) 4건 신설(탭·쿼리 유지·미저장 경고 2종·달력 굵은 날/점/선택): 모듈 없음으로 3 파일 실패 → 구현 뒤 27 passed. 기존 날짜 단언 1건을 `toHaveValue` → `toHaveTextContent`로 바꿨다(날짜 칸이 버튼이 됨).
- 구현: `daily.py` — `_recorded_sessions(class_id)`(exists 조건 OR) 헬퍼, `GET /daily/calendar`(월 범위, `Query(pattern)` + `fromisoformat` 검증), `GET /daily/history`(배정 기간 조인·`limit` 1~50·재검사는 그 학생의 등급 이력에서 날짜마다 직전 등급·반평균은 세션 점수 평균). 웹 — `components/ui/month-calendar.tsx`(`MonthCalendar`·`DatePickerButton`·`WEEKDAYS`·`weekdayOf`, 외부 라이브러리 없음), `pages/DailyLayout.tsx`(머리말·탭·`useDailySelection`·`EmptyRosterNotice`·달력 데이터), `pages/StudentDailyPage.tsx`(읽기 전용 표·요약), `DailyPage.tsx`는 머리말·선택 상태를 떼고 본문만(저장 시 `daily-calendar` 쿼리 무효화), `App.tsx` 중첩 라우트, `api.ts` 타입·함수 2개, `lib/date.ts` `isoDate` 공개, `toggle.tsx` `TONE` 공개(출결 배지 색 재사용).
- 검증: API 전체 289 통과·1 건너뜀(기존, 3분 13초), 웹 182 통과, `npm run build`(tsc 포함) 통과. 테스트 중 수험번호 `99990000`이 자릿수 범위 검증에 걸려 픽스처만 `10000900`으로 고쳤다(구현 문제 아님).
- 설계와 달라진 점: 없음. 내부 결정 — 달력의 기록일 조회는 열 때가 아니라 마운트 시부터 한다(달 하나 집계라 가볍고, 열면 바로 보인다). `MonthCalendar`는 굵게/점 판정을 함수로 받아 수업 개념을 모른다(재사용·테스트 단순화).
- 배포: 스키마 변경 없음이지만 백업 `~/mathdesk-backups/20261011-170459` 뒤 `up -d --build`, 기동 로그 정상, `/api/health` 200, 번들 `index-BxHdim_n.js` = 로컬 빌드, `/daily/students` 200(SPA), 새 API는 비로그인 401. 로그인 뒤 고1 인A(시간표 화 18:00·일 14:00): `GET /daily/calendar?month=2026-10` → 10-03·10-06·10-10·10-11(기록일 4건, 조회만 한 날 없음) — AC-46 ②③의 서버 쪽. `GET /daily/history`(오인성, to 10-10, limit 5) → 10-10·10-06·10-03·09-29·09-26 최신 순, 출결·등급·테스트명·점수/반평균(10-10: 95 / 88.3 = TASK-89 기록과 일치) — AC-45 ②⑥. 화면 육안 확인(탭·달력 굵은 날·점)은 사용자 확인 대기.
- 남은 위험: 날짜 키보드 직접 입력이 없어졌다(달력에서 고름). "최근 20회"는 임의값(DCR 기록). 조회로만 생긴 빈 세션은 화면에 안 나오지만 DB 정리는 범위 밖.

### 2026-10-11 — DCR-019 승인, TASK-89 테스트명 입력과 문자·리포트 공통 구획 완료

- 요청(사용자): 성적 통계 회차 표의 시험명을 어디서 입력하는지 → 입력 칸이 없음을 확인. "만점은 없어도 되고 테스트명만 있으면 된다. 테스트명을 리포트와 문자의 공통 영역에 포함시켜라."
- 조사: FR-13·데이터 모델·`PATCH /daily/{id}/notes`는 `test_name`을 갖지만 `DailyPage` `NOTE_FIELDS`에 칸이 없었다. 테스트 운영의 테스트명 18건은 전부 10-11 테스트 데이터 스크립트가 넣은 것이고, 화면 입력 점수 7건은 이름이 없었다. 문자 `■ 테스트` 구획은 개별 구획이며 **이름과 점수가 둘 다 있을 때만** 나와 그 7건은 문자에 나오지 않았다. 카드에는 테스트명이 어디에도 없었다. 알림톡 변수 `test_name`은 이미 있다. [DCR-019](./DCR-019-테스트명-입력과-문자-리포트-공통-구획.md) 승인 → 기준선 `v20`(FR-13 상세·AC-44 신설, FR-18 상세·AC-14 변경).
- 선행 테스트 — API([`test_message_render.py`](../../../apps/api/tests/test_message_render.py)) `ORDER`를 9구획으로 바꾸고 3건 신설(테스트명 공통·점수 개별, 이름 없이 점수만 → 점수 구획만, 점수 없이 이름만 → 공통 구획만), [`test_report_html.py`](../../../apps/api/tests/test_report_html.py) 2건(상세 "오늘의 테스트"가 수업 진도와 오늘의 과제 사이·요약 타일 점수, 이름 없으면 상세 없음), [`test_daily.py`](../../../apps/api/tests/test_daily.py) 2건(101자 422·100자 200, 공백은 NULL): 6 failed + 2 failed Red → Green. 웹([`DailyPage.test.tsx`](../../../apps/web/src/pages/DailyPage.test.tsx)) 1건(테스트명 입력 → [메모 저장] 본문 `test_name`, [만점] 없음) Red → Green. `test_daily.py`는 conftest가 `alembic`을 subprocess로 부르므로 `.venv/bin`을 PATH에 넣어야 돈다.
- 구현: `messaging.render_daily_message` 공통 구획에 `■ 오늘의 테스트\n{이름}`(수업진도 다음), 개별 `■ 테스트: 이름` → `■ 테스트 점수: N점`(조건을 점수 유무만으로). `report._details`에 ("오늘의 테스트", 이름)을 수업 진도 다음에. `daily.NotesIn.test_name`에 `max_length=100`과 공백→NULL 검증기(`comment`와 같은 꼴). `DailyPage` "오늘 진도" 카드의 교시 칸 다음에 [테스트명] `Input`(`maxLength` 100) — `notes` 상태에 그대로 실려 [메모 저장]으로 저장. 기존 `test_messages_api.py` 미리보기 단언 1건을 새 구획으로 갱신.
- 검증: API 전체 282 통과·1 실패(미리보기 단언, 갱신 뒤 해당 파일 4 통과)·1 건너뜀(기존), 웹 170 통과, `npm run build`(tsc 포함) 통과. API에는 설정된 린터가 없다(ruff·black 미설치).
- 배포: 스키마 변경 없음이지만 백업 `~/mathdesk-backups/20261011-163322` 뒤 `up -d --build`, `/api/health` 200, 번들 `index-Bs36DZUp.js` = 로컬 빌드. 공개 주소(조회만): 고1 인A 10-10 수업(테스트명 "18회 일일 테스트 (중간고사 대비 종합)") 오인성·김철수 미리보기에 같은 `■ 오늘의 테스트` 구획과 각자의 `■ 테스트 점수: 95점/84점 · 반평균 88.3점` — AC-44 ②. 리포트 카드 PNG에 요약 타일 "테스트 95점 · 반평균 88.3점 · +6.7", 상세 수업 진도 → 오늘의 테스트 → 오늘의 과제 — AC-44 ④. AC-44 ①⑤는 자동 테스트와 기존 회차 표 경로로 확인, 화면 육안 확인은 사용자 대기.
- 남은 위험: 본문이 한 구획 늘어 LMS 비율이 조금 오를 수 있다. 테스트명 없이 점수만 있던 수업(테스트 운영 7건)은 이제 `■ 테스트 점수`가 나간다 — 의도된 변경. `test_max_score`는 화면 입력 없는 예비 열로 남는다.

### 2026-10-11 — AWS 계정 준비 안내문 (TASK-55 준비 자료, 문서만)

- 요청(사용자): 클라이언트가 AWS에 가입하고 사용자가 그 계정으로 배포할 수 있게, 두 사람이 따라 할 단계별 안내.
- 결과: [`docs/client/AWS-준비-안내.html`](../../client/AWS-준비-안내.html) 신설(핑수님 단계 ①~⑤ 체크리스트, 용스 단계 A~E, 막힐 때). 기존 [운영-이관-안내](../../client/운영-이관-안내.md) ④를 새 안내문 기준으로 고쳤다(가입 경로·유료 플랜·카드 조건). 공유용 비공개 페이지로도 게시.
- 확인한 사실(AWS 공식 문서, 2026-10 기준):
  - **가입 경로 함정.** "Sign up for AWS (new)"는 한국 주소 계정을 **시드니(ap-southeast-2)에 고정**하고, IAM 사용자는 프로그램 접근만 된다(콘솔 불가). 그래서 반드시 advanced 경로(`signin.aws.amazon.com/signup?request_type=register`)로 안내한다.
  - **플랜.** Free 플랜은 6개월 또는 크레딧 소진 시 계정이 닫힌다 → Paid 플랜을 안내했다. 크레딧은 두 플랜 모두 $100(+활동 시 최대 $100), 12개월 안에 사용.
  - **결제.** 계약 주체는 AWS Korea, 카드는 KRW로만 결제, VAT 10%, $1 확인 승인. 국내 전용 카드 가능 여부는 미확인이라 해외 결제 카드를 권했다.
  - **권한.** 루트 MFA는 의무(35일). Lightsail용 AWS 관리형 정책은 없어 고객 관리형 정책 `lightsail:*`(`mathdesk-lightsail`)를 붙인 IAM 사용자 `yongs`(콘솔 + MFA)로 위임한다. Identity Center는 단일 계정에서 계정 접근을 지원하지 않고, 교차 계정 역할은 클라이언트에게 어렵다.
  - **Lightsail 서울.** $12 = 2GB·2vCPU·60GB·3TB(IPv4 포함). 자동 스냅샷 $0.05/GB-월·7개 보관. 고정 IP는 붙어 있으면 무료 → 알리고 발송 서버 IP로 쓴다.
- 판단:
  - 서버는 **$12(2GB)**로 잡았다. 테스트 운영의 유휴 메모리는 app 235MB·postgres 70MB·cloudflared 53MB다. 이미지 빌드에 대비해 스왑 2GB를 둔다. 기존 안내문의 "서버 월 약 2.1만 원"과 맞는다.
  - **이미지는 서버에서 빌드한다.** 공개 저장소를 clone하므로 TASK-57이 걱정한 arm64→amd64 교차 빌드가 필요 없다(TASK-57 계획 시 반영).
- 미확정: 용스 단계 D의 `compose.prod.yaml`은 TASK-57 산출물 예정명이다. 서버 구성 자체는 TASK-56 DCR로 확정한다.
- 미확인: 브라우저 SSH가 22번 규칙 없이 되는지, Budgets 템플릿 기본 임계값, 서울 리전 x86 여부(Lightsail 문서에 명시 없음).

### 2026-10-11 — 도메인 구매·연결 안내문 (TASK-55 준비 자료, 문서만)

- 요청(사용자): AWS 안내문에 빠진 도메인 구매와 Cloudflare 주소 연결 안내를 별도로.
- 결과: [`docs/client/도메인-준비-안내.html`](../../client/도메인-준비-안내.html) 신설.
  - 핑수님 단계: ① 이름 정하기 ② Cloudflare 가입·2단계 인증 ③-A Cloudflare에서 .com 구매 / ③-B 가비아 구매 후 네임서버 변경 ④ 용스 Administrator 초대.
  - 용스 단계: 원격 관리형 터널, 토큰, 확인.
  - 기존 [운영-이관-안내](../../client/운영-이관-안내.md) ①·②와 AWS 안내문 D단계를 새 안내문에 연결했고, 두 페이지 모두 공유용 비공개 페이지로 게시했다.
- 확인한 사실(공식 문서 기준):
  - **Cloudflare Registrar:** `.kr`·`.co.kr`·한글 도메인은 팔지 않는다. `.com`은 원가로 연 약 10.44달러이고, 사면 Cloudflare DNS가 자동 적용된다(네임서버 변경 불필요). 연락처는 영문만 받는다. 자동 갱신은 기본으로 켜져 있다. ICANN 이메일 인증을 하지 않으면 도메인이 정지된다.
  - **가비아:** `.kr`·`.co.kr` 첫해 약 16,500원, `.com` 첫해 약 19,800원(VAT 포함). 네임서버 변경 경로는 My가비아 → 서비스 관리 → 도메인 통합 관리툴 → 도메인 정보 변경 → 네임서버. 네임서버를 바꾸기 전에 DNSSEC을 꺼야 한다. Free 플랜은 28일 안에 활성화되지 않으면 도메인이 삭제된다.
  - **멤버:** Manage Account → Members → Invite. 멤버를 초대하려면 Super Administrator이면서 이메일 인증이 되어 있어야 한다. 초대받는 사람은 Administrator로 받는다(결제·멤버 관리 불가).
  - **터널:** `cfargotunnel.com` CNAME은 같은 Cloudflare 계정의 DNS 레코드만 프록시한다 → 터널은 클라이언트 계정 안에 만들어야 한다. 2026-02부터 메인 대시보드 Networking → Tunnels에서 만들고, Routes → Published application으로 연결한다. Tunnel은 모든 플랜에서 무료다.
- 결정: **원격 관리형(토큰) 터널.**
  - 이유: 서버에 계정 인증서 `cert.pem`을 두지 않고, 용스의 기존 `cert.pem`(homewiki·테스트 운영)과 충돌하지 않으며, 멤버 권한을 회수해도 터널이 유지된다.
  - TASK-57 반영 사항: 운영 compose의 cloudflared를 `tunnel --no-autoupdate run` + `TUNNEL_TOKEN` 환경 변수로 바꾼다. 테스트 운영은 기존 config 방식을 유지한다.
- 미확인:
  - 대시보드에서 Subdomain을 비우면 루트 주소로 연결되는지. 안 되면 `app` 서브도메인을 쓴다.
  - Free 플랜 화면에서 Administrator 외 역할이 보이는지.
  - 가비아 DNSSEC 기본값.

### 2026-10-20 ~ 2026-11-11 — 운영 이관 진행 요약 (TASK-96·TASK-59, 상세는 비공개 운영 기록)

클라이언트별 계정·도메인·서버 구축 경과는 [ADR-016](./ADR-016-운영-기록-분리.md)에 따라 비공개 저장소 `mathdesk_private`의 `ops-log.md`·`clients.md`로 옮겼다. 여기에는 코드·절차에 남길 사실만 둔다.

- TASK-96: 밤 알리고 계정으로 시험 문자 수신 확인(2026-11-10) → 밤 "문자 연결 준비 완료". 핑수는 값 대기. `ops/verify/sms-smoke.py`(잔액·시험 발송, 본문 인자).
- TASK-59(밤): Lightsail 서버 구축 → 첫 기동 → 백업·복원 리허설 → `deploy.yml` 환경 승인 배포 통과(2026-11-11). 운영 태그 `2026.11.11`.
- 구현(경량 경로, TDD): [`ops/lightsail-create.sh`](../../../ops/lightsail-create.sh)(액세스 키가 있을 때용 — 이번에는 콘솔로 생성), [`ops/server-bootstrap.sh`](../../../ops/server-bootstrap.sh), 검사 [`ops/verify/lightsail-create.test.sh`](../../../ops/verify/lightsail-create.test.sh)(3건)·[`ops/verify/server-bootstrap.test.sh`](../../../ops/verify/server-bootstrap.test.sh)(5건) Red → Green. `ops/README.md` 운영 1·2절 갱신. GitHub 환경은 API로 보호 규칙까지 만든다.
- 절차에서 배운 것(다음 서버에도 적용):
  - **서버를 만들기 전에 계정 주인을 대조한다.** 기록된 "계정 ↔ 클라이언트" 대응이 반대여서 서버를 다른 클라이언트 계정에 만들었다가 재구축했다(`ops/README.md` 1절에 확인 단계 추가).
  - IAM 위임 사용자(`lightsail:*`)는 액세스 키를 만들 수 없다 → 콘솔 생성이 기본 경로다.
  - 알리고는 클라우드 IP를 서류 검수(영업일 2~3일)로만 등록한다. 서류에 신청 IP와 가입 사업자명이 함께 보여야 한다.
  - Cloudflare 새 대시보드: 공개 애플리케이션의 서비스 URL에 `http://app:8000`처럼 스킴을 직접 적는다. 토큰 교체 뒤 새 값은 "복제본 추가" 화면에서 복사한다. "항상 HTTPS 사용"은 기본으로 꺼져 있다.
  - 첫 기동 검증은 로그인만으로 부족하다 — 아래 2026-11-11 버그 참조(릴리스 스모크 보강).

### 2026-10-12 — 카카오톡 알림(알림톡) 연결 방법 안내와 클라이언트 안내문 (문서만)

- 요청(사용자): 클라이언트 2명이 문자 대신 카카오톡 연결을 고려 중. 둘의 선택이 다를 수 있으니 문자 경로는 유지한 채, 카카오톡 알림 연결 방법 안내와 클라이언트에게 요청할 문서 작성.
- 현황 대조: 알림톡은 이미 구현되어 있다(`AligoMessaging.send_alimtalk`, `ALIGO_SENDER_KEY`, 알림문자 → 알림톡 템플릿 등록·변수 매핑, 폴백 설정, 일괄 발송의 템플릿 선택, `test_alimtalk.py`). 실호출 0회(Q-03). 서버마다 환경변수 한 벌이라 한 클라이언트는 문자만(`ALIGO_SENDER_KEY` 없음), 다른 클라이언트는 알림톡+문자 대체로 운영 가능 — **코드 변경 없음, DCR 없음**.
- 웹 재확인(2026-10-12): 카카오 비즈니스 인증 신청인별 서류(직원 = 사업자등록증 + 본인 명의 카카오톡 전자증명서; 재직증명서는 알리고 사업자 인증에만), 심사 1~3영업일(비즈고 2026), 템플릿 심사 카카오 2영업일·알리고 4~5일, 채널 미추가 이용자에게도 발송, 72시간 미접속·앱 삭제 시 실패 → 대체 문자, 2025-12-08 파트너센터 통합, 친구톡 2025-12-31 종료, 2026-01-01 발송 기준 변경은 쿠폰·포인트 한정. 알리고 알림톡 요금은 공개 페이지에서 재확인 못 함(9월 확인값 6.5원 유지, 가입 뒤 화면 확인). 9-24 메모의 "서류를 가리지 말라"는 비즈고 2026 가이드(미마스킹이 주요 반려 사유)로 정정 — 개인 고유번호만 가린다.
- 결과: [`docs/client/카카오톡-알림-준비-안내.html`](../../client/카카오톡-알림-준비-안내.html) 신설(받는 분 밤·핑수. 전제 3가지: 학원 명의 채널 = 사업자등록증 필요(갈래 A와 같은 서류), 카카오톡을 골라도 문자 준비는 전제, 두 사람 선택 독립. 흐름 ①~⑧, 문자/카카오톡 비교표와 선택표, 템플릿 개념·예시·반려 사유, 체크리스트, 용스 단계, 알아 둘 점, 막힐 때). 공유용 비공개 페이지로도 게시. [`ops/messaging-setup.md`](../../../ops/messaging-setup.md) 2장을 같은 내용으로 갱신(전제·심사 기간·서류 마스킹·출처).
- 미확인: 직원 신청의 전자증명서 단계가 요구하는 증명서 종류(공개 자료에 없음) — 클라이언트 신청 화면 캡처로 확정. 알리고 알림톡 현재 단가.
- 결정 대기(클라이언트 각자): 문자만 / 카카오톡+문자 대체. 결정 뒤 할 일: 원장 협조 서류(사업자등록증·재직증명서·채널 개설 동의) → 문자 준비(안내문 ⑤ 사업자 인증 개정은 여전히 보류) → 채널·인증·발신프로필 → 템플릿 초안 작성(개발)·검수 → `ALIGO_SENDER_KEY` 설정·mathdesk 템플릿 등록·시험 발송.

### 2026-10-17 — TASK-96·TASK-97 등록 (배포 파이프라인 설계 선행)

- 요청(사용자): 다음 할 일 두 가지 — ① 클라이언트 2명(밤·핑수)에게서 알리고 등록 완료 통보. 각 계정으로 시험 발송이 되면 "연결 준비 완료"로 기록 ② 개발 서버(맥미니 yongs-wiki) + 운영 AWS 2곳 구조에서 배포 방식·파이프라인·자동화 범위 논의. 둘 다 등록하고 **②를 먼저** 진행.
- 등록: [TASK-96](../../plan.md#task-96-문자-발송-연결-테스트-클라이언트-2명)(TASK-55 하위), [TASK-97](../../plan.md#task-97-배포-파이프라인-설계-adr)(wf-design, ADR-015). 사이클 3 트리 36/44.
- 조사(②): 현재 배포는 맥미니에서 `docker compose -f compose.testops.yaml up -d --build` 수동 실행이고 CI가 없다. 저장소는 공개(`bluesky5008/mathdesk`, main). 맥미니는 arm64, Lightsail은 amd64. 이미지 1.73GB(Node 빌드 + uv + Chromium headless shell + 나눔 글꼴). ADR-013 결정 3은 "서버에서 clone해 빌드, 레지스트리 없음". 공개 저장소는 GitHub Actions·GHCR이 무료다.
- ①의 전제 확인 필요: 알리고 API는 사업자 인증 회원만 발급 → "등록 완료"에 API 키 발급이 포함되는지. 발송 서버 IP 등록은 당분간 맥미니 공인 IP(`(맥미니 공인 IP)`, 유동), Lightsail 고정 IP로 교체 예정.

### 2026-10-17 — ADR-015·DCR-027 승인(기준선 v28), TASK-97 완료

- 사용자 결정(2026-10-17): ① 빌드 = GitHub Actions ② 운영 반영 = Actions가 하되 사용자 명령(`workflow_dispatch`)일 때만, 매 push 배포 금지 ③ 태그 = 날짜형 `YYYY.MM.DD[-n]` ④ 스테이징 = 맥미니 로컬 빌드·수동 유지(하루 최대 9회 배포 리듬) + CI 이미지 스모크 보완 ⑤ 반영 방식 = (a) Actions SSH + 보안 대책 전부. ⑤는 "제3자가 저장소에서 배포 서버 접근을 탈취할 수 있나"라는 질의에 위협 모델(포크 PR 비밀값 미전달, `workflow_dispatch` 쓰기 권한 필요, 환경 비밀값은 승인 후 해당 잡에만, 서드파티 액션 오염이 실제 경로)을 답한 뒤 확정.
- 승인: [ADR-015](./ADR-015-배포-파이프라인.md)·[DCR-027](./DCR-027-배포-파이프라인-CI-이미지와-Actions-승격.md) `approved`, 기준선 `v27` → `v28`(요구사항 의미 변경 없음, 번호만 동반). ADR-013 결정 3 대체 표기. 설계 DES-25 행·상세(CI·GitHub 환경·`deploy` 계정·배포·롤백·접근)·전환 절차 갱신. TASK-57 변경 대상·검증 갱신, TASK-97 완료.
- 기록해 둘 판단: 스테이징이 CI 이미지를 안 쓰므로 이미지는 amd64 하나만 만든다. GitHub 환경·비밀값 등록은 서버 키가 생기는 TASK-59에서 한다. 키가 유출돼도 `command=` 제한 + `-verified` 태그 검사로 "검증된 과거 태그 재배포·백업 실행"이 상한이다.

### 2026-10-17 — TASK-57 운영 구성 준비 완료 (배포 파이프라인 구현)

- 구현: `.github/workflows/ci.yml`(main push·PR: pytest + Postgres 서비스 + Chromium headless shell 설치, vitest, `tsc -b` 빌드; `concurrency`로 같은 브랜치 이전 실행 취소), `release.yml`(날짜형 태그 push → amd64 이미지 빌드·GHCR 게시(레지스트리 캐시 `:buildcache`) → Postgres와 기동해 health·초기 원장 로그인 스모크 → `<태그>-verified` 꼬리표), `deploy.yml`(`workflow_dispatch`만: 대상·태그 → plan 잡에서 태그 형식·`-verified` 확인 → 환경 `bam`/`pingsu` 잡이 환경 비밀값 SSH 키로 서버 `deploy.sh` 실행, 입력값은 환경변수로만 셸에 전달, 서드파티 액션 0·GitHub 소유 액션 SHA 고정), `compose.prod.yaml`(`app`=GHCR 이미지, 포트 없음, 시드 없음, ALIGO·LLM 환경변수 전달), 서버용 `ops/deploy.sh`(태그 형식 → `-verified` 매니페스트 → DB 있으면 백업 → `.env` 태그 교체 → pull → up → 컨테이너 안 health, 실패 시 이전 태그 안내; 종료 코드 2·3·4), `ops/backup.sh`·`restore.sh`에 `MATHDESK_COMPOSE` 프로필, `ops/backup-cron.sh`(매일 04:00, 14일 보관, 로그), `ops/README.md` 운영 절(서버 준비·`deploy` 계정·GitHub 환경·릴리스·배포·롤백·복원·회수·키 유출 상한), `.env.example` 운영 항목.
- TDD: `deploy.sh`는 [`ops/verify/deploy-sh.test.sh`](../../../ops/verify/deploy-sh.test.sh)(가짜 docker·backup.sh로 6건: 태그 형식 2, 미검증 3, 정상 순서·.env 교체·이전 태그, 첫 설치 백업 건너뜀, 헬스 실패 4·되돌리기 안내, SSH forced command 경로)를 먼저 써서 Red(스크립트 없음) → Green. 워크플로·compose는 자동 테스트 체계가 없어 실제 실행으로 검증했다(아래).
- 검증: CI 실행 `39015594820`(582be94) api·web 통과(api 7분 31초 — Chromium 설치 포함, web 28초). 릴리스 태그 `2026.10.17`(7e75ebb) 실행 `39015596575` build 1분 14초·smoke 32초 통과, GHCR `ghcr.io/bluesky5008/mathdesk:2026.10.17`(linux/amd64)과 `:2026.10.17-verified` 확인. 맥미니 리허설(`compose.prod.yaml` + `app`만 `platform: linux/amd64` 오버라이드, 프로젝트 `mathdesk-prodcheck`, postgres·app만): health 3회 만에 OK, 로그인 200 `director`, 운영 프로필 백업(`db.dump`·`files.tar.gz`·`SHA256SUMS`) → 같은 프로젝트에 복원 → `app_user` 행 수 1 → 1, `ps`에 호스트 게시 포트 없음, `down -v` 정리. `docker compose config`로 운영 compose 검증(포트 없음·이미지 참조).
- 발견·판단:
  - 첫 CI 실행은 바로 뒤 push한 문서 커밋 때문에 `concurrency: cancel-in-progress`로 취소됐다(의도한 동작). 결과는 다음 실행으로 확인.
  - 맥(arm64)에서 amd64 전용 이미지를 compose로 받으려면 `app`에만 `platform: linux/amd64`를 줘야 한다. `DOCKER_DEFAULT_PLATFORM`은 postgres까지 amd64로 강제해 로컬 arm64 이미지와 충돌했다. 리허설 전용 오버라이드는 저장소 밖(스크래치)에 두었다 — 운영 서버(amd64)에는 필요 없다.
  - buildx가 provenance 매니페스트(`unknown/unknown`)를 함께 올린다. 동작에 영향 없음. 거슬리면 `--provenance=false`.
  - **ADR-015 결정 7 정정**: "스크립트 갱신은 배포 잡이 scp로 올린다"는 `command=` 제한 키로는 불가하고, 허용하면 키 유출 상한(결정 10)이 무너진다. 서버의 compose·ops 갱신은 사용자 SSH 키로만 한다(README 1절). ADR 변경 이력에 기록, 본문은 그대로.
  - `deploy.yml` 실행은 서버·환경이 없어 미수행. 환경을 참조만 해도 GitHub이 보호 규칙 없는 환경을 자동 생성하므로, TASK-59에서 환경을 먼저 만들고(필수 승인자·비밀값) 돌린다.
- 남은 위험: CI api 잡이 7분대라 PR마다 기다린다(Chromium 설치 캐시로 줄일 수 있음, 후순위). GitHub 계정 보안(2단계 인증)은 사용자 확인 대상. 공개 패키지라 비공개 전환 시 pull 토큰 필요.
- 배포: 앱 코드 변경 없음(워크플로·compose·ops) → 테스트 운영 배포 생략.

### 2026-11-11 — 버그 수정: 시드 없는 운영에서 초기 원장이 모든 기능 403 (경량 경로)

- 증상(밤 운영): 원장으로 로그인해 반 등록 → "접근 권한이 없습니다." 서버 로그에 `/api/classes`·`/api/students`·`/api/users` 등 전부 403.
- 원인: `scope.current_scope`는 사용자가 속한 캠퍼스가 없으면 403이다. 캠퍼스와 소속(`app_user_campus`)은 지금까지 `seed`만 만들었고, 운영은 시드 없이 `ensure_initial_director`로 원장만 만든다 → 운영 DB에 `campus` 0행, 원장 소속 없음. 테스트 운영·개발은 항상 시드를 돌려서 드러나지 않았다.
- 놓친 이유: 릴리스 스모크와 첫 기동 검증이 로그인까지만 봤다. 2026-11-10 검증에서 `/api/students` 403을 "비밀번호 변경 전이라 의도한 동작"으로 잘못 해석했다(그 경우 문구는 "비밀번호를 먼저 바꿔 주세요.").
- 수정(TDD): 재현 테스트 2건 Red(`test_the_initial_director_on_an_empty_database_gets_a_campus`, `test_an_existing_initial_director_without_a_campus_is_repaired_once`) → `auth.ensure_initial_director`가 초기 원장의 캠퍼스 소속을 보장(없으면 첫 캠퍼스에 연결, 캠퍼스가 없으면 "학원" 생성 — 이름은 학원 설정에서 변경). 이미 캠퍼스 없이 만들어진 원장도 다음 기동에서 고쳐지고 반복 기동에 늘지 않으며 사용 중 비밀번호는 건드리지 않는다. `seed`는 그 빈 캠퍼스를 재사용하도록(가드를 캠퍼스 유무 → 반 유무로, 테스트 `test_seed_reuses_the_campus_made_for_the_initial_director`).
- 재발 방지: `release.yml` 스모크에 초기 원장 비밀번호 변경(204) → `/api/classes` 200 추가.
- 검증: API 전체 328 passed·1 skipped.
- 릴리스·배포: 태그 `2026.11.11`(87b7be2) release 실행 `42849576310` build·smoke 통과(보강한 스모크 포함) → `-verified`. 테스트 운영 배포(백업 `20261111-005625`, health 200, 캠퍼스 1·소속 6 그대로). 운영 밤: `deploy.yml` 실행 `42849974727` 사용자 승인 → 성공, 배포 전 백업 `20261111-005927`. 서버 확인: `MATHDESK_IMAGE_TAG=2026.11.11`, `campus` 1행("학원"), 원장 계정 소속 campus 1, health 200. 운영에서 태그 승격 배포를 실제 수정에 처음 사용.
- 남음: 밤이 새로고침 후 반 등록 재시도, 학원 설정에서 학원 이름 변경.

### 2026-11-11 — ADR-016 운영 기록 분리와 git 이력 재작성

- 배경: 저장소를 비공개로 바꿀 때의 영향과 공개하면 안 되는 정보가 있는지 사용자가 확인을 요청. 결과와 대안 비교는 [ADR-016](./ADR-016-운영-기록-분리.md).
- 수행:
  - 백업 3벌(`~/mathdesk-backups/repo-pre-rewrite-20261111/`: 원격 미러 clone, 로컬 bundle, `.git` 사본).
  - 비공개 저장소 `mathdesk_private`(로컬은 이 저장소와 나란히)에 클라이언트 대장과 운영 경과를 옮겨 push. 이 작업 기록의 운영 이관 절 11개는 요약 1개로 대체, 인계의 운영 "다음 행동"은 비공개 쪽이 정본.
  - `git filter-repo`(2.47)로 전체 이력 재작성: 옮긴 절 삭제 + 전화번호 원문·담당자 실명·AWS 계정 번호·운영 도메인·문자 서비스 아이디·맥미니 공인 IP 치환(블롭과 커밋 메시지). 커밋 222 → 221(빈 커밋 2건 정리 + ADR 커밋 1건). 재작성 전후 HEAD 트리 동일 확인.
  - `release.yml`을 잠시 끄고 `main`과 태그 `2026.10.17`·`2026.11.11`을 강제 push(이미지 재빌드 방지) → 다시 켬.
- 검증: 재작성된 이력 전체(`git log --all -p`)에서 대상 문자열 14종 모두 0건, 옮긴 절 제목 0건. 원격 `main` = 로컬. GitHub 코드 검색 0건. 운영·테스트 운영 health 200, 환경 `bam` 비밀값·변수 그대로, GHCR `2026.11.11-verified` 그대로.
- 한계(미해결): **옛 커밋은 GitHub에서 해시로 직접 열면 아직 보인다**(끊긴 커밋 캐시 — 확인함). 완전 삭제는 GitHub 지원 요청이 필요하다. 이전 Actions 실행 기록은 옛 커밋 해시를 가리킨다. 재작성 전 공개 기간의 복제·수집 가능성은 없앨 수 없다(포크·스타 0).
- 주의: 이 작업 기록과 계획에 적힌 **이전 커밋 번호(예: `1e6da5d`, `87b7be2`)는 재작성 전 값**이라 지금 이력에는 없다. 태그와 날짜로 찾는다.
- 배포: 앱 코드 변경 없음 → 테스트 운영 배포 생략.

### 2026-11-12 — TASK-98 일일 기록 항목의 학원별 구성 (DCR-028, 기준선 v29)

- 배경: 한 클라이언트가 일일 기록에서 "이전 과제 재검사"를 빼고 "수업태도"를 넣기를 원하고, 다른 클라이언트는 현행 유지를 원한다. 결정과 대안은 [ADR-017](./ADR-017-학원별-화면-차이는-학원-설정으로.md)·[DCR-028](./DCR-028-일일-기록-항목의-학원별-구성.md)(사용자 승인 2026-11-12).
- 구현:
  - 설정: `integration_setting["daily.fields"]`, `GET/PUT /api/settings/daily-fields`(쓰기 원장). 항목 id는 `x<일련번호>`, 삭제 뒤 재사용하지 않도록 `next_id`를 함께 저장.
  - 값: `student_daily_record.extra`(JSONB, 마이그레이션 `a8e2b6d0f4c7`). 표 일괄 저장의 `extra`는 보낸 항목만 병합하고 빈 값은 키를 지운다. 설정에 없는 id는 422.
  - 표시: `daily.load_daily_fields` 한 곳을 일일·이력 응답(`fields`), 이력 이미지, 포털, 문자 문맥, 대시보드가 쓴다. 삭제된 항목의 값은 DB에 남되 응답에서 걸러진다(`visible_extra`).
  - 웹: 설정의 [일일 기록 항목] 카드, 일일 입력·학생별 정보의 열, 대시보드 문구, 포털 구획.
- 구현 중 결정(내부 세부):
  - 일일 입력·학생별 정보 화면은 설정 API를 따로 부르지 않고 일일·이력 응답의 `fields`로 열을 그린다 — 요청 1회를 줄이고 이미지 렌더러와 같은 값을 쓴다. 설정 API는 설정 카드만 쓴다.
  - 일일 리포트 카드(문자에 붙는 이미지)에도 추가 항목을 개별 코멘트 앞에 넣었다 — 문자 본문과 카드가 같은 구획을 갖도록.
  - 포털 응답에 `extra` 필드가 늘어 `test_portal.py`의 전체 일치 비교 1건에 `"extra": []`를 더했다(계약 추가에 따른 수정, 의미 변경 없음). 그 밖의 기존 테스트는 수정 없이 통과.
- 검증:

  | 항목 | 방법 | 결과 |
  |---|---|---|
  | AC-54 ①~⑥ (API) | `uv run pytest tests/test_daily_fields.py tests/test_migrations.py` — 구현 전 `ImportError: DailyFields`로 실패 확인 → 구현 후 19건 통과 | 성공 |
  | API 전체 | `uv run pytest -q` | 성공 (343 passed, 1 skipped) |
  | AC-54 ①②③⑤ (웹) | `npx vitest run` — 설정 카드 3건, 일일 입력 2건, 학생별 정보·대시보드·포털 각 1건 추가 | 성공 (209 passed) |
  | 빌드 | `npm run build` | 성공 |
  | 테스트 운영 배포 | `docker compose -f compose.testops.yaml up -d --build` → health, 마이그레이션 버전, 설정 API | 성공 (2026-11-12 01:19) — health 200, 마이그레이션 `a8e2b6d0f4c7`, 설정 기본값 응답. 재검사 끔 + "수업태도" 저장 뒤 값 저장 200, 이력 이미지 PNG에 "수업태도" 열과 값(재검사 열 없음), 문자 미리보기 끝에 `■ 수업태도`, 대시보드 `recheck_targets: null` 확인 후 설정·값 원복 |

  - 웹 테스트는 구현보다 먼저 작성했으나 구현 전 실패 실행을 따로 돌리지는 않았다(컴포넌트가 없어 가져오기 단계에서 실패하는 상태였다).
  - 미수행: 실제 화면 육안 확인(사용자), 포털 화면의 실기기 확인.
- 남은 일: 사용자 화면 확인 → 릴리스 태그 → 운영 서버 2대 배포 승인. 원하는 클라이언트의 원장이 설정에서 재검사를 끄고 "수업태도"를 추가한다.

### 2026-11-26 — TASK-99 추가 항목의 선택형 (DCR-029, 기준선 v30)

- 배경: 클라이언트가 수업태도를 A·B·C 중에서 고르기를 원한다. 사용자 제안(드롭다운)에 원장이 선택지를 정하는 안으로 [DCR-029](./DCR-029-추가-항목의-선택형.md) 승인(2026-11-26).
- 구현: `ExtraField.options`(기본 `[]`, 설정 JSON에 함께 저장 — 마이그레이션 없음), 입력 검증(최대 10개·각 10자·공백 제거·중복·빈 선택지 422), 표 일괄 저장에서 선택지 밖 값 422(빈 값은 허용). 웹 설정 카드에 항목별 "선택지" 입력(쉼표 구분, 비우면 직접 입력), 일일 입력은 선택지가 있으면 `Select`(빈칸 + 선택지 + 목록에 없는 기존 값).
- 구현 중 결정(내부 세부):
  - 설정 카드는 선택지를 입력 글자 그대로 들고 있다가 저장 때 목록으로 바꾼다 — 입력 도중 쉼표가 지워지지 않게. 선택지가 비면 요청에서 `options`를 빼 서버 기본값(텍스트 항목)을 쓴다.
  - 설정 응답에 `options`가 늘어 `test_daily_fields.py`의 전체 일치 비교 4곳에 `"options": []`를 더했다(계약 추가, 의미 변경 없음). 웹 타입은 `options?`로 두어 기존 웹 테스트는 수정 없음.
- 검증:

  | 항목 | 방법 | 결과 |
  |---|---|---|
  | AC-54 ⑦ (API) | `uv run pytest tests/test_daily_fields.py` — 구현 전 5건 실패(선택지 응답 없음·검증 없음) 확인 → 구현 후 18건 통과 | 성공 |
  | API 전체 | `uv run pytest -q` | 성공 (347 passed, 1 skipped) |
  | AC-54 ⑦ (웹) | `npx vitest run` — 구현 전 새 테스트 2건 실패 확인 → 구현 후 통과 | 성공 (211 passed) |
  | 빌드 | `npm run build` | 성공 |
  | 테스트 운영 배포 | `docker compose -f compose.testops.yaml up -d --build` | **미수행** — 2026-11-26 로컬 Docker가 베이스 이미지 메타데이터 조회(`ghcr.io/astral-sh/uv:0.12`, `node:24-alpine`)에서 `DeadlineExceeded`로 3회 실패. 컨테이너 안에서는 두 레지스트리에 접속됨(401 응답) — Docker Desktop 자체의 조회 문제로 추정. 기존 테스트 운영 컨테이너(TASK-98 버전)는 계속 동작. Docker Desktop 재시작(사용자 지시)과 macOS 권한 창 처리(사용자) 뒤 4회째 빌드 성공 → **성공** (백업 `20261126-202610`, health 200) |
  | AC-54 ⑦ (테스트 운영 API) | 원장 로그인 → 선택지 `A, B, C` 저장 200·응답에 `options`, 중복 선택지 422 | 성공 — 단, 아래 사고 참고 |
- **사고(테스트 운영 설정 덮어쓰기):** 확인용 저장을 기존 설정을 읽지 않고 id 없이 보내, 사용자가 테스트 운영에 만들어 둔 항목 3개(`수업태도`·`황원증`·`오핑수`, 재검사 끔)가 새 항목 `x5` 하나로 바뀌었다. 저장된 추가 항목 값이 0건이라 데이터 손실은 없었고, DB의 `daily.fields`를 원래 JSON(`x2`~`x4`, `next_id` 6)으로 즉시 되돌려 API 응답이 원래와 같음을 확인했다. 교훈: 테스트 운영에서 설정을 바꾸는 확인은 먼저 현재 값을 읽고, 기존 항목의 id를 유지한 채 보내며, 끝나면 되돌린다. 선택지 밖 값 422와 드롭다운 화면은 사용자 설정을 더 건드리지 않으려고 공개 주소에서는 확인하지 않았다(자동 테스트로 확인).
- 남은 일: 사용자 화면 확인 → TASK-98과 함께 릴리스 태그 → 운영 서버 2대 배포 승인.

### 2026-11-29 — TASK-100 선택형 항목의 기본값 (DCR-030, 기준선 v31)

- 배경: 사용자가 테스트 운영에서 선택형 수업태도를 확인한 뒤 첫 선택지를 기본값으로 요청. 출석 학생에게만 적용하는 안으로 [DCR-030](./DCR-030-선택형-항목의-기본값.md) 승인(2026-11-29).
- 구현: `save_records`가 학생 기록을 반영한 뒤 출결이 `ATTENDING`(출석·지각·조퇴)이면 값이 없는 선택형 항목을 `options[0]`으로 채운다(보낸 `""`도 출석 학생이면 기본값). 웹 `ExtraInput`은 출석 행이면 빈칸을 빼고 빈 값을 첫 선택지로 보여 준다. 설정 카드에 "첫 선택지가 기본값이며 학부모에게 보인다" 안내 추가.
- 구현 중 결정(내부 세부): 기본값은 서버가 저장 때 채우고 웹은 같은 값을 미리 보여 주기만 한다 — 웹은 바뀐 행만 보내므로 웹에서 채우면 손대지 않은 출석 학생이 빠진다. 출결이 표 저장으로만 바뀌므로(`PUT …/records`) 출석 학생은 모두 이 경로를 지난다.
- 검증:

  | 항목 | 방법 | 결과 |
  |---|---|---|
  | AC-54 ⑧ (API) | `uv run pytest tests/test_daily_fields.py` — 구현 전 새 테스트 3건 실패 확인 → 구현 후 21건 통과 | 성공 |
  | API 전체 | `uv run pytest -q` | 성공 (350 passed, 1 skipped) |
  | AC-54 ⑧ (웹) | `npx vitest run` — 구현 전 새 테스트 1건 실패 확인 → 구현 후 통과 | 성공 (212 passed) |
  | 빌드 | `npm run build` | 성공 |
  | 테스트 운영 배포 | 백업 `20261129-224702` → `docker compose -f compose.testops.yaml up -d --build` | 성공 — health 200. 현재 설정(사용자가 넣은 수업태도 `A, B, C` 등 3항목)을 **읽기만** 하고 바꾸지 않았다. 저장된 추가 항목 값 0건. 기본값 저장은 기록을 써야 해서 공개 주소에서는 확인하지 않았다(자동 테스트로 확인) |
- 남은 일: 사용자 화면 확인 → TASK-98·99·100을 묶어 릴리스 태그 → 운영 서버 2대 배포 승인.

### 2026-11-29 — TASK-101 선택형 버튼과 과제피드백 등급 구성 (DCR-031, 기준선 v32)

- 배경: 사용자가 선택형·기본값 기능을 확정하고 운영 배포는 대기로 지시. 클라이언트 의견으로 선택형을 원클릭 버튼으로, 과제피드백은 A·B·F 3개만, 설정 화면에서 바꿀 수 있게. 다른 클라이언트의 현행 유지 때문에 학원별 설정으로 [DCR-031](./DCR-031-선택형-항목의-버튼-입력.md) 승인(2026-11-29).
- 구현: 설정 `grades`(`HOMEWORK_GRADE` 부분집합, 1개 이상, 고정 순서로 정렬, 기본 전부)와 표 일괄 저장의 등급 검증(밖이면 422), 선택지 한도 10 → 3. 웹 설정 카드에 "과제피드백 등급" 체크박스(마지막 하나는 끌 수 없음, 저장 때 항상 `grades`를 보냄). `DailyPage`의 과제피드백·선택형 칸을 `role="group"` 버튼 묶음으로, 목록 밖 현재 값은 눌린 버튼으로 덧붙인다. 드롭다운(`Select`)은 일일 입력에서 빠졌다.
- 구현 중 결정·설계와 다른 점:
  - DCR-031은 "등급 문구 설정 화면에 고른 등급만"을 적었으나 **웹에 등급 문구 설정 화면이 없다**(서버 `PUT /api/messages/grade-comments`만 존재). 바꿀 화면이 없어 해당 없음으로 처리했다.
  - 설정 응답에 `grades`가 늘어 `test_daily_fields.py`의 전체 일치 비교 3곳을 `grades` 포함 또는 부분 비교로 고쳤고, 설정 카드 웹 테스트 3건의 저장 본문에 `grades`를 더했다(계약 추가).
- 검증:

  | 항목 | 방법 | 결과 |
  |---|---|---|
  | AC-54 ⑦⑨ (API) | `uv run pytest tests/test_daily_fields.py` — 구현 전 4건 실패 확인 → 구현 후 23건 통과 | 성공 |
  | API 전체 | `uv run pytest -q` | 성공 (352 passed, 1 skipped) |
  | AC-54 ⑦⑧⑨ (웹) | `npx vitest run` — 구현 전 8건 실패 확인 → 구현 후 통과(설정 카드 2건은 저장값 로드 전 확인하던 타이밍을 `waitFor`로 수정) | 성공 (215 passed) |
  | 빌드 | `npm run build` | 성공 |
  | 테스트 운영 배포 | 백업 `20261129-233346` → `up -d --build` | 성공 — health 200, 설정 읽기만(`grades` 기본 6개, 수업태도 `A, B, C` 유지). 설정·기록은 바꾸지 않았다 |
- 남은 일: 사용자 화면 확인(원장이 과제피드백 A·B·F 체크, 수업태도 선택지 `A, B, F`) → 운영 배포는 사용자 지시 대기.

### 2026-11-30 — TASK-102 공지 문자 (DCR-032, 기준선 v33)

- 배경: 리포트 말고도 반 전체·학원 전체·선택한 수신인에게 공지 문자를 보내고 싶다는 사용자 요청. 사용자 결정(광고성·알림톡 제외, 번호 직접 입력 포함, 보낸 공지 보관)과 권장안 3항목으로 [DCR-032](./DCR-032-공지-문자-발송.md) 승인(2026-11-30).
- 구현: `notice` 표·`message_log.notice_id`(마이그레이션 `b3d5f7a9c1e2`), `recipient_type` `direct`(문자열 열이고 DB CHECK가 없어 모델만 변경 — 테스트 DB에서 제약 확인). `notices.py`: 받는 사람 계산 `_plan`(권한·재원 필터·숫자 기준 중복 제거·직접 번호·`{이름}` 검사), 미리보기·발송·목록·상세·재발송, 작업 `notice_send`. 웹 `MessagesLayout`(일일 입력의 `DailyLayout`과 같은 하위 탭 방식)과 `NoticePage`(범위·대상·문구·확인 창·진행·보관 목록).
- 구현 중 결정(내부 세부):
  - 발송 시점에 계산한 받는 사람 목록을 공지에 저장한다 — 재발송이 같은 대상·같은 이름 치환을 쓰고, 나중에 명단이 바뀌어도 "그때 누구에게 보냈는지"가 남는다.
  - 결과는 번호별 최신 기록으로 집계한다(재발송하면 새 결과가 앞선다).
  - 강사의 직접 선택 후보는 담당 반의 오늘 명단(`fetchEnrollments`)으로 거른다. 서버도 같은 기준으로 403.
  - 포털은 학생 기준 기록을 보여 주므로 코드 변경 없이 공지가 포함된다(테스트로 확인).
- 커밋 사고: 코드 커밋(`2bcda01`)에서 문서 갱신 스크립트가 인코딩 오류로 실행되지 않은 채 커밋·push가 진행되어, 요구사항·설계·계획·작업 기록 갱신이 다음 커밋으로 나뉘었다. 명령을 `&&`로 잇지 않아 실패를 놓쳤다.
- 검증:

  | 항목 | 방법 | 결과 |
  |---|---|---|
  | AC-55 ①~⑥ (API) | `uv run pytest tests/test_notices.py` — 구현 전 10건 실패 확인 → 구현 후 통과(테스트 준비의 학생 번호 수정 요청에 이름이 빠져 있던 것 1건 수정) | 성공 |
  | 마이그레이션 | `test_migrations.py::test_notice_table_and_message_log_link` 업·다운그레이드 | 성공 |
  | API 전체 | `uv run pytest -q` | 성공 (363 passed, 1 skipped) |
  | AC-55 (웹), ⑦ | `npx vitest run` — 새 테스트 5건 구현 전 실패(모듈 없음) 확인 → 통과. 기존 수업 리포트 테스트 수정 없이 통과 | 성공 (220 passed) |
  | 빌드 | `npm run build`(tsc 포함) | 성공 |
  | 테스트 운영 배포 | 백업 `20261130-001751` → `up -d --build` | 성공 — health 200, `alembic current` = `b3d5f7a9c1e2`. 읽기 전용 확인: 공지 목록 빈 배열, 학원 전체 미리보기 65건(중복 1건 제외, 단문), 문자 모드 test. 실제 발송은 하지 않았다 |
- 남은 일: 사용자 화면 확인 → 운영 배포는 사용자 지시 대기(TASK-98~102).

## 설계와 달라진 점

| 항목 | 내용 | 처리 |
|---|---|---|
| `user_session` 테이블 | [설계 데이터 모델](../../design.md#데이터-모델)의 테이블 목록에 없지만 [DES-03](../../design.md#des-03-상세)이 "서버 측 세션 레코드"를 규정한다. 목록이 이를 열거하지 않았을 뿐이며 새로운 제품 결정이 아니라고 판단해 내부 구현으로 추가했다 | 경미한 변경으로 처리, DCR 없음 |
| `GET /api/daily`의 세션 생성 | 설계 REST 계약에는 세션 생성 엔드포인트가 없고 [DES-05](../../design.md#des-05-상세)는 "첫 입력 시 생성"만 규정한다. 조회 시점에 만드는 것으로 해석했다. 빈 수업이 출결률 분모에 들어가던 부작용은 TASK-86에서 분모를 출결 입력 수업으로 바꿔 해소 | 경미한 변경으로 처리, DCR 없음 |
| `background_task` 테이블 | [설계 데이터 모델](../../design.md#데이터-모델)의 테이블 목록에 없지만 [RISK-09](../../design.md#위험)가 "작업 상태를 DB에 저장하고 재기동 시 `queued`부터 재개"를 완화책으로 규정하고 REST 계약에 `GET /tasks/{task_id}`가 있다. 목록이 이를 열거하지 않았을 뿐이라고 판단해 내부 구현으로 추가했다(`user_session`과 같은 처리) | 경미한 변경으로 처리, DCR 없음 |
| 서버 측 거절 폴백 | [ADR-009](./ADR-009-LLM-공급자-추상화와-Claude-연결.md)는 `refusal`을 문항 단위 실패로 처리한다. 그 앞단에 서버 측 폴백(`fallbacks: "default"`)을 더해 거절 범주에 맞는 모델이 한 번 더 시도하게 했다. 최종 거절은 여전히 ADR대로 실패 경로를 타고, 실제 응답 모델을 호출 기록에 남긴다 | 경미한 변경으로 처리, 사용자 유지 결정(2026-09-24) |
| `core/` 패키지 | [TASK-28 계획](../../plan.md#task-28-공통-기반--storage업로드taskrunner)의 변경 대상은 `apps/api/core/storage.py`였으나 저장소에 `core/` 패키지가 없고 모듈이 `src/mathdesk/` 평면에 있다. 기존 구조를 따랐다 | 경미한 변경으로 처리 |
| `omr` 모듈 위치 | [TASK-34 계획](../../plan.md#task-34-omrreader-제품-이식)의 변경 대상은 `apps/api/omr/`였으나 `core/`와 같은 이유로 기존 평면 구조(`src/mathdesk/omr.py`, 템플릿은 `omr_templates/`)를 따랐다 | 경미한 변경으로 처리 |
| 정합 실패 페이지 표현 | 설계 OMR 흐름 6은 "해당 페이지만 실패로 표시"하지만 `omr_scan` 상태에 실패가 없다. 상태를 추가하지 않고 `read_payload.error`와 `sheet` 필드의 `low_confidence` 플래그로 표현했다. 플래그가 있으므로 검수를 거치게 된다 | 경미한 변경으로 처리, 사용자 유지 결정(2026-09-24) |
| OMR 검수 이미지 엔드포인트 | REST 계약의 OMR 절에 없는 `GET /exams/{id}/omr/scans/{scan_id}/image?field=`를 더했다. FR-35의 "원본 크롭과 판독 결과를 나란히"를 구현하는 읽기 전용 경로이며 `GET /exams/{id}/difficulty-card`(TASK-32)와 같은 처리다 | 경미한 변경으로 처리 |
| OMR 검수 코드 위치 | 계획의 `apps/api/omr/review.py`·`apps/web/src/pages/exams/omr/` 대신 기존 평면 구조를 따라 `omr_review.py`, `pages/OmrSection.tsx`에 두었다 | 경미한 변경으로 처리 |
| 채점 규칙 세부 | FR-36은 배점 부재·중복 매칭·재반영 범위를 정하지 않는다. 배점 부재 시 비율 점수, 중복 매칭 보류, 반영마다 OMR 시도 전체 재계산으로 정했다([TASK-36 기록](#2026-09-24--task-36-채점-엔진과-문항별-통계-완료-task-33-m7-완료)) | 경미한 변경으로 처리, 사용자에게 보고 |
| 상담 수정 경로 | REST 계약은 `GET/POST/PATCH /students/{id}/consults`만 적는다. 수정할 기록을 가리키려고 `PATCH /students/{id}/consults/{consult_id}`로 두었다. 강사는 자기 기록만 수정 | 경미한 변경으로 처리, 사용자에게 보고 |
| 알림톡 저장 자리 | 설계 데이터 모델에 알림톡 템플릿 코드·변수 매핑 칸이 없어 `message_template`에 nullable `code`·`variables`를 더했다(마이그레이션 `492d52940879`). 폴백 설정은 `integration_setting`, 발신프로필 키는 환경변수 | 경미한 변경으로 처리, 사용자에게 보고 |
| 알림톡 폴백 경로 | ADR-005 결정 4의 "두 시도 모두 로그"는 접수 거절에만 성립한다. 전달 단계 실패의 대체 발송은 알리고 `failover`에 맡기며 우리 로그에는 남지 않는다 | 경미한 변경으로 처리, 사용자에게 보고 |
| 배정 기간 겹침 거절 | REST 계약의 `POST /classes/{id}/enrollments`에 없던 422(같은 반·학생의 기간 겹침)를 더했다. 겹치면 일일 명단에 학생이 두 번 나오며, TASK-71로 화면에서 시작일을 고를 수 있게 되어 막았다. 기존 PATCH의 "종료일 < 시작일" 422와 같은 입력 검증이다 | 경미한 변경으로 처리, 사용자에게 보고 |
| 배포 스크립트 갱신 경로 | [ADR-015](./ADR-015-배포-파이프라인.md) 결정 7은 배포 잡이 `scp`로 ops 스크립트를 올린다고 했으나 결정 4의 `command=` 제한과 양립하지 않는다. 서버의 compose·ops 갱신은 사용자 SSH 키로만 한다(보안 속성 강화, 의미 변경 없음) | 경미한 변경으로 처리, ADR-015 변경 이력에 기록 |
| 로그인 시도 제한 | [보안과 품질 속성](../../design.md#보안과-품질-속성)의 "로그인 실패 지연·시도 제한" 중 실패 지연만 구현했다. 시도 제한은 임계값·잠금 시간이 기준선에 없어 임의로 정하면 실사용자가 잠길 수 있다 | [TASK-40](../../plan.md#task-40-로그인-시도-제한)으로 분리, 임계값은 사용자 확인 대기 |

## 미완료 항목

TASK-38(2026-09-24)에서 전체를 다시 확인해 지난 항목을 걷어 냈다.

- 작업: TASK-43(Claude 실호출)만 보류 중 — 사용자 지시(2026-09-24), API 키 제공 시 재개
- 외부 조건 때문에 미검증
  - 문자 실발송(Q-02) — 준비 절차는 [`ops/messaging-setup.md`](../../../ops/messaging-setup.md). 클라이언트 본인 번호로 가능
  - 알림톡 실발송(Q-03) — 클라이언트에게 사업자등록번호가 없어 현재 불가. 학원 직원 신청 또는 본인 사업자등록이 필요
  - OMR 실스캔(Q-08) — 실사진 1장(흑백 인쇄·휴대폰, 2026-09-28)으로 보정(TASK-76). 스캐너 실스캔·다른 프린터·연한 마킹·지운 자국은 미검증, 클라이언트 추가 사진 대기
  - `.hwp`·`.hwpx` 실파일 — 합성 픽스처로만 검증
  - Claude 문항 분석 품질·비용 실측 — TASK-43
- 사람의 확인 필요: AC-05 브라우저 육안 확인, 화면 ②~④·학생/반 관리의 육안 확인(대시보드는 2026-09-23 확인), 실제 재부팅 시 자동 기동
- 의도된 임시 상태: 테스트 운영 자격 증명 `director`/`director`(실제 데이터 전에 교체), 구 경로 `/api/messages/report.png` Cloudflare 엣지 캐시(TTL 만료로 해소)
- 기능 공백(요구사항 충족 범위 밖의 후속 후보)
  - 단독 [해제]의 종료일은 화면에서 항상 어제(오늘 시작 배정은 삭제, TASK-77). 과거 날짜 종료는 API만. 반 옮기기(TASK-73)는 시작일 전날로 끝낸다
  - ~~반 시간표 편집 UI 없음(시드로만)~~ → FR-07 미구현으로 재분류, [DCR-007](./DCR-007-시작-시각만-쓰는-반-시간표.md)·TASK-63에서 해결
  - 통계 기간 비교(`compare`)는 API만
  - 알림톡 전달 단계 대체 발송은 알리고 내역에만 남는다
  - ~~390px 학생 표의 학교명 글자 단위 줄바꿈~~ → TASK-72에서 `break-keep`으로 해결
  - 이미지 OMR 업로드의 해상도 상한 없음(원장 전용·20MB)
  - 시행일 없는 시험의 재원 수는 서버 UTC 날짜 기준

## 재개 지점

- 다음 작업: 계획된 구현 없음 — 2026-10-12 카카오톡 알림 안내문(`docs/client/카카오톡-알림-준비-안내.html`) 작성, 클라이언트 각자의 문자/카카오톡 선택 대기(코드 변경 없음). 2026-10-11 TASK-95(형제 연결 확인·같은 학부모 번호 안내, DCR-026, 기준선 `v27`) 완료·배포, 사용자 확인 대기. 2026-10-11 TASK-94(포털 기록 달력·추이 그래프, DCR-025, 기준선 `v26`) 완료·배포, 사용자 확인 대기(정용진 학부모 `01000000004`, 자녀 2명 연결). 2026-10-11 TASK-93(학생·학부모 포털, DCR-024·ADR-014, 기준선 `v25`) 완료·배포, 사용자 휴대폰 확인 대기(합성 계정 오인성 학생 `01000000001`·학부모 `01000000002`, 초기 비밀번호 = 아이디). 2026-10-11 TASK-92(반 단위 일괄 발송, DCR-023) 완료·배포, 사용자 확인 대기. TASK-57 운영 구성 준비는 DCR-022(v23)로 착수 가능, 사용자 지시 대기. 2026-10-11 문자 발송 연결 검토·후보 선정·가입 안내문(`docs/client/문자-서비스-준비-안내.html`) 작성. 알리고 API는 사업자 인증 회원만이라 **갈래 A(학원 사업자 인증 경유)로 결정**, 실발송 전 보완 5건·일괄 발송 DCR·안내문 ⑤ 개정은 보류(`ops/messaging-setup.md` 0장). 2026-10-11 [DCR-021](./DCR-021-학생별-정보-이미지-저장.md) 승인(기준선 `v22`) → TASK-91(학생별 정보 이미지 저장) 완료·배포, 사용자 확인 대기. 2026-10-11 [DCR-020](./DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md) 승인(기준선 `v21`) → TASK-90(학생별 정보 탭·수업일 달력) 완료·배포, 사용자 확인 대기. 2026-10-11 AWS 계정 준비 안내문(`docs/client/AWS-준비-안내.html`)과 도메인 안내문(`docs/client/도메인-준비-안내.html`)을 만들었다. 클라이언트는 2명이고 각자 운영한다. 두 AWS 계정의 `yongs` 위임 확인이 끝났다(2026-10-11). 2명 기준 이관 계획 변경은 보류 중. 2026-10-11 [DCR-019](./DCR-019-테스트명-입력과-문자-리포트-공통-구획.md) 승인(기준선 `v20`) → TASK-89(테스트명 입력과 문자·리포트 공통 구획) 완료·배포, 사용자 확인 대기. 2026-10-11 [DCR-018](./DCR-018-성적-통계-회차별-추이.md) 승인(기준선 `v19`) → TASK-88(성적 통계 회차별 추이) 완료·배포, 사용자 확인 대기. 사용자가 줄 새 항목, OMR 추가 사진(클라이언트 요청 중) 오면 임계값 재확인. 2026-10-09 TASK-73 확인 완료로 사이클 3의 피드백 항목(TASK-61~77)은 모두 완료. 2026-10-11 TASK-78(학생 목록에서 반 배정)·TASK-79(학년·상태 드롭다운) 완료·배포, 사용자 확인 대기. [DCR-012](./DCR-012-재원-학생의-바로-삭제.md) 승인(기준선 `v13`) → TASK-80(재원 학생의 바로 삭제, 학생 즉시 삭제, 학부모 연락처와 성적 칸) 완료·배포, 사용자 확인 대기. [DCR-013](./DCR-013-학생-즉시-삭제.md) 안 A 승인(기준선 `v14`) → TASK-81(학생 즉시 삭제) 완료·배포, 사용자 확인 대기. [DCR-014](./DCR-014-학부모-연락처와-성적-칸.md) 승인(기준선 `v15`) → TASK-82(학부모 연락처와 성적 칸) 완료·배포, 사용자 확인 대기. 테스트 운영 학생 18명 삭제 발견(사용자 확인 필요, 백업 `20261011-122705`)

## 인계

- 다음 단계 또는 워크플로우: 사이클 3 — 테스트 운영 피드백 반영(wf-implement 경량 경로: TASK-68~79 완료, DCR-012 → TASK-80, DCR-013 → TASK-81, DCR-014 → TASK-82, DCR-015 → TASK-83, DCR-016 → TASK-84, TASK-85·86, DCR-017 → TASK-87, DCR-018 → TASK-88, DCR-019 → TASK-89, DCR-020 → TASK-90, DCR-021 → TASK-91, DCR-023 → TASK-92, DCR-024·ADR-014 → TASK-93, DCR-025 → TASK-94, DCR-026 → TASK-95 완료, DCR-022 → TASK-56 완료·TASK-57 대기). 요구사항·권한·데이터가 바뀌면 wf-design(DCR). 배포처 결정은 wf-design
- 시작 조건: 새 항목은 사용자 지시 후. TASK-43 재개는 Anthropic API 키가 `.env`에 있을 때
- 입력 문서와 기준선: [PLAN-mathdesk](../../plan.md), [REQ-mathdesk](../../requirements.md) `v33`, [DESIGN-mathdesk](../../design.md) `v33`, [결정 등록부](../../decisions.md)(ADR-001~017, DCR-001~032 모두 `approved`)
- 완료된 항목: 기준선 v1~v19, ADR-001~012, DCR-001~018, 사이클 1·2 전체(TASK-43 보류 제외), 사이클 3의 TASK-61~88(성적 통계 회차별 추이, 학생별 코멘트와 문자 공통·개별 구조, 출결률 분모 버그, 학교 칸 드롭다운, 반 바로 삭제, 학교 관리와 학교 드롭다운, 명단 다중 배정·반 옮기기, 해제 즉시 명단에서 빼기, OMR 방향 자동 판별·흑백 인쇄/사진 판정 보정, 안내문, 학생·반 삭제, 반 시간표, 계정·비밀번호, 담당 강사, 주간 시간표, 강사의 담당 반 수정, 학생/반 탭 분리, 빈 반 안내, 출결 잠금 알림, 배정 시작일, 학생 목록 반 칸, 대시보드 항목 링크, 학생 목록에서 반 배정, 학년·상태 드롭다운, 재원 학생의 바로 삭제), 수업 길이 기본 240분(DCR-010), 로그인 유지 버그 수정(2026-09-25)
- 미완료 항목: TASK-43(보류), 사이클 3 이관 TASK-54·55·58·59(진행 중)·60, TASK-96(핑수) — 클라이언트별 상세는 비공개 운영 기록
- 사용자 결정(2026-09-24): 거절 폴백 유지, 정합 실패 페이지 표현 유지, OMR 합성 검증 유지(Q-08). 요구사항 미해결 질문(Q-02·Q-03·Q-07)은 **추후 재질문** — 적절한 시점(예: TASK-37 착수 시 Q-03)에 다시 묻는다. Q-04는 확인됨: 수험번호는 클라이언트가 부여·관리하므로 TASK-35는 번호가 있는 것으로 보고 매칭한다(없으면 `unmatched` → 수동 지정). Q-01은 추정안 유지
- 테스트 운영: **작업이 끝날 때마다 바로 배포한다**(사용자 지시 2026-09-24). 최신 앱 변경(TASK-95 형제 연결 확인·같은 번호 안내 2026-10-11, 마지막 마이그레이션 `a1c3e5f7b9d2`)까지 배포됨. 운영용 첫 릴리스 이미지 `ghcr.io/bluesky5008/mathdesk:2026.10.17`(`-verified`) 게시됨. 고1 인A에 08-11~10-10 테스트 데이터가 있다(2026-10-11 생성, 작업 기록 참조)
- 차단 요인: TASK-43은 API 키 대기(사용자 보류). 외부 조건 미검증 항목은 [미완료 항목](#미완료-항목)
- 다음 행동: **운영 이관(TASK-59·TASK-96) 진행 중** — 클라이언트별 상태와 다음 할 일은 비공개 저장소 `mathdesk_private`(로컬 `../mathdesk_private/ops-log.md`의 "다음 할 일")가 정본이다([ADR-016](./ADR-016-운영-기록-분리.md)). 공개 쪽 사실: 밤·핑수 운영 서버 모두 태그 `2026.11.30`(2026-11-30 배포, TASK-98~102 포함). 릴리스는 `git tag YYYY.MM.DD && git push origin <태그>`, 운영 반영은 `gh workflow run deploy.yml -f target=… -f tag=…` 후 환경 승인(`ops/README.md` 운영 절). 새 항목은 TASK-103부터. TASK-98~102는 2026-11-30 사용자 지시로 두 운영 서버에 배포 완료(태그 `2026.11.30`, CI·release 성공, `deploy.yml` 승인 2건). 설정은 기본값 그대로이며 밤 원장이 학원 설정에서 재검사 끄기·수업태도(A·B·F)·과제피드백 등급을 직접 정한다. **클라이언트 OMR 추가 사진이 오면** 저장소 밖 로컬에서 `_darkness` 후 빈 칸 최대·칠한 칸 최소를 다시 재고(작업 기록 TASK-76의 방법), 경계가 120과 가까우면 기본값을 조정한다 — 실사진은 공개 저장소라 커밋하지 않는다. 각 TASK 끝나면 커밋·push·테스트 운영 배포(`ops/backup.sh` → `docker compose -f compose.testops.yaml up -d --build` → 공개 주소 확인). 클라이언트 식별 정보(계정 번호·도메인·담당자·서버 주소)는 이 저장소에 적지 않는다
- 사용자 결정(2026-09-25): 제안 ①·② 모두 진행 → TASK-72(완료)·TASK-73(완료 2026-10-09). 대시보드 항목 링크는 권장안으로 진행 → TASK-74(완료). TASK-70 사용자 육안 확인 완료
- 재개 프롬프트: 작업 20260922-mathdesk-baseline 재개 — docs/work/20260922-mathdesk-baseline/work-log.md의 인계 절을 읽고 "다음 행동"부터 진행하라.
- 커밋 리듬: TASK 하나가 끝날 때마다 커밋하고 **push까지 함께** 수행한다(사용자 지시 2026-09-22, 별도 지시 전까지 유효).
