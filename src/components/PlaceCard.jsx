import { formatWon, formatHours } from '../utils.js'

// 관광지 카드 한 장. 사진 주소(image)가 있으면 사진을, 없으면 색 배경과 이모지를 보여 줍니다.
export default function PlaceCard({ place, favorite, onToggleFavorite, onAdd }) {
  return (
    <article className="card">
      <div
        className="card-image"
        style={{ background: place.image ? `url(${place.image}) center/cover` : place.color }}
      >
        <span className="card-region">{place.region}</span>
        <button
          className={`fav-btn ${favorite ? 'on' : ''}`}
          onClick={() => onToggleFavorite(place.id)}
          aria-label={favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          {favorite ? '♥' : '♡'}
        </button>
        {!place.image && (
          <span className="card-emoji" aria-hidden="true">
            {place.emoji}
          </span>
        )}
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3>{place.name}</h3>
          <span className="tag">{place.category}</span>
        </div>
        <p className="desc">{place.description}</p>
        <div className="hashtags">
          {place.tags.map((t) => (
            <span key={t}>#{t}</span>
          ))}
        </div>
        <div className="meta">
          <span>🎫 {formatWon(place.price)}</span>
          <span>🕒 {formatHours(place.hours)}</span>
        </div>
        <button className="btn primary wide" onClick={() => onAdd(place)}>
          + 일정에 추가
        </button>
      </div>
    </article>
  )
}
