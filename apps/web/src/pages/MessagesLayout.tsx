import { NavLink, Outlet } from 'react-router'

const TABS = [
  { to: '/messages', label: '수업 리포트' },
  { to: '/messages/notice', label: '공지 문자' },
]

/** 알림문자의 하위 페이지 탭(DCR-032). 수업 리포트는 현행 화면, 공지 문자는 FR-51 */
export function MessagesLayout() {
  return (
    <>
      <nav aria-label="알림문자" className="mb-5 flex gap-1 border-b">
        {TABS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              [
                '-mb-px border-b-2 px-3 py-2 text-sm outline-none focus-visible:outline-2 focus-visible:outline-ring',
                isActive ? 'border-brand font-medium text-fg' : 'border-transparent text-muted-fg hover:text-fg',
              ].join(' ')
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </>
  )
}
