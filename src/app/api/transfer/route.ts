import { NextRequest, NextResponse } from "next/server";
import { databases } from "@/lib/appwrite/server";
import { captureError } from "@/lib/sentry/capture";

export async function POST(req: NextRequest) {
  try {
    const { fromUserId, toUserId, amount } = await req.json();
    if (!fromUserId || !toUserId || amount <= 0) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // TODO: Check fromUser balance before transfer

    const transaction = await databases.createDocument(
      "bank_db",
      "transactions",
      "unique()",
      { type: "transfer", from: fromUserId, to: toUserId, amount, date: new Date().toISOString() }
    );

    return NextResponse.json(transaction);
  } catch (err) {
    captureError(err, "transfer");
    return NextResponse.json({ error: "Transfer failed" }, { status: 500 });
  }
}
