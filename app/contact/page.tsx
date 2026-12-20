"use client"
import { useState } from "react"
import { Button } from "@base-ui/react/button"

export default function Contact() {
  const [status, setStatus] = useState("")
  return <main className="inner"><div className="label">Trip enquiry</div>
    <h1>Plan a trip</h1>
    <p>Edit this message and share it with your preferred tour operator. This page does not send messages or book trips.</p>
    <label htmlFor="message">Your message</label>
    <textarea id="message" rows={5} onChange={() => setStatus("")} defaultValue="Hello, I’m planning a trip to Darjeeling for [group size] on [dates]. Could you suggest an itinerary and quote including [experiences]?" />
    <Button className="pill" onClick={async () => {
      const field = document.querySelector("textarea")!
      try {
        await navigator.clipboard.writeText(field.value)
        setStatus("Message copied")
      } catch {
        field.select()
        setStatus("Use your device’s Copy command to copy the selected text.")
      }
    }}>Copy enquiry</Button>
    <p role="status">{status}</p>
  </main>
}
