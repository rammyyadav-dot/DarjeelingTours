// Pages retired (301, see public/_redirects) or kept out of search results. Edit seo-policy.json.
import policy from "./seo-policy.json"

const retired: Record<string, string> = policy.redirects
const noindex = new Set<string>(policy.noindex)

export const isRetired = (path: string) => path in retired
export const isNoindex = (path: string) => noindex.has(path)
/** Where a link to this path should point. */
export const livePath = (path: string) => retired[path] ?? path
