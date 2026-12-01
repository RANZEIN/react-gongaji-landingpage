import { useCallback, useEffect, useState } from "react"
import { THEME_STORAGE_KEY } from "@/infrastructure/config/gongajiConfig"

export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === "dark"
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light")
    } catch {
      // ignore storage restrictions
    }
  }, [dark])

  const toggleDark = useCallback(() => setDark((prev) => !prev), [])

  return { dark, setDark, toggleDark }
}

