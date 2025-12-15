import { NextRequest, NextResponse } from "next/server";
import { users } from "@/lib/appwrite/server";
import { captureError } from "@/lib/sentry/capture";

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json();
    if (!email || !password || !name) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const newUser = await users.create(
      "unique()",
      email,
      password,
      name
    );

    return NextResponse.json(newUser);
  } catch (err) {
    captureError(err, "register");
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
