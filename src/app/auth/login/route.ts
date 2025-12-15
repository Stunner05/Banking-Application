import { NextRequest, NextResponse } from "next/server";
import { users } from "@/lib/appwrite/server";
import { captureError } from "@/lib/sentry/capture";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const session = await users.createEmailSession(email, password);
    return NextResponse.json(session);
  } catch (err) {
    captureError(err, "login");
    return NextResponse.json({ error: "Login failed" }, { status: 401 });
  }
}
