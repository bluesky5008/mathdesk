import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { expect, it } from 'vitest'

import { MessagesLayout } from './MessagesLayout'

// DCR-032: 알림문자 아래 수업 리포트·공지 문자 두 하위 페이지
it('shows the report and notice tabs above the selected page', () => {
  render(
    <MemoryRouter initialEntries={['/messages/notice']}>
      <Routes>
        <Route path="/messages" element={<MessagesLayout />}>
          <Route index element={<p>리포트 화면</p>} />
          <Route path="notice" element={<p>공지 화면</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

  expect(screen.getByRole('link', { name: '수업 리포트' })).toHaveAttribute('href', '/messages')
  expect(screen.getByRole('link', { name: '공지 문자' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByText('공지 화면')).toBeInTheDocument()
})
