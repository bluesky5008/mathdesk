import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { PageHeader } from '../components/PageHeader'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { today } from '../lib/date'
import {
  fetchClasses,
  fetchEnrollments,
  fetchMessageBalance,
  fetchNotice,
  fetchNotices,
  fetchStudents,
  fetchTask,
  previewNotice,
  retryNotice,
  sendNotice,
  type Notice,
  type NoticePayload,
  type NoticeScope,
  type TypedNumber,
} from '../api'

const KINDS: [string, string][] = [
  ['student', '학생'],
  ['guardian', '학부모'],
]
const KIND_LABEL: Record<string, string> = { student: '학생', guardian: '학부모', direct: '직접 입력' }
const STATUS_LABEL: Record<string, string> = {
  sent: '접수', fallback_sent: '접수', failed: '실패', test: '테스트', pending: '대기',
}
const BYTE_LIMIT = 2000

function bytes(text: string): number {
  // 알리고 기준(EUC-KR): 한글 2바이트, 그 밖 1바이트
  return [...text].reduce((sum, char) => sum + (char.charCodeAt(0) > 127 ? 2 : 1), 0)
}

function formatPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  if (!/^01[016789]\d{7,8}$/.test(digits)) return null
  return `${digits.slice(0, 3)}-${digits.slice(3, -4)}-${digits.slice(-4)}`
}

/**
 * 공지 문자(FR-51, DCR-032). 반 전체·학원 전체·직접 선택으로 받는 사람을 정해 자유 문구를 보낸다.
 * 받는 사람 계산은 서버가 한다 — 화면은 고른 값을 보내고 확인 창에 결과를 보여 준다.
 */
