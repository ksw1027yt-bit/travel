import LogoMark from './LogoMark.jsx'

// 상단 바: 로고, 메뉴 버튼(데스크톱 탭), 햄버거 버튼(사이드 메뉴 열기)
const NAV_ITEMS = [
  { key: 'home', label: '홈', icon: '🏠' },
  { key: 'search', label: '검색', icon: '🔍' },
  { key: 'trip', label: '내 여행', icon: '👤' },
  { key: 'settings', label: '설정', icon: '⚙️' },
]

export default function Header({ page, onNavigate, onOpenDrawer }) {
  return (
    <header className="topbar">
      <button className="logo" onClick={() => onNavigate('home')}>
        <LogoMark /> 여행 플래너
      </button>

      <nav className="topnav" aria-label="주 메뉴">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`topnav-item ${page === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            <span aria-hidden="true">{item.icon}</span> {item.label}
          </button>
        ))}
      </nav>

      <button className="menu-btn" onClick={onOpenDrawer} aria-label="메뉴 열기">
        ☰
      </button>
    </header>
  )
}
