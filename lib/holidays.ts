import routes from "./holidays.json"
import { isRetired } from "./seo-policy"

const origins: Record<string, [string, string]> = {
  Delhi: ["DEL", "Check the departure terminal at Delhi airport before arranging a pickup. An early flight gives you more daylight for the road transfer."],
  Kolkata: ["CCU", "Compare a flight from Kolkata with an overnight train. For rail travel, confirm whether you leave from Howrah, Sealdah or another terminal."],
  Mumbai: ["BOM", "Check the terminal on each Mumbai ticket. If connecting en route, allow time to collect bags and check them in again on separate bookings."],
  Bangalore: ["BLR", "Check both direct and connecting options from Bengaluru. Factor in the early drive to Kempegowda airport before choosing a dawn departure."],
  Hyderabad: ["HYD", "Compare through fares from Hyderabad with separate tickets. Ask for a protected connection if a delay would cost you the last hill transfer."],
  Patna: ["PAT", "Check rail options from Patna Junction as well as flights. Share the exact train number and arrival station before agreeing a pickup."],
  Chennai: ["MAA", "Compare a through ticket from Chennai with a connection via Kolkata. Keep your first hotel flexible if the second flight arrives late."],
  Ahmedabad: ["AMD", "Compare connections through Delhi and Kolkata from Ahmedabad by final arrival time. A shorter layover can still mean a later road start."],
  Pune: ["PNQ", "Price the journey from Pune first. If considering a Mumbai departure, include the intercity drive and a possible airport hotel."],
  Lucknow: ["LKO", "Compare flights from Lucknow with trains towards New Jalpaiguri. Verify the boarding station and any change of train before booking."],
  Bhubaneswar: ["BBI", "Compare a rail journey from Bhubaneswar with flights via Kolkata. Count overnight travel separately from time in the hills."],
}
export const holidays = routes.flatMap(route => route.variants.map(({city, highlight, tip}) => {
  const [airport, departure] = origins[city]
  const gateway = route.gateway
  const arrival = gateway === "Bagdogra" ? "Bagdogra (IXB) or New Jalpaiguri station (NJP)" : "Guwahati airport (GAU) or Guwahati station"
  const itinerary = [...route.days]
  itinerary.splice(route.insert, 0, highlight + ". " + tip)
  itinerary.push("Return to " + gateway + " for your onward journey. If the departure is early, move the last night closer to the terminal.")
  const days = itinerary.length
  const keyword = route.name + " tour package from " + city
  const slug = keyword.toLowerCase().replaceAll(" ", "-")
  const title = keyword + " | " + days + " days"
  const description = "Plan a " + days + "-day " + route.name + " trip from " + city + " via " + gateway + ". " + highlight + "."
  return { city, airport, departure, gateway, arrival, itinerary, days, keyword, slug, title, description,
    path: "/holidays/" + slug, name: route.name, places: route.places, highlight }
})).filter(h => !isRetired(h.path))
export const cities = [...new Set(holidays.map(h => h.city))].sort()
export const holiday = (slug: string) => holidays.find(h => h.slug === slug)
