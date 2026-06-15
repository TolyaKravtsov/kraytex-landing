import { Resend } from "resend";
import { z } from "zod";
import { NextResponse } from "next/server";

const schema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  message: z.string(),
});

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND);
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { name, company, email, message } = parsed.data;

  const { error } = await resend.emails.send({
    from: "KRAYTEX Contact <onboarding@resend.dev>",
    to: "tolyakravtsov@kraytex.com",
    replyTo: email,
    subject: `New inquiry from ${name} — ${company}`,
    text: `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    console.error("[contact] resend error", {
      code: error.name,
      message: error.message,
      from: "KRAYTEX Contact <onboarding@resend.dev>",
      to: "tolyakravtsov@kraytex.com",
      subject: `New inquiry from ${name} — ${company}`,
    });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
