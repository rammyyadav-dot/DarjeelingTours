"use client"

import { useState, useEffect } from "react"
import { wa } from "@/lib/whatsapp"

export default function Quote({ topic }: { topic: string }) {
  const [date, setDate] = useState("")
  const [today, setToday] = useState("")
  const [group, setGroup] = useState("2")
  useEffect(() => {
    setToday(new Date().toLocaleDateString("sv-SE", {timeZone:"Asia/Kolkata"}))
  }, [])
  const message = [
    "Please quote the " + topic + ".",
    "Preferred arrival: " + (date || "Flexible"),
    "Group size: " + group,
    "Please itemise stays, transport, meals, tickets and permits.",
  ].join("\n")
  return <form className="tripquote" onSubmit={event => {
    event.preventDefault()
    window.location.assign(wa(message))
  }}>
    <label>Arrival date (optional)
      <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)}/>
    </label>
    <label>Travellers
      <input type="number" min="1" step="1" required value={group} onChange={e => setGroup(e.target.value)}/>
    </label>
    <button type="submit" className="pill">Continue to WhatsApp ↗</button>
    <small>Review your message in WhatsApp before sending. No booking is made here.</small>
  </form>
}
