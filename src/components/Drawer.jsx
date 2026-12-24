import { regions, regionIcons } from '../data/places.js'
import LogoMark from './LogoMark.jsx'

const MENU = [
  { key: 'home', label: '홈', icon: '🏠' },
  { key: 'search', label: '검색', icon: '🔍' },
  { key: 'trip', label: '내 여행', icon: '👤' },
  { key: 'settings', label: '설정', icon: '⚙️' },
  { key: 'favorites', label: '즐겨찾기', icon: '♡' },
]

const THEMES = [
  { key: 'light', label: '밝게', icon: '☀️' },
  { key: 'dark', label: '어둡게', icon: '🌙' },
  { key: 'auto', label: '자동', icon: '🖥️' },
]

export default function Drawer({ open, theme, onClose, onNavigate, onRegion, onNewTrip, onTheme }) {
  return (
    <>
      <div className={`drawer-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span className="logo">
            <LogoMark /> 여행 플래너
          </span>
          <button className="icon-btn" onClick={onClose} aria-label="메뉴 닫기">
            ✕
          </button>
        </div>

        <ul className="drawer-menu">
          {MENU.map((item) => (
            <li key={item.key}>
              <button onClick={() => onNavigate(item.key)}>
                <span aria-hidden="true">{item.icon}</span> {item.label}
                <span className="chevron" aria-hidden="true">›</span>
              </button>
            </li>
          ))}
        </ul>

        <button className="btn primary wide" onClick={onNewTrip}>
          + 새 여행 만들기
        </button>

        <h4 className="drawer-title">지역 바로가기</h4>
        <div className="drawer-regions">
          {regions.map((r) => (
            <button key={r} className="region-pill" onClick={() => onRegion(r)}>
              <span aria-hidden="true">{regionIcons[r]}</span> {r}
            </button>
          ))}
        </div>

        <h4 className="drawer-title">화면 테마</h4>
        <div className="theme-row">
          {THEMES.map((t) => (
            <button
              key={t.key}
              className={`theme-btn ${theme === t.key ? 'active' : ''}`}
              onClick={() => onTheme(t.key)}
            >
              <span aria-hidden="true">{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        <p className="drawer-foot">v1.2.0 · 데이터는 이 브라우저에만 저장돼요</p>
      </aside>
    </>
  )
}
