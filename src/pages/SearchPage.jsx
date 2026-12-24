import { useState } from 'react'
import { places, regions, categories } from '../data/places.js'
import PlaceCard from '../components/PlaceCard.jsx'

// 검색 화면: 검색어 + 지역 칩 + 카테고리 칩으로 관광지를 걸러서 보여 줍니다.
export default function SearchPage({ initial, favorites, onToggleFavorite, onAdd }) {
  const [query, setQuery] = useState(initial?.query ?? '')
  const [region, setRegion] = useState(initial?.region ?? '전체')
  const [category, setCategory] = useState(initial?.category ?? '전체')

  const q = query.trim()
  const shown = places.filter((p) => {
    if (region !== '전체' && p.region !== region) return false
    if (category !== '전체' && p.category !== category) return false
    if (!q) return true
    return [p.name, p.region, p.category, ...p.tags].some((t) => t.includes(q))
  })

  return (
    <div className="page">
      <h2 className="page-title">관광지 검색</h2>
      <p className="page-sub">마음에 드는 곳을 날짜별 일정에 담아보세요.</p>

      <label className="search-box">
        <span aria-hidden="true">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="지역, 관광지, 태그 검색 (예: 부산, 야경, 한옥)"
        />
      </label>

      <div className="chip-row">
        {['전체', ...regions].map((r) => (
          <button key={r} className={`chip ${region === r ? 'active' : ''}`} onClick={() => setRegion(r)}>
            {r}
          </button>
        ))}
      </div>
      <div className="chip-row">
        {categories.map((c) => (
          <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <p className="count">관광지 {shown.length}곳</p>

      <div className="card-grid">
        {shown.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            favorite={favorites.includes(place.id)}
            onToggleFavorite={onToggleFavorite}
            onAdd={onAdd}
          />
        ))}
      </div>
      {shown.length === 0 && <p className="empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</p>}
    </div>
  )
}
