"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // page reload rokta hai
    if (email.trim()) setDone(true); // backend nahi hai, bas message dikha rahe
  }

  if (done) return <p className="text-sm text-gold">Thanks! You&apos;re subscribed.</p>;

  return (
    <form onSubmit={handleSubmit} className="flex overflow-hidden rounded-full bg-white">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="w-full px-4 py-2 text-sm text-gray-800 outline-none"
      />
      <button className="bg-gold px-4 text-sm font-semibold text-white">Join</button>
    </form>
  );
}
