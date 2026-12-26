import raw from "./packages-catalogue.json"
import { isRetired } from "./seo-policy"
import { southProducts, type CityOrigin } from "./south-holidays"
import { bySlug, pic } from "./destinations"
import { POOLS, photo } from "./images"

export const PACKAGE_REGIONS = [
  ["darjeeling", "Darjeeling & Sikkim"],
  ["meghalaya", "Meghalaya"],
  ["assam", "Assam"],
  ["tawang", "Tawang & Arunachal"],
  ["northeast", "Multi-state Northeast"],
] as const
export const packageCatalogue = raw.packages.filter(p => !isRetired("/packages/" + p.slug))
export type HolidayProduct = (typeof packageCatalogue)[number] & { origin?:CityOrigin; parentSlug?:string; originAdvice?:string }
export const allHolidayProducts:HolidayProduct[] = [...packageCatalogue,...southProducts]
export const departureCities = raw.cities
export const packageBySlug = (slug: string) => allHolidayProducts.find(p => p.slug === slug)
export const packagePath = (p: HolidayProduct) => "/packages/" + p.slug
export const packageShareKey = (p: HolidayProduct) => "pkg-" + p.slug

export function packagePhotos(p: HolidayProduct, width = 1600) {
  const dests = p.stops.map(s => bySlug(s.destination)).filter(d => d !== undefined)
  // Prefer the featured destination over a transport gateway.
  const ordered = [...dests].sort((a,b) => Number(["guwahati","tezpur"].includes(a.slug)) - Number(["guwahati","tezpur"].includes(b.slug)))
  const photos = [...new Set(ordered)].map(d => pic(d,width))
  const lead = ordered[0]
  if (lead) {
    for (const item of POOLS[lead.state]) {
      const src = photo(item.id,width)
      if (!photos.some(x => x.src === src)) photos.push({src,alt:item.alt})
      if (photos.length >= 3) break
    }
  }
  return photos.slice(0,3)
}

export function relatedPackages(p: HolidayProduct) {
  return (p.origin ? southProducts.filter(other => other.origin.city === p.origin!.city) : packageCatalogue).filter(other => other.slug !== p.slug && (p.origin || other.cluster === p.cluster))
    .sort((a,b) => Number(b.featured) - Number(a.featured)).slice(0,3)
}

export const officialGuidance: Record<string,[string,string][]> = {
  darjeeling: [["Darjeeling District visitor information","https://darjeeling.gov.in/places-of-interest/"],["Sikkim permit guidance","https://www.sikkimtourism.gov.in/pap"]],
  meghalaya: [["Meghalaya Tourism","https://www.meghalayatourism.in/"],["Living root bridge guidance","https://www.meghalayatourism.in/explore/destinations/by-interest/living-root-bridges/"]],
  assam: [["Assam Tourism safari information","https://assamtourism.gov.in/Safari-packages.php"],["Assam destinations","https://assamtourism.gov.in/Explore.php"]],
  tawang: [["Tawang district tourism","https://tawang.nic.in/tourism/"],["Arunachal e-ILP","https://www.eilp.arunachal.gov.in/"]],
  tripura: [["Tripura district official tourist packages","https://westtripura.nic.in/tourist-packages/"],["Tripura Tourism","https://tripuratourism.gov.in/"]],
  northeast: [["Assam Tourism","https://assamtourism.gov.in/Explore.php"],["Meghalaya Tourism","https://www.meghalayatourism.in/"],["Tawang district guidance","https://tawang.nic.in/tourism/"],["Sikkim permits","https://www.sikkimtourism.gov.in/pap"]],
}
