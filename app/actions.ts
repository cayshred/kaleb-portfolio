"use server";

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

  console.log("New contact message:", { name, email, message });

  return { success: true, message: "Message sent. I will reply soon." };
}