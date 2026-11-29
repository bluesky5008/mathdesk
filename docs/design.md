# DESIGN-mathdesk: 수학학원 운영 관리 프로그램 설계

> 문서 유형: `design`
> 작업 ID: `20260922-mathdesk-baseline`
> 상태: `approved`
> 기준선: `v33`
> 작성일: `2026-09-22`
> 최종 갱신: `2026-11-30`
> 관련 문서: [REQ-mathdesk: 요구사항](./requirements.md), [결정 등록부](./decisions.md), [SPEC-mathdesk-outline: 구현 아웃라인](./SPEC-mathdesk-outline.md)

## 요약

- 목적: [REQ-mathdesk](./requirements.md)의 기능·비기능 요구사항을 만족하는 시스템 구조, 데이터 모델, 인터페이스 계약, 동작 흐름과 검증 전략을 정의한다.
- 현재 결론 또는 상태: React SPA + FastAPI + PostgreSQL 단일 백엔드로 구성하고, 외부 의존(메시징·LLM·스토리지·OMR 판독·문서 파싱)을 5개 어댑터 인터페이스 뒤에 둔다. 컴포넌트 22개와 테이블 24개, REST 계약, OMR·메시지·시험지 흐름을 정의했다. 기준선 `v1` 승인 후 [DCR-001](./work/20260922-mathdesk-baseline/DCR-001-테스트-운영-환경-노출.md)로 테스트 운영 노출 구성이, [DCR-002](./work/20260922-mathdesk-baseline/DCR-002-M6-LLM-공급자-중립화와-Claude-연결.md)로 LLM 어댑터의 공급자 중립 계약이, [DCR-003](./work/20260922-mathdesk-baseline/DCR-003-브랜드-자산으로서의-시각-설계.md)으로 디자인 시스템과 카드 HTML 렌더링이 반영되어 기준선 `v4`가 유효하다.
- 다음 행동: wf-implement 스킬로 구현 계획을 수립한다. M0~M4를 선행 단계로 분할한다.

## 문서 연결

| 방향 | 관계 | 대상 문서 | 대상 항목 | 비고 |
|---|---|---|---|---|
| input | baseline | [REQ-mathdesk: 요구사항](./requirements.md) | FR-01~FR-39, NFR-01~NFR-16, AC-01~AC-27 | 이 설계의 입력 기준선 |
| input | decision | [ADR-001: 기술 스택과 실행 형태](./work/20260922-mathdesk-baseline/ADR-001-기술-스택과-실행-형태.md) | document | DES-01, DES-02 |
| input | decision | [ADR-002: PostgreSQL 단일 저장소](./work/20260922-mathdesk-baseline/ADR-002-PostgreSQL-단일-저장소.md) | document | DES-21 |
| input | decision | [ADR-003: AI 작업 분리와 개인정보 경계](./work/20260922-mathdesk-baseline/ADR-003-AI-작업-분리와-개인정보-경계.md) | document | DES-13, DES-14, DES-15 |
| input | decision | [ADR-009: LLM 공급자 추상화와 Claude 연결](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md) | document | DES-14, 데이터 모델 |
| input | decision | [ADR-010: 웹 UI 디자인 시스템](./work/20260922-mathdesk-baseline/ADR-010-웹-UI-디자인-시스템.md) | document | DES-24 |
| input | decision | [ADR-011: 리포트 카드 HTML 렌더링](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md) | document | DES-08 |
| input | decision | [ADR-012: 테마 팔레트와 적용 방식](./work/20260922-mathdesk-baseline/ADR-012-테마-팔레트와-적용-방식.md) | document | DES-24 |
| input | decision | [ADR-004: 문서 입력 정규화 파이프라인](./work/20260922-mathdesk-baseline/ADR-004-문서-입력-정규화-파이프라인.md) | document | DES-11, DES-12 |
| input | decision | [ADR-005: 메시징 어댑터 단일화](./work/20260922-mathdesk-baseline/ADR-005-메시징-어댑터-단일화.md) | document | DES-09 |
| input | decision | [ADR-013: 운영 배포처 — 클라이언트별 AWS Lightsail 단일 서버](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md) | document | DES-25 |
| input | decision | [ADR-006: OMR 양식 고정과 템플릿 판독](./work/20260922-mathdesk-baseline/ADR-006-OMR-양식-고정과-템플릿-판독.md) | document | DES-15, DES-16, DES-17 |
| input | decision | [ADR-007: 인증·권한 모델](./work/20260922-mathdesk-baseline/ADR-007-인증-권한-모델.md) | document | DES-03 |
| input | decision | [ADR-008: 테스트 운영 노출 구성](./work/20260922-mathdesk-baseline/ADR-008-테스트-운영-노출-구성.md) | document | DES-03, DES-23 |
| input | change | [DCR-001: 테스트 운영 환경 노출](./work/20260922-mathdesk-baseline/DCR-001-테스트-운영-환경-노출.md) | DES-03, DES-23 | 기준선 v2로 올린 설계 변경 |
| output | decision | [결정 등록부](./decisions.md) | ADR-001~ADR-008, DCR-001 | 결정 전체 목록 |
| output | implementation | [PLAN-mathdesk: 구현 계획](./plan.md) | TASK-01~TASK-39 | 이 설계를 구현하는 계획 |

## 설계 목표와 제약

| 목표 | 설계상 의미 |
|---|---|
| 한 번 입력해 여러 산출물로 재사용 | 수업일 기록을 단일 원천으로 두고 KPI·통계·메시지를 모두 파생 뷰로 계산한다. 메시지 본문을 저장하지 않는다(FR-18) |
| Phase A→B 전환 비용 최소화 | 실행 형태를 바꾸지 않는 웹 SPA, 파일은 스토리지 인터페이스, 설정은 환경변수(NFR-08) |
| 개인정보의 외부 유출 차단 | 외부로 나가는 경로를 LLM 어댑터 1곳으로 좁히고 전송 필드를 화이트리스트로 고정(NFR-04, AC-27) |
| AI 결과의 오류를 사람이 통제 | 문항 분석과 OMR 판독은 항상 사용자 확정 단계를 거치고, 교정 결과를 학습 데이터로 축적(FR-29, FR-35) |
| 입력 속도 | 일일 입력의 저장 단위를 3개로 분리하고 각각 부분 갱신 API로 처리(FR-14, NFR-02) |

제약: [REQ-mathdesk 제약과 의존성](./requirements.md#제약과-의존성)을 따른다.

## 시스템 경계와 구조

```text
┌─ 브라우저 ────────────────────────────────┐
│ React 18 + Vite SPA (TypeScript)          │
│  라우팅 React Router / 서버 상태 TanStack │
└───────────────┬───────────────────────────┘
                │ REST/JSON, 세션 쿠키
┌───────────────▼───────────────────────────────────────────────┐
│ FastAPI (Python 3.12)                                         │
│  api 계층(라우터·스키마) → service 계층(도메인 규칙)          │
│                          → repository 계층(SQLAlchemy async)  │
│  ├ AuthN/AuthZ (세션, 역할, 캠퍼스 스코프)                    │
│  ├ Aggregation (KPI·통계 집계)                                │
│  ├ MessageRenderer / ReportImageRenderer                      │
│  ├ TaskRunner (업로드 후 비동기 처리)                         │
│  └ 어댑터: Storage / Messaging / Llm / DocumentIngest / Omr    │
└───┬───────────┬───────────────┬───────────────┬───────────────┘
    │           │               │               │
┌───▼────┐ ┌────▼─────┐ ┌───────▼──────┐ ┌──────▼────────────┐
│Postgres│ │Storage   │ │알리고 API    │ │LLM API            │
│        │ │(로컬→S3) │ │SMS/LMS/MMS   │ │Anthropic 기본 ·   │
│        │ │          │ │              │ │OpenAI 호환 폴백 · │
│        │ │          │ │              │ │테스트 모드        │
└────────┘ └──────────┘ │+카카오 알림톡│ └───────────────────┘
                        └──────────────┘
```

테스트 운영(Phase A′)에서는 위 구조 앞에 외부 노출 경계가 하나 붙는다.

```text
인터넷 ── HTTPS ── Cloudflare ── cloudflared 터널 `mathdesk`
                                      └── http://localhost:8090
                                            [API 컨테이너]
                                              ├── /api/*  REST
                                              └── /*      웹 정적 빌드(SPA fallback)
                                                    └── [postgres] 호스트 게시 없음
```

경계 규칙

1. SPA는 DB·외부 API에 직접 접근하지 않고 모든 요청을 FastAPI를 경유한다.
2. 외부 네트워크로 나가는 호출은 `MessagingAdapter`와 `LlmAdapter` 두 곳뿐이다. `OmrReader`와 `DocumentIngest`는 로컬 실행만 수행한다(NFR-04).
3. 파일은 DB에 저장하지 않고 `StorageAdapter`를 통해 저장하며 DB에는 `stored_file` 메타데이터만 둔다.
4. 도메인 규칙은 service 계층에만 두고 라우터와 리포지토리에 분산시키지 않는다.
5. 테스트 운영에서 외부로 열린 경로는 터널 하나뿐이며 웹과 API는 같은 오리진을 공유한다. 개발용 Vite 서버는 노출하지 않는다.

## 컴포넌트와 책임

| ID | 항목 | 내용 |
|---|---|---|
| DES-01 | Web SPA | 화면·라우팅·입력 상태 관리. 서버 상태는 TanStack Query 캐시로 다루고 저장 단위별로 별도 뮤테이션을 둔다. 포털 역할이면 별도 셸·라우트(`/portal/*`)를 그린다([DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)) |
| DES-02 | API 서버 골격 | FastAPI 앱, 의존성 주입, 요청 검증(Pydantic), 공통 오류 표현, 트랜잭션 경계 |
| DES-03 | 인증·권한 | 로그인·세션, 비밀번호 해시, 역할(`원장`·`강사`) 판정, 캠퍼스 스코프 강제. [상세](#des-03-상세) 포털 역할(`학생`·`학부모`)은 기존 스코프에서 기본 거부하고 포털 의존성으로만 통과시킨다([ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md)) |
| DES-04 | 마스터 데이터 서비스 | 캠퍼스·사용자·학생·보호자·반·시간표·수강 등록·상담일지 CRUD와 무결성 규칙. 포털 계정 발급·재발급·상태 연동과 삭제 시 고아 계정 정리([DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)) |
| DES-05 | 일일 기록 서비스 | 수업 세션(반 단위)과 학생 일일 기록의 부분 갱신, 출결 확정·해제, 재검사 대상 판정. [상세](#des-05-상세) |
| DES-06 | 집계 서비스 | 대시보드 KPI와 통계 조회를 SQL 집계로 계산. 저장 집계 테이블을 두지 않는다 |
| DES-07 | 메시지 렌더러 | 세션·학생 기록·등급 문구·템플릿을 병합해 본문 문자열 생성. 반 공통 구획(진도·오늘의 테스트=`class_session.test_name`·과제·영상·선생님 코멘트=`class_session.teacher_note`) 다음에 학생 개별 구획(출결·과제피드백·테스트 점수·개별 코멘트=`student_daily_record.comment`)을 둔다([DCR-017](./work/20260922-mathdesk-baseline/DCR-017-학생별-코멘트와-문자-공통-개별-구조.md), [DCR-019](./work/20260922-mathdesk-baseline/DCR-019-테스트명-입력과-문자-리포트-공통-구획.md)). 오늘의 테스트는 테스트명이 있을 때, 테스트 점수는 그 학생의 점수가 있을 때 나온다. 순수 함수로 두어 단위 테스트 대상으로 삼는다 |
| DES-08 | 리포트 이미지 렌더러 | 렌더된 본문을 카드형 HTML로 구성해 헤드리스 Chromium으로 이미지 변환. 디자인 토큰을 인라인하고 브라우저 인스턴스를 warm 유지. 상세는 [DES-08 상세](#des-08-상세) |
| DES-09 | MessagingAdapter | `send(channel, recipients, body|template_id, vars)` 단일 인터페이스. 알리고 구현, 테스트 모드 구현, 알림톡→SMS 폴백. 학생 1명 발송 함수(`_send_one`)를 단건 엔드포인트와 반 단위 일괄 작업(`message_batch`, DES-18)이 공유한다([DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md)) |
| DES-10 | StorageAdapter | `put/get/delete/signed_url`. Phase A는 로컬 파일시스템, Phase B는 오브젝트 스토리지 |
| DES-11 | DocumentIngest | `.hwp`·`.hwpx`·`.pdf`·이미지를 `{pages, blocks, page_images}`로 정규화 |
| DES-12 | QuestionSegmenter | 정규화 결과에서 문항 번호 기준으로 문항 단위 블록·이미지를 분리 |
| DES-13 | QuestionAnalyzer | 문항 단위 입력으로 단원·세부 유형·난이도·판단 근거·신뢰도를 생성. 전송 필드 화이트리스트를 여기서 강제 |
| DES-14 | LlmAdapter | 공급자 중립 계약(문항 입력 → 분석 결과·사용량). 구현체 3종(`test`·`anthropic`·`openai_compat`)을 설정으로 선택하고 공급자·모델·토큰 상한을 주입, 사용량 기록. 상세는 [DES-14 상세](#des-14-상세) |
| DES-15 | OmrReader | 템플릿 JSON 기반 판독기. 정합 → R채널 드롭아웃 → 버블 농도 → 필드 판정·플래그 |
| DES-16 | OMR 검수 서비스 | 스캔 페이지·판독값·플래그 관리, 학생 매칭, 교정값 반영과 라벨 교정 기록 저장 |
| DES-17 | 채점 엔진 | 문형별 정답표 대조, 학생 점수·문항별 정답률·오답 유형 통계 계산 |
| DES-18 | TaskRunner | 오래 걸리는 작업(시험지 분석, OMR 판독, 반 단위 일괄 발송 `message_batch`)을 백그라운드로 실행하고 진행 상태를 폴링으로 제공. `message_batch`는 학생마다 커밋·진행률 갱신, 재개 시 로그가 있는 학생은 건너뜀([DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md)) |
| DES-19 | 발송·감사 로그 | 발송 로그 스냅샷, LLM 호출 로그, 권한 거부·확정 이벤트 감사 기록 |
| DES-20 | 설정·시크릿 관리 | 연동 설정 저장(민감값 암호화), 환경변수 우선순위, 연결 상태 점검 |
| DES-21 | 스키마 마이그레이션 | Alembic 리비전과 시드 데이터 스크립트 |
| DES-22 | 내보내기 | 통계·시험 결과 엑셀 생성, 난이도 분석표·리포트 이미지 파일 생성 |
| DES-24 | 디자인 시스템 | 디자인 토큰 단일 소스(`tokens.css`), 테마 팔레트 5벌, 공통 컴포넌트(버튼·폼·표·카드·대화상자·월 달력), 표 기반 입력 컴포넌트. 웹과 리포트 카드가 같은 토큰 파일의 스케일을 공유하고 색은 각자의 팔레트를 따른다. 상세는 [DES-24 상세](#des-24-상세) |
| DES-25 | 운영 서빙(클라이언트별 서버) | 클라이언트 명의 AWS 계정의 Lightsail 단일 서버에 `compose.prod.yaml`(postgres·app·cloudflared 토큰 터널)로 기동. 호스트 포트 없음, 방화벽 SSH만, 이미지는 GitHub Actions가 게시한 GHCR 이미지를 pull(서버 빌드 없음), 운영 반영은 Actions `workflow_dispatch`로 사용자 명령일 때만([ADR-015](./work/20260922-mathdesk-baseline/ADR-015-배포-파이프라인.md), [DCR-027](./work/20260922-mathdesk-baseline/DCR-027-배포-파이프라인-CI-이미지와-Actions-승격.md)), `.env` 한 벌, 자동 일일 백업(14일)+스냅샷(7개), 테스트 운영은 스테이징(로컬 빌드). 상세는 [DES-25 상세](#des-25-상세)([ADR-013](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md), [DCR-022](./work/20260922-mathdesk-baseline/DCR-022-운영-배포처-클라이언트별-Lightsail.md)) |
| DES-23 | 테스트 운영 서빙 | 웹 정적 빌드를 API가 SPA fallback으로 서빙하고, `Secure` 쿠키와 노출 표면 축소를 설정으로 제어한다. 외부 경로는 cloudflared 터널 하나다 |
| DES-26 | 포털 조회 서비스 | 학생·학부모 포털 전용 REST(`/api/portal/*`). 기존 이력·통계·메시지 렌더의 내부 함수를 재사용하되 응답 모델을 포털 전용으로 좁혀 다른 학생·연락처 정보를 담지 않는다. 상세는 [DES-26 상세](#des-26-상세) ([DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)) |
| DES-27 | 일일 기록 항목 구성 | 학원별 설정 `integration_setting["daily.fields"]` = `{recheck, extra: [{id, label, options}], grades, next_id}`(없으면 재검사 켬·추가 항목 없음). 항목 id는 서버가 `x<일련번호>`로 발급하고 재사용하지 않는다. 값은 `student_daily_record.extra`(JSONB `{id: 값}`, 빈 값은 키 삭제). `GET/PUT /api/settings/daily-fields`(읽기 직원 전원, 쓰기 원장). 표시 규칙은 `daily.load_daily_fields` 한 곳에서 읽어 일일 응답(`fields`, 행의 `extra`)·이력 이미지·포털(`recheck` null, `extra: [{label, value}]`)·문자 문맥(`extra`)·대시보드(`recheck_targets` null)에 적용한다. `options`(선택지, 없으면 텍스트 항목)가 있는 항목은 표 일괄 저장에서 빈 값이나 선택지 중 하나만 받고(그 밖은 422), 웹 일일 입력은 드롭다운(목록에 없는 기존 값 포함)으로 그린다. 표 저장 때 출결이 `ATTENDING`인 기록의 빈 선택형 항목은 `options[0]`으로 채우고, 웹은 선택형 항목을 `Toggle` 버튼 묶음(선택지 최대 3개)으로 그리고 출석 행에서는 첫 선택지가 눌린 채 풀리지 않는다. `grades`(과제피드백 등급, `HOMEWORK_GRADE`의 부분집합·1개 이상·고정 순서, 기본 전부)는 표 일괄 저장에서 `homework_grade`를 검증하고(밖이면 422) 웹 과제피드백 버튼을 정한다. 목록 밖의 저장된 값은 눌린 버튼으로 함께 보인다([DCR-031](./work/20260922-mathdesk-baseline/DCR-031-선택형-항목의-버튼-입력.md))([DCR-030](./work/20260922-mathdesk-baseline/DCR-030-선택형-항목의-기본값.md))([DCR-029](./work/20260922-mathdesk-baseline/DCR-029-추가-항목의-선택형.md)). 재검사 저장 API는 숨김과 무관하게 동작한다([DCR-028](./work/20260922-mathdesk-baseline/DCR-028-일일-기록-항목의-학원별-구성.md), [ADR-017](./work/20260922-mathdesk-baseline/ADR-017-학원별-화면-차이는-학원-설정으로.md)) | FR-50, FR-12, FR-18, FR-45, FR-49 |
| DES-28 | 공지 발송 | `notices.py`. 공지 `notice`(campus·author·scope `class`/`campus`/`custom`·detail JSONB — 반·학생·직접 번호와 발송 시점 받는 사람 목록·kinds·body·task_id)를 보관하고, 받는 사람별 결과는 `message_log`(`notice_id`, `recipient_type`에 `direct`)에 남긴다. 받는 사람 계산 `_plan`(범위 → 재원·권한 필터 → 학생/학부모 번호 → 숫자 기준 중복 제거 → 직접 번호)을 미리보기와 발송이 함께 쓴다. REST `POST /api/notices/preview`, `POST /api/notices`(공지 생성 + 작업 `notice_send`), `GET /api/notices`(강사는 자기·담당 반 공지), `GET /api/notices/{id}`(번호별 최신 결과), `POST /api/notices/{id}/retry`(실패 번호만 새 작업). 작업은 `{이름}`이 없으면 같은 문구를 500명씩 묶어, 있으면 받는 사람마다 보내고 재개 시 이 작업 뒤 기록이 생긴 번호는 건너뛴다. 웹은 `MessagesLayout`(수업 리포트 `/messages`·공지 문자 `/messages/notice` 탭)과 `NoticePage`. 포털 문자 목록은 학생 기준 기록이라 공지도 그대로 포함된다([DCR-032](./work/20260922-mathdesk-baseline/DCR-032-공지-문자-발송.md)) | FR-51, FR-49 |

#### DES-03 상세

- 세션: 서버 측 세션 레코드 + `HttpOnly`·`SameSite=Lax` 쿠키. 유휴 만료 12시간.
- 비밀번호: Argon2id 해시. 초기 원장 계정은 마이그레이션 후 최초 기동 시 환경변수로 1회 생성한다.
- 스코프 강제: 모든 리포지토리 조회가 `campus_id` 필터를 요구하는 공통 기반 클래스를 사용하고, 라우터는 `CurrentScope(user, campus_id, role)` 의존성을 통해서만 서비스를 호출한다.
- 권한 매트릭스

| 자원 | 원장 | 강사 |
|---|---|---|
| 대시보드·통계 | 캠퍼스 전체 | 담당 반 한정 |
| 학생·반 CRUD | 가능 | 담당 반 학생 조회·수정, 담당 반의 반명·학년·시간표 수정([DCR-011](./work/20260922-mathdesk-baseline/DCR-011-강사의-담당-반-수정.md)). 반 생성·삭제·담당 지정·활성 변경 불가 |
| 일일 기록 | 가능 | 담당 반만 가능 |
| 메시지 발송 | 가능 | 담당 반 학생만 가능 |
| 시험·OMR | 가능 | 담당 반 시험만 가능 |
| 사용자·연동 설정 | 가능 | 불가 |

- **포털 역할([ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md), [DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)):** `user_role`에 `student`·`guardian`을 더한다. `current_scope`는 `director`·`teacher`만 통과시키고 포털 역할에는 403을 돌려준다. 포털 라우터는 `/api/portal` 아래에만 두고 `current_portal_scope`만 쓴다. 이 의존성은 포털 역할만 통과시키고 `PortalScope(user, campus_id, student_ids)`를 돌려주며 `student_ids`는 `app_user_student`에서 재원·휴원 학생만 담는다. 포털 엔드포인트는 `student_id ∉ student_ids`면 403. 로그인(`POST /auth/login`)은 포털 역할이고 `must_change_password`가 참이며 `issued_at + MATHDESK_PORTAL_ISSUE_TTL_DAYS(기본 7일) < now`이면 401(만료 문구). 권한 매트릭스에서 학생·학부모는 포털 API만 가능하고 나머지는 전부 불가, 원장·강사는 포털 API 불가. NFR-07 엔드포인트 목록 테스트를 양방향으로 확장한다.

#### DES-04 상세 — 학생·반 삭제 ([DCR-006](./work/20260922-mathdesk-baseline/DCR-006-퇴원-비활성-학생과-반의-삭제.md), [DCR-012](./work/20260922-mathdesk-baseline/DCR-012-재원-학생의-바로-삭제.md))

- 선행 조건: 없다. 학생은 상태와, 반은 활성 여부와 관계없이 삭제할 수 있고 미리보기 `deletable`은 항상 `true`다. 학생·반 목록 각 행과 [수정] 창의 [삭제](원장만)는 확인 창 없이 바로 `DELETE`를 보낸다([DCR-013](./work/20260922-mathdesk-baseline/DCR-013-학생-즉시-삭제.md), [DCR-016](./work/20260922-mathdesk-baseline/DCR-016-반-바로-삭제.md)). 원장만(강사 403), 캠퍼스 스코프는 공통 규칙.
- `GET …/deletion-preview`는 분류별 삭제 건수를 돌려준다(학생·반 모두 계약만 유지 — 화면은 쓰지 않는다). 학생·반 `DELETE`는 본문이 없다(와도 무시). 성공 시 `204`.
- 한 트랜잭션에서 대상 행을 잠그고 연관 데이터 삭제 → 대상 삭제를 한다. 실패하면 전부 되돌린다.
- 학생 삭제: `guardian`, `enrollment`, `student_daily_record`, `exam_answer`→`exam_attempt`, 매칭된 `omr_scan`과 그 `label_correction`(`source_ref=omr_scan:{id}:…`), `message_log`, `consult_log`. `stored_file`(OMR 원본 PDF)은 남긴다. `app_user_student` 연결을 지우고, 연결이 0이 된 포털 계정(`student`·`guardian`)은 `user_session`·`app_user_campus`를 지우고 `audit_log.actor_id`를 NULL로 바꾼 뒤 `app_user`를 지운다. 미리보기 `counts`에 `portal_accounts`를 더한다([DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)).
- 반 삭제: `class_schedule`, `enrollment`, 그 반 `class_session`의 `student_daily_record`·`class_session_progress`와 세션. `exam.class_id`는 `NULL`로 바꾸고 시험·응시는 남긴다. `message_log`는 남기고 `session_id`만 `NULL`로 바꾼다([DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md) 보정).
- 감사 로그 `student.delete`·`class.delete`: 대상 ID와 분류별 건수, 학생은 삭제 당시 상태(`enrolled`·`paused`·`withdrawn`), 반은 삭제 당시 활성 여부(`is_active=true|false`). 이름·연락처는 쓰지 않는다.
- 새 테이블이 `student`·`class`를 참조하게 되면 삭제 규칙에 함께 분류해야 한다(모델 외래키를 읽는 테스트가 누락을 잡는다).

#### DES-05 상세

- 수업 세션 식별자는 `(class_id, session_date)`로 유일하다. 첫 입력 시 생성한다.
- 학생 일일 기록은 `(session_id, student_id)`로 유일하며, 세션 시점의 수강 등록으로 대상 학생을 결정한다(FR-08).
- 저장 단위별 API를 분리해 서로의 필드를 건드리지 않는다(FR-14).
- 재검사 대상 판정은 저장값이 아니라 조회 시 계산한다: 같은 반에서 해당 학생의 직전 세션 과제 등급이 기준 등급 이하이면 대상이다. 판정 근거(직전 등급·직전 수업일)를 함께 반환한다.
- 출결 확정은 세션 단위 상태(`attendance_confirmed_at`, `attendance_confirmed_by`)로 관리하며 확정 상태에서 학생 출결 필드 변경 요청은 409로 거부한다.
- **기록이 있는 세션:** `class_session`에 `student_daily_record`가 1건 이상 있거나, `class_session_progress`가 있거나, `homework`·`video_url`·`teacher_note`·`test_name` 중 하나가 NULL이 아니거나, `attendance_confirmed_at`이 있으면 기록이 있는 세션이다. `GET /daily`가 조회 시 세션을 만들므로, 수업일 달력(FR-46)과 학생별 이력(FR-45)은 이 정의로 빈 세션을 뺀다. 두 조회 REST(`GET /daily/calendar`, `GET /daily/history`)가 헬퍼 하나를 공유한다([DCR-020](./work/20260922-mathdesk-baseline/DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md)).
- **학생별 이력:** `GET /daily/history`는 `to`까지 기록이 있는 세션 중 그 학생이 배정되어 있던 날만 최신 순으로 `limit`(1~50, 기본 20)개 돌려준다. 행마다 출결·사유, 재검사 판정(`GET /daily`와 같은 규칙으로 날짜마다 계산), 과제 등급, 테스트명, 점수, 그 세션의 반 평균(`summary.test_average`와 같은 식), 코멘트를 담는다. 그 학생의 기록 행이 없는 날도 세션이 기록이 있으면 빈 값으로 들어간다. 배정 이력이 없는 학생·담당 외 반은 403.
- **수업일 달력:** `GET /daily/calendar?class_id=&month=YYYY-MM`은 그 달의 기록이 있는 세션 날짜만 준다. 시간표 요일은 화면이 `GET /classes`의 `schedules`로 안다.

#### DES-26 상세 — 학생·학부모 포털 ([DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md), [ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md))

- **발급(DES-04, 원장만):** `GET /students/{id}/portal-accounts` → `{student: {state, login_id?, user_id?}, guardians: [{guardian_id, state, login_id?, user_id?}]}`(강사는 담당 반 학생 조회 가능). `POST /students/{id}/portal-accounts` 본문 `{kind: "student"|"guardian", guardian_id?}` → 201 `{user_id, login_id, state, linked}`(`linked`는 기존 학부모 계정에 연결만 한 경우). 번호 없음·형식 오류 422, 충돌 409. `POST /students/{id}/portal-accounts/{user_id}/reissue` → 204(비밀번호를 로그인 ID로, `must_change_password`·`issued_at` 갱신, 세션 전부 삭제). `GET /students` 응답에 `portal: {student: state, guardian: state}` 요약. 상태값은 `none`·`pending`·`active`·`expired`·`inactive`. `POST` 본문에 `confirm_link?: bool` — 기존 학부모 계정에 연결하게 되는 경우 참이 아니면 409. `GET`의 `guardians[]`에 `existing: {login_id, students: [이름…]} | null`(그 번호가 이미 학부모 계정이고 이 학생은 미연결). `StudentOut`에 `guardian_phone_shared_with: [이름…]`(같은 캠퍼스의 다른 학생 중 대표 보호자 번호 숫자열이 같은 학생, 이름순) — [DCR-026](./work/20260922-mathdesk-baseline/DCR-026-형제-연결-확인과-같은-학부모-번호-안내.md)
- **발급 로직:** `portal_accounts.py`의 `issue_portal_account(session, scope, student, kind, guardian)` 서비스 함수. 로그인 ID = 전화번호 숫자열(10~11자리), 비밀번호 = 로그인 ID 해시, `must_change_password=True`, `issued_at=now`, `app_user_campus`에 학생 캠퍼스 1행, `app_user_student` 1행. 같은 로그인 ID가 있으면 (학부모↔학부모)만 연결 추가, 그 밖은 409. 추후 학생 등록 시 자동 발급은 이 함수를 등록 핸들러에서 부르면 된다(범위 밖).
- **상태 연동:** 학생 `status` 변경과 삭제가 연결 계정의 `is_active`를 재계산한다 — 연결 학생 중 `enrolled`·`paused`가 하나 이상이면 `true`, 아니면 `false`(비활성화 시 세션 삭제). 발급·재발급·연결·비활성·삭제는 감사 로그(`portal.issue`·`portal.reissue`·`portal.link`·`portal.deactivate`·`portal.delete`, 전화번호 없음).
- **포털 REST(`/api/portal`, `current_portal_scope`):** `GET /portal/students` → `[{id, name, grade, status, classes: [{id, name, teacher_name}]}]`. `GET /portal/students/{id}/summary` → `{attendance: {last_30_days: {present, total}, all_time: {present, total}}, latest_session, latest_tests[≤3], timetable: [{class_name, weekday, start_time, end_time}]}`. `GET /portal/students/{id}/sessions?before=&limit=20` → `[{date, class_name, progress: [{period, content}], homework, video_url, teacher_note, test_name, attendance, attendance_reason, homework_grade, grade_comment, recheck, test_score, class_average, comment}]`(`daily.py` 이력 헬퍼와 등급 문구 조회 공유). `GET /portal/students/{id}/test-trend?count=10|20` → `stats.py` 학생 통계 함수의 본인 회차. `GET /portal/students/{id}/exams` → `[{exam_id, name, exam_date, score, max_score}]`, `GET /portal/students/{id}/exams/{exam_id}` → `{…, answers: [{no, raw_value, is_correct, points}]}`(반 단위 통계 없음). `GET /portal/students/{id}/consults` → `[{consulted_on, content, follow_up}]` 본인 전부. `GET /portal/students/{id}/messages?before=&limit=20` → `[{sent_at, body}]` 성공 발송 스냅샷, 같은 세션 중복 제거, `is_test` 제외. 응답에 전화번호·보호자 정보 없음. `GET /portal/students/{id}/calendar?month=YYYY-MM` → `{recorded_dates: [date…]}`(그 달에 학생이 배정되어 있던, `has_records()` 세션의 날짜). `GET /portal/students/{id}/sessions?on=YYYY-MM-DD`는 그날 기록만(반이 여럿이면 여럿, `before`·`limit` 무시) — [DCR-025](./work/20260922-mathdesk-baseline/DCR-025-포털-기록-달력과-추이-그래프.md)
- **웹:** `App.tsx`가 `role`이 `student`·`guardian`이면 `PortalApp`을 그린다. `LoginForm`·`ForcedPasswordChange`·테마 재사용. 포털 셸은 상단 학원명·자녀 선택(2명 이상)·로그아웃, 하단 탭(홈·기록·추이·시험·상담·문자). 모바일 우선, DES-24 공통 컴포넌트. 학생 관리 화면은 목록에 "포털" 열(학생/학부모 상태 배지), [수정] 창에 "포털 계정" 구획(상태·[발급]/[재발급], 원장만 버튼). 기록 탭은 `MonthCalendar`(DES-24, 기록 있는 날 굵게·점) → `sessions?on=`(선택일 카드) → `sessions?limit=`(전체 한 줄 표). 추이 탭은 `components/TrendChart.tsx`(통계 화면에서 분리, recharts 지연 로딩)와 표 — [DCR-025](./work/20260922-mathdesk-baseline/DCR-025-포털-기록-달력과-추이-그래프.md)

#### DES-25 상세

운영 배포처는 [ADR-013](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md) 결정 1·2·4·5·6과, 결정 3을 대체한 [ADR-015](./work/20260922-mathdesk-baseline/ADR-015-배포-파이프라인.md)(배포 파이프라인)를 따른다. 요소별 책임은 다음과 같다([DCR-022](./work/20260922-mathdesk-baseline/DCR-022-운영-배포처-클라이언트별-Lightsail.md), [DCR-027](./work/20260922-mathdesk-baseline/DCR-027-배포-파이프라인-CI-이미지와-Actions-승격.md)).

| 요소 | 내용 |
|---|---|
| `compose.prod.yaml` | `postgres`(볼륨 `pgdata`), `app`(`image: ghcr.io/bluesky5008/mathdesk:${MATHDESK_IMAGE_TAG}` — 빌드 없음, 테스트 운영과 같은 Dockerfile로 CI가 만든 이미지, 정적 빌드 서빙, 볼륨 `files`), `cloudflared`(`tunnel --no-autoupdate run`, `TUNNEL_TOKEN`). 호스트 포트 없음, 시드 없음, `restart: unless-stopped` |
| CI(`.github/workflows/`) | `ci.yml`(main push·PR: pytest + Postgres 서비스, vitest, `tsc -b`) · `release.yml`(태그 `YYYY.MM.DD[-n]` push: amd64 이미지 빌드·GHCR 게시 → 이미지 스모크(Postgres와 기동, `alembic upgrade head`·`/api/health`·초기 원장 로그인) → `:<태그>-verified`) · `deploy.yml`(`workflow_dispatch`만: 대상 `bam`·`pingsu`·`both`, 태그 → 환경 승인 → SSH → 서버 `deploy.sh`). 서드파티 액션 금지, GitHub 소유 액션 SHA 고정, `pull_request_target` 금지, `GITHUB_TOKEN` 최소 권한 |
| GitHub 환경 | `bam`, `pingsu`: 필수 승인자 = 사용자, 환경 비밀값 = 그 서버의 배포 전용 SSH 키(ed25519, 환경마다 별도) |
| `.env`(서버, 600) | `POSTGRES_PASSWORD`, `MATHDESK_INITIAL_ADMIN_*`, `MATHDESK_COOKIE_SECURE=true`, `CLOUDFLARE_TUNNEL_TOKEN`, `MATHDESK_MESSAGING_MODE`·`ALIGO_*`, `MATHDESK_LLM_*`·LLM 키. 서버당 한 벌 |
| 서버 | Lightsail 서울 2GB·2vCPU, Ubuntu LTS, Docker, 고정 IP(알리고 발송 서버 IP), 자동 보안 업데이트, 자동 스냅샷 7개. 방화벽 SSH만. 배포 전용 계정 `deploy`(docker 그룹, `authorized_keys`에 `command="~/mathdesk/ops/deploy.sh",no-pty,no-port-forwarding,no-agent-forwarding`). 소스 저장소 clone 없음 — 서버에는 `compose.prod.yaml`·`.env`·`ops/` 사본만. 빌드를 하지 않으므로 스왑은 선택 |
| 배포 | 스테이징(맥미니 로컬 빌드) 확인 → 그 커밋에 태그 push → `release.yml` 통과(`-verified`) → `deploy.yml` 실행(대상·태그) → 환경 승인 → 서버 `deploy.sh`: `-verified` 확인 → `ops/backup.sh` → `docker compose pull` → `up -d`(기동 시 `alembic upgrade head`) → `/api/health`·이미지 태그 확인. 실패 시 잡 실패·이전 태그 로그. 두 서버는 같은 태그 |
| 백업 | `ops/backup.sh` 운영 프로필을 cron(매일 04:00)으로 → `/var/backups/mathdesk/<일시>/`, 14일 지난 폴더 삭제, 결과 로그. 확인 절차는 운영 안정화(TASK-60) |
| 복원·롤백 | 앱은 `deploy.yml`을 이전 태그로 실행(재빌드 없음). 스키마는 `alembic downgrade` 또는 배포 전 백업 복원(`ops/restore.sh` 운영 프로필). 되돌릴 수 없는 마이그레이션이 든 릴리스는 태그 메모에 표시. 서버 전체는 스냅샷 복원(복원 뒤 고정 IP 재부착) |
| 접근 | 클라이언트가 발급한 IAM 사용자(Lightsail 정책, MFA) + SSH 키. 인계 시 키 교체·IAM 비활성화로 회수. 배포 경로는 서버에서 `deploy` 계정 공개키를 지워 회수 |

#### DES-14 상세

`LlmAdapter`는 공급자 중립 계약이며 구현체를 설정으로 고른다([ADR-009](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md)).

| 구현체 | 용도 | 비고 |
|---|---|---|
| `TestModeLlm` | 개발·자동 테스트 | **기본값.** 외부 호출 0, 고정 응답. API 키 없이 M6 구현·테스트가 가능하다 |
| `AnthropicLlm` | 운영 | 공식 `anthropic` SDK. 기본 모델 `claude-opus-5` |
| `OpenAICompatLlm` | 로컬 폴백·타 공급자 | vLLM·Ollama 등. 엔드포인트 설정 필수 |

- 선택은 `MATHDESK_LLM_PROVIDER`·`MATHDESK_LLM_MODEL`로 하고, 캠퍼스별 재정의는 `integration_setting`에 두되 환경변수를 우선한다(DES-20).
- 자격증명 부재는 기동이 아니라 **첫 호출 시점**에 명확한 오류로 보고한다. 키가 없어도 서버는 기동한다.
- `AnthropicLlm`은 구조화 출력(`output_config.format`)으로 분석 결과 스키마를 강제하고, 단원 분류 체계 프롬프트에 프롬프트 캐싱을 적용한다. 스키마는 분석 결과 모델에서 생성해 단일 소스로 유지한다.
- 응답의 `stop_reason == "refusal"`은 문항 단위 실패로 분류해 [시험지 분석](#시험지-분석) 5번 경로를 탄다. 응답 본문을 무조건 읽지 않는다.
- 모든 호출은 `llm_call_log`에 공급자·모델·입출력·캐시 토큰·비용을 기록한다(NFR-15).

#### DES-08 상세

리포트 카드는 학부모에게 반복 도달하는 유일한 시각 자산이므로 심미적 상한이 높은 경로를 쓴다([ADR-011](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md)).

- 서버가 HTML 템플릿을 조립하고 `tokens.css`를 인라인한 뒤 헤드리스 Chromium(Playwright)으로 스크린샷을 찍는다. 외부 입력을 렌더하지 않으며 값은 전부 서버가 조립한 내부 데이터다.
- 브라우저 인스턴스는 FastAPI lifespan에서 1개를 warm으로 유지하고 요청마다 페이지만 연다. 콜드 스타트를 요청 경로에서 제거한다(NFR-19).
- 난이도 분석표 카드(FR-30)와 **학생별 정보 카드**(FR-45 상세, `GET /daily/history-image`)도 같은 렌더러를 쓰고 템플릿만 다르다. 학생별 정보 카드는 머리말(`.hero`)·요약(`.facts`)·토큰 인라인·브랜드 색 검증을 리포트 카드와 공유하고 6열 표를 더하며, 폭은 960 CSS px(리포트 카드 760)·2배 촬영이다. `ReportRenderer.render_html`이 폭 인자를 받는다(기본 760). 요약(출석 N/M회·테스트 평균)은 서버가 행에서 웹과 같은 규칙으로 계산한다([DCR-021](./work/20260922-mathdesk-baseline/DCR-021-학생별-정보-이미지-저장.md)).
- 웹 미리보기와 발송 이미지가 같은 HTML·CSS를 쓰므로 미리보기와 결과가 갈라지지 않는다.
- 렌더 실패는 카드 생성 실패로만 처리한다. 카드는 첨부이므로 문자 본문 발송은 계속 가능해야 한다.
- 시각 회귀는 기준 이미지 비교로 고정하고 **컨테이너에서 검증한다**(폰트 가용성 차이 전례).
- 브랜드(학원명·로고·시그니처 색)는 `integration_setting`에서 읽는다(FR-40). 로고 미설정 시 학원명 텍스트로 대체한다.
- **요약과 상세:** 요약 타일은 출결·과제·테스트(점수·반평균). 상세는 개별 코멘트 → 수업 진도 → 오늘의 테스트(테스트명) → 오늘의 과제 → 수업 영상 → 선생님 코멘트([DCR-017](./work/20260922-mathdesk-baseline/DCR-017-학생별-코멘트와-문자-공통-개별-구조.md), [DCR-019](./work/20260922-mathdesk-baseline/DCR-019-테스트명-입력과-문자-리포트-공통-구획.md)).
- **카드는 웹 테마(FR-41)를 따르지 않는다.** 템플릿은 `data-theme`를 지정하지 않아 `:root` 라이트 팔레트를 쓰고 `--md-color-brand`만 학원 시그니처 색으로 덮어쓴다. 학부모가 받는 자산이 사용자 개인 취향에 좌우되면 안 된다([ADR-012](./work/20260922-mathdesk-baseline/ADR-012-테마-팔레트와-적용-방식.md)).

#### DES-24 상세

- **토큰 단일 소스:** `apps/web/src/styles/tokens.css`에 색·간격·타이포 스케일·라운드·그림자를 CSS 변수로 정의한다. 프레임워크에 묶이지 않은 순수 CSS이므로 웹(Tailwind v4 테마)과 카드 템플릿(인라인)이 함께 읽는다.
- **스케일과 색의 분리(NFR-18):** 타이포·간격·라운드·그림자 스케일은 `:root`에만 정의하고 **어느 팔레트도 재정의하지 않는다.** 이것이 웹과 카드의 공유 기반이다. 색은 웹이 사용자 테마를, 카드가 학원 시그니처 색을 따른다.
- **테마 팔레트(FR-41):** `:root`가 라이트이고 `[data-theme='dark']`·`[data-theme='blue']`·`[data-theme='green']`·`[data-theme='pink']`가 **색 토큰만** 덮어쓴다. 속성 선택자이므로 전처리 문법 없이 순수 CSS로 표현되어 카드 인라인 제약을 유지한다.
- **팔레트 완결성(AC-34):** 5개 팔레트는 동일한 색 토큰 집합을 정의한다. 하나라도 빠지면 그 테마에서만 색이 어긋나므로 테스트로 강제한다.
- **색조 테마의 성격:** 블루·그린·핑크는 주색뿐 아니라 배경·표면·테두리에도 같은 색조를 옅게 넣은 라이트 테마다. 주색만 바뀌면 테마가 아니라 강조색 변경으로 읽힌다.
- **상태색:** `success`·`warning`·`danger`는 출결 구분 등 의미 전달이 목적이므로 색조 테마에서 재정의하지 않는다. 다크 팔레트에서만 대비 확보를 위해 밝기를 올린다.
- **테마 저장:** 사용자 개인 설정이므로 `localStorage`(키 `mathdesk-theme`)에 둔다. 서버·스키마 변경이 없다. 첫 페인트 전에 적용해 화면이 번쩍이지 않게 한다.
- **테마 선택 UI:** 앱 셸 헤더가 소유한다. 모든 화면에서 같은 위치에 있어야 한다.
- **공통 컴포넌트:** shadcn/ui 패턴으로 소스를 저장소에 둔다. 라이브러리 의존이 아니라 코드 소유다. 월 달력(`MonthCalendar`·`DatePickerButton`)도 외부 달력 라이브러리 없이 직접 만든다 — 브라우저 기본 날짜 입력은 특정 날짜를 굵게 표시할 수 없다. 입력은 선택 날짜·보이는 달·굵게 표시할 날짜 판정·점을 찍을 날짜·선택 콜백이고, 날짜 버튼은 `aria-pressed`로 선택을, `aria-label`로 날짜와 `수업일`·`기록 있음`을 알린다. 요일은 `(getDay()+6)%7`로 `class_schedule.weekday`(0=월)에 맞춘다([DCR-020](./work/20260922-mathdesk-baseline/DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md)).
- **표 기반 입력:** NFR-13의 키보드 이동·즉시 저장 동작은 이 컴포넌트가 소유하며 외부 라이브러리 동작에 맞추지 않는다.
- **의미 구조 보존:** 재작성 시 역할과 레이블을 유지해 기존 테스트가 그대로 통과해야 한다. 통과하지 않으면 마크업이 잘못된 것으로 본다.
- **대상 환경:** 최소 390px까지 지원하되 화면 부류별 목표가 다르다([NFR-14 상세](./requirements.md#nfr-14-상세)). 조회·발송 화면(대시보드·알림문자·목록)은 휴대폰에서 완전히 사용 가능해야 하고, 밀집 입력 화면(일일 입력·등록 폼)은 데스크톱을 전제로 한다.
- **좁은 폭 레이아웃 방침:** 페이지 본문이 가로로 밀리지 않는 것을 기준으로 삼는다. 열이 많은 표 자체의 가로 스크롤은 허용한다(`Table`이 이미 `overflow-x-auto`를 갖는다). 반응형 분기는 [ADR-010](./work/20260922-mathdesk-baseline/ADR-010-웹-UI-디자인-시스템.md)이 정한 Tailwind 유틸리티로 표현하며 새 의존성을 들이지 않는다.
- **의미 구조 불변:** 반응형 분기는 레이아웃 클래스만 바꾸고 역할·레이블을 건드리지 않는다. 기존 테스트가 수정 없이 통과해야 한다.

## 데이터와 인터페이스

### 데이터 모델

```text
campus 1─* app_user_campus *─1 app_user
campus 1─* student 1─* guardian
campus 1─* school 1─* student
campus 1─* class 1─* class_schedule
class 1─* enrollment *─1 student
class 1─* class_session 1─* class_session_progress
class_session 1─* student_daily_record *─1 student
campus 1─* exam 1─* exam_question
exam 1─* exam_attempt 1─* exam_answer
exam 1─* omr_scan
campus 1─* message_log,  campus 1─* consult_log
campus 1─* stored_file,  campus 1─* integration_setting
```

| 테이블 | 주요 컬럼 | 비고 |
|---|---|---|
| `campus` | `id`, `name`, `is_active` | 모든 도메인 테이블의 스코프 기준 |
| `app_user` | `id`, `login_id`, `password_hash`, `display_name`, `role`, `is_active` | 역할 `director`·`teacher` `must_change_password`(원장이 정한 비밀번호면 참 — 참인 동안 `GET /auth/me`·로그아웃·`POST /auth/password` 외 요청은 공통 스코프 검사에서 403, [DCR-009](./work/20260922-mathdesk-baseline/DCR-009-비밀번호-변경과-재설정.md)) 역할에 `student`·`guardian`(포털 계정) 추가, `issued_at`(포털 발급·재발급 시각, NULL 허용 — [DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md)) |
| `app_user_campus` | `user_id`, `campus_id` | 접근 가능 캠퍼스 |
| `app_user_student` | `user_id`, `student_id`, `guardian_id`, `created_at` | 포털 계정–학생 연결(계정 1 : 학생 N). `(user_id, student_id)` PK, `guardian_id`는 학부모 계정이 발급된 보호자(NULL 허용) — [DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md) |
| `student` | `id`, `campus_id`, `name`, `school_id`, `grade`, `phone`, `status`, `omr_number`, `score_note` | `omr_number`는 캠퍼스 내 유일, 자리별 범위 검증(FR-05). `score_note`는 성적·비고 텍스트(NULL 허용, 500자 이내 — [DCR-014](./work/20260922-mathdesk-baseline/DCR-014-학부모-연락처와-성적-칸.md)). `school_id`는 `school` FK(NULL 허용, `ON DELETE SET NULL`) — 학교 이름은 `school`에만 둔다([DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md)) |
| `school` | `id`, `campus_id`, `name` | `(campus_id, name)` 유일. 이름은 앞뒤 공백을 지우고 1~100자(FR-43, [DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md)) |
| `guardian` | `id`, `student_id`, `relation`, `name`, `phone`, `is_notify_target` | |
| `class` | `id`, `campus_id`, `name`, `grade`, `teacher_id`, `is_active` | |
| `class_schedule` | `id`, `class_id`, `weekday`, `start_time`, `end_time` | `end_time`은 선택(NULL 허용) — 시작 시각만 입력·표시한다(FR-07, [DCR-007](./work/20260922-mathdesk-baseline/DCR-007-시작-시각만-쓰는-반-시간표.md)). 같은 반에서 요일·시작 시각 중복 불가 |
| `enrollment` | `id`, `class_id`, `student_id`, `start_date`, `end_date` | 기간 이력 보존 |
| `class_session` | `id`, `class_id`, `session_date`, `homework`, `video_url`, `teacher_note`, `test_name`, `test_max_score`, `attendance_confirmed_at`, `attendance_confirmed_by` | `(class_id, session_date)` 유일. `test_name`은 100자 이내, 일일 입력 "오늘 진도" 카드에서 입력. `test_max_score`는 화면 입력이 없는 예비 열([DCR-019](./work/20260922-mathdesk-baseline/DCR-019-테스트명-입력과-문자-리포트-공통-구획.md)) |
| `class_session_progress` | `session_id`, `period`, `content` | 교시 1~4 |
| `student_daily_record` | `id`, `session_id`, `student_id`, `attendance_status`, `attendance_reason`, `homework_grade`, `recheck_result`, `test_score_num`, `test_score_text`, `comment` | `(session_id, student_id)` 유일. `comment`는 학생별 코멘트(500자 이내, NULL 허용 — [DCR-017](./work/20260922-mathdesk-baseline/DCR-017-학생별-코멘트와-문자-공통-개별-구조.md)) |
| `grade_comment` | `campus_id`, `grade`, `comment_text` | 등급→문구(FR-19) |
| `message_template` | `id`, `campus_id`, `kind`, `body`, `is_default` | |
| `message_log` | `id`, `campus_id`, `student_id`, `session_id`, `recipient_type`, `recipient_phone`, `channel`, `status`, `body_snapshot`, `cost_unit`, `is_test`, `requested_at`, `result_code`, `error` | 스냅샷 불변(AC-18). `session_id`는 어느 수업의 발송인지(nullable, 이전 로그는 비어 있음) — 일괄 발송의 이미 보냄 판정·재개에 쓴다([DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md) 보정) |
| `consult_log` | `id`, `campus_id`, `student_id`, `consulted_on`, `content`, `follow_up`, `author_id` | |
| `exam` | `id`, `campus_id`, `class_id`, `name`, `exam_date`, `source_file_id`, `question_count`, `max_score`, `status`, `answer_key_odd`, `answer_key_even` | 상태 `draft`·`confirmed` |
| `exam_question` | `exam_id`, `no`, `unit`, `sub_type`, `difficulty`, `rationale`, `points`, `needs_review`, `confidence` | |
| `exam_attempt` | `id`, `exam_id`, `student_id`, `form_type`, `score`, `source`, `flags` | `source`는 `omr`·`manual` |
| `exam_answer` | `attempt_id`, `question_no`, `raw_value`, `is_correct` | |
| `omr_scan` | `id`, `exam_id`, `file_id`, `page_no`, `status`, `matched_student_id`, `read_payload`, `flags` | 상태 `read`·`needs_review`·`applied` |
| `label_correction` | `id`, `kind`, `source_ref`, `before_value`, `after_value`, `asset_ref`, `corrected_by`, `corrected_at` | 학습 데이터 축적(FR-35) |
| `stored_file` | `id`, `campus_id`, `kind`, `path`, `content_type`, `size`, `sha256` | |
| `integration_setting` | `campus_id`, `key`, `value_encrypted` | 민감값 암호화(NFR-05) |
| `llm_call_log` | `id`, `campus_id`, `purpose`, `provider`, `model`, `exam_id`, `prompt_tokens`, `completion_tokens`, `cache_read_tokens`, `cache_write_tokens`, `cost`, `created_at` | 비용 통제(NFR-15). `provider`는 `test`·`anthropic`·`openai_compat` |
| `audit_log` | `id`, `campus_id`, `actor_id`, `action`, `target`, `detail`, `created_at` | 권한 거부·확정 이벤트 |

열거값

| 대상 | 값 |
|---|---|
| 출결 상태 | `unchecked`, `present`, `late`, `absent`, `early_leave` |
| 과제 등급 | `A+`, `A`, `B`, `C`, `D`, `F` |
| 재검사 결과 | `pass`, `fail`, `null`(미선택) |
| 난이도 | `low`, `mid`, `high`, `top` |
| 메시지 채널 | `sms`, `lms`, `mms`, `alimtalk` |
| 발송 상태 | `test`, `queued`, `sent`, `failed`, `fallback_sent` |
| OMR 플래그 | `blank`, `multi`, `low_confidence`, `unmatched` |

### REST 계약

공통 규칙: 기본 경로 `/api`, 인증은 세션 쿠키, 캠퍼스는 `X-Campus-Id` 헤더로 전달하며 서버가 접근 권한을 검사한다. 오류는 `{code, message, details}` 형태로 반환하고 권한 없음은 404가 아닌 403으로 통일하되 자원 존재 여부를 본문에 노출하지 않는다.

| 그룹 | 엔드포인트 |
|---|---|
| 인증 | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/password`(본인 변경, 현재 비밀번호 확인, 다른 세션 삭제) |
| 사용자·캠퍼스 | `GET/POST/PATCH /users`, `GET /campuses`, `POST /users/{id}/password`(원장, 같은 캠퍼스, 임시 비밀번호·변경 강제·세션 전부 삭제·잠금 해제) |
| 학생·보호자 | `GET/POST /students`, `GET/PATCH/DELETE /students/{id}`, `GET /students/{id}/deletion-preview`, `GET/POST/PATCH /students/{id}/guardians`. 학생 입출력에 `guardian_phone`·`score_note`([DCR-014](./work/20260922-mathdesk-baseline/DCR-014-학부모-연락처와-성적-칸.md)): `GET`은 대표 보호자(가장 먼저 등록된 보호자)의 번호를 함께 준다(한 번의 조회). `POST`·`PATCH`는 같은 트랜잭션에서 대표 보호자를 맞춘다 — 값이 있으면 번호만 바꾸거나 관계 "학부모"·이름 빈칸·통보 대상으로 만들고, 빈 값이면 지운다. 필드를 보내지 않으면 보호자를 건드리지 않는다. 학생 입력은 `school_id`(같은 캠퍼스의 학교가 아니면 422), 출력은 `school_id`와 `school`(학교 이름, 조인으로 한 번에 읽음) — 입력 `school` 문자열은 받지 않는다([DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md)) `GET/POST /students/{id}/portal-accounts`, `POST /students/{id}/portal-accounts/{user_id}/reissue`(DES-26 상세) `StudentOut.guardian_phone_shared_with`, `portal-accounts` `confirm_link`·`existing`(DCR-026) |
| 학교 | `GET/POST /schools`, `PATCH/DELETE /schools/{id}` — 원장 전용(강사 403), 캠퍼스 스코프. `GET`은 `[{id, name, student_count}]` 이름순(학생 수는 집계 한 번). `POST`·`PATCH`는 `{name}` 공백 제거 후 1~100자(422), 같은 캠퍼스 중복 409, 다른 캠퍼스·없는 id 403(공통 규칙). `DELETE`는 한 트랜잭션에서 그 학교 학생의 `school_id`를 NULL로 바꾸고 지우며 감사 로그 `school.delete`(이름, 학생 수)를 남긴다([DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md)) |
| 반·수강 | `GET/POST /classes`, `PATCH/DELETE /classes/{id}`(강사의 `PATCH`는 담당 반만, 본문의 `teacher_id`·`is_active`가 현재 값과 같아야 하며 아니면 403·무변경, 감사 로그 `class.update` — [DCR-011](./work/20260922-mathdesk-baseline/DCR-011-강사의-담당-반-수정.md)), `GET /classes/{id}/deletion-preview`(계약만 유지), 반 `DELETE`는 본문 없음·활성 반도 204([DCR-016](./work/20260922-mathdesk-baseline/DCR-016-반-바로-삭제.md)), `GET/POST/DELETE /classes/{id}/enrollments` |
| 주간 시간표 | `GET /timetable`(역할 스코프: 강사는 담당 반, 원장은 전체. `{class_minutes, slots[{class_id, class_name, grade, teacher, weekday, start_time, end_time}], unscheduled[]}`, `end_time`=시작+수업 길이 계산값), `PUT /settings/class-minutes`(원장, 30~480분, `integration_setting.class_minutes`, 기본 240 — [DCR-010](./work/20260922-mathdesk-baseline/DCR-010-수업-길이-4시간.md)) — [DCR-008](./work/20260922-mathdesk-baseline/DCR-008-주간-시간표.md) |
| 일일 기록 | `GET /daily?class_id=&date=`, `PUT /daily/{session_id}/notes`, `PUT /daily/{session_id}/records`, `PUT /daily/{session_id}/records/{student_id}/recheck`, `POST /daily/{session_id}/attendance/confirm`, `POST /daily/{session_id}/attendance/unlock`, `GET /daily/calendar?class_id=&month=YYYY-MM`(`{recorded_dates[]}`), `GET /daily/history?class_id=&student_id=&to=&limit=`(`{student, klass, rows[{date, attendance_status, attendance_reason, recheck, homework_grade, test_name, test_score_num, class_average, comment}]}`, 조회 전용, [DCR-020](./work/20260922-mathdesk-baseline/DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md)), `GET /daily/history-image?class_id=&student_id=&to=&limit=`(`image/png`, 매개변수·권한은 `history`와 같음, [DCR-021](./work/20260922-mathdesk-baseline/DCR-021-학생별-정보-이미지-저장.md)) |
| 대시보드·통계 | `GET /dashboard?class_id=&date=`, `GET /stats/students/{id}?to=&class_id=&rounds=`(`rounds`는 10·20, 기본 10, 그 밖은 422 → `total`(종료일까지 그 반의 전체 회차 수)과 `rounds[]`(최근 N회, 오래된 순: `date`·`source`(`daily`·`exam`)·`name`·`score`·`class_average`·`homework_grade`·`attendance_status`) — [DCR-018](./work/20260922-mathdesk-baseline/DCR-018-성적-통계-회차별-추이.md)), `GET /stats/classes/{id}`(점수 분포 없음 — [DCR-018](./work/20260922-mathdesk-baseline/DCR-018-성적-통계-회차별-추이.md)), `GET /stats/export` |
| 메시지 | `GET /messages/preview?session_id=&student_id=`, `POST /messages/send`, `GET /messages/logs`, `GET /messages/balance`, `GET/PUT /messages/templates`, `GET/PUT /messages/grade-comments`, `POST /messages/send-batch`(`{session_id, recipients[], template_code?, student_ids?, include_already_sent?}` → `{task_id, planned[], skipped[]}`, 대상 0·500 초과 422), `GET /messages/send-batch/preview?session_id=&recipients=`(같은 `planned`·`skipped`), 작업 상태는 `GET /tasks/{task_id}`(`result: {sent, failed, test, skipped, students[]}`) — [DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md) |
| 시험지 | `POST /exams/uploads`, `POST /exams`, `GET /exams`, `GET/PATCH /exams/{id}`, `GET/PATCH /exams/{id}/questions`, `POST /exams/{id}/analyze`, `GET /tasks/{task_id}` |
| OMR | `POST /exams/{id}/omr/uploads`, `GET /exams/{id}/omr/scans`, `PATCH /exams/{id}/omr/scans/{scan_id}`, `POST /exams/{id}/omr/apply` |
| 시험 결과 | `GET /exams/{id}/results`, `GET /exams/{id}/question-stats` |
| 상담 | `GET/POST/PATCH /students/{id}/consults` |
| 포털 | `GET /portal/students`, `GET /portal/students/{id}/summary`, `GET /portal/students/{id}/sessions`, `GET /portal/students/{id}/test-trend`, `GET /portal/students/{id}/exams`, `GET /portal/students/{id}/exams/{exam_id}`, `GET /portal/students/{id}/consults`, `GET /portal/students/{id}/messages` — 포털 역할 전용(DES-26 상세) + `GET /portal/students/{id}/calendar?month=`, `sessions?on=`(DCR-025) |
| 설정 | `GET/PUT /settings/integrations`, `POST /settings/integrations/test` |

주요 요청·응답 예시

```jsonc
// PUT /daily/{session_id}/records  — 표 일괄 저장(FR-14)
{ "records": [
  { "student_id": 12, "attendance_status": "late", "attendance_reason": "버스 지연",
    "homework_grade": "B", "test_score_num": 78,
    "comment": "풀이 과정이 깔끔해졌어요" } ] }  // comment: 500자 이내, 보내지 않으면 불변, 빈 값은 NULL(DCR-017)

// GET /daily?class_id=3&date=2026-09-20 — 응답 일부
{ "session": { "id": 91, "attendance_confirmed_at": null,
               "progress": [{"period":1,"content":"..."}], "homework": "...",
               "test_name": "4차연합고사", "test_max_score": 100 },
  "records": [ { "student_id": 12, "name": "김나윤", "attendance_status": "unchecked",
                 "recheck": { "target": true, "prev_grade": "B", "prev_date": "2026-09-18",
                              "result": null } } ] }
```

### 어댑터 인터페이스

```python
class StorageAdapter(Protocol):
    def put(self, key: str, data: bytes, content_type: str) -> str: ...
    def get(self, key: str) -> bytes: ...
    def delete(self, key: str) -> None: ...

class MessagingAdapter(Protocol):
    def send(self, channel: Channel, recipients: list[Recipient],
             body: str | None, template_id: str | None,
             vars: dict, attachments: list[str] | None) -> list[SendResult]: ...
    def balance(self) -> Balance: ...

class LlmAdapter(Protocol):
    provider: str   # "test" | "anthropic" | "openai_compat"

    def analyze_question(self, question: QuestionInput, *, model: str,
                         max_output_tokens: int) -> QuestionAnalysis: ...
    # QuestionInput   = 문항 번호 · 문항 텍스트 · 문항 이미지 (화이트리스트 결과)
    # QuestionAnalysis = 단원 · 세부 유형 · 난이도 · 판단 근거 · 신뢰도 + LlmUsage
    # LlmUsage        = 입력 · 출력 · 캐시 읽기 · 캐시 쓰기 토큰 + 비용

class DocumentIngest(Protocol):
    def normalize(self, file_ref: str) -> NormalizedDocument: ...

class OmrReader(Protocol):
    def read(self, page_image: bytes, template_id: str) -> OmrReadResult: ...
```

- 각 인터페이스는 테스트용 가짜 구현을 함께 제공한다(NFR-12).
- `LlmAdapter` 호출은 `QuestionAnalyzer`를 통해서만 이루어지며, 전송 페이로드는 문항 번호·문항 텍스트·문항 이미지로 제한한다(NFR-04). 화이트리스트는 어댑터가 아니라 `QuestionAnalyzer`에서 강제하므로 공급자를 바꿔도 경계와 그 검증 위치가 바뀌지 않는다.
- `LlmAdapter` 계약은 공급자 형식이 아니라 도메인 의미로 정의한다. 구현체 3종이 같은 계약 테스트를 공유한다([ADR-009](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md)).

## 정상·실패·복구 흐름

### 일일 입력

1. 사용자가 반·날짜를 선택하면 `GET /daily`로 세션·학생 기록·재검사 판정을 한 번에 받는다.
2. 표 편집 후 일괄 저장하면 `PUT /daily/{id}/records`가 해당 필드만 갱신한다.
3. 재검사 선택은 즉시 `PUT .../recheck`을 호출한다.
4. 메모 저장은 `PUT /daily/{id}/notes`로 반 단위 필드만 갱신한다.
5. 출결 확정은 `POST .../attendance/confirm`이며 이후 출결 필드 변경은 409로 거부된다. 해제는 `unlock`이고 두 이벤트 모두 감사 로그에 남는다.

실패 처리: 동시 편집으로 세션 버전이 달라지면 409와 함께 최신 값을 반환하고 클라이언트는 사용자에게 충돌을 알린다. 네트워크 실패 시 화면의 미저장 상태를 유지한다.

### 메시지 발송

1. `GET /messages/preview`가 세션·학생 기록·등급 문구·템플릿을 병합해 본문을 만든다(저장하지 않는다). 학생마다 본문이 다르며(개별 구획), 수신자 유형(`student`·`guardian`)은 같은 본문을 각자의 번호로 받는다.
2. 발송 요청은 수신자 목록·채널을 서버가 결정(본문 길이·첨부 유무)한 뒤 `MessagingAdapter.send`를 호출한다.
3. 테스트 모드면 외부 호출 없이 `status=test`로 로그만 남긴다.
4. 알림톡 실패 시 설정에 따라 SMS·LMS로 재시도하고 `fallback_sent`로 기록한다. 두 시도 모두 로그에 남는다.
5. 부분 실패(수신자 일부 실패)는 수신자 단위로 상태를 분리 기록하고 화면에 실패 건만 재시도 버튼을 제공한다([다시 보내기], [DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md)).
6. 반 단위 일괄 발송은 `POST /messages/send-batch`가 대상·제외(연락처 없음, 같은 세션에 `test` 아닌 로그 있음)를 계산해 `message_batch` 작업을 등록하고, 작업이 학생마다 `_send_one`을 호출해 로그를 남기며 진행률을 갱신한다. 화면은 `GET /tasks/{id}`를 폴링해 학생별 결과와 [실패만 다시 보내기]를 보인다. 재시작 시 로그가 있는 학생은 건너뛴다([DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md)).

### 시험지 분석

1. 업로드 → `stored_file` 생성 → `POST /exams/{id}/analyze`가 백그라운드 작업을 등록하고 `task_id`를 반환한다.
2. `DocumentIngest.normalize` → `QuestionSegmenter.split` → 문항별 `QuestionAnalyzer.analyze`(LLM) 순으로 처리한다.
3. 결과는 `exam_question`에 `status=draft`로 저장하고 신뢰도가 임계값 미만이면 `needs_review=true`로 표시한다.
4. 파싱 실패(암호·배포 금지 `.hwp`)는 작업을 실패로 종료하고 사용자에게 사유와 대안(PDF 변환)을 안내한다.
5. LLM 호출 실패는 문항 단위로 재시도 2회 후 해당 문항만 미분석으로 남기고 나머지는 저장한다. 공급자의 안전 분류기 거부(`refusal`)도 같은 실패 경로로 처리한다. 토큰 상한 초과 시 작업을 중단하고 사용한 비용을 알린다(NFR-15).

### OMR 채점

1. PDF 업로드 → 페이지 분리 → 페이지마다 `OmrReader.read` 실행(백그라운드).
2. 판독 결과를 `omr_scan`에 저장하고 수험번호로 학생을 매칭한다. 실패하면 `unmatched` 플래그.
3. 플래그가 하나라도 있으면 `status=needs_review`가 되어 검수 전까지 채점에 반영하지 않는다.
4. 검수 화면에서 교정하면 `label_correction`에 교정 전·후 값과 원본 크롭 참조를 저장한다.
5. `POST /exams/{id}/omr/apply`가 문형별 정답표와 대조해 `exam_attempt`·`exam_answer`를 생성하고 문항별 정답률을 갱신한다. 이미 반영된 스캔을 다시 적용하면 기존 시도를 대체하고 감사 로그를 남긴다.
6. 정합 실패(모서리 마크 미검출)는 해당 페이지만 실패로 표시하고 다른 페이지 처리를 계속한다.

## 보안과 품질 속성

| 항목 | 설계 |
|---|---|
| 인증 | Argon2id 해시, 서버 세션, 로그인 실패 지연(계정 유무와 무관한 동일 검증 비용)과 시도 제한(기본 연속 10회 실패 → 3분 잠금, 설정값). 쿠키의 `Secure`는 `MATHDESK_COOKIE_SECURE`로 제어하며 HTTPS 노출 구성에서 `true` |
| 권한 | 라우터 의존성으로 `CurrentScope` 주입, 리포지토리 기반 클래스가 `campus_id` 필터를 강제, 권한 거부는 감사 로그 기록. 포털 역할은 `current_scope`에서 기본 거부, `/api/portal`은 `current_portal_scope`로만 통과([ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md)) |
| 개인정보 | 외부 전송 화이트리스트(문항 텍스트·이미지). OMR 원본과 학생 식별 정보는 로컬 처리. 업로드 파일은 캠퍼스 스코프 키로 저장 |
| 비밀 정보 | 환경변수 우선, DB 저장 시 대칭키 암호화. 응답과 로그에서 마스킹. 운영 비밀값은 서버 `.env` 한 벌(권한 600)에만 두고 저장소·메신저에 두지 않는다(DCR-022) |
| 성능 | 대시보드·통계는 인덱스(`class_session(class_id, session_date)`, `student_daily_record(session_id)`, `enrollment(class_id, student_id, start_date)`) 기반 집계 쿼리. 무거운 작업은 백그라운드로 분리 |
| 자원 | OMR 판독은 페이지 단위 스트리밍 처리로 메모리 상한을 유지, 업로드 20MB·30쪽 제한 |
| 관측성 | 구조화 JSON 로그(요청 ID 포함), `message_log`·`llm_call_log`·`audit_log` 도메인 기록 |
| 캐시 | `/api` 응답에는 `Cache-Control: no-store, private`를 붙인다. CDN이 인증된 응답을 엣지에 보관하면 URL만으로 열람할 수 있다. API 경로에 정적 파일 확장자를 쓰지 않는다 |
| 가용성 | Phase A·B 모두 단일 노드. 운영은 스냅샷·백업으로 사람이 복구한다(복구 시간 목표 없음, ADR-013). 백그라운드 작업은 재시작 시 `queued` 상태부터 재개 가능하게 상태를 DB에 둔다 |
| 노출 표면 | 테스트 운영·운영 모두 postgres·API 호스트 포트를 게시하지 않고 터널만 외부 경로로 둔다. 개발용 기본 비밀번호를 쓰지 않는다(NFR-17). 테스트 운영은 합성 데이터만, 운영은 실제 데이터를 클라이언트 계정 안에서만 보관한다(NFR-20, DES-25) |
| 유지보수성 | 어댑터 경계 5개, 모듈별 패키지 분리(`auth`, `masterdata`, `daily`, `stats`, `messaging`, `exams`, `omr`) |

## 마이그레이션과 롤백

- 신규 시스템이므로 이관할 기존 데이터가 없다. 초기 데이터는 학생·반 등록 화면 또는 시드 스크립트로 투입한다.
- 스키마는 Alembic 리비전으로만 변경하며 빈 DB에서 `alembic upgrade head`로 전체 재현이 가능해야 한다(NFR-09).
- 각 리비전은 `downgrade`를 제공한다. 파괴적 변경(컬럼 삭제)은 두 단계(사용 중단 → 삭제)로 나눈다.
- Phase A→B 전환: 테스트 운영 데이터(합성)는 옮기지 않고 운영 DB는 빈 상태 + 초기 원장 계정으로 시작한다(`alembic upgrade head`). 설정은 `.env` 한 벌로 교체하고 애플리케이션 이미지는 GHCR의 같은 태그·다이제스트다(DCR-022, DCR-027). 이후 서버 간 이동이 필요하면 `pg_dump`/`pg_restore`와 파일 볼륨 복사로 수행한다.
- 롤백: 애플리케이션은 이전 이미지 태그로 되돌리고, 스키마는 해당 리비전으로 `downgrade` 후 복원한다.
- 테스트 운영(Phase A′) 기동: 테스트 운영 compose로 빌드·기동 → `cloudflared tunnel create mathdesk` → DNS 라우트 → launchd 등록. 기존 `homewiki` 터널 설정은 수정하지 않는다.
- 테스트 운영 롤백: launchd 서비스 해제 → DNS 레코드 삭제 → 컨테이너 중지. 배포처를 옮길 때도 이 3개만 제거하면 된다.

## 검증 전략

| 대상 | 방법 |
|---|---|
| AC-01~AC-03 (인증·권한) | API 통합 테스트. 역할·캠퍼스 조합별 접근 거부 케이스 포함 |
| AC-04, AC-05 (마스터 데이터) | 단위 테스트(수험번호 검증) + 통합 테스트(등록 시나리오) |
| AC-06~AC-12 (일일 입력) | API 통합 테스트. 토글·확정·잠금·저장 단위 독립성·집계값 검증 |
| AC-13 (KPI) | 고정 시드 데이터에 대한 집계 쿼리 단위 테스트 |
| AC-14~AC-16 (메시지 렌더) | 렌더러 순수 함수 단위 테스트(스냅샷 비교) + 이미지 생성 통합 테스트 |
| AC-17, AC-18, AC-26 (발송) | 가짜 `MessagingAdapter`로 통합 테스트. 폴백 경로와 로그 불변성 포함 |
| AC-19, AC-20 (통계·내보내기) | 통합 테스트 + 생성 파일 파싱 검증 |
| AC-21 (문서 정규화) | 샘플 파일 4종 고정 픽스처 단위 테스트 |
| AC-22, AC-23 (문항 분석) | 가짜 `LlmAdapter`로 결정적 응답 주입, 엔드포인트 교체 테스트 |
| AC-24, AC-25 (OMR) | [기존 합성 테스트](../prototype/omr/test_omr.py)를 제품 테스트로 이식하고 검수·반영 통합 테스트 추가 |
| AC-27 (외부 전송 경계) | 외부 HTTP 호출을 차단한 환경에서 OMR·메시지 경로 실행, `LlmAdapter` 호출 카운터 0 확인 |
| NFR-01~NFR-03 | 시드 데이터 규모에서 응답 시간 측정 스크립트 |
| NFR-09 | 빈 DB `upgrade head` → `downgrade base` 왕복 테스트 |
| AC-28 (VER-25) | 공개 도메인에서 로그인 후 `Set-Cookie`의 `Secure`·`HttpOnly` 확인, 로그아웃 후 보호 경로 401 |
| AC-29 (VER-26) | 임계 횟수 연속 실패 후 올바른 비밀번호 거부, 잠금 시간 경과 후 허용, 감사 로그 확인 |
| NFR-17 (VER-27) | 노출 구성의 호스트 포트 게시 목록 확인, 기본 비밀번호 미사용 확인 |

## 대안과 결정

| 결정 | 선택 | 기각안과 이유 | 문서 |
|---|---|---|---|
| 기술 스택·실행 형태 | React SPA + FastAPI, 로컬 `docker compose` | Electron/Tauri는 웹 전환 시 재작업 발생. Node 백엔드는 문서 파싱·OpenCV·모델 추론을 별도 서비스로 분리해야 함 | [ADR-001](./work/20260922-mathdesk-baseline/ADR-001-기술-스택과-실행-형태.md) |
| 저장소 | PostgreSQL 단일 | SQLite는 Phase B 전환 시 쿼리·타입 차이로 재검증 필요 | [ADR-002](./work/20260922-mathdesk-baseline/ADR-002-PostgreSQL-단일-저장소.md) |
| AI 배치·개인정보 경계 | OMR은 로컬 OpenCV, 문항 분석은 외부 LLM 기본·로컬 폴백 | VLM 전면 사용은 판독 오류와 개인정보 전송 위험, 로컬 전용은 분석 품질 부족 | [ADR-003](./work/20260922-mathdesk-baseline/ADR-003-AI-작업-분리와-개인정보-경계.md) |
| 웹 디자인 시스템 | Tailwind v4 + shadcn/ui 패턴(Radix) + Recharts, 토큰 단일 소스 | 컴포넌트 라이브러리는 NFR-13의 표 기반 키보드 입력이 API 밖 요구라 싸워야 함. 순수 CSS는 12개 화면 일관성 보장 장치가 없음 | [ADR-010](./work/20260922-mathdesk-baseline/ADR-010-웹-UI-디자인-시스템.md) |
| 리포트 카드 렌더러 | HTML/CSS + 헤드리스 Chromium | Pillow는 그라데이션·차트·정교한 타이포 계층이 사실상 불가. WeasyPrint는 CSS grid 미지원으로 토큰 공유 이점이 무너짐 | [ADR-011](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md) |
| LLM 공급자 계약 | 공급자 중립 계약 + 구현체 3종, 기본 `claude-opus-5` | OpenAI 호환 shim은 구조화 출력·캐싱·사용량 기록 상실. Anthropic 전용은 가변성 상실. 범용 추상화 라이브러리는 과한 의존성 | [ADR-009](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md) |
| 문서 입력 | 4포맷을 공통 구조로 정규화 | 포맷별 개별 처리 경로는 분석 코드가 4중 분기됨 | [ADR-004](./work/20260922-mathdesk-baseline/ADR-004-문서-입력-정규화-파이프라인.md) |
| 메시징 | 알리고 단일 어댑터로 SMS·알림톡 통합 | 채널별 SDK 분리는 폴백 구현이 복잡해짐 | [ADR-005](./work/20260922-mathdesk-baseline/ADR-005-메시징-어댑터-단일화.md) |
| OMR | 수능 양식 고정 + 템플릿 좌표 판독 | 범용 OMR 인식은 정확도·개발량 모두 불리 | [ADR-006](./work/20260922-mathdesk-baseline/ADR-006-OMR-양식-고정과-템플릿-판독.md) |
| 인증·권한 | Phase A부터 다계정·역할·캠퍼스 스코프 | 단일 계정 후 도입은 전 API 재작업 유발 | [ADR-007](./work/20260922-mathdesk-baseline/ADR-007-인증-권한-모델.md) |
| 테스트 운영 노출 | 전용 터널 + 단일 오리진 API 서빙 + 앱 로그인 | 기존 터널 공유는 home-wiki 순단, 교차 오리진은 `SameSite=None`·CORS 필요, 개발 서버 노출은 운영 부적합 | [ADR-008](./work/20260922-mathdesk-baseline/ADR-008-테스트-운영-노출-구성.md) |

ADR로 분리하지 않은 설계 판단

- 메시지 본문을 저장하지 않고 렌더 시점 생성: 원천 데이터 변경이 미리보기에 즉시 반영되어야 하고, 발송 시 스냅샷으로 감사 요건을 충족한다.
- 재검사 대상을 저장하지 않고 조회 시 계산: 기준 등급이 설정값이라 저장값은 설정 변경 시 즉시 낡는다.
- KPI 집계 테이블 미도입: 현재 데이터 규모(반 10·학생 200)에서 실시간 집계로 NFR-01을 만족한다. 규모가 커지면 DCR로 재검토한다.

## 가정과 미해결 질문

[REQ-mathdesk 가정과 미해결 질문](./requirements.md#가정과-미해결-질문)의 Q-01~Q-08을 그대로 승계한다. 설계 고유 항목은 다음과 같다.

| ID | 질문·가정 | 해소 조건 |
|---|---|---|
| Q-09 | 가정 — 백그라운드 작업은 별도 워커 프로세스 없이 FastAPI 프로세스 내 작업 큐로 충분하다 | 시험지·OMR 동시 처리 부하 측정 후 재검토 |
| Q-10 | **재개 후 재해소(2026-09-23)** — 리포트 이미지는 서버에서 HTML/CSS를 헤드리스 Chromium으로 렌더한다. 2026-09-22 해소 때의 판단 기준은 의존성 무게였고, 매출 목표가 제시되면서 기준이 심미적 상한으로 바뀌어 [DCR-003](./work/20260922-mathdesk-baseline/DCR-003-브랜드-자산으로서의-시각-설계.md)·[ADR-011](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md)로 재결정했다 | 해소됨 |
| Q-11 | 질문 — 한글 수식 스크립트를 LLM 입력으로 그대로 쓸지 LaTeX로 변환할지 | 초기 분석 품질 측정 후 결정 |

## 위험

[REQ-mathdesk 위험](./requirements.md#위험)의 RISK-01~RISK-07을 승계한다. 설계 고유 위험은 다음과 같다.

| ID | 위험 | 영향 | 완화 |
|---|---|---|---|
| RISK-08 | 캠퍼스 스코프 검사 누락이 한 곳이라도 생기면 데이터 격리가 깨진다 | 정보 노출 | 리포지토리 기반 클래스 강제, 권한 테스트를 엔드포인트 목록 기반으로 생성 |
| RISK-09 | 프로세스 내 작업 큐는 재시작 시 진행 중 작업이 유실될 수 있다 | 재업로드 필요 | 작업 상태를 DB에 저장하고 재기동 시 `queued`부터 재개 |
| RISK-10 | ~~헤드리스 브라우저 의존~~ 해소됨(2026-09-22). 이미지 라이브러리 직접 렌더로 전환해 브라우저 의존이 없다. 한글 글꼴 패키지만 이미지에 포함한다 | — | 해소됨 |

## 추적성

| 요구사항 | 설계 | 인수 조건 |
|---|---|---|
| [FR-01, FR-02](./requirements.md#기능-요구사항) | [DES-03](#컴포넌트와-책임) | [AC-01](./requirements.md#인수-조건) |
| [FR-03](./requirements.md#fr-03-상세), [NFR-07](./requirements.md#비기능-요구사항) | [DES-03](#des-03-상세) | [AC-02, AC-03](./requirements.md#인수-조건) |
| [FR-04](./requirements.md#기능-요구사항) | [DES-20](#컴포넌트와-책임) | [AC-23](./requirements.md#인수-조건) |
| [FR-05~FR-08, FR-39](./requirements.md#기능-요구사항) | [DES-04](#컴포넌트와-책임) | [AC-04, AC-05, AC-36, AC-37](./requirements.md#인수-조건) |
| [FR-09~FR-14](./requirements.md#fr-09-상세) | [DES-05](#des-05-상세) | [AC-06~AC-12](./requirements.md#인수-조건) |
| [FR-45, FR-46](./requirements.md#fr-45-상세) | [DES-05 상세](#des-05-상세), [DES-08 상세](#des-08-상세), [DES-24](#des-24-상세) | [AC-45, AC-46, AC-47](./requirements.md#인수-조건) |
| [FR-15~FR-17, FR-24~FR-26](./requirements.md#fr-15-상세) | [DES-06](#컴포넌트와-책임), [DES-22](#컴포넌트와-책임) | [AC-07, AC-13, AC-19, AC-20](./requirements.md#인수-조건) |
| [FR-18~FR-22](./requirements.md#fr-18-상세) | [DES-07](#컴포넌트와-책임), [DES-08](#컴포넌트와-책임) | [AC-14~AC-16](./requirements.md#인수-조건) |
| [FR-23, FR-37, FR-38](./requirements.md#fr-23-상세) | [DES-09](#컴포넌트와-책임), [DES-19](#컴포넌트와-책임) | [AC-17, AC-18, AC-26](./requirements.md#인수-조건) |
| [FR-27](./requirements.md#fr-27-상세) | [DES-11](#컴포넌트와-책임) | [AC-21](./requirements.md#인수-조건) |
| [FR-28~FR-31](./requirements.md#기능-요구사항) | [DES-12](#컴포넌트와-책임), [DES-13](#컴포넌트와-책임), [DES-14](#컴포넌트와-책임), [DES-18](#컴포넌트와-책임) | [AC-22, AC-23](./requirements.md#인수-조건) |
| [FR-32~FR-36](./requirements.md#fr-33-상세) | [DES-15](#컴포넌트와-책임), [DES-16](#컴포넌트와-책임), [DES-17](#컴포넌트와-책임) | [AC-24, AC-25](./requirements.md#인수-조건) |
| [NFR-04](./requirements.md#nfr-04-상세) | [DES-13](#컴포넌트와-책임), [DES-14](#컴포넌트와-책임), [DES-15](#컴포넌트와-책임) | [AC-27](./requirements.md#인수-조건) |
| [NFR-08~NFR-11](./requirements.md#비기능-요구사항) | [DES-10](#컴포넌트와-책임), [DES-19](#컴포넌트와-책임), [DES-21](#컴포넌트와-책임) | — |
| [NFR-06](./requirements.md#비기능-요구사항), [NFR-17](./requirements.md#비기능-요구사항) | [DES-03](#des-03-상세), [DES-23](#컴포넌트와-책임) | [AC-28, AC-29](./requirements.md#인수-조건) |
| [NFR-08, NFR-11, NFR-17, NFR-20](./requirements.md#비기능-요구사항) | [DES-25](#des-25-상세) | [AC-48](./requirements.md#인수-조건) |
| [FR-47](./requirements.md#fr-47-상세) | [DES-09](#컴포넌트와-책임), [DES-18](#컴포넌트와-책임) | [AC-49](./requirements.md#인수-조건) |
| [FR-48, FR-49](./requirements.md#fr-48-상세), [NFR-07](./requirements.md#비기능-요구사항) | [DES-03](#des-03-상세), [DES-04](#컴포넌트와-책임), [DES-26](#des-26-상세), [DES-01](#컴포넌트와-책임) | [AC-50~AC-52](./requirements.md#인수-조건) |

작업(`TASK-NN`)과 검증(`VER-NN`) 연결은 승인 후 wf-implement 스킬 계획 수립 시점에 추가한다.

## 승인 기록

| 항목 | 내용 |
|---|---|
| 승인 대상 | 이 문서 전체 (DES-01~DES-22)와 [ADR-001~ADR-007](./decisions.md#등록부) |
| 결과 | 승인 |
| 결정자 | 사용자 |
| 결정 일시 | 2026-09-22 |
| 근거 | 2026-09-22 대화형 승인 관문 응답 `승인` |
| 유효 기준선 | `v1` (효력 시작 2026-09-22) |
| 제외 범위 | 없음. [Q-09~Q-11](#가정과-미해결-질문)은 승인 범위에 포함되며, 해소 결과가 승인된 설계를 바꾸면 DCR로 처리한다 |
| 후속 상태 변경 | [REQ-mathdesk](./requirements.md) 동시 승인, ADR-001~ADR-007 → `approved` |

기준선 `v2` (2026-09-22): [DCR-001](./work/20260922-mathdesk-baseline/DCR-001-테스트-운영-환경-노출.md) 재승인으로 테스트 운영 노출 경계(DES-23)와 보안 속성이 반영되었고 [ADR-008](./work/20260922-mathdesk-baseline/ADR-008-테스트-운영-노출-구성.md)이 `approved`로 전이되었다.

기준선 `v12` (2026-09-24): [DCR-011](./work/20260922-mathdesk-baseline/DCR-011-강사의-담당-반-수정.md) 재승인으로 강사가 담당 반의 반명·학년·시간표를 `PATCH /classes/{id}`로 수정할 수 있게 권한 매트릭스와 규칙이 바뀌었다(계약 형식 변경 없음).

기준선 `v13` (2026-10-11): [DCR-012](./work/20260922-mathdesk-baseline/DCR-012-재원-학생의-바로-삭제.md) 재승인으로 DES-04 상세의 학생 삭제 선행 조건이 없어지고 감사 로그에 삭제 당시 상태가 추가되었다(계약 형식 변경 없음).

기준선 `v14` (2026-10-11): [DCR-013](./work/20260922-mathdesk-baseline/DCR-013-학생-즉시-삭제.md) 재승인(안 A)으로 학생 `DELETE`의 `confirm_name` 확인이 없어지고 화면의 학생 삭제가 즉시 삭제로 바뀌었다.

기준선 `v15` (2026-10-11): [DCR-014](./work/20260922-mathdesk-baseline/DCR-014-학부모-연락처와-성적-칸.md) 재승인으로 `student.score_note`가 추가되고 학생 입출력에 `guardian_phone`·`score_note`가 더해졌다(하위 호환).

기준선 `v16` (2026-10-11): [DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md) 재승인으로 `school` 테이블과 `student.school_id`가 추가되고 `student.school` 문자열이 삭제되었으며(데이터 이관 마이그레이션), REST에 학교 4개가 추가되고 학생 입력이 `school` → `school_id`로 바뀌었다.

기준선 `v17` (2026-10-11): [DCR-016](./work/20260922-mathdesk-baseline/DCR-016-반-바로-삭제.md) 재승인으로 반 `DELETE`의 비활성 선행 조건(409)과 `confirm_name` 확인이 없어지고 화면의 반 삭제가 목록·수정 창 즉시 삭제로 바뀌었으며, 감사 로그 `class.delete`에 활성 여부가 더해졌다.

기준선 `v19` (2026-10-11): [DCR-018](./work/20260922-mathdesk-baseline/DCR-018-성적-통계-회차별-추이.md) 재승인으로 `GET /stats/students/{id}`가 주 단위(`weeks`)에서 테스트 회차 단위(`rounds`=10·20, `total`)로 대체되고 일일 테스트와 OMR 시험을 함께 회차로 센다. `GET /stats/classes/{id}`에서 `test.distribution`이 빠졌다. 데이터 모델 변경은 없다.

기준선 `v20` (2026-10-11): [DCR-019](./work/20260922-mathdesk-baseline/DCR-019-테스트명-입력과-문자-리포트-공통-구획.md) 재승인으로 메시지 렌더러(DES-07)의 테스트명이 반 공통 `■ 오늘의 테스트`로 옮겨지고 학생 개별이 `■ 테스트 점수`로 바뀌었으며, 리포트 카드(DES-08) 상세에 오늘의 테스트가 더해졌다. `PATCH /daily/{session_id}/notes`의 `test_name`에 100자 상한이 생겼다. 데이터 모델 변경은 없고 `test_max_score`는 예비 열로 남는다.

기준선 `v21` (2026-10-11): [DCR-020](./work/20260922-mathdesk-baseline/DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md) 재승인으로 DES-05 상세에 "기록이 있는 세션" 정의와 조회 REST 2건(`GET /daily/calendar`, `GET /daily/history`)이 더해지고, DES-24 공통 컴포넌트에 월 달력이 더해졌다. 웹 라우트 `/daily`는 [반별 정보]·`/daily/students` [학생별 정보]의 중첩 라우트가 되며 반·날짜·학생 선택은 주소 쿼리가 정본이다. 데이터 모델 변경은 없다.

기준선 `v22` (2026-10-11): [DCR-021](./work/20260922-mathdesk-baseline/DCR-021-학생별-정보-이미지-저장.md) 재승인으로 DES-08 상세에 학생별 정보 카드 템플릿(폭 960)과 `GET /daily/history-image`가 더해지고 `ReportRenderer.render_html`이 폭 인자를 받는다. 데이터 모델 변경은 없다.

기준선 `v23` (2026-10-11): [DCR-022](./work/20260922-mathdesk-baseline/DCR-022-운영-배포처-클라이언트별-Lightsail.md) 재승인으로 DES-25(운영 서빙, 클라이언트별 Lightsail 단일 서버)와 상세가 신설되고 보안 속성(비밀 정보·가용성·노출 표면)·전환 절차가 운영 기준으로 갱신되었으며 [ADR-013](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md)이 `approved`로 전이되었다.

기준선 `v24` (2026-10-11): [DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md) 재승인으로 DES-09·DES-18에 반 단위 일괄 발송(`message_batch`)이 더해지고 REST `POST /messages/send-batch`·`GET /messages/send-batch/preview`가 신설되었으며 메시지 발송 흐름 5·6이 갱신되었다. 데이터 모델 변경은 없다.

기준선 `v25` (2026-10-11): [DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md) 재승인으로 DES-03에 포털 역할의 기본 거부와 발급 만료 검사가, DES-04 상세에 포털 계정 정리가, DES-26(포털 조회 서비스)과 데이터 모델 `app_user_student`·`app_user.issued_at`·역할 값 2개가 더해졌다. [ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md) 승인.

기준선 `v26` (2026-10-11): [DCR-025](./work/20260922-mathdesk-baseline/DCR-025-포털-기록-달력과-추이-그래프.md) 재승인으로 DES-26 상세에 포털 달력 REST와 `sessions?on=` 질의, 기록·추이 탭 화면 구성, `TrendChart` 공유가 더해졌다.

기준선 `v28` (2026-10-17): [DCR-027](./work/20260922-mathdesk-baseline/DCR-027-배포-파이프라인-CI-이미지와-Actions-승격.md) 재승인으로 DES-25의 빌드 위치가 서버 빌드에서 GitHub Actions 게시 이미지(GHCR, amd64, 스모크 통과 태그) pull로 바뀌고, 운영 반영이 Actions `workflow_dispatch`(환경 승인, 명령 제한 SSH 키)로 정해졌으며, 롤백이 이전 태그 재배포로 바뀌었다. [ADR-015](./work/20260922-mathdesk-baseline/ADR-015-배포-파이프라인.md)가 ADR-013 결정 3을 대체한다. 스테이징(DES-23)은 변경 없다.

기준선 `v29` (2026-11-12): [DCR-028](./work/20260922-mathdesk-baseline/DCR-028-일일-기록-항목의-학원별-구성.md)·[ADR-017](./work/20260922-mathdesk-baseline/ADR-017-학원별-화면-차이는-학원-설정으로.md) 승인으로 DES-27(일일 기록 항목 구성)이 신설되었다. `student_daily_record.extra` 열과 `integration_setting`의 `daily.fields` 키, `GET/PUT /settings/daily-fields`가 추가되고 일일·이력·포털·대시보드 응답에 필드가 늘었다. 학원별 화면 차이는 같은 이미지의 학원 설정으로 흡수한다(ADR-017).

기준선 `v30` (2026-11-26): [DCR-029](./work/20260922-mathdesk-baseline/DCR-029-추가-항목의-선택형.md) 승인으로 DES-27의 추가 항목에 `options`(선택지)와 저장 시 선택지 검증이 더해졌다. 마이그레이션 없음.

기준선 `v31` (2026-11-29): [DCR-030](./work/20260922-mathdesk-baseline/DCR-030-선택형-항목의-기본값.md) 승인으로 표 저장 시 출석 학생의 빈 선택형 항목을 첫 선택지로 채우는 동작이 더해졌다. 계약·마이그레이션 변화 없음.

기준선 `v32` (2026-11-29): [DCR-031](./work/20260922-mathdesk-baseline/DCR-031-선택형-항목의-버튼-입력.md) 승인으로 설정에 `grades`가 더해지고 선택지 한도가 3개로 줄었으며 선택형 입력이 버튼이 되었다. 마이그레이션 없음.

기준선 `v33` (2026-11-30): [DCR-032](./work/20260922-mathdesk-baseline/DCR-032-공지-문자-발송.md) 승인으로 DES-28(공지 발송)이 신설되었다. `notice` 표와 `message_log.notice_id`가 추가되고(마이그레이션 `b3d5f7a9c1e2`) `recipient_type`에 `direct`가 더해졌다(문자열 열이라 DB 제약 변경 없음).

기준선 `v27` (2026-10-11): [DCR-026](./work/20260922-mathdesk-baseline/DCR-026-형제-연결-확인과-같은-학부모-번호-안내.md) 승인으로 DES-26 상세 발급 계약에 `confirm_link`·`existing`이, 학생 응답에 `guardian_phone_shared_with`가 더해졌다.

기준선 `v18` (2026-10-11): [DCR-017](./work/20260922-mathdesk-baseline/DCR-017-학생별-코멘트와-문자-공통-개별-구조.md) 재승인으로 `student_daily_record.comment`가 추가되고(마이그레이션 1건) 일일 기록 입출력에 `comment`가 더해졌으며(하위 호환), 메시지 렌더러가 공통 → 개별 순서로 바뀌고 강사 첨언·학생 코멘트가 본문·리포트 카드·알림톡 변수(`teacher_note`·`student_comment`)에 들어갔다. 리포트 카드의 요약 우선 레이아웃(ADR-011)은 그대로다.

기준선 `v11` (2026-09-24): [DCR-010](./work/20260922-mathdesk-baseline/DCR-010-수업-길이-4시간.md) 승인으로 `class_minutes` 기본값이 240으로 바뀌었다(구조·계약 변경 없음).

기준선 `v10` (2026-09-24): [DCR-009](./work/20260922-mathdesk-baseline/DCR-009-비밀번호-변경과-재설정.md) 재승인으로 `POST /auth/password`·`POST /users/{id}/password`와 `app_user.must_change_password`가 신설되고, 변경 강제 중에는 공통 스코프 검사가 요청을 거부한다.

기준선 `v9` (2026-09-24): [DCR-008](./work/20260922-mathdesk-baseline/DCR-008-주간-시간표.md) 재승인으로 주간 시간표 `GET /timetable`과 수업 길이 설정 `PUT /settings/class-minutes`(`integration_setting.class_minutes`)이 신설되었다.

기준선 `v8` (2026-09-24): [DCR-007](./work/20260922-mathdesk-baseline/DCR-007-시작-시각만-쓰는-반-시간표.md) 재승인으로 `class_schedule.end_time`이 선택 항목이 되고 `POST`·`PATCH /classes`의 시간표 항목에서 종료 시각이 선택화되었다(요일·시작 시각 중복 시 422).

기준선 `v7` (2026-09-24): [DCR-006](./work/20260922-mathdesk-baseline/DCR-006-퇴원-비활성-학생과-반의-삭제.md) 재승인으로 DES-04 상세에 퇴원 학생·비활성 반의 삭제 규칙(기록째 삭제, 시험 보존, 미리보기·이름 확인)이 신설되고 REST 계약에 삭제·미리보기가 추가되었다.

기준선 `v6` (2026-09-23): [DCR-005](./work/20260922-mathdesk-baseline/DCR-005-모바일-지원-범위.md) 재승인으로 DES-24 상세의 대상 환경이 화면 부류별 차등 목표로 바뀌고 좁은 폭 레이아웃 방침이 추가되었다.

기준선 `v5` (2026-09-23): [DCR-004](./work/20260922-mathdesk-baseline/DCR-004-웹-테마-선택.md) 재승인으로 DES-24 상세에 테마 팔레트·스케일 분리·저장 위치가 추가되고 DES-08에 카드의 팔레트 고정이 명시되었으며 [ADR-012](./work/20260922-mathdesk-baseline/ADR-012-테마-팔레트와-적용-방식.md)가 `approved`로 전이되었다.

기준선 `v4` (2026-09-23): [DCR-003](./work/20260922-mathdesk-baseline/DCR-003-브랜드-자산으로서의-시각-설계.md) 재승인으로 DES-08이 HTML/Chromium 렌더링으로 바뀌고 DES-24(디자인 시스템)가 신설되었으며 [ADR-010](./work/20260922-mathdesk-baseline/ADR-010-웹-UI-디자인-시스템.md)·[ADR-011](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md)이 `approved`로 전이되었다. Q-10은 재개 후 재해소되었다.

기준선 `v3` (2026-09-22): [DCR-002](./work/20260922-mathdesk-baseline/DCR-002-M6-LLM-공급자-중립화와-Claude-연결.md) 재승인으로 DES-14가 공급자 중립 계약으로 바뀌고 `llm_call_log`에 공급자·캐시 토큰 컬럼이 추가되었으며 [ADR-009](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md)가 `approved`로 전이되었다. [ADR-003](./work/20260922-mathdesk-baseline/ADR-003-AI-작업-분리와-개인정보-경계.md)은 결정 2만 부분 대체되고 `approved`를 유지한다.

## 변경 이력

| 날짜 | 변경 | 근거 | 상태 또는 기준선 | 작성자·승인자 |
|---|---|---|---|---|
| 2026-09-22 | 최초 작성 — 컴포넌트 22개, 테이블 24개, REST 계약, 흐름·검증 전략 정의 | [REQ-mathdesk](./requirements.md), ADR-001~ADR-007 | draft → awaiting-approval | Claude / 승인자 미정 |
| 2026-09-22 | 사용자 승인 — 기준선 `v1` 발행, ADR-001~007 approved | 대화형 승인 관문 응답 `승인` | awaiting-approval → approved, 기준선 v1 | Claude / 사용자 |
| 2026-09-22 | 구현 계획 문서 링크 추가 (기준선 의미 변경 없는 역방향 링크 보완) | [PLAN-mathdesk](./plan.md) 생성 | approved 유지, 기준선 v1 | Claude |
| 2026-09-22 | 테스트 운영 노출 경계·DES-23·보안 속성 추가 | [DCR-001](./work/20260922-mathdesk-baseline/DCR-001-테스트-운영-환경-노출.md), [ADR-008](./work/20260922-mathdesk-baseline/ADR-008-테스트-운영-노출-구성.md) | approved 유지, 기준선 v1 → v2 | Claude / 사용자 |
| 2026-09-22 | Q-10·RISK-10 해소 기록, API 캐시 금지 속성 추가 (명확화) | 구현 중 발견한 CDN 캐시 노출 사고 | approved 유지, 기준선 v2 유지 | Claude |
| 2026-09-22 | DES-14 공급자 중립 계약화, DES-14 상세 신설, `llm_call_log` 컬럼 3개 추가, 시험지 분석 흐름에 `refusal` 처리 추가 | [DCR-002](./work/20260922-mathdesk-baseline/DCR-002-M6-LLM-공급자-중립화와-Claude-연결.md), [ADR-009](./work/20260922-mathdesk-baseline/ADR-009-LLM-공급자-추상화와-Claude-연결.md) | approved 유지, 기준선 v2 → v3 | Claude / 사용자 |
| 2026-09-23 | DES-08 HTML/Chromium 렌더링 전환과 상세 신설, DES-24 디자인 시스템 신설, Q-10 재개 후 재해소 | [DCR-003](./work/20260922-mathdesk-baseline/DCR-003-브랜드-자산으로서의-시각-설계.md), [ADR-010](./work/20260922-mathdesk-baseline/ADR-010-웹-UI-디자인-시스템.md), [ADR-011](./work/20260922-mathdesk-baseline/ADR-011-리포트-카드-HTML-렌더링.md) | approved 유지, 기준선 v3 → v4 | Claude / 사용자 |
| 2026-09-23 | DES-24 상세에 테마 팔레트·스케일 분리·저장 위치 추가, DES-08에 카드 팔레트 고정 명시 | [DCR-004](./work/20260922-mathdesk-baseline/DCR-004-웹-테마-선택.md), [ADR-012](./work/20260922-mathdesk-baseline/ADR-012-테마-팔레트와-적용-방식.md) | approved 유지, 기준선 v4 → v5 | Claude / 사용자 |
| 2026-09-23 | DES-24 상세의 대상 환경을 화면 부류별 차등으로 교체, 좁은 폭 레이아웃 방침 추가 | [DCR-005](./work/20260922-mathdesk-baseline/DCR-005-모바일-지원-범위.md) | approved 유지, 기준선 v5 → v6 | Claude / 사용자 |
| 2026-09-24 | 강사의 담당 반 수정 규칙, 권한 매트릭스 | [DCR-011](./work/20260922-mathdesk-baseline/DCR-011-강사의-담당-반-수정.md) | approved 유지, 기준선 v11 → v12 | Claude / 사용자 |
| 2026-10-11 | 학생 삭제 선행 조건 제거, 감사 로그 상태 | [DCR-012](./work/20260922-mathdesk-baseline/DCR-012-재원-학생의-바로-삭제.md) | approved 유지, 기준선 v12 → v13 | Claude / 사용자 |
| 2026-10-11 | 학생 즉시 삭제, 학생 `DELETE` 본문 제거 | [DCR-013](./work/20260922-mathdesk-baseline/DCR-013-학생-즉시-삭제.md) | approved 유지, 기준선 v13 → v14 | Claude / 사용자 |
| 2026-10-11 | `student.score_note`, 학생 입출력 `guardian_phone`·`score_note` | [DCR-014](./work/20260922-mathdesk-baseline/DCR-014-학부모-연락처와-성적-칸.md) | approved 유지, 기준선 v14 → v15 | Claude / 사용자 |
| 2026-10-11 | `school` 테이블, `student.school_id`, REST 학교 4개, 학생 입력 `school_id` | [DCR-015](./work/20260922-mathdesk-baseline/DCR-015-학교-관리와-학교-드롭다운.md) | approved 유지, 기준선 v15 → v16 | Claude / 사용자 |
| 2026-10-11 | 반 `DELETE` 선행 조건·본문 제거, 반 즉시 삭제, 감사 로그 활성 여부 | [DCR-016](./work/20260922-mathdesk-baseline/DCR-016-반-바로-삭제.md) | approved 유지, 기준선 v16 → v17 | Claude / 사용자 |
| 2026-10-11 | `student_daily_record.comment`, 일일 기록 입출력 `comment`, 메시지 공통→개별 순서, 첨언·코멘트를 본문·카드·알림톡 변수에 | [DCR-017](./work/20260922-mathdesk-baseline/DCR-017-학생별-코멘트와-문자-공통-개별-구조.md) | approved 유지, 기준선 v17 → v18 | Claude / 사용자 |
| 2026-10-11 | 학생 통계 API 회차 단위로 대체, 반 통계 점수 분포 삭제 | [DCR-018](./work/20260922-mathdesk-baseline/DCR-018-성적-통계-회차별-추이.md) | approved 유지, 기준선 v18 → v19 | Claude / 사용자 |
| 2026-10-11 | DES-07 테스트명 공통 구획·테스트 점수 개별 구획, DES-08 상세에 오늘의 테스트, `test_name` 100자 상한 | [DCR-019](./work/20260922-mathdesk-baseline/DCR-019-테스트명-입력과-문자-리포트-공통-구획.md) | approved 유지, 기준선 v19 → v20 | Claude / 사용자 |
| 2026-10-11 | DES-05 상세 기록 있는 세션·학생별 이력·수업일 달력, REST `GET /daily/calendar`·`GET /daily/history`, DES-24 월 달력 | [DCR-020](./work/20260922-mathdesk-baseline/DCR-020-일일-입력-학생별-정보-탭과-수업일-달력.md) | approved 유지, 기준선 v20 → v21 | Claude / 사용자 |
| 2026-10-11 | DES-08 상세 학생별 정보 카드 템플릿, REST `GET /daily/history-image`, `render_html` 폭 인자 | [DCR-021](./work/20260922-mathdesk-baseline/DCR-021-학생별-정보-이미지-저장.md) | approved 유지, 기준선 v21 → v22 | Claude / 사용자 |
| 2026-10-11 | DES-25 운영 서빙 신설, 보안 속성·전환 절차 운영 기준 갱신 | [DCR-022](./work/20260922-mathdesk-baseline/DCR-022-운영-배포처-클라이언트별-Lightsail.md), [ADR-013](./work/20260922-mathdesk-baseline/ADR-013-운영-배포처-클라이언트별-Lightsail-단일-서버.md) | approved 유지, 기준선 v22 → v23 | Claude / 사용자 |
| 2026-10-11 | DES-09·DES-18 일괄 발송, REST 2건, 발송 흐름 5·6, `message_log.session_id`(보정) | [DCR-023](./work/20260922-mathdesk-baseline/DCR-023-반-단위-일괄-발송.md) | approved 유지, 기준선 v23 → v24 | Claude / 사용자 |
| 2026-10-11 | DES-03 포털 역할 기본 거부·발급 만료, DES-04 발급 REST 3건·고아 계정 정리, DES-26 신설(포털 REST 8건), 데이터 모델 3건 | [DCR-024](./work/20260922-mathdesk-baseline/DCR-024-학생-학부모-포털.md), [ADR-014](./work/20260922-mathdesk-baseline/ADR-014-포털-권한-모델.md) | approved 유지, 기준선 v24 → v25 | Claude / 사용자 |
| 2026-10-11 | DES-26 포털 달력 REST·`sessions?on=`, 기록·추이 탭 구성, `TrendChart` 공유 | [DCR-025](./work/20260922-mathdesk-baseline/DCR-025-포털-기록-달력과-추이-그래프.md) | approved 유지, 기준선 v25 → v26 | Claude / 사용자 |
| 2026-10-11 | 발급 REST `confirm_link`·`existing`, `StudentOut.guardian_phone_shared_with` | [DCR-026](./work/20260922-mathdesk-baseline/DCR-026-형제-연결-확인과-같은-학부모-번호-안내.md) | approved 유지, 기준선 v26 → v27 | Claude / 사용자 |
| 2026-10-17 | DES-25 빌드·배포·롤백·접근 개정(CI 이미지 pull, Actions 승격, `deploy` 계정), CI·GitHub 환경 요소 추가, 전환 절차 문구 | [DCR-027](./work/20260922-mathdesk-baseline/DCR-027-배포-파이프라인-CI-이미지와-Actions-승격.md), [ADR-015](./work/20260922-mathdesk-baseline/ADR-015-배포-파이프라인.md) | approved 유지, 기준선 v27 → v28 | Claude / 사용자 |
| 2026-11-12 | DES-27 일일 기록 항목 구성 신설 — `student_daily_record.extra`, `daily.fields` 설정, 설정 REST, 응답 필드 | [DCR-028](./work/20260922-mathdesk-baseline/DCR-028-일일-기록-항목의-학원별-구성.md), [ADR-017](./work/20260922-mathdesk-baseline/ADR-017-학원별-화면-차이는-학원-설정으로.md) | v28 → v29 | Claude / 사용자 |
| 2026-11-26 | DES-27 보강 — 추가 항목 `options`(선택형·드롭다운), 저장 시 선택지 검증 | [DCR-029](./work/20260922-mathdesk-baseline/DCR-029-추가-항목의-선택형.md) | v29 → v30 | Claude / 사용자 |
| 2026-11-29 | DES-27 보강 — 출석 학생의 빈 선택형 항목을 첫 선택지로 채움 | [DCR-030](./work/20260922-mathdesk-baseline/DCR-030-선택형-항목의-기본값.md) | v30 → v31 | Claude / 사용자 |
| 2026-11-29 | DES-27 보강 — `grades`(과제피드백 등급 학원별), 선택지 3개, 선택형 버튼 입력 | [DCR-031](./work/20260922-mathdesk-baseline/DCR-031-선택형-항목의-버튼-입력.md) | v31 → v32 | Claude / 사용자 |
| 2026-11-30 | DES-28 공지 발송 신설 — `notice` 표, `message_log.notice_id`, `/api/notices` REST, 알림문자 하위 탭 | [DCR-032](./work/20260922-mathdesk-baseline/DCR-032-공지-문자-발송.md) | v32 → v33 | Claude / 사용자 |
| 2026-09-24 | `class_minutes` 기본값 120 → 240 | [DCR-010](./work/20260922-mathdesk-baseline/DCR-010-수업-길이-4시간.md) | approved 유지, 기준선 v10 → v11 | Claude / 사용자 |
| 2026-09-24 | 비밀번호 변경·재설정 REST 2개, `app_user.must_change_password`, 변경 강제 규칙 | [DCR-009](./work/20260922-mathdesk-baseline/DCR-009-비밀번호-변경과-재설정.md) | approved 유지, 기준선 v9 → v10 | Claude / 사용자 |
| 2026-09-24 | 주간 시간표 REST 2개와 수업 길이 설정 키 신설 | [DCR-008](./work/20260922-mathdesk-baseline/DCR-008-주간-시간표.md) | approved 유지, 기준선 v8 → v9 | Claude / 사용자 |
| 2026-09-24 | `class_schedule.end_time` 선택화, 시간표 입력의 요일·시작 시각 중복 검증 | [DCR-007](./work/20260922-mathdesk-baseline/DCR-007-시작-시각만-쓰는-반-시간표.md) | approved 유지, 기준선 v7 → v8 | Claude / 사용자 |
| 2026-09-24 | DES-04 상세에 학생·반 삭제 규칙 신설, REST 계약에 삭제·미리보기 4개 추가 | [DCR-006](./work/20260922-mathdesk-baseline/DCR-006-퇴원-비활성-학생과-반의-삭제.md) | approved 유지, 기준선 v6 → v7 | Claude / 사용자 |

## 인계

- 다음 단계 또는 워크플로우: wf-implement 스킬(Workflow 2) — 구현 계획 수립
- 시작 조건: 충족됨 — [REQ-mathdesk](./requirements.md)와 이 문서가 `approved`이고 기준선 `v1`이 2026-09-22에 발행되었다
- 입력 문서와 기준선: [REQ-mathdesk: 요구사항](./requirements.md), [DESIGN-mathdesk: 설계](./design.md), [결정 등록부](./decisions.md)
- 완료된 항목: 요구사항 도출, 설계 결정 7건, 컴포넌트·데이터·인터페이스 정의, 검증 전략
- 미완료 항목: 검증 실행. 구현 계획과 작업 분해는 [PLAN-mathdesk](./plan.md)에서 완료
- 차단 요인: 없음. 다만 [Q-02·Q-03·Q-08](./requirements.md#가정과-미해결-질문)은 M4·M8·OMR의 실검증 범위를 제한할 수 있다
- 다음 행동: [PLAN-mathdesk](./plan.md)의 TASK-02부터 구현한다
