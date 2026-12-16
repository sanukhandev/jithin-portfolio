import { siteConfig } from "../content/site";

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

export interface ContactResult {
  status: number;
  body: {
    success: boolean;
    error?: string;
    recipient?: string;
    timestamp?: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(body: ContactPayload): {
  valid: true;
  name: string;
  email: string;
  subject: string;
  message: string;
} | {
  valid: false;
  error: string;
} {
  const { name, email, subject, message } = body;

  if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    return { valid: false, error: "Please provide a valid name (2-100 characters)." };
  }

  if (
    !email ||
    typeof email !== "string" ||
    email.trim().length > 254 ||
    !EMAIL_REGEX.test(email.trim())
  ) {
    return { valid: false, error: "Please provide a valid corporate or professional email address." };
  }

  if (
    !message ||
    typeof message !== "string" ||
    message.trim().length < 10 ||
    message.trim().length > 5000
  ) {
    return { valid: false, error: "Inquiry message must be between 10 and 5,000 characters." };
  }

  if (subject && typeof subject === "string" && subject.trim().length > 200) {
    return { valid: false, error: "Subject must not exceed 200 characters." };
  }

  const sanitizedSubject =
    typeof subject === "string" && subject.trim().length > 0
      ? subject.trim()
      : "Executive Advisory & AI Transformation Inquiry";

  return {
    valid: true,
    name: name.trim(),
    email: email.trim(),
    subject: sanitizedSubject,
    message: message.trim(),
  };
}

export async function processContactInquiry(body: ContactPayload): Promise<ContactResult> {
  const validated = validateContactPayload(body);
  if (!validated.valid) {
    return { status: 400, body: { success: false, error: validated.error } };
  }

  const recipient = siteConfig.verifiedLinks.email || "jithinkjacob@live.it";

  console.info(
    `[Contact Inquiry Transmitted] From: ${validated.name} <${validated.email}> | To: ${recipient} | Subject: ${validated.subject}`
  );

  if (typeof process !== "undefined" && process.env?.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "portfolio@jithink.com",
          to: recipient,
          reply_to: validated.email,
          subject: `[Portfolio Inquiry] ${validated.subject} - ${validated.name}`,
          text: `Executive Inquiry Received:\n\nFrom: ${validated.name} (${validated.email})\nSubject: ${validated.subject}\n\nMessage:\n${validated.message}\n\nTimestamp: ${new Date().toISOString()}`,
        }),
      });

      if (!resendRes.ok) {
        const errData = await resendRes.json().catch(() => ({}));
        console.error("[Contact API] Resend dispatch error:", errData);
      }
    } catch (dispatchErr) {
      console.error("[Contact API] Resend network error:", dispatchErr);
    }
  }

  return {
    status: 200,
    body: {
      success: true,
      recipient,
      timestamp: new Date().toISOString(),
    },
  };
}
