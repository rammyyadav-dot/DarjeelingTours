import { sectionMetadata } from "@/lib/metadata"
import Hero from "./home/hero"
import Trust from "./home/trust"
import Regions from "./home/regions"
import Packages from "./home/packages"
import Circuit from "./home/circuit"
import Experiences from "./home/experiences"
import Banner from "./home/banner"

export const metadata = sectionMetadata("home")

export default function Home() {
  return <main id="content" className="home2">
    <Hero/>
    <Trust/>
    <Regions/>
    <Packages/>
    <Circuit/>
    <Experiences/>
    <Banner/>
  </main>
}
