import { sectionMetadata } from "@/lib/metadata"
import { INTENT_PAGES } from "@/lib/intent-pages"
import IntentPageView from "../intent-page"

export const metadata = sectionMetadata("darjeeling-tour-package-4-nights-5-days")

export default function Page() {
  return <IntentPageView page={INTENT_PAGES.find(p => p.slug === "darjeeling-tour-package-4-nights-5-days")!}/>
}