export function NoticePage({ isDirector, userId }: { isDirector: boolean; userId: number }) {
  const queryClient = useQueryClient()
  const classes = useQuery({ queryKey: ['classes'], queryFn: () => fetchClasses() })
  const visibleClasses = (classes.data ?? []).filter((klass) => isDirector || klass.teacher_id === userId)

  const [scope, setScope] = useState<NoticeScope>('class')
  const [classIds, setClassIds] = useState<number[]>([])
  const [studentIds, setStudentIds] = useState<number[]>([])
  const [phones, setPhones] = useState<TypedNumber[]>([])
  const [kinds, setKinds] = useState<string[]>(['student', 'guardian'])
  const [body, setBody] = useState('')
  const [confirming, setConfirming] = useState(false)

  const payload: NoticePayload = {
    scope,
    class_ids: scope === 'class' ? classIds : [],
    student_ids: scope === 'custom' ? studentIds : [],
    phones: scope === 'custom' ? phones : [],
    kinds,
    body,
  }
  const preview = useMutation({ mutationFn: () => previewNotice(payload), onSuccess: () => setConfirming(true) })
  const size = bytes(body)

  const scopes: [NoticeScope, string][] = [
    ['class', '반 전체'],
    ...(isDirector ? ([['campus', '학원 전체']] as [NoticeScope, string][]) : []),
    ['custom', '직접 선택'],
  ]

  return (
    <section>
      <PageHeader title="공지 문자" />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:items-start">
        <Card>
          <CardHeader>
            <CardTitle>받는 사람</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pt-4">
            <fieldset className="flex flex-wrap gap-4 text-sm">
              <legend className="mb-2 text-xs font-medium text-muted-fg">범위</legend>
              {scopes.map(([value, label]) => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="notice-scope"
                    className="size-4 accent-brand"
                    checked={scope === value}
                    onChange={() => setScope(value)}
                  />
                  {label}
                </label>
              ))}
            </fieldset>

            {scope === 'class' && (
              <fieldset className="flex flex-wrap gap-3 text-sm">
                <legend className="mb-2 text-xs font-medium text-muted-fg">반 (재원생)</legend>
                {visibleClasses.map((klass) => (
                  <label key={klass.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="size-4 accent-brand"
                      aria-label={klass.name}
                      checked={classIds.includes(klass.id)}
                      onChange={(event) =>
                        setClassIds((current) =>
                          event.target.checked ? [...current, klass.id] : current.filter((id) => id !== klass.id),
                        )
                      }
                    />
                    {klass.name}
                  </label>
                ))}
              </fieldset>
            )}
            {scope === 'campus' && <p className="text-sm text-muted-fg">휴원·퇴원생을 뺀 재원생 전원에게 보냅니다.</p>}
            {scope === 'custom' && (
              <CustomRecipients
                isDirector={isDirector}
                teacherClassIds={visibleClasses.map((klass) => klass.id)}
                studentIds={studentIds}
                onStudents={setStudentIds}
                phones={phones}
                onPhones={setPhones}
              />
            )}

            <fieldset className="flex gap-4 text-sm">
              <legend className="mb-2 text-xs font-medium text-muted-fg">학생 번호로 보낼 대상</legend>
              {KINDS.map(([value, label]) => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-brand"
                    checked={kinds.includes(value)}
                    onChange={(event) =>
                      setKinds((current) =>
                        event.target.checked ? [...current, value] : current.filter((kind) => kind !== value),
                      )
                    }
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>문구</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-4">
            <Textarea
              aria-label="문구"
              rows={8}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="예: {이름} 학생 보호자님, 12월 25일은 휴원합니다."
            />
            <p className="text-xs text-muted-fg">
              {`${size} / ${BYTE_LIMIT}바이트 · ${size <= 90 ? '단문(SMS)' : '장문(LMS)'}`}. {'{이름}'}을 넣으면 받는 학생
              이름으로 바뀝니다. 광고·홍보성 내용(특강 모집 등)은 보낼 수 없습니다.
            </p>
            <Button
              type="button"
              size="lg"
              disabled={!body.trim() || size > BYTE_LIMIT || preview.isPending}
              onClick={() => preview.mutate()}
            >
              발송 준비
            </Button>
            {preview.isError && (
              <p role="alert" className="text-sm text-danger">
                {preview.error.message}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {confirming && preview.data && (
        <ConfirmDialog
          payload={payload}
          plan={preview.data}
          onClose={() => setConfirming(false)}
          onFinished={() => void queryClient.invalidateQueries({ queryKey: ['notices'] })}
        />
      )}

      <NoticeList />
    </section>
  )
}

function CustomRecipients({
  isDirector,
  teacherClassIds,
  studentIds,
  onStudents,
  phones,
  onPhones,
}: {
  isDirector: boolean
  teacherClassIds: number[]
  studentIds: number[]
  onStudents: (ids: number[]) => void
  phones: TypedNumber[]
  onPhones: (phones: TypedNumber[]) => void
}) {
  const students = useQuery({ queryKey: ['students'], queryFn: fetchStudents })
  // 강사는 담당 반 명단의 학생만 고른다(서버도 같은 기준으로 막는다)
  const rosters = useQueries({
    queries: (isDirector ? [] : teacherClassIds).map((classId) => ({
      queryKey: ['enrollments', classId, today()],
      queryFn: () => fetchEnrollments(classId, today()),
    })),
  })
  const allowed = new Set(rosters.flatMap((roster) => (roster.data ?? []).map((row) => row.student_id)))
  const [search, setSearch] = useState('')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [phoneError, setPhoneError] = useState('')

  const candidates = (students.data ?? []).filter(
    (student) =>
      student.status === 'enrolled' &&
      (isDirector || allowed.has(student.id)) &&
      (!search || student.name.includes(search.trim())),
  )

  function addPhone() {
    const formatted = formatPhone(phone)
    if (!formatted) {
      setPhoneError('휴대전화 번호 형식이 아닙니다. 예: 010-1234-5678')
      return
    }
    setPhoneError('')
    if (!phones.some((item) => item.phone === formatted)) onPhones([...phones, { phone: formatted, name: name.trim() || null }])
    setPhone('')
    setName('')
  }

  return (
    <div className="flex flex-col gap-3">
      <Input aria-label="학생 검색" placeholder="학생 이름 검색" value={search} onChange={(event) => setSearch(event.target.value)} />
      <div className="flex max-h-48 flex-wrap gap-3 overflow-y-auto text-sm">
        {candidates.map((student) => (
          <label key={student.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              aria-label={student.name}
              checked={studentIds.includes(student.id)}
              onChange={(event) =>
                onStudents(event.target.checked ? [...studentIds, student.id] : studentIds.filter((id) => id !== student.id))
              }
            />
            {student.name}
          </label>
        ))}
      </div>
      <p className="text-xs text-muted-fg">{`학생 ${studentIds.length}명 선택`}</p>

      {isDirector && (
        <div className="flex flex-col gap-2 border-t pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <Input aria-label="전화번호" placeholder="010-0000-0000" className="w-40" value={phone} onChange={(event) => setPhone(event.target.value)} />
            <Input aria-label="이름(선택)" placeholder="이름(선택)" className="w-32" value={name} onChange={(event) => setName(event.target.value)} />
            <Button type="button" variant="outline" onClick={addPhone} disabled={!phone.trim()}>
              번호 추가
            </Button>
          </div>
          {phoneError && (
            <p role="alert" className="text-sm text-danger">
              {phoneError}
            </p>
          )}
          <ul className="flex flex-wrap gap-2 text-sm">
            {phones.map((item) => (
              <li key={item.phone} className="flex items-center gap-1 rounded-md border px-2 py-1">
                <span>{item.name ? `${item.name} ${item.phone}` : item.phone}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`${item.phone} 빼기`}
                  onClick={() => onPhones(phones.filter((other) => other.phone !== item.phone))}
                >
                  ×
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function ConfirmDialog({
  payload,
  plan,
  onClose,
  onFinished,
}: {
  payload: NoticePayload
  plan: { total: number; duplicates: number; no_contact: string[]; channel: string; sample: string }
  onClose: () => void
  onFinished: () => void
}) {
  const balance = useQuery({ queryKey: ['message-balance'], queryFn: fetchMessageBalance })
  const send = useMutation({ mutationFn: () => sendNotice(payload) })
  const taskId = send.data?.task_id ?? null
  const task = useQuery({
    queryKey: ['task', taskId],
    queryFn: () => fetchTask(taskId!),
    enabled: taskId !== null,
    refetchInterval: (query) => {
      const state = query.state.data?.status
      if (state === 'done' || state === 'failed') {
        onFinished()
        return false
      }
      return 1500
    },
  })
  const finished = task.data?.status === 'done' || task.data?.status === 'failed'
  const left = balance.data?.mode === 'test' ? '테스트 모드(실제로 나가지 않음)' : `단문 ${balance.data?.sms ?? '-'}건 · 장문 ${balance.data?.lms ?? '-'}건`

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogTitle className="mb-1 text-base font-semibold">공지 발송 확인</DialogTitle>
        <DialogDescription className="mb-4 text-sm text-muted-fg">보낸 문자는 되돌릴 수 없습니다.</DialogDescription>
        <dl className="mb-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-muted-fg">발송</dt>
          <dd>
            <span className="font-semibold">{`${plan.total}건`}</span>
            {plan.duplicates > 0 && <span className="text-muted-fg">{` (같은 번호 ${plan.duplicates}건 제외)`}</span>}
          </dd>
          <dt className="text-muted-fg">종류</dt>
          <dd>{plan.channel === 'sms' ? '단문(SMS)' : '장문(LMS)'}</dd>
          <dt className="text-muted-fg">잔액</dt>
          <dd>{left}</dd>
          {plan.no_contact.length > 0 && (
            <>
              <dt className="text-muted-fg">번호 없음</dt>
              <dd>{plan.no_contact.join(', ')}</dd>
            </>
          )}
        </dl>
        <pre className="mb-4 rounded-md border bg-muted p-3 font-sans text-sm whitespace-pre-wrap">{plan.sample}</pre>

        {taskId === null ? (
          <div className="flex justify-end gap-2">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                취소
              </Button>
            </DialogClose>
            <Button type="button" disabled={plan.total === 0 || send.isPending} onClick={() => send.mutate()}>
              {`${plan.total}건 보내기`}
            </Button>
          </div>
        ) : (
          <p role="status" className="text-sm">
            {finished ? '발송을 마쳤습니다. 결과는 아래 목록에서 볼 수 있습니다.' : `보내는 중 ${task.data?.progress ?? 0}%`}
          </p>
        )}
        {send.isError && (
          <p role="alert" className="mt-2 text-sm text-danger">
            {send.error.message}
          </p>
        )}
      </DialogContent>
    </Dialog>
  )
}

function NoticeList() {
  const notices = useQuery({ queryKey: ['notices'], queryFn: fetchNotices })
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <Card className="mt-5">
      <CardHeader>
        <CardTitle>보낸 공지</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 pt-4">
        {notices.data?.length === 0 && <p className="text-sm text-muted-fg">아직 보낸 공지가 없습니다.</p>}
        {notices.data?.map((notice) => (
          <div key={notice.id} className="rounded-md border">
            <button
              type="button"
              aria-expanded={openId === notice.id}
              className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-left text-sm hover:bg-accent"
              onClick={() => setOpenId(openId === notice.id ? null : notice.id)}
            >
              <span className="text-muted-fg">{notice.created_at.slice(0, 16).replace('T', ' ')}</span>
              <span className="font-medium">{`${notice.scope_label} · ${notice.body.slice(0, 30)}`}</span>
              <span className="ml-auto text-muted-fg">{`${notice.author} · ${countLabel(notice)}`}</span>
            </button>
            {openId === notice.id && <NoticeDetailView id={notice.id} />}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function countLabel(notice: Notice): string {
  const { total, sent, failed, test } = notice.counts
  if (test > 0 && sent === 0 && failed === 0) return `테스트 ${test} / ${total}`
  return `성공 ${sent} · 실패 ${failed}`
}

function NoticeDetailView({ id }: { id: number }) {
  const queryClient = useQueryClient()
  const detail = useQuery({ queryKey: ['notice', id], queryFn: () => fetchNotice(id) })
  const retry = useMutation({
    mutationFn: () => retryNotice(id),
    onSuccess: () => {
      for (const key of [['notices'], ['notice', id]]) void queryClient.invalidateQueries({ queryKey: key })
    },
  })
  if (!detail.data) return null
  const failed = detail.data.results.filter((result) => result.status === 'failed').length

  return (
    <div className="flex flex-col gap-3 border-t px-3 py-3 text-sm">
      <pre className="font-sans whitespace-pre-wrap">{detail.data.body}</pre>
      <ul className="flex flex-col gap-1">
        {detail.data.results.map((result) => (
          <li key={result.phone} className="flex flex-wrap gap-x-3">
            <span>{result.name ?? '-'}</span>
            <span className="text-muted-fg">{KIND_LABEL[result.kind] ?? result.kind}</span>
            <span className="text-muted-fg tabular-nums">{result.phone}</span>
            <span className={result.status === 'failed' ? 'text-danger' : ''}>{STATUS_LABEL[result.status] ?? result.status}</span>
            {result.error && <span className="text-danger">{result.error}</span>}
          </li>
        ))}
      </ul>
      {failed > 0 && (
        <Button type="button" variant="outline" className="self-start" disabled={retry.isPending} onClick={() => retry.mutate()}>
          {`실패 ${failed}건 다시 보내기`}
        </Button>
      )}
    </div>
  )
}
