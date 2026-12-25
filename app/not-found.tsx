import { ArrowUpRight } from "lucide-react"

// Static export serves this as the real HTTP 404 via Cloudflare's
// not_found_handling: "404-page". Never redirect unknown URLs to the homepage.
export default function NotFound() {
  return <main id="content">
    <section className="pagehead">
      <div className="label">Page not found · 404</div>
      <h1>Let’s find your next journey</h1>
      <p>The page may have moved, or the address may be incomplete. Explore our current itineraries and planning guides, or ask our team for help finding the trip you had in mind.</p>
      <p><a className="pill" href="/packages">Browse holiday packages <ArrowUpRight size={17}/></a></p>
    </section>
    <div className="gindex">
      <section>
        <h2>Start with a destination or departure city</h2>
        <ul className="glinks">
          <li><a href="/destinations">Explore destinations<small>Darjeeling, Sikkim and Northeast India</small></a></li>
          <li><a href="/holidays">Holidays by departure city<small>Find a route from your home city</small></a></li>
          <li><a href="/packages/south-india">South India holiday packages<small>100 curated itineraries</small></a></li>
          <li><a href="/guides">Travel guides<small>Seasons, permits and routes</small></a></li>
          <li><a href="/contact">Contact our trip planners<small>Ask us to find the right itinerary</small></a></li>
        </ul>
      </section>
    </div>
  </main>
}
