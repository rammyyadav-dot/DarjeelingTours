import Planner from "./planner"

export const metadata = { title: "Plan a trip | Darjeeling Tours" }

export default function Contact() {
  return <main id="content" className="inner" data-reveal>
    <div className="label">Trip enquiry</div>
    <h1>Plan a trip</h1>
    <p>Choose a highlight and add your travel details. Copy the enquiry to share with a tour operator. Nothing is sent or booked here.</p>
    <Planner/>
  </main>
}
