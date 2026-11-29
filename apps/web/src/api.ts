export type CurrentUser = {
  id: number
  login_id: string
  display_name: string
  role: string
  // 원장이 정한 비밀번호로 들어왔으면 참 — 새 비밀번호를 정하기 전에는 다른 API가 403이다(DCR-009)
  must_change_password: boolean
}

export type AppUserAccount = {
  id: number
  login_id: string
  display_name: string
  role: string
  is_active: boolean
}

export type Brand = {
  campus_name: string
  brand_colour: string | null
  logo_data_url: string | null
}

export type Student = {
  id: number
  name: string
  // 등록된 학교 중에서 고른다(DCR-015). school은 그 학교 이름(읽기 전용)
  school_id: number | null
  school?: string | null
  grade: string | null
  phone: string | null
  status: string
  omr_number: string | null
  // 대표 보호자 번호와 성적·비고(DCR-014). 수정 시 빈 값은 보호자 삭제·성적 지움
  guardian_phone: string | null
  score_note: string | null
  // 포털 계정 상태 요약(FR-48 상세): none · pending · active · expired · inactive
  portal?: { student: PortalState; guardian: PortalState }
  // 같은 학부모 번호를 가진 다른 학생 이름(DCR-026). 오타 안내용
  guardian_phone_shared_with?: string[]
}

export type PortalState = 'none' | 'pending' | 'active' | 'expired' | 'inactive'

// 종료 시각은 선택 항목이다(FR-07, DCR-007). 화면은 요일·시작 시각만 다룬다
export type Schedule = { weekday: number; start_time: string; end_time?: string | null }

export type Klass = {
  id: number
  name: string
  grade: string | null
  teacher_id: number | null
  is_active: boolean
  schedules: Schedule[]
}

// 사용 중 로그인이 끊기면(401) 앱이 로그인 화면으로 돌아가도록 알린다.
// 로그인 시도 실패와 첫 로그인 확인(/auth/me)은 "끊김"이 아니므로 제외한다
export const SESSION_EXPIRED_EVENT = 'mathdesk:session-expired'

function announceExpiry(response: Response, path: string) {
  if (response.status === 401 && path !== '/auth/login' && path !== '/auth/me') {
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    credentials: 'same-origin',
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
    ...init,
  })
  announceExpiry(response, path)
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { detail?: string }
    throw new Error(body.detail ?? '요청을 처리하지 못했습니다.')
  }
  return response.status === 204 ? (undefined as T) : ((await response.json()) as T)
}

export async function fetchCurrentUser(): Promise<CurrentUser | null> {
  return request<CurrentUser>('/auth/me').catch(() => null)
}

export function login(loginId: string, password: string): Promise<CurrentUser> {
  return request<CurrentUser>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ login_id: loginId, password }),
  })
}

export function logout(): Promise<void> {
  return request<void>('/auth/logout', { method: 'POST' })
}

export function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  return request<void>('/auth/password', {
    method: 'POST',
    body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
  })
}

export function fetchUsers(): Promise<AppUserAccount[]> {
  return request<AppUserAccount[]>('/users')
}

export function createUser(payload: {
  login_id: string
  display_name: string
  role: string
  password: string
}): Promise<AppUserAccount> {
  return request<AppUserAccount>('/users', { method: 'POST', body: JSON.stringify(payload) })
}

export function updateUser(
  id: number,
  payload: { display_name: string; role: string; is_active: boolean },
): Promise<AppUserAccount> {
  return request<AppUserAccount>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(payload) })
}

// 주간 시간표(FR-42, DCR-008). 강사는 담당 반만, 원장은 캠퍼스 전체를 받는다.
// end_time은 저장값이 아니라 서버가 시작 시각 + 수업 길이로 계산한 값이다
export type TimetableTeacher = { id: number; name: string }

export type TimetableClass = {
  class_id: number
  class_name: string
  grade: string | null
  teacher: TimetableTeacher | null
}

export type TimetableSlot = TimetableClass & {
  weekday: number
  start_time: string
  end_time: string
}

export type Timetable = {
  class_minutes: number
  slots: TimetableSlot[]
  unscheduled: TimetableClass[]
}

export function fetchTimetable(): Promise<Timetable> {
  return request<Timetable>('/timetable')
}

