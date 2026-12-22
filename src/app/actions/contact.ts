"use server";

import { Resend } from "resend";
import { z } from "zod";
import { projectTypes } from "@/lib/content";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(20),
  email: z.union([z.literal(""), z.email("Please enter a valid email.")]),
  projectType: z.enum(projectTypes),
  message: z.string().trim().max(4000),
  // Honeypot: real visitors never fill this hidden field.
  company: z.string().max(0).optional(),
});

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof enquirySchema>, string>>;
};

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const parsed = enquirySchema.safeParse({
    name: formData.get("name") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    projectType: formData.get("projectType") ?? "",
    message: formData.get("message") ?? "",
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: EnquiryState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof enquirySchema>;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const { name, phone, email, projectType, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    // Not configured yet (local dev): log and pretend success so the UI can be built.
    console.info("[enquiry] Resend not configured; enquiry received:", parsed.data);
    return { status: "success" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email || undefined,
      subject: `New enquiry — ${projectType} — ${name}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "—"}`,
        `Project type: ${projectType}`,
        "",
        message || "(no message)",
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { status: "success" };
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return {
      status: "error",
      message: "Something went wrong sending your enquiry. Please try WhatsApp or email us.",
    };
  }
}
