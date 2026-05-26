import { Request, Response } from "express";
import { resend } from "../config/resend.js";

// Subscribe a user to the newsletter
// POST /api/newsletter/subscribe
export const subscribeNewsletter = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const { error: createError } = await resend.contacts.create({ email });

  if (createError) {
    console.error("Resend Add Contact Error:", createError);
    return res.status(500).json({ message: "Failed to add contact" });
  }

  const { error: addError } = await resend.contacts.segments.add({
    email,
    segmentId: process.env.RESEND_SEGMENT_ID!,
  });

  if (addError) {
    console.error("Resend Add Contact to Segment Error:", addError);
    return res
      .status(500)
      .json({ message: "Failed to add contact to segment" });
  }

  return res.status(201).json({ message: "Subscribed successfully" });
};
