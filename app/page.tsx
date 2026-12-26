import { HimalayanLinks } from "@/app/himalaya"
import { sectionMetadata } from "@/lib/metadata"
import Hero from "./home/hero"
import Regions from "./home/regions"
import Packages from "./home/packages"
import Circuit from "./home/circuit"
import Experiences from "./home/experiences"
import Banner from "./home/banner"

export const metadata = sectionMetadata("home")

export default function Home() {
  return <main id="content" className="home2">
    <Hero/>
    <Regions/>
    <HimalayanLinks/>
    <Packages/>
    <Circuit/>
    <Experiences/>
    <section className="hub trip-planning" aria-labelledby="planning-title">
      <div className="sec-head">
        <div className="label">Trip planning</div>
        <h2 id="planning-title">How many days do you have?</h2>
      </div>
      <p>For a short stay, <a href="/best-darjeeling-tour-package">compare Darjeeling itineraries</a> and leave time for the drive from Bagdogra or New Jalpaiguri. With a week, consider a <a href="/darjeeling-sikkim-tour-packages">Darjeeling and Sikkim trip</a> with a separate day for the transfer to Gangtok.</p>
      <p>Check the <a href="/guides">travel guides</a> before you choose dates, then <a href="/packages">browse tour packages</a> to see which routes fit your schedule.</p>
    </section>
    <Banner/>
  </main>
}
