import { NextResponse } from "next/server";
import emailjs from "@emailjs/nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim();
    const fromEmail = body.email?.trim();
    const message = body.message?.trim();

    if (!name || !fromEmail || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (!serviceId || !templateId || !publicKey) {
      return NextResponse.json(
        { success: false, error: "Email service is not configured." },
        { status: 500 },
      );
    }

    const result = await emailjs.send(
      serviceId,
      templateId,
      {
        name,
        from_email: fromEmail,
        message,
        reply_to: fromEmail,
      },
      {
        publicKey,
        ...(privateKey ? { privateKey } : {}),
      },
    );

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("Email sending failed:", error);
    const message =
      error instanceof Error ? error.message : "Failed to send email.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
