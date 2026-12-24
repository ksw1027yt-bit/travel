// 숫자를 "3,000원" 형식으로 바꿔 줍니다. 0이면 "무료"로 보여 줍니다.
export const formatWon = (amount) =>
  Number(amount) === 0 ? '무료' : `${Number(amount).toLocaleString('ko-KR')}원`

// 시간(예: 1.5)을 "약 1.5시간" 형식으로 바꿔 줍니다.
export const formatHours = (hours) => `약 ${hours}시간`