export function saveClassMinutes(classMinutes: number): Promise<{ class_minutes: number }> {
  return request<{ class_minutes: number }>('/settings/class-minutes', {
    method: 'PUT',
    body: JSON.stringify({ class_minutes: classMinutes }),
  })
}

export function resetUserPassword(id: number, newPassword: string): Promise<void> {
  return request<void>(`/users/${id}/password`, {
    method: 'POST',
    body: JSON.stringify({ new_password: newPassword }),
  })
}

export function fetchStudents(): Promise<Student[]> {
  return request<Student[]>('/students')
}

export function createStudent(payload: Partial<Student>): Promise<Student> {
  return request<Student>('/students', { method: 'POST', body: JSON.stringify(payload) })
}

export function updateStudent(id: number, payload: Partial<Student>): Promise<Student> {
  return request<Student>(`/students/${id}`, { method: 'PATCH', body: JSON.stringify(payload) })
}

export type School = { id: number; name: string; student_count: number }

// 학교 관리는 원장 전용이다(FR-43, DCR-015)
export function fetchSchools(): Promise<School[]> {
  return request<School[]>('/schools')
}

export function createSchool(name: string): Promise<School> {
  return request<School>('/schools', { method: 'POST', body: JSON.stringify({ name }) })
}

export function updateSchool(id: number, name: string): Promise<School> {
  return request<School>(`/schools/${id}`, { method: 'PATCH', body: JSON.stringify({ name }) })
}

export function deleteSchool(id: number): Promise<void> {
  return request<void>(`/schools/${id}`, { method: 'DELETE' })
}

export function fetchClasses(includeInactive = false): Promise<Klass[]> {
  return request<Klass[]>(`/classes${includeInactive ? '?include_inactive=true' : ''}`)
}

export type ClassPayload = {
  name: string
  grade: string | null
  teacher_id?: number | null
  is_active?: boolean
  schedules: Schedule[]
}

export function createClass(payload: ClassPayload): Promise<Klass> {
  return request<Klass>('/classes', { method: 'POST', body: JSON.stringify(payload) })
}

export type Enrollment = {
  id: number
  student_id: number
  start_date: string
  end_date: string | null
}

export function fetchEnrollments(classId: number, on?: string): Promise<Enrollment[]> {
  return request<Enrollment[]>(`/classes/${classId}/enrollments${on ? `?on=${on}` : ''}`)
}

export function createEnrollment(
  classId: number,
  studentId: number,
  startDate: string,
): Promise<Enrollment> {
  return request<Enrollment>(`/classes/${classId}/enrollments`, {
    method: 'POST',
    body: JSON.stringify({ student_id: studentId, start_date: startDate }),
  })
}

/** 해제는 삭제가 아니라 배정 기간의 종료다. 과거 수업일의 명단이 유지된다. */
export function endEnrollment(
  classId: number,
  enrollmentId: number,
  endDate: string,
): Promise<Enrollment> {
  return request<Enrollment>(`/classes/${classId}/enrollments/${enrollmentId}`, {
    method: 'PATCH',
    body: JSON.stringify({ end_date: endDate }),
  })
}

/** 시작 전인 배정의 취소(오등록 취소). 이미 시작한 배정은 endEnrollment로 끝낸다. */
export function cancelEnrollment(classId: number, enrollmentId: number): Promise<void> {
  return request<void>(`/classes/${classId}/enrollments/${enrollmentId}`, { method: 'DELETE' })
}

export function updateClass(id: number, payload: ClassPayload): Promise<Klass> {
  return request<Klass>(`/classes/${id}`, { method: 'PATCH', body: JSON.stringify(payload) })
}

export type Recheck = {
  target: boolean
  prev_grade: string | null
  prev_date: string | null
  result: string | null
}

/** 학원이 정한 일일 기록 항목(FR-50). 응답에 없으면 현행 화면(재검사 표시, 추가 항목 없음) */
// options가 있으면 그중 하나를 고르는 항목(DCR-029), 없으면 한 줄 텍스트
// grades: 과제피드백에 보일 등급(학원이 고름, DCR-031). 없으면 전부
export const HOMEWORK_GRADES = ['A+', 'A', 'B', 'C', 'D', 'F']
export type DailyFields = {
  recheck: boolean
  extra: { id: string; label: string; options?: string[] }[]
  grades?: string[]
}
export type DailyFieldsPayload = {
  recheck: boolean
  extra: { id?: string; label: string; options?: string[] }[]
  grades: string[]
}
export const DEFAULT_DAILY_FIELDS: DailyFields = { recheck: true, extra: [] }

