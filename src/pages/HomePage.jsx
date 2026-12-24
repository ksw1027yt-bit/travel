import { useRef, useState } from 'react'
import { places, regions, regionIcons } from '../data/places.js'

// 홈 화면: 검색 히어로, 새 여행 카드, 지역 아이콘, 지역별 추천 관광지
export default function HomePage({ onNavigate, onRegion, onNewTrip, onSearch, favorites, onToggleFavorite }) {
  const recommended = regions.map((r) => places.find((p) => p.region === r)).filter(Boolean)

  // 추천 카드 줄: 마우스로 드래그해서 넘기기 (터치는 기기 기본 스와이프를 씁니다)
  const rowRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })
  const [dragging, setDragging] = useState(false)

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { active: true, startX: e.clientX, startLeft: rowRef.current.scrollLeft, moved: false }
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      setDragging(true)
    }
    if (d.moved) rowRef.current.scrollLeft = d.startLeft - dx
  }

  const endDrag = () => {
    drag.current.active = false
    setDragging(false)
  }

  // 드래그를 끝낸 뒤에는 카드 클릭이 실행되지 않도록 막습니다.
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.stopPropagation()
      e.preventDefault()
      drag.current.moved = false
    }
  }

  // 화살표 버튼: 카드 한 장 너비(280px + 간격 16px)만큼 이동
  const scrollRow = (dir) => rowRef.current?.scrollBy({ left: dir * 296, behavior: 'smooth' })

  return (
    <div className="page">
      <section className="hero">
        <h2>어디로 떠나볼까요?</h2>
        <div className="hero-selects">
          <select className="pill-select" defaultValue="" onChange={(e) => e.target.value && onRegion(e.target.value)}>
            <option value="">지역 선택</option>
            {regions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select className="pill-select" defaultValue="전체" onChange={(e) => onSearch({ category: e.target.value })}>
            <option value="전체">전체</option>
            <option value="역사">역사</option>
            <option value="자연">자연</option>
            <option value="도시">도시</option>
            <option value="문화">문화</option>
            <option value="체험">체험</option>
          </select>
        </div>
        <label className="hero-search">
          <input
            type="text"
            placeholder="관광지, 지역, 태그를 검색하세요"
            onKeyDown={(e) => e.key === 'Enter' && onSearch({ query: e.target.value })}
          />
          <span aria-hidden="true">🔍</span>
        </label>
      </section>

      <button className="new-trip-card" onClick={onNewTrip}>
        <div>
          <small>아직 계획한 여행이 없어요</small>
          <strong>새 여행 만들기</strong>
          <small>날짜를 정하고 관광지를 담아보세요</small>
        </div>
        <span className="plus-circle" aria-hidden="true">+</span>
      </button>

      <div className="region-icons">
        {regions.map((r) => (
          <button key={r} className="region-icon" onClick={() => onRegion(r)}>
            <span aria-hidden="true">{regionIcons[r]}</span>
            {r}
          </button>
        ))}
        <button className="region-icon" onClick={() => onNavigate('favorites')}>
          <span aria-hidden="true">♡</span>즐겨찾기
        </button>
        <button className="region-icon" onClick={() => onNavigate('search')}>
          <span aria-hidden="true">▦</span>전체 보기
        </button>
      </div>

      <div className="section-head">
        <h3>지역별 추천 관광지</h3>
        <button className="link-btn" onClick={() => onNavigate('search')}>더보기 ›</button>
      </div>

      <div className="reco-wrap">
        <button className="reco-arrow left" onClick={() => scrollRow(-1)} aria-label="이전 관광지">‹</button>
        <div
          className={`reco-row ${dragging ? 'dragging' : ''}`}
          ref={rowRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
        >
        {recommended.map((p) => (
          <button key={p.id} className="reco-card" style={{ background: p.image ? `url(${p.image}) center/cover` : p.color }} onClick={() => onRegion(p.region)}>
            <span className="reco-region">{p.region}</span>
            <span className="reco-emoji" aria-hidden="true">{p.emoji}</span>
            <div className="reco-text">
              <strong>{p.name}</strong>
              <small>{p.description}</small>
              <em>📍 {p.region} 관광지 보기</em>
            </div>
          </button>
        ))}
        </div>
        <button className="reco-arrow right" onClick={() => scrollRow(1)} aria-label="다음 관광지">›</button>
      </div>
    </div>
  )
}
