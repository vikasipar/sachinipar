"use client";
import { TextAlignJustify, X } from "lucide-react";
import Logo from "../atoms/Logo";
import { useState } from "react";
import Link from "next/link";

interface NavItem {
  name: string;
  route: string;
  target: string;
}

export default function Navbar() {
  const navitems: NavItem[] = [
    {
      name: "Home",
      route: "/",
      target: "_self",
    },
    {
      name: "Work",
      route: "/#work",
      target: "_self",
    },
    {
      name: "About",
      route: "/#about",
      target: "_self",
    },
    {
      name: "Contact",
      route: "/#contact",
      target: "_self",
    },
    {
      name: "Resume",
      route:
        "https://drive.google.com/file/d/1a52NlZRmD17WtDcVNNytQK5CqM4tZMKh/view?usp=sharing",
      target: "_blank",
    },
  ];
  const [open, setOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, route: string) => {
    // external link → allow default behavior
    if (route.startsWith("http")) return;

    // hash navigation
    if (route.includes("#")) {
      e.preventDefault();

      const id = route.split("#")[1];
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

    }
    setOpen(false);
  };

  return (
    <header
      className={`relative z-50 ${
        open ? "sticky top-0 overflow-hidden" : "relative"
      }`}
    >
      {/* Navbar */}
      <div className="w-full flex items-center justify-between px-6 py-3 border-b bg-white">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-black/70">
          {navitems.map((item) => (
            <Link
              href={item.route}
              target={item.target}
              key={item.name}
              onClick={(e) => handleNavClick(e, item.route)}
              className="cursor-pointer hover:text-brand transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        {!open ? (
          <TextAlignJustify
            onClick={() => setOpen(true)}
            className="md:hidden cursor-pointer z-50"
          />
        ) : (
          <X
            onClick={() => setOpen(false)}
            className="md:hidden cursor-pointer z-50"
          />
        )}
      </div>

      {/* Mobile menu */}
      <div
        className={`
          fixed inset-x-0 top-0
          h-[calc(100vh)]
          bg-white border-b
          flex flex-col items-center justify-center gap-10 text-xl
          transition-transform duration-500 ease-in-out z-0
          ${open ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        {navitems.map((item) => (
          <Link
            href={item.route}
            target={item.target}
            key={item.name}
            onClick={(e) => handleNavClick(e, item.route)}
            className="cursor-pointer hover:text-brand transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </header>
  );
}
