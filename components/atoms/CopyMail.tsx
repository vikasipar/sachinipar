"use client";
import { Send } from "lucide-react";

export default function CopyMail() {
  const copythistext = () => {
    const text = "sachinipar40@gmail.com";
    navigator.clipboard.writeText(text).then(() => {
      window.alert("Mail Address Copied to clipboard!");
    });
  };
  return (
    <p
      className="hidden md:flex items-center gap-2 text-darkmood text-xs -mt-4 hover:cursor-pointer"
      onClick={copythistext}
    >
      <Send className="w-4" />
      sachinipar40@gmail.com
    </p>
  );
}