export function fetchDailyFields(): Promise<DailyFields> {
  return request<DailyFields>('/settings/daily-fields')
}

export function saveDailyFields(payload: DailyFieldsPayload): Promise<DailyFields> {
  return request<DailyFields>('/settings/daily-fields', { method: 'PUT', body: JSON.stringify(payload) })
}

export type DailyRecord = {
  student_id: number
  name: string
  attendance_status: string
  attendance_reason: string | null
  homework_grade: string | null
  recheck: Recheck
  test_score_num: string | number | null
  test_score_text: string | null
  comment: string | null
  extra?: Record<string, string>
}

export type DailySession = {
  id: number
  class_id: number
  session_date: string
  progress: { period: number; content: string | null }[]
  homework: string | null
  video_url: string | null
  teacher_note: string | null
  test_name: string | null
  test_max_score: number | null
  attendance_confirmed_at: string | null
}

export type Daily = {
  session: DailySession
  records: DailyRecord[]
  summary: { enrolled: number; attending: number; test_average: number | null; test_count: number }
  fields?: DailyFields
}

export type RecordPatch = {
  student_id: number
  attendance_status?: string
  attendance_reason?: string | null
  homework_grade?: string | null
  test_score_num?: number | null
  comment?: string | null
  extra?: Record<string, string>
}

export type NotesPatch = Partial<{
  progress: { period: number; content: string | null }[]
  homework: string | null
  video_url: string | null
  teacher_note: string | null
  test_name: string | null
  test_max_score: number | null
}>

export function fetchDaily(classId: number, date: string): Promise<Daily> {
  return request<Daily>(`/daily?class_id=${classId}&date=${date}`)
}

export function saveDailyRecords(sessionId: number, records: RecordPatch[]): Promise<Daily> {
  return request<Daily>(`/daily/${sessionId}/records`, {
    method: 'PUT',
    body: JSON.stringify({ records }),
  })
}

export function saveDailyNotes(sessionId: number, notes: NotesPatch): Promise<Daily> {
  return request<Daily>(`/daily/${sessionId}/notes`, {
    method: 'PUT',
    body: JSON.stringify(notes),
  })
}

export function saveRecheck(
  sessionId: number,
  studentId: number,
  result: string | null,
): Promise<Daily> {
  return request<Daily>(`/daily/${sessionId}/records/${studentId}/recheck`, {
    method: 'PUT',
    body: JSON.stringify({ result }),
  })
}

export function setAttendanceConfirmed(sessionId: number, confirmed: boolean): Promise<Daily> {
  return request<Daily>(`/daily/${sessionId}/attendance/${confirmed ? 'confirm' : 'unlock'}`, {
    method: 'POST',
  })
}

/** 그 달의 기록이 있는 수업 날짜(FR-46). 시간표 요일은 `fetchClasses`의 `schedules`로 안다 */
export type DailyCalendar = { recorded_dates: string[] }

export function fetchDailyCalendar(classId: number, month: string): Promise<DailyCalendar> {
  return request<DailyCalendar>(`/daily/calendar?class_id=${classId}&month=${month}`)
}

export type DailyHistoryRow = {
  date: string
  attendance_status: string
  attendance_reason: string | null
  recheck: Recheck
  homework_grade: string | null
  test_name: string | null
  test_score_num: string | number | null
  class_average: number | null
  comment: string | null
  extra?: Record<string, string>
}

/** 한 학생의 날짜별 기록(FR-45) — `to`까지 기록이 있는 수업 최근 `limit`회, 최신 순 */
export type DailyHistory = {
  student: { id: number; name: string }
  klass: { id: number; name: string }
  rows: DailyHistoryRow[]
  fields?: DailyFields
}

/** 학생별 정보 카드 PNG(FR-45 상세, DCR-021). 내려받기·복사는 주소를 직접 쓴다 */
export function dailyHistoryImageUrl(classId: number, studentId: number, to: string, limit = 20): string {
  return `/api/daily/history-image?class_id=${classId}&student_id=${studentId}&to=${to}&limit=${limit}`
}

export function fetchDailyHistory(
  classId: number,
  studentId: number,
  to: string,
  limit = 20,
): Promise<DailyHistory> {
  return request<DailyHistory>(
    `/daily/history?class_id=${classId}&student_id=${studentId}&to=${to}&limit=${limit}`,
  )
}

export type Dashboard = {
  campus: { enrolled_students: number; active_classes: number }
  attendance: {
    class_id: number
    class_name: string
    enrolled: number
    attending: number
  } | null
  homework: {
    completion_rate: number | null
    delta_points: number | null
    missing: number
    recheck_targets: number | null
  }
  test: {
    average: number | null
    count: number
    max: number | null
    max_count: number
    min: number | null
  }
  last_session: {
    session_date: string
    progress: { period: number; content: string | null }[]
    homework: string | null
  } | null
}

export function fetchDashboard(classId: number, date: string): Promise<Dashboard> {
  return request<Dashboard>(`/dashboard?class_id=${classId}&date=${date}`)
}

export type SendResult = {
  recipient_phone: string
  recipient_type: string
  status: string
  result_code: string | null
  error: string | null
}

export type MessageLog = {
  id: number
  student_id: number | null
  recipient_type: string
  recipient_phone: string
  channel: string
  status: string
  body_snapshot: string
  is_test: boolean
  requested_at: string
  result_code: string | null
  error: string | null
}

export function fetchMessagePreview(
  sessionId: number,
  studentId: number,
  templateCode?: string,
): Promise<{ body: string }> {
  const template = templateCode ? `&template_code=${encodeURIComponent(templateCode)}` : ''
  return request<{ body: string }>(
    `/messages/preview?session_id=${sessionId}&student_id=${studentId}${template}`,
  )
}

export function reportImageUrl(sessionId: number, studentId: number): string {
  return `/api/messages/report-image?session_id=${sessionId}&student_id=${studentId}`
}

export function sendMessage(
  sessionId: number,
  studentId: number,
  recipients: string[],
  templateCode?: string,
): Promise<{ channel: string; results: SendResult[] }> {
  // 템플릿 코드가 있으면 알림톡, 없으면 문자다(키 자체를 보내지 않는다)
  const body = { session_id: sessionId, student_id: studentId, recipients }
  return request<{ channel: string; results: SendResult[] }>('/messages/send', {
    method: 'POST',
    body: JSON.stringify(templateCode ? { ...body, template_code: templateCode } : body),
  })
}

/** 반 단위 일괄 발송(FR-47, DCR-023) */
export type BatchPlan = {
  planned: { student_id: number; name: string }[]
  skipped: { student_id: number; name: string; reason: string }[]
}

export type BatchStudentResult = {
  student_id: number
  name: string
  status: string
  channel: string | null
  error: string | null
}

function batchQuery(sessionId: number, recipients: string[], includeAlreadySent: boolean): string {
  const query = new URLSearchParams({ session_id: String(sessionId) })
  recipients.forEach((kind) => query.append('recipients', kind))
  query.set('include_already_sent', String(includeAlreadySent))
  return query.toString()
}

export function previewBatch(sessionId: number, recipients: string[], includeAlreadySent: boolean): Promise<BatchPlan> {
  return request<BatchPlan>(`/messages/send-batch/preview?${batchQuery(sessionId, recipients, includeAlreadySent)}`)
}

export function startBatch(
  sessionId: number,
  recipients: string[],
  includeAlreadySent: boolean,
  templateCode?: string,
  studentIds?: number[],
): Promise<BatchPlan & { task_id: number }> {
  return request<BatchPlan & { task_id: number }>('/messages/send-batch', {
    method: 'POST',
    body: JSON.stringify({
      session_id: sessionId,
      recipients,
      include_already_sent: includeAlreadySent,
      ...(templateCode ? { template_code: templateCode } : {}),
      ...(studentIds ? { student_ids: studentIds } : {}),
    }),
  })
}

export function fetchMessageLogs(): Promise<MessageLog[]> {
  return request<MessageLog[]>('/messages/logs')
}

export function fetchBrand(): Promise<Brand> {
  return request<Brand>('/settings/brand')
}

export function saveBrand(payload: Brand): Promise<Brand> {
  return request<Brand>('/settings/brand', { method: 'PUT', body: JSON.stringify(payload) })
}

