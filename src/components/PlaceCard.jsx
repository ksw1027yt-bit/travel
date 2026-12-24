import { formatWon } from '../utils.js'

export default function PlaceCard({ place, onAdd }) {
  return (
    <article className="card">
      <div className="card-image" style={{ background: place.color }}>
        <span aria-hidden="true">{place.emoji}</span>
      </div>
      <div className="card-body">
        <span className="badge">{place.category}</span>
        <h3>{place.name}</h3>
        <p className="region">📍 {place.region}</p>
        <p className="desc">{place.description}</p>
        <div className="card-footer">
          <span className="price">예상 {formatWon(place.price)}</span>
          <button className="btn primary" onClick={() => onAdd(place)}>
            일정에 추가
          </button>
        </div>
      </div>
    </article>
  )
}
