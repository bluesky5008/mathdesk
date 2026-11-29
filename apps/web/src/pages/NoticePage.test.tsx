import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { NoticePage } from './NoticePage'

// FR-51 / AC-55 — 공지 문자: 범위·대상·문구 → 확인 창 → 발송 → 보관 목록
const classes = [
  { id: 1, name: '고2 윤B', grade: '고2', teacher_id: 7, is_active: true, schedules: [] },
  { id: 2, name: '고1 인A', grade: '고1', teacher_id: 8, is_active: true, schedules: [] },
]
const students = [
  { id: 11, name: '김나윤', status: 'enrolled' },
  { id: 12, name: '김정현', status: 'enrolled' },
  { id: 13, name: '박하준', status: 'paused' },
]
const notice = {
  id: 5, created_at: '2026-11-30T10:00:00+09:00', author: '원장', scope: 'class', scope_label: '고2 윤B',
  body: '내일은 휴원합니다.', counts: { total: 2, sent: 1, failed: 1, test: 0 }, task_id: 70,
}
let posted: { url: string; body: unknown }[] = []

beforeEach(() => {
  posted = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'POST') posted.push({ url, body: init.body ? JSON.parse(String(init.body)) : null })
      if (url === '/api/classes') return Response.json(classes)
      if (url === '/api/students') return Response.json(students)
      if (url.startsWith('/api/classes/1/enrollments')) return Response.json([{ id: 1, student_id: 12, start_date: '2026-03-02', end_date: null }])
      if (url === '/api/messages/balance') return Response.json({ mode: 'test', sms: null, lms: null, mms: null })
      if (url === '/api/notices/preview') {
        return Response.json({ total: 4, duplicates: 1, no_contact: ['김태호'], channel: 'sms', sample: '김나윤 보호자님 안내' })
      }
      if (url === '/api/notices' && init?.method === 'POST') return Response.json({ notice_id: 6, task_id: 71 })
      if (url === '/api/notices') return Response.json([notice])
      if (url === '/api/notices/5') {
        return Response.json({ ...notice, results: [
          { name: '김나윤', kind: 'guardian', phone: '010-3333-0001', status: 'sent', channel: 'sms', error: null },
          { name: '김정현', kind: 'guardian', phone: '010-3333-0002', status: 'failed', channel: 'sms', error: '수신 거부' },
        ] })
      }
      if (url === '/api/notices/5/retry') return Response.json({ notice_id: 5, task_id: 72 })
      if (url.startsWith('/api/tasks/')) return Response.json({ id: 71, kind: 'notice_send', status: 'done', progress: 100, result: { sent: 0, failed: 0, test: 4 }, error: null })
      return Response.json([])
    }),
  )
})

afterEach(() => vi.unstubAllGlobals())

function renderPage(isDirector = true) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={client}>
      <NoticePage isDirector={isDirector} userId={7} />
    </QueryClientProvider>,
  )
}

it('previews the recipients of two classes and sends after confirming', async () => {
  renderPage()

  await userEvent.click(await screen.findByRole('checkbox', { name: '고2 윤B' }))
  await userEvent.click(screen.getByRole('checkbox', { name: '고1 인A' }))
  await userEvent.type(screen.getByLabelText('문구'), '{{이름} 보호자님 안내')
  await userEvent.click(screen.getByRole('button', { name: '발송 준비' }))

  const dialog = within(await screen.findByRole('dialog'))
  expect(dialog.getByText('4건')).toBeInTheDocument()
  expect(dialog.getByText(/같은 번호 1건 제외/)).toBeInTheDocument()
  expect(dialog.getByText(/김태호/)).toBeInTheDocument()
  expect(dialog.getByText('김나윤 보호자님 안내')).toBeInTheDocument()
  expect(posted[0]).toEqual({
    url: '/api/notices/preview',
    body: { scope: 'class', class_ids: [1, 2], student_ids: [], phones: [], kinds: ['student', 'guardian'], body: '{이름} 보호자님 안내' },
  })

  await userEvent.click(dialog.getByRole('button', { name: '4건 보내기' }))
  expect(await screen.findByText(/발송을 마쳤습니다/)).toBeInTheDocument()
  expect(posted[1].url).toBe('/api/notices')
})

it('lets the director pick students and type numbers', async () => {
  renderPage()

  await userEvent.click(await screen.findByRole('radio', { name: '직접 선택' }))
  expect(screen.queryByRole('checkbox', { name: '박하준' })).not.toBeInTheDocument() // 휴원생은 목록에 없다
  await userEvent.type(screen.getByLabelText('학생 검색'), '나윤')
  await userEvent.click(screen.getByRole('checkbox', { name: '김나윤' }))

  await userEvent.type(screen.getByLabelText('전화번호'), '010-12-34')
  await userEvent.click(screen.getByRole('button', { name: '번호 추가' }))
  expect(screen.getByRole('alert')).toHaveTextContent('휴대전화 번호')
  await userEvent.clear(screen.getByLabelText('전화번호'))
  await userEvent.type(screen.getByLabelText('전화번호'), '01012345678')
  await userEvent.type(screen.getByLabelText('이름(선택)'), '외부 강사')
  await userEvent.click(screen.getByRole('button', { name: '번호 추가' }))
  expect(screen.getByText('외부 강사 010-1234-5678')).toBeInTheDocument()

  await userEvent.type(screen.getByLabelText('문구'), '안내')
  await userEvent.click(screen.getByRole('button', { name: '발송 준비' }))
  await screen.findByRole('dialog')
  expect(posted[0].body).toEqual({
    scope: 'custom', class_ids: [], student_ids: [11], phones: [{ phone: '010-1234-5678', name: '외부 강사' }],
    kinds: ['student', 'guardian'], body: '안내',
  })
})

it('limits teachers to their own classes without campus scope or typed numbers', async () => {
  renderPage(false)

  expect(await screen.findByRole('checkbox', { name: '고2 윤B' })).toBeInTheDocument()
  expect(screen.queryByRole('checkbox', { name: '고1 인A' })).not.toBeInTheDocument()
  expect(screen.queryByRole('radio', { name: '학원 전체' })).not.toBeInTheDocument()

  await userEvent.click(screen.getByRole('radio', { name: '직접 선택' }))
  expect(await screen.findByRole('checkbox', { name: '김정현' })).toBeInTheDocument() // 담당 반 명단만
  expect(screen.queryByRole('checkbox', { name: '김나윤' })).not.toBeInTheDocument()
  expect(screen.queryByLabelText('전화번호')).not.toBeInTheDocument()
})

it('keeps sent notices with per-recipient results and resends failures', async () => {
  renderPage()

  const row = await screen.findByRole('button', { name: /고2 윤B · 내일은 휴원합니다/ })
  expect(row).toHaveTextContent('성공 1 · 실패 1')
  await userEvent.click(row)

  expect(await screen.findByText('수신 거부')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: '실패 1건 다시 보내기' }))
  expect(posted.at(-1)?.url).toBe('/api/notices/5/retry')
})
