// Sends an email notification when a row is inserted into contact_submissions.
//
// Wire-up (manual, per specs/next-horizon/tasks.md task 9):
//   1. supabase secrets set RESEND_API_KEY=... NOTIFY_EMAIL_TO=...
//   2. supabase functions deploy notify-new-lead
//   3. Create a Database Webhook in the Supabase dashboard:
//      table public.contact_submissions, event INSERT, target this function.
//
// Notification failure must never block the insert — the webhook fires after
// commit, and this function logs errors rather than propagating them.

import { createClient } from "npm:@supabase/supabase-js@2";

type WebhookPayload = {
  type: "INSERT";
  table: string;
  record: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    message: string | null;
    program_id: string | null;
    created_at: string;
  };
};

Deno.serve(async (req) => {
  try {
    const payload = (await req.json()) as WebhookPayload;
    const lead = payload.record;

    let programTitle: string | null = null;
    if (lead.program_id) {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      );
      const { data } = await supabase
        .from("programs")
        .select("title")
        .eq("id", lead.program_id)
        .maybeSingle();
      programTitle = data?.title ?? null;
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    const to = Deno.env.get("NOTIFY_EMAIL_TO");
    if (!apiKey || !to) {
      console.error(
        "notify-new-lead: RESEND_API_KEY and/or NOTIFY_EMAIL_TO not configured; lead saved but no notification sent",
        { leadId: lead.id },
      );
      return new Response("ok (not configured)", { status: 200 });
    }

    const lines = [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      lead.phone ? `Phone: ${lead.phone}` : null,
      programTitle ? `Program: ${programTitle}` : null,
      lead.message ? `\n${lead.message}` : null,
      `\nReceived: ${lead.created_at}`,
    ].filter(Boolean);

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "leads@notifications.globalcitizen.example", // replace with your verified sender domain
        to: [to],
        subject: `New lead: ${lead.name}${programTitle ? ` (${programTitle})` : ""}`,
        text: lines.join("\n"),
      }),
    });

    if (!res.ok) {
      console.error("notify-new-lead: email provider returned an error", {
        leadId: lead.id,
        status: res.status,
        body: await res.text(),
      });
    }

    return new Response("ok", { status: 200 });
  } catch (err) {
    console.error("notify-new-lead: unexpected failure", err);
    // Still 200: the lead row is already committed; retrying the webhook
    // won't fix a malformed payload and must not look like an insert failure.
    return new Response("ok (logged)", { status: 200 });
  }
});
