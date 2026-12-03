import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { validateContactPayload } from "@/lib/contact-validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "Invalid submission payload." },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;

  // Basic honeypot check
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Unable to process request." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(record);

  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = `HAB-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const storedInquiry = {
    referenceId,
    receivedAt,
    ...validation.data,
  };

  try {
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "inquiries.ndjson"),
      `${JSON.stringify(storedInquiry)}\n`,
      "utf8"
    );

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(storedInquiry),
      });
    }
  } catch (error) {
    console.error("Failed to persist contact inquiry:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save your inquiry on the server right now. Please email us directly at hello@habricatech.com.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt,
      message:
        "Your project inquiry has been recorded. Our engineering team will review your details and reply within one business day.",
    },
    { status: 201 }
  );
}
