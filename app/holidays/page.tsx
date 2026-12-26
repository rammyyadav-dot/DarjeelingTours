import { HimalayanLinks } from "@/app/himalaya"
import TripHeader from "../trip-header"
import Catalog from "./catalog"
import { bySlug, pic } from "@/lib/destinations"
import { holidays } from "@/lib/holidays"
import { sectionMetadata } from "@/lib/metadata"

export const metadata = sectionMetadata("holidays")

export default function Holidays() {
  return <main id="content">
    <TripHeader/>
    <HimalayanLinks/>
    <div className="hub-foot"><a className="link" href="/packages">Explore 100 tailor-made itineraries from 100 Indian cities →</a> · <a className="link" href="/packages/south-india">100 South India departure packages →</a></div>
    <Catalog trips={holidays.map(({ city, name, days, path, highlight, places }) => ({
      city, name, days, path, highlight, image: pic(bySlug(places[0])!, 640).src,
    }))}/>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/holidays/meghalaya-tour-package-from-delhi">Delhi to the Khasi Hills</a></li>
    </ul></section>
  </main>
}
