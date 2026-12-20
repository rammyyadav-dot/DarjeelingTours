"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { MotionConfig } from "framer-motion"
import type { State } from "@/lib/types"
import type { Currency, Style } from "@/lib/home-data"

export type Search = { regions: State[]; month: number | null; adults: number; kids: number; style: Style | "" }
export type Tab = "packages" | "circuits" | "stays" | "experiences"

type Ctx = {
  currency: Currency; setCurrency: (c: Currency) => void
  wishlist: string[]; toggleWish: (id: string) => void
  circuit: State[]; toggleCircuit: (s: State) => boolean; setCircuit: (s: State[]) => void
  search: Search; setSearch: (s: Search) => void
  applied: Search | null; apply: (s: Search | null) => void
  quiz: boolean; openQuiz: (o: boolean) => void
}

const Store = createContext<Ctx | null>(null)
export const useStore = () => { const c = useContext(Store); if (!c) throw new Error("StoreProvider missing"); return c }

const MAX_CIRCUIT = 3
const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCur] = useState<Currency>("INR")
  const [wishlist, setWish] = useState<string[]>([])
  const [circuit, setCircuitState] = useState<State[]>(["West Bengal", "Sikkim"])
  const [search, setSearch] = useState<Search>({ regions: [], month: null, adults: 2, kids: 0, style: "" })
  const [applied, apply] = useState<Search | null>(null)
  const [quiz, openQuiz] = useState(false)

  useEffect(() => {
    setCur(read<Currency>("dt-currency", "INR")); setWish(read<string[]>("dt-wishlist", []))
  }, [])
  const setCurrency = useCallback((c: Currency) => { setCur(c); write("dt-currency", c) }, [])
  const toggleWish = useCallback((id: string) => setWish(w => {
    const n = w.includes(id) ? w.filter(x => x !== id) : [...w, id]; write("dt-wishlist", n); return n
  }), [])
  const setCircuit = useCallback((s: State[]) => setCircuitState(s.slice(0, MAX_CIRCUIT)), [])
  const toggleCircuit = useCallback((s: State) => {
    if (!circuit.includes(s) && circuit.length >= MAX_CIRCUIT) return false
    setCircuitState(circuit.includes(s) ? circuit.filter(x => x !== s) : [...circuit, s])
    return true
  }, [circuit])

  const value = useMemo(() => ({ currency, setCurrency, wishlist, toggleWish, circuit, toggleCircuit, setCircuit, search, setSearch, applied, apply, quiz, openQuiz }),
    [currency, setCurrency, wishlist, toggleWish, circuit, toggleCircuit, setCircuit, search, applied, quiz])
  return <Store.Provider value={value}><MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.5 }}>{children}</MotionConfig></Store.Provider>
}
