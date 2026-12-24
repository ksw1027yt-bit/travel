import { formatWon } from '../utils.js'

export default function Planner({
  days,
  activeDay,
  placesById,
  onSelectDay,
  onAddDay,
  onRemoveDay,
  onUpdateDay,
  onUpdateItem,
  onRemoveItem,
}) {
  const sumCost = (items) => items.reduce((sum, item) => sum + item.cost, 0)
  const totalCost = days.reduce((sum, day) => sum + sumCost(day.items), 0)

  return (
    <div className="planner">
      <div className="planner-header">
        <h2>내 여행 일정</h2>
        <button className="btn primary" onClick={onAddDay}>
          + 날짜 추가
        </button>
      </div>

      {days.length === 0 ? (
        <p className="empty">
          아직 일정이 없어요. 관광지 카드의 "일정에 추가"를 누르거나 "+ 날짜 추가"를 눌러 보세요.
        </p>
      ) : (
        <>
          <div className="day-tabs">
            {days.map((day, index) => (
              <button
                key={day.id}
                className={`day-tab ${day.id === activeDay?.id ? 'active' : ''}`}
                onClick={() => onSelectDay(day.id)}
              >
                {index + 1}일차
              </button>
            ))}
          </div>

          {activeDay && (
            <div className="day-panel">
              <div className="day-toolbar">
                <input
                  type="date"
                  value={activeDay.date}
                  onChange={(e) => onUpdateDay(activeDay.id, { date: e.target.value })}
                  aria-label="날짜 선택"
                />
                <button className="btn danger" onClick={() => onRemoveDay(activeDay.id)}>
                  이 날 삭제
                </button>
              </div>

              {activeDay.items.length === 0 ? (
                <p className="empty">왼쪽에서 관광지를 골라 이 날 일정에 추가해 보세요.</p>
              ) : (
                <ul className="item-list">
                  {activeDay.items.map((item) => {
                    const place = placesById[item.placeId]
                    return (
                      <li key={item.id} className="item">
                        <span className="item-emoji" aria-hidden="true">
                          {place?.emoji}
                        </span>
                        <span className="item-name">{place?.name ?? '알 수 없는 장소'}</span>
                        <label className="item-cost">
                          <input
                            type="number"
                            min="0"
                            step="1000"
                            value={item.cost}
                            onChange={(e) =>
                              onUpdateItem(activeDay.id, item.id, {
                                cost: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            aria-label="예상 경비"
                          />
                          원
                        </label>
                        <button
                          className="btn icon"
                          onClick={() => onRemoveItem(activeDay.id, item.id)}
                          aria-label="일정에서 빼기"
                        >
                          ✕
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}

              <p className="subtotal">
                이 날 경비 <strong>{formatWon(sumCost(activeDay.items))}</strong>
              </p>
            </div>
          )}
        </>
      )}

      <div className="total">
        전체 예상 경비 <strong>{formatWon(totalCost)}</strong>
      </div>
    </div>
  )
}
