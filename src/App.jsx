import { useEffect, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { places } from './data/places.js'
import Header from './components/Header.jsx'
import Drawer from './components/Drawer.jsx'
import Planner from './components/Planner.jsx'
import PlaceCard from './components/PlaceCard.jsx'
import HomePage from './pages/HomePage.jsx'
import SearchPage from './pages/SearchPage.jsx'

const DAYS_KEY = 'travel-planner-days'
const FAV_KEY = 'travel-planner-favorites'
const THEME_KEY = 'travel-planner-theme'

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

// Date 객체를 로컬 시간 기준 'YYYY-MM-DD' 문자열로 바꿉니다.
const toDateString = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

// 주어진 날짜의 다음 날을 구합니다.
const nextDate = (dateString) => {
  const date = new Date(dateString + 'T00:00:00')
  date.setDate(date.getDate() + 1)
  return toDateString(date)
}

const placesById = Object.fromEntries(places.map((p) => [p.id, p]))

export default function App() {
  // 화면 상태: 'home' | 'search' | 'trip' | 'favorites' | 'settings'
  const [page, setPage] = useState('home')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchInit, setSearchInit] = useState({})
  const [searchKey, setSearchKey] = useState(0)

  // 저장되는 데이터 (LocalStorage)
  const [days, setDays] = useLocalStorage(DAYS_KEY, [])
  const [favorites, setFavorites] = useLocalStorage(FAV_KEY, [])
  const [theme, setTheme] = useLocalStorage(THEME_KEY, 'auto')
  const [selectedDayId, setSelectedDayId] = useState(null)

  // 테마 적용: 'auto'면 기기 설정(밝기)을 따릅니다.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'auto' && media.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])

  const activeDay = days.find((d) => d.id === selectedDayId) ?? days[0] ?? null

  // 화면 이동 공통 함수 (사이드 메뉴도 닫습니다)
  const go = (next) => {
    setPage(next)
    setDrawerOpen(false)
    window.scrollTo({ top: 0 })
  }

  // 검색 화면을 특정 조건으로 열기 (지역 클릭, 카테고리 선택 등)
  const openSearch = (init) => {
    setSearchInit(init)
    setSearchKey((k) => k + 1)
    go('search')
  }

  const toggleFavorite = (placeId) =>
    setFavorites(favorites.includes(placeId) ? favorites.filter((id) => id !== placeId) : [...favorites, placeId])

  // ---------- 일정 관련 ----------
  const addDay = () => {
    const last = days[days.length - 1]
    const day = { id: newId(), date: last ? nextDate(last.date) : toDateString(new Date()), items: [] }
    setDays([...days, day])
    setSelectedDayId(day.id)
  }

  const removeDay = (dayId) => {
    if (!window.confirm('이 날의 일정을 모두 삭제할까요?')) return
    setDays(days.filter((d) => d.id !== dayId))
    setSelectedDayId(null)
  }

  const updateDay = (dayId, patch) =>
    setDays(days.map((d) => (d.id === dayId ? { ...d, ...patch } : d)))

  const updateItem = (dayId, itemId, patch) =>
    setDays(
      days.map((d) =>
        d.id !== dayId
          ? d
          : { ...d, items: d.items.map((i) => (i.id === itemId ? { ...i, ...patch } : i)) },
      ),
    )

  const removeItem = (dayId, itemId) =>
    setDays(days.map((d) => (d.id !== dayId ? d : { ...d, items: d.items.filter((i) => i.id !== itemId) })))

  // 관광지를 선택된 날에 담습니다. 날짜가 없으면 오늘 날짜로 새로 만듭니다.
  const addPlaceToDay = (place) => {
    const item = { id: newId(), placeId: place.id, cost: place.price }
    if (!activeDay) {
      const day = { id: newId(), date: toDateString(new Date()), items: [item] }
      setDays([day])
      setSelectedDayId(day.id)
      return
    }
    updateDay(activeDay.id, { items: [...activeDay.items, item] })
  }

  const newTrip = () => {
    addDay()
    go('trip')
  }

  // ---------- 화면 ----------
  let content
  if (page === 'home') {
    content = (
      <HomePage
        onNavigate={go}
        onRegion={(r) => openSearch({ region: r })}
        onNewTrip={newTrip}
        onSearch={(init) => openSearch(init)}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    )
  } else if (page === 'search') {
    content = (
      <SearchPage
        key={searchKey}
        initial={searchInit}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onAdd={addPlaceToDay}
      />
    )
  } else if (page === 'trip') {
    content = (
      <div className="page">
        <h2 className="page-title">내 여행</h2>
        <p className="page-sub">날짜를 고르고 담은 관광지의 예상 경비를 확인하세요.</p>
        <Planner
          days={days}
          activeDay={activeDay}
          placesById={placesById}
          onSelectDay={setSelectedDayId}
          onAddDay={addDay}
          onRemoveDay={removeDay}
          onUpdateDay={updateDay}
          onUpdateItem={updateItem}
          onRemoveItem={removeItem}
        />
      </div>
    )
  } else if (page === 'favorites') {
    const favPlaces = places.filter((p) => favorites.includes(p.id))
    content = (
      <div className="page">
        <h2 className="page-title">즐겨찾기</h2>
        <p className="page-sub">♡를 누른 관광지가 여기에 모여요.</p>
        {favPlaces.length === 0 ? (
          <p className="empty">아직 즐겨찾기한 곳이 없어요. 검색 화면에서 ♡를 눌러 보세요.</p>
        ) : (
          <div className="card-grid">
            {favPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} favorite onToggleFavorite={toggleFavorite} onAdd={addPlaceToDay} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    content = (
      <div className="page">
        <h2 className="page-title">설정</h2>
        <p className="page-sub">화면 테마와 저장된 데이터를 관리해요.</p>
        <div className="settings-box">
          <h4>화면 테마</h4>
          <div className="theme-row">
            {[
              ['light', '☀️ 밝게'],
              ['dark', '🌙 어둡게'],
              ['auto', '🖥️ 자동'],
            ].map(([key, label]) => (
              <button key={key} className={`theme-btn ${theme === key ? 'active' : ''}`} onClick={() => setTheme(key)}>
                {label}
              </button>
            ))}
          </div>
          <button
            className="btn danger wide"
            onClick={() => {
              if (window.confirm('일정과 즐겨찾기를 모두 지울까요?')) {
                setDays([])
                setFavorites([])
                setSelectedDayId(null)
              }
            }}
          >
            저장된 여행 데이터 모두 지우기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header page={page} onNavigate={go} onOpenDrawer={() => setDrawerOpen(true)} />
      <Drawer
        open={drawerOpen}
        theme={theme}
        onClose={() => setDrawerOpen(false)}
        onNavigate={go}
        onRegion={(r) => openSearch({ region: r })}
        onNewTrip={newTrip}
        onTheme={setTheme}
      />
      <main>{content}</main>
    </div>
  )
}
