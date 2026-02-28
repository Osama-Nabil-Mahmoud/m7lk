"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PRIMARY_SIGNUP_URL } from "@/lib/constants";
import { Store, Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl orange-gradient flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <Store size={24} />
            </div>
            <span className="text-xl font-bold text-foreground">محلك</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">عن محلك</Link>
            <Link href="/#benefits" className="text-sm font-medium hover:text-primary transition-colors">المميزات</Link>
            <Link href="/#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">كيف يعمل</Link>
            <Link href="/#faq" className="text-sm font-medium hover:text-primary transition-colors">الأسئلة الشائعة</Link>
            <Link href="/#contact" className="text-sm font-medium hover:text-primary transition-colors">تواصل معنا</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button asChild className="hidden sm:flex orange-gradient hover:opacity-90 transition-opacity">
            <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">سجّل كبائع</a>
          </Button>
          <button 
            className="md:hidden p-2 text-foreground" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b border-white/10 p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <Link href="/about" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>عن محلك</Link>
          <Link href="/#benefits" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>المميزات</Link>
          <Link href="/#how-it-works" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>كيف يعمل</Link>
          <Link href="/#faq" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>الأسئلة الشائعة</Link>
          <Link href="/#contact" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>تواصل معنا</Link>
          <Button asChild className="w-full orange-gradient">
            <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">سجّل كبائع الآن</a>
          </Button>
        </div>
      )}
    </header>
  );
}
