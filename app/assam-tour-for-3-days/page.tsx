import { sectionMetadata } from "@/lib/metadata"
import { INTENT_PAGES } from "@/lib/intent-pages"
import IntentPageView from "../intent-page"

export const metadata = sectionMetadata("assam-tour-for-3-days")

export default function Page() {
  return <IntentPageView page={INTENT_PAGES.find(p => p.slug === "assam-tour-for-3-days")!}/>
}
