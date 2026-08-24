import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { auth } from "@/server/auth";
import { createChannelLinkOAuthClient, YOUTUBE_UPLOAD_SCOPES } from "@/server/youtube/client";

const STATE_COOKIE = "channel_link_state";
const LOCALE_COOKIE = "channel_link_locale";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const locale = new URL(request.url).searchParams.get("locale") ?? "fa";
  const state = randomBytes(24).toString("hex");

  const client = createChannelLinkOAuthClient();
  const authUrl = client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: YOUTUBE_UPLOAD_SCOPES,
    state,
  });

  const response = NextResponse.redirect(authUrl);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });
  response.cookies.set(LOCALE_COOKIE, locale, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });

  return response;
}
