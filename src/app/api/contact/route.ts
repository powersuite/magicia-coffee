import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot check — silent success for bots
    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Enrich payload
    if (!body.submittedAt) {
      body.submittedAt = new Date().toISOString();
    }
    if (!body.source) {
      body.source = "magiciacoffee.com";
    }
    body.form_type = "contact_inquiry";

    // Forward to GHL webhook
    const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("CONTACT_FORM_WEBHOOK_URL is not configured");
      return NextResponse.json(
        { ok: false, error: "Submission failed. Please call us at 321-321-5676 or email valeigha@magiciacoffee.com." },
        { status: 500 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) {
        console.error("GHL webhook returned", res.status, await res.text());
        return NextResponse.json(
          { ok: false, error: "Submission failed. Please call us at 321-321-5676 or email valeigha@magiciacoffee.com." },
          { status: 500 }
        );
      }
    } catch (fetchError) {
      clearTimeout(timeout);
      console.error("GHL webhook error:", fetchError);
      return NextResponse.json(
        { ok: false, error: "Submission failed. Please call us at 321-321-5676 or email valeigha@magiciacoffee.com." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error("Contact API error: invalid request body");
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
