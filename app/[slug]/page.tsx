import { notFound } from "next/navigation"
import { sectionMetadata } from "@/lib/metadata"
import { LIVE_SEO_PAGES } from "@/lib/intent-pages"
import IntentPageView from "../intent-page"

export const dynamicParams = false
export const generateStaticParams = () => LIVE_SEO_PAGES.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return sectionMetadata((await params).slug)
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = LIVE_SEO_PAGES.find(p => p.slug === slug)
  if (!page) notFound()
  return <IntentPageView page={page}/>
}