/** 테스트 점수 1개가 1회차다 — 일일 입력 테스트(`daily`)와 OMR 채점 시험(`exam`). */
export type StudentRound = {
  date: string
  source: 'daily' | 'exam'
  name: string
  score: number | null
  class_average: number | null
  homework_grade: string | null
  attendance_status: string | null
}

export type StudentHistory = {
  student: { id: number; name: string }
  klass: { id: number; name: string } | null
  /** 종료일까지 그 반의 전체 회차 수 */
  total: number
  rounds: StudentRound[]
}

export type StudentStatRow = {
  student_id: number
  name: string
  test_average: number | null
  homework_completion: number | null
  attendance_rate: number | null
}

export type PeriodStats = {
  start: string
  end: string
  students: StudentStatRow[]
  test: { average: number | null; count: number }
  homework: { completion_rate: number | null; distribution: Record<string, number> }
  attendance_rate: number | null
}

export type ClassStats = {
  klass: { id: number; name: string }
  period: PeriodStats
  compare: PeriodStats | null
}

export function fetchClassStats(classId: number, start: string, end: string): Promise<ClassStats> {
  return request<ClassStats>(`/stats/classes/${classId}?start=${start}&end=${end}`)
}

export function fetchStudentHistory(
  studentId: number,
  to: string,
  classId: number,
  rounds: 10 | 20,
): Promise<StudentHistory> {
  return request<StudentHistory>(
    `/stats/students/${studentId}?to=${to}&rounds=${rounds}&class_id=${classId}`,
  )
}

/** 내려받기는 브라우저가 직접 받아야 하므로 fetch가 아니라 링크 주소를 준다. */
export function statsExportUrl(classId: number, start: string, end: string): string {
  return `/api/stats/export?class_id=${classId}&start=${start}&end=${end}`
}

export type ExamRow = {
  id: number
  name: string
  source_file_id: number | null
  class_id: number | null
  exam_date: string | null
  question_count: number | null
  status: string
  needs_review: number
}

export type Difficulty = 'low' | 'mid' | 'high' | 'top'

export type ExamDetail = Omit<ExamRow, 'needs_review'> & {
  max_score: number | null
  answer_key_odd: (number | null)[] | null
  answer_key_even: (number | null)[] | null
  difficulty: Record<Difficulty, number>
}

export type ExamQuestion = {
  no: number
  unit: string | null
  sub_type: string | null
  difficulty: string | null
  rationale: string | null
  points: number | null
  confidence: number | null
  needs_review: boolean
}

export type ExamPatch = Partial<{
  name: string
  question_count: number
  max_score: number
  answer_key_odd: (number | null)[]
  answer_key_even: (number | null)[]
  status: 'draft' | 'confirmed'
}>

export type QuestionPatch = { no: number } & Partial<
  Pick<ExamQuestion, 'unit' | 'sub_type' | 'difficulty' | 'rationale' | 'points'>
>

export type Task = {
  id: number
  kind: string
  status: string
  progress: number
  result: Record<string, unknown> | null
  error: string | null
}

export function fetchExams(): Promise<ExamRow[]> {
  return request<ExamRow[]>('/exams')
}

export function fetchExam(id: number): Promise<ExamDetail> {
  return request<ExamDetail>(`/exams/${id}`)
}

export function fetchQuestions(id: number): Promise<ExamQuestion[]> {
  return request<ExamQuestion[]>(`/exams/${id}/questions`)
}

export function updateExam(id: number, payload: ExamPatch): Promise<ExamDetail> {
  return request<ExamDetail>(`/exams/${id}`, { method: 'PATCH', body: JSON.stringify(payload) })
}

export function updateQuestions(id: number, questions: QuestionPatch[]): Promise<ExamQuestion[]> {
  return request<ExamQuestion[]>(`/exams/${id}/questions`, {
    method: 'PATCH',
    body: JSON.stringify({ questions }),
  })
}

