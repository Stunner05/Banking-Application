import { NextRequest, NextResponse } from "next/server";
import { databases } from "@/lib/appwrite/server";
import { captureError } from "@/lib/sentry/capture";

export async function POST(req: NextRequest) {
  try {
    const { userId, amount } = await req.json();
    if (!userId || amount <= 0) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // TODO: Check user balance before withdrawing

    const transaction = await databases.createDocument(
      "bank_db",
      "transactions",
      "unique()",
      { type: "withdraw", userId, amount, date: new Date().toISOString() }
    );

    return NextResponse.json(transaction);
  } catch (err) {
    captureError(err, "withdraw");
    return NextResponse.json({ error: "Withdraw failed" }, { status: 500 });
  }
}
