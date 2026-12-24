// 숫자를 "3,000원" 형식으로 바꿔 줍니다.
export const formatWon = (amount) => `${Number(amount).toLocaleString('ko-KR')}원`
