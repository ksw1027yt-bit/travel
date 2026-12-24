// 로고 2번(나침반) 아이콘. 보라색 바탕에서도 보이도록 노란 링과 흰·노란 바늘을 씁니다.
export default function LogoMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-mark">
      <circle cx="32" cy="32" r="29" fill="none" stroke="#facc15" strokeWidth="3" />
      <path d="M32 12 L37 32 L32 29 L27 32 Z" fill="#ffffff" />
      <path d="M32 52 L27 32 L32 35 L37 32 Z" fill="#facc15" />
      <circle cx="32" cy="32" r="2.5" fill="#ffffff" />
    </svg>
  )
}
