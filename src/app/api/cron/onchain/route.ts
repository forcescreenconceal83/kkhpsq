// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NextResponse } from "next/server";
import { runOnchainCheck } from "@/lib/tracker";

export async function POST() {
  const lines = await runOnchainCheck();
  return NextResponse.json({ checked: true, lines });
}
