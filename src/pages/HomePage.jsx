import { places, regions, regionIcons } from '../data/places.js'

// 홈 화면: 검색 히어로, 새 여행 카드, 지역 아이콘, 지역별 추천 관광지
export default function HomePage({ onNavigate, onRegion, onNewTrip, onSearch, favorites, onToggleFavorite }) {
  const recommended = regions.map((r) => places.find((p) => p.region === r)).filter(Boolean)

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

      <div className="reco-row">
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
    </div>
  )
}
