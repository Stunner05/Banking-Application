import { NextRequest, NextResponse } from "next/server";
import { databases } from "@/lib/appwrite/server";
import { captureError } from "@/lib/sentry/capture";

export async function POST(req: NextRequest) {
  try {
    const { userId, amount } = await req.json();
    if (!userId || amount <= 0) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const transaction = await databases.createDocument(
      "bank_db",
      "transactions",
      "unique()",
      { type: "deposit", userId, amount, date: new Date().toISOString() }
    );

    return NextResponse.json(transaction);
  } catch (err) {
    captureError(err, "deposit");
    return NextResponse.json({ error: "Deposit failed" }, { status: 500 });
  }
}