/** 파일 업로드 → 시험 등록 → 분석 시작. 분석은 배경 작업이라 task_id만 돌려준다. */
export async function registerExam(name: string, file: File): Promise<{ examId: number; taskId: number }> {
  const form = new FormData()
  form.append('file', file)
  // multipart 경계는 브라우저가 정한다. request()처럼 JSON Content-Type을 붙이면 안 된다
  const uploaded = await fetch('/api/exams/uploads', {
    method: 'POST',
    credentials: 'same-origin',
    body: form,
  })
  announceExpiry(uploaded, '/exams/uploads')
  if (!uploaded.ok) {
    const body = (await uploaded.json().catch(() => ({}))) as { detail?: string }
    throw new Error(body.detail ?? '파일을 올리지 못했습니다.')
  }
  const stored = (await uploaded.json()) as { id: number }
  const exam = await request<ExamRow>('/exams', {
    method: 'POST',
    body: JSON.stringify({ name, source_file_id: stored.id }),
  })
  const task = await request<{ task_id: number }>(`/exams/${exam.id}/analyze`, { method: 'POST' })
  return { examId: exam.id, taskId: task.task_id }
}

export function fetchTask(id: number): Promise<Task> {
  return request<Task>(`/tasks/${id}`)
}

export function difficultyCardUrl(examId: number): string {
  return `/api/exams/${examId}/difficulty-card`
}

export type OmrFlag = { field: string; code: 'blank' | 'multi' | 'low_confidence' | 'unmatched' }

export type OmrScan = {
  id: number
  file_id: number | null
  page_no: number
  status: 'read' | 'needs_review' | 'applied'
  student: { id: number; name: string } | null
  exam_number: string | null
  form: 'odd' | 'even' | null
  answers: Record<string, number | null>
  flags: OmrFlag[]
  error: string | null
}

export type OmrScanPatch = {
  student_id?: number
  exam_number?: string
  form?: 'odd' | 'even'
  answers?: Record<string, number | null>
}

export function fetchOmrScans(examId: number): Promise<OmrScan[]> {
  return request<OmrScan[]>(`/exams/${examId}/omr/scans`)
}

