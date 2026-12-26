import { metadata as pageMetadata, sections } from "@/lib/metadata"
import { KAILASH_INDIA_HUB } from "@/lib/kailash-holidays"
import KailashHub from "../kailash-hub"
const meta=sections["kailash-from-india"]
export const metadata=pageMetadata(KAILASH_INDIA_HUB,"kailash-from-india",meta.title,meta.description,meta.tags,meta.heading)
export default function Page(){return <KailashHub india/>}
