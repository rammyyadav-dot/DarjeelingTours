"use client"

import { useEffect, useRef, useState } from "react"
import { Copy } from "lucide-react"

const choices = ["Toy Train", "Tea gardens", "Himalayan sunrise"]

type Opt = { slug: string; name: string; state: string; days: number }

export default function Planner({ options, states }: { options: Opt[]; states: string[] }) {
  const [destination, setDestination] = useState("")
  const [experience, setExperience] = useState("")
  const [topic, setTopic] = useState("")
  const [dates, setDates] = useState("")
  const [group, setGroup] = useState("2")
  const [status, setStatus] = useState("")
  const preview = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const choice = p.get("experience")
    if (choice && choices.includes(choice)) setExperience(choice)
    const t = (p.get("topic") || "").replace(/[^\p{L}\p{N}&,'’ .-]/gu, "").trim().slice(0, 90)
    if (t) setTopic(t)
    const dest = p.get("destination")
    if (dest && options.some(o => o.slug === dest)) setDestination(dest)
  }, [options])

  const picked = options.find(o => o.slug === destination)

  const message = [
    picked ? `Hello, I’m planning a trip to ${picked.name}, ${picked.state}.` : "Hello, I’m planning a trip to Northeast India.",
    picked && `Suggested length: ${picked.days} ${picked.days === 1 ? "day" : "days"}`,
    dates.trim() && "Travel dates: " + dates.trim(),
    group && "Group size: " + group,
    experience && "Interested in: " + experience,
    topic && "Regarding: " + topic,
    "Could you suggest an itinerary and quote?"
  ].filter(Boolean).join("\n")

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setStatus("Message copied")
    } catch {
      preview.current?.focus()
      preview.current?.select()
      setStatus("Use your device’s Copy command to copy the selected text.")
    }
  }

  return <form onChange={() => setStatus("")} onSubmit={event => {
    event.preventDefault()
    copy()
  }}>
    <label>Destination
      <select value={destination} onChange={e => setDestination(e.target.value)}>
        <option value="">Open to ideas</option>
        {states.map(st => <optgroup key={st} label={st}>
          {options.filter(o => o.state === st).map(o => <option key={o.slug} value={o.slug}>{o.name}</option>)}
        </optgroup>)}
      </select>
    </label>
    <div className="grid gap-4 sm:grid-cols-3">
      <label>Experience
        <select value={experience} onChange={e => setExperience(e.target.value)}>
          <option value="">Open to ideas</option>
          {choices.map(choice => <option key={choice}>{choice}</option>)}
        </select>
      </label>
      <label>Travel dates
        <input placeholder="e.g. 5–8 May" value={dates} onChange={e => setDates(e.target.value)}/>
      </label>
      <label>Travellers
        <input type="number" min="1" required value={group} onChange={e => setGroup(e.target.value)}/>
      </label>
    </div>
    <label>Your enquiry
      <textarea ref={preview} readOnly rows={6} value={message}/>
    </label>
    <button className="pill" type="submit"><Copy size={17}/>Copy enquiry</button>
    <p role="status">{status}</p>
  </form>
}
