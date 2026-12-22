import { notFound } from "next/navigation"
import { sectionMetadata } from "@/lib/metadata"
import { SEO_PAGES } from "@/lib/seo-pages-data"
import IntentPageView from "../intent-page"

export const dynamicParams = false
export const generateStaticParams = () => SEO_PAGES.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return sectionMetadata((await params).slug)
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = SEO_PAGES.find(p => p.slug === slug)
  if (!page) notFound()
  return <IntentPageView page={page}/>
}
