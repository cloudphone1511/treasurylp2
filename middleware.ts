import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const adminRoles = ["ADMIN", "TREASURY_HEAD"];

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    if (path.startsWith("/admin")) {
      if (!token || !adminRoles.includes(token.role as string)) {
        return NextResponse.redirect(new URL("/admin/login", req.url));
      }
    }

    if (path.startsWith("/api/admin")) {
      if (!token || token.role !== "ADMIN") {
        return new NextResponse(JSON.stringify({ error: "Forbidden" }), {
          status: 403,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
