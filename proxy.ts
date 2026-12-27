import { NextResponse, type NextRequest } from "next/server"
import { pageLocale, type PagePath } from "./lib/site"

// Root layouts do not receive searchParams. Forward only the resolved language
// so the initial document and its content agree, including on legacy links.
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const headers = new Headers(request.headers)
  headers.set("x-site-language", pageLocale(pathname as PagePath, searchParams.get("lang")))
  return NextResponse.next({ request: { headers } })
}

export const config = { matcher: ["/", "/pricing", "/privacy", "/terms", "/refund"] }
