import { NextResponse } from "next/server"
import { appStoreUrl } from "@/lib/subscription"

export function GET() {
  return NextResponse.redirect(appStoreUrl, 302)
}
