import "server-only";
import { Resend } from "resend";
import { isEmailConfigured, serverEnv } from "@/lib/env.server";

type Message = { to: string; subject: string; html: string; text: string; replyTo?: string };

/**
 * Sends a transactional email through Resend. Returns false (never throws)
 * when email is not configured or the provider rejects the message, so a
 * delivery problem never loses a stored lead.
 */
export async function sendEmail(message: Message): Promise<boolean> {
  if (!isEmailConfigured) return false;
  try {
    const resend = new Resend(serverEnv.resendApiKey);
    const { error } = await resend.emails.send({
      from: serverEnv.fromEmail,
      to: [message.to],
      subject: message.subject,
      html: message.html,
      text: message.text,
      replyTo: message.replyTo,
    });
    if (error) {
      console.error("[email] provider rejected message:", error.name);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[email] send failed:", err instanceof Error ? err.name : "unknown");
    return false;
  }
}
