import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";

const resendApiKey = process.env.RESEND_API_KEY;
const toEmail = "senthurravi2001@gmail.com";
const fromEmail =
  process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.errors[0]?.message ?? "Invalid form input." },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;

    if (!resend) {
      return NextResponse.json(
        {
          message:
            "Email service is not configured. Add RESEND_API_KEY to enable contact form delivery."
        },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    return NextResponse.json({ message: "Message sent successfully." });
  } catch {
    return NextResponse.json(
      { message: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
