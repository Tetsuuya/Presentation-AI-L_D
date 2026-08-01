import { handlers } from "@/server/auth";
import { type NextRequest } from "next/server";
import { NextResponse } from "next/server";

const SKIP_AUTH = process.env.SKIP_AUTH === "true";

export const GET = SKIP_AUTH
  ? async (req: NextRequest) => {
      const url = new URL(req.url);
      // NextAuth client fetches /api/auth/session to get the session
      if (url.pathname.endsWith("/session")) {
        return NextResponse.json({
          user: {
            id: "local-dev-user",
            name: "Dev User",
            email: "dev@localhost",
            image: null,
            hasAccess: true,
            role: "ADMIN",
            isAdmin: true,
          },
          expires: new Date(
            Date.now() + 365 * 24 * 60 * 60 * 1000,
          ).toISOString(),
        });
      }
      // Fall through to real NextAuth handlers for other auth endpoints
      return (handlers.GET as (req: NextRequest) => Promise<Response>)(req);
    }
  : handlers.GET;

export const POST = handlers.POST;
