import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase();
  const { pathname } = request.nextUrl;

  // Jika diakses melalui domain khusus launchingbutadi.vercel.app pada root "/",
  // otomatis arahkan secara transparan (rewrite) ke halaman seremonial /launching
  if (
    (host === "launchingbutadi.vercel.app" ||
      host === "www.launchingbutadi.vercel.app") &&
    pathname === "/"
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/launching";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
