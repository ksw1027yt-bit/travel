import { useEffect, useState } from 'react'

// useState와 같은 모양이지만, 값이 바뀔 때마다 LocalStorage에 자동 저장됩니다.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 저장 공간이 꽉 찼거나 막혀 있으면 조용히 넘어갑니다.
    }
  }, [key, value])

  return [value, setValue]
}