export function updateOmrScan(examId: number, scanId: number, patch: OmrScanPatch): Promise<OmrScan> {
  return request<OmrScan>(`/exams/${examId}/omr/scans/${scanId}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })
}

export function omrImageUrl(examId: number, scanId: number, field?: string): string {
  const base = `/api/exams/${examId}/omr/scans/${scanId}/image`
  return field ? `${base}?field=${field}` : base
}

export async function uploadOmr(examId: number, file: File): Promise<{ file_id: number; task_id: number }> {
  const form = new FormData()
  form.append('file', file)
  // multipart 경계는 브라우저가 정한다(registerExam과 같은 이유로 fetch를 직접 쓴다)
  const response = await fetch(`/api/exams/${examId}/omr/uploads`, {
    method: 'POST',
    credentials: 'same-origin',
    body: form,
  })
  announceExpiry(response, `/exams/${examId}/omr/uploads`)
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { detail?: string }
    throw new Error(body.detail ?? '파일을 올리지 못했습니다.')
  }
  return (await response.json()) as { file_id: number; task_id: number }
}

export type OmrApplyResult = {
  applied: number
  replaced: number
  removed: number
  waiting: number
  conflicts: { student: { id: number; name: string }; pages: number[] }[]
}

export function applyOmr(examId: number): Promise<OmrApplyResult> {
  return request<OmrApplyResult>(`/exams/${examId}/omr/apply`, { method: 'POST' })
}

export type ExamResults = {
  score_basis: 'points' | 'ratio'
  summary: {
    attempts: number
    enrolled: number | null
    average: number | null
    highest: number | null
    lowest: number | null
    average_correct_rate: number | null
    focus_questions: number[]
  }
  students: {
    student: { id: number; name: string }
    form: 'odd' | 'even' | null
    source: 'omr' | 'manual'
    score: number | null
    correct: number
    answers: { no: number; value: string | null; correct: boolean | null }[]
  }[]
}

export type QuestionStats = {
  questions: {
    no: number
    answer: number | null
    answer_even: number | null
    correct_rate: number | null
    choices: Record<string, number>
    unit: string | null
    sub_type: string | null
    difficulty: Difficulty | null
  }[]
  units: { unit: string; questions: number; wrong_rate: number | null }[]
}

export function fetchExamResults(examId: number): Promise<ExamResults> {
  return request<ExamResults>(`/exams/${examId}/results`)
}

export function fetchQuestionStats(examId: number): Promise<QuestionStats> {
  return request<QuestionStats>(`/exams/${examId}/question-stats`)
}

export type Consult = {
  id: number
  student_id: number
  consulted_on: string
  content: string
  follow_up: string | null
  author: { id: number; name: string } | null
}

export type ConsultInput = { consulted_on: string; content: string; follow_up: string | null }

export function fetchConsults(studentId: number): Promise<Consult[]> {
  return request<Consult[]>(`/students/${studentId}/consults`)
}

export function createConsult(studentId: number, input: ConsultInput): Promise<Consult> {
  return request<Consult>(`/students/${studentId}/consults`, { method: 'POST', body: JSON.stringify(input) })
}

export function updateConsult(studentId: number, consultId: number, input: ConsultInput): Promise<Consult> {
  return request<Consult>(`/students/${studentId}/consults/${consultId}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

export type AlimtalkTemplate = { code: string; body: string; variables: Record<string, string> }

export type AlimtalkSettings = {
  fallback_to_sms: boolean
  alimtalk: AlimtalkTemplate[]
  fields: { key: string; label: string }[]
}

export function fetchAlimtalkSettings(): Promise<AlimtalkSettings> {
  return request<AlimtalkSettings>('/messages/templates')
}

export function saveAlimtalkSettings(settings: {
  fallback_to_sms: boolean
  alimtalk: AlimtalkTemplate[]
}): Promise<AlimtalkSettings> {
  return request<AlimtalkSettings>('/messages/templates', { method: 'PUT', body: JSON.stringify(settings) })
}

/** 학생은 확인 없이 바로 하드 삭제한다(DCR-013). */
export function deleteStudent(id: number): Promise<void> {
  return request<void>(`/students/${id}`, { method: 'DELETE' })
}

/** 반도 확인 없이 바로 하드 삭제한다(DCR-016). */
export function deleteClass(id: number): Promise<void> {
  return request<void>(`/classes/${id}`, { method: 'DELETE' })
}

// ── 포털 계정 발급(FR-48 상세, DCR-024) ─────────────────────────────

export type PortalAccount = { state: PortalState; login_id: string | null; user_id: number | null }

/** 그 보호자 번호가 이미 다른 학생의 학부모 계정일 때(DCR-026) — 연결 전 확인용 */
export type ExistingAccount = { login_id: string; students: string[] }

export type PortalAccounts = {
  student: PortalAccount
  guardians: (PortalAccount & { guardian_id: number; existing?: ExistingAccount | null })[]
}

export type IssuedAccount = { user_id: number; login_id: string; state: PortalState; linked: boolean }

export function fetchPortalAccounts(studentId: number): Promise<PortalAccounts> {
  return request<PortalAccounts>(`/students/${studentId}/portal-accounts`)
}

export function issuePortalAccount(
  studentId: number,
  kind: 'student' | 'guardian',
  confirmLink = false,
): Promise<IssuedAccount> {
  return request<IssuedAccount>(`/students/${studentId}/portal-accounts`, {
    method: 'POST',
    body: JSON.stringify(confirmLink ? { kind, confirm_link: true } : { kind }),
  })
}

export function reissuePortalAccount(studentId: number, userId: number): Promise<void> {
  return request<void>(`/students/${studentId}/portal-accounts/${userId}/reissue`, { method: 'POST' })
}

// ── 학생·학부모 포털(FR-49 상세, DES-26) ──────────────────────────────

export type PortalStudent = {
  id: number
  name: string
  grade: string | null
  status: string
  classes: { id: number; name: string; teacher_name: string | null }[]
}

/** 수업일별 기록 — 문자 본문(FR-18 상세)과 같은 구획 */
export type PortalSession = {
  date: string
  class_name: string
  progress: { period: number; content: string | null }[]
  homework: string | null
  video_url: string | null
  teacher_note: string | null
  test_name: string | null
  attendance: string
  attendance_reason: string | null
  homework_grade: string | null
  grade_comment: string | null
  recheck: { prev_grade: string; prev_date: string; result: string | null } | null
  test_score: string | null
  class_average: number | null
  comment: string | null
  extra?: { label: string; value: string }[]
}

export type PortalSummary = {
  attendance: Record<'last_30_days' | 'all_time', { present: number; total: number }>
  latest_session: PortalSession | null
  latest_tests: StudentRound[]
  timetable: { class_name: string; weekday: number; start_time: string; end_time: string }[]
}

export type PortalExam = { exam_id: number; name: string; exam_date: string | null; score: number | null; max_score: number | null }

export type PortalExamDetail = PortalExam & {
  answers: { no: number; raw_value: string | null; is_correct: boolean | null; points: number | null }[]
}

export type PortalConsult = { consulted_on: string; content: string; follow_up: string | null }

export type PortalMessage = { sent_at: string; body: string }

export function fetchPortalStudents(): Promise<PortalStudent[]> {
  return request<PortalStudent[]>('/portal/students')
}

export function fetchPortalSummary(studentId: number): Promise<PortalSummary> {
  return request<PortalSummary>(`/portal/students/${studentId}/summary`)
}

export function fetchPortalSessions(studentId: number, before?: string, limit = 20): Promise<PortalSession[]> {
  const query = before ? `?before=${before}&limit=${limit}` : `?limit=${limit}`
  return request<PortalSession[]>(`/portal/students/${studentId}/sessions${query}`)
}

/** 그 달의 기록 있는 수업 날짜(FR-49 상세 기록 탭, DCR-025) */
export function fetchPortalCalendar(studentId: number, month: string): Promise<{ recorded_dates: string[] }> {
  return request(`/portal/students/${studentId}/calendar?month=${month}`)
}

/** 그날의 기록만(반이 여럿이면 여럿) */
export function fetchPortalSessionsOn(studentId: number, on: string): Promise<PortalSession[]> {
  return request<PortalSession[]>(`/portal/students/${studentId}/sessions?on=${on}`)
}

export function fetchPortalTestTrend(studentId: number, count = 10): Promise<{ total: number; rounds: StudentRound[] }> {
  return request(`/portal/students/${studentId}/test-trend?count=${count}`)
}

export function fetchPortalExams(studentId: number): Promise<PortalExam[]> {
  return request<PortalExam[]>(`/portal/students/${studentId}/exams`)
}

export function fetchPortalExam(studentId: number, examId: number): Promise<PortalExamDetail> {
  return request<PortalExamDetail>(`/portal/students/${studentId}/exams/${examId}`)
}

export function fetchPortalConsults(studentId: number): Promise<PortalConsult[]> {
  return request<PortalConsult[]>(`/portal/students/${studentId}/consults`)
}

export function fetchPortalMessages(studentId: number): Promise<PortalMessage[]> {
  return request<PortalMessage[]>(`/portal/students/${studentId}/messages`)
}

// ── 공지 문자(FR-51, DCR-032) ─────────────────────────────────────────

export type NoticeScope = 'class' | 'campus' | 'custom'
export type TypedNumber = { phone: string; name?: string | null }
export type NoticePayload = {
  scope: NoticeScope
  class_ids: number[]
  student_ids: number[]
  phones: TypedNumber[]
  kinds: string[]
  body: string
}
export type NoticePlan = { total: number; duplicates: number; no_contact: string[]; channel: string; sample: string }
export type NoticeCounts = { total: number; sent: number; failed: number; test: number }
export type Notice = {
  id: number
  created_at: string
  author: string
  scope: NoticeScope
  scope_label: string
  body: string
  counts: NoticeCounts
  task_id: number | null
}
export type NoticeResult = {
  name: string | null
  kind: string
  phone: string
  status: string
  channel: string | null
  error: string | null
}
export type NoticeDetail = Notice & { results: NoticeResult[] }

export function previewNotice(payload: NoticePayload): Promise<NoticePlan> {
  return request<NoticePlan>('/notices/preview', { method: 'POST', body: JSON.stringify(payload) })
}

export function sendNotice(payload: NoticePayload): Promise<{ notice_id: number; task_id: number }> {
  return request('/notices', { method: 'POST', body: JSON.stringify(payload) })
}

export function fetchNotices(): Promise<Notice[]> {
  return request<Notice[]>('/notices')
}

export function fetchNotice(id: number): Promise<NoticeDetail> {
  return request<NoticeDetail>(`/notices/${id}`)
}

export function retryNotice(id: number): Promise<{ notice_id: number; task_id: number }> {
  return request(`/notices/${id}/retry`, { method: 'POST' })
}

export type MessageBalance = { mode: string; sms: number | null; lms: number | null; mms: number | null }

export function fetchMessageBalance(): Promise<MessageBalance> {
  return request<MessageBalance>('/messages/balance')
}
