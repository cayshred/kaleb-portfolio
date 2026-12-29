"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactState = { success: false, message: "" };

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendMessage, initialState);

  return (
    <form action={formAction} className="mx-auto mt-10 w-full max-w-xl space-y-5 text-left">
      <div className="space-y-2">
        <Label htmlFor="name">Your name</Label>
        <Input id="name" name="name" placeholder="Abebe Kebede" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Your email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="I need a mobile app for my business..." rows={5} required />
      </div>
      <Button type="submit" disabled={isPending} className="w-full">
        <Send className="mr-2 h-4 w-4" />
        {isPending ? "Sending..." : "Send Message"}
      </Button>
      {state.message && (
        <p className={state.success ? "text-emerald-300" : "text-red-300"}>
          {state.message}
        </p>
      )}
    </form>
  );
}