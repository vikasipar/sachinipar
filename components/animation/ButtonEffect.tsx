"use client";

import { motion } from "framer-motion";
import { ArrowUpFromDot, ArrowUpRight } from "lucide-react";

type ButtonVariant = "default" | "large";

interface ButtonEffectProps {
  text: string;
  variant?: ButtonVariant;
}

export default function ButtonEffect({
  text,
  variant = "default",
}: ButtonEffectProps) {
  const styles = {
    default: {
      container: "text-sm md:text-base",
      padding: "py-2 md:py-3 px-10 md:px-20",
      icon: "w-4 h-4",
      gap: "gap-1 md:gap-2",
    },
    large: {
      container: "text-base md:text-xl",
      padding: "py-3 md:py-4 px-14 md:px-28",
      icon: "w-5 h-5",
      gap: "gap-2 md:gap-3",
    },
  }[variant];

  const sendMail = () => {
    const email = "sachinipar40@gmail.com";

    const subject = encodeURIComponent(
      "Internship Opportunity - Robotics & Embedded Systems"
    );

    const body = encodeURIComponent(
      `Hi Sachin,

I hope you're doing well.
We came across your profile and were impressed by your work.
We'd love to explore the possibility of offering you an internship where you can work on real-world autonomous systems and further develop your skills.
If this sounds interesting, let's connect and discuss the details.
Looking forward to hearing from you.

Best regards,
[Your Name]
[Your Company / Team]
`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");
  };

  return (
    <motion.div
      initial="initial"
      whileHover="hovered"
      transition={{ duration: 0.2 }}
      onClick={sendMail}
      className={`w-fit relative flex flex-col whitespace-nowrap rounded-md 
        bg-brand overflow-hidden hover:cursor-pointer ${styles.container}`}
    >
      {/* Top text (slides up) */}
      <motion.div
        variants={{
          initial: { y: 0, opacity: 1 },
          hovered: { y: "-100%", opacity: 0 },
        }}
        transition={{ duration: 0.12, ease: "easeInOut" }}
        className={`absolute inset-0 flex items-center justify-center 
          rounded-md text-mood ${styles.gap}`}
      >
        {text}
        <ArrowUpRight className={`text-mood ${styles.icon}`} />
      </motion.div>

      {/* Bottom text (slides in) */}
      <motion.div
        variants={{
          initial: { y: "100%" },
          hovered: { y: 0 },
        }}
        transition={{ duration: 0.12, ease: "easeInOut" }}
        className={`relative flex items-center justify-center 
          rounded-md text-mood ${styles.padding} ${styles.gap}`}
      >
        {text}
        <ArrowUpFromDot className={`text-mood rotate-45 ${styles.icon}`} />
      </motion.div>
    </motion.div>
  );
}
