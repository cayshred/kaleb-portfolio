"use server";
import { prisma } from "@/lib/prisma";
export type ContactState = {
  success: boolean;
  message: string;
};

export async function sendMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in all fields." };
  }

  if (!email.includes("@")) {
    return { success: false, message: "Please enter a valid email." };
  }

  try {
  await prisma.contactMessage.create({
    data: { name, email, message },
  });
} catch (error) {
  console.error("Failed to save contact message:", error);
  return { success: false, message: "Something went wrong. Please try again." };
}

  return { success: true, message: "Message sent. I will reply soon." };
}