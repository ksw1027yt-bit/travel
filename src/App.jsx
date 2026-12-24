import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { places, categories } from './data/places.js'
import PlaceCard from './components/PlaceCard.jsx'
import Planner from './components/Planner.jsx'

const STORAGE_KEY = 'travel-planner-days'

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
  // days 구조: [{ id, date, items: [{ id, placeId, cost }] }]
  const [days, setDays] = useLocalStorage(STORAGE_KEY, [])
  const [selectedDayId, setSelectedDayId] = useState(null)
  const [category, setCategory] = useState('전체')

  const activeDay = days.find((d) => d.id === selectedDayId) ?? days[0] ?? null
  const shownPlaces = category === '전체' ? places : places.filter((p) => p.category === category)

  const makeDay = (date) => ({ id: newId(), date, items: [] })

  const addDay = () => {
    const last = days[days.length - 1]
    const day = makeDay(last ? nextDate(last.date) : toDateString(new Date()))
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
    setDays(
      days.map((d) =>
        d.id !== dayId ? d : { ...d, items: d.items.filter((i) => i.id !== itemId) },
      ),
    )

  // 관광지를 현재 선택된 날에 추가합니다. 날짜가 없으면 오늘 날짜로 새로 만듭니다.
  const addPlaceToDay = (place) => {
    const item = { id: newId(), placeId: place.id, cost: place.price }

    if (!activeDay) {
      const day = { ...makeDay(toDateString(new Date())), items: [item] }
      setDays([day])
      setSelectedDayId(day.id)
      return
    }

    updateDay(activeDay.id, { items: [...activeDay.items, item] })
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>✈️ 나의 여행 플래너</h1>
        <p>관광지를 골라 날짜별 일정과 예상 경비를 짜 보세요.</p>
      </header>

      <main className="layout">
        <section>
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${c === category ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="card-grid">
            {shownPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} onAdd={addPlaceToDay} />
            ))}
          </div>
        </section>

        <aside>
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
        </aside>
      </main>
    </div>
  )
}
