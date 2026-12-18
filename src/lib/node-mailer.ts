"use server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  success?: boolean;
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Record<ContactField, string>;
};

const LIMITS: Record<ContactField, number> = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const readField = (formData: FormData, key: ContactField) => {
  const raw = formData.get(key);
  return typeof raw === "string" ? raw.trim() : "";
};

export async function sendMail(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const values: Record<ContactField, string> = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    subject: readField(formData, "subject"),
    message: readField(formData, "message"),
  };

  const errors: Partial<Record<ContactField, string>> = {};
  (Object.keys(values) as ContactField[]).forEach((key) => {
    if (!values[key]) errors[key] = "This field is required.";
    else if (values[key].length > LIMITS[key])
      errors[key] = `Keep this under ${LIMITS[key]} characters.`;
  });
  if (!errors.email && !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      errors,
      values,
    };
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.error("sendMail: EMAIL_USER / EMAIL_PASSWORD are not configured.");
    return {
      success: false,
      message: "Failed to send message. Please try again later.",
      values,
    };
  }

  try {
    const name = escapeHtml(values.name);
    const email = escapeHtml(values.email);
    const subject = escapeHtml(values.subject);
    const message = escapeHtml(values.message);
    // Strip line breaks so user input can never inject mail headers.
    const safeSubject = values.subject.replace(/[\r\n]+/g, " ");

    const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#010c15;font-family:'Courier New',monospace;color:#ffffff;">
    <div style="max-width:600px;margin:0 auto;padding:24px;background:#011627;border:1px solid #1e2d3d;border-radius:8px;">
      <h1 style="margin:0 0 20px;font-size:18px;color:#43d9ad;">New portfolio message</h1>
      <div style="padding:16px;background:#011221;border:1px solid #1e2d3d;border-radius:6px;">
        <p style="margin:0 0 8px;"><strong>Name:</strong> ${name}</p>
        <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:${email}" style="color:#e99287;">${email}</a></p>
        <p style="margin:0;"><strong>Subject:</strong> ${subject}</p>
      </div>
      <div style="margin-top:16px;padding:16px;background:#011221;border:1px solid #1e2d3d;border-radius:6px;">
        <p style="margin:0;line-height:1.6;white-space:pre-wrap;">${message}</p>
      </div>
      <p style="margin:20px 0 0;font-size:12px;color:#8ba6c1;">Sent from the portfolio contact form &middot; ${new Date().toISOString()}</p>
    </div>
  </body>
</html>`;

    await transporter.sendMail({
      from: `Portfolio Contact Form <${process.env.EMAIL_USER}>`,
      replyTo: values.email,
      to: process.env.EMAIL_USER,
      subject: `[Portfolio] ${safeSubject}`,
      text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      html,
    });

    return {
      success: true,
      message: "Message sent successfully!",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "Failed to send message.",
      values,
    };
  }
}
