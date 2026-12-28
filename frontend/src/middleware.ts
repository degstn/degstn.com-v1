import { NextResponse, type NextRequest } from 'next/server'

// /ghorman is a page that answers "404 Not Found". The page draws itself the
// usual way (app/ghorman/page.tsx explains why it isn't a notFound() call);
// all this does is change the status it is sent with.
export function middleware(request: NextRequest) {
  return NextResponse.rewrite(request.nextUrl, { status: 404 })
}

// Runs for that one address and nothing else.
export const config = {
  matcher: '/ghorman',
}
