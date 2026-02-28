import React from "react";
import Link from "next/link";
import { PRIMARY_SIGNUP_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { Store, Facebook, Instagram, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl orange-gradient flex items-center justify-center text-white">
                <Store size={24} />
              </div>
              <span className="text-2xl font-bold">محلك</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              منصتك الرقمية الأولى في جرجا. نهدف لتمكين المتاجر المحلية وربطها بالعملاء من خلال تكنولوجيا متطورة وسهلة الاستخدام.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">عن محلك</Link></li>
              <li><Link href="/#benefits" className="hover:text-primary transition-colors">المميزات</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-primary transition-colors">كيف يعمل</Link></li>
              <li><a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">سجل كتاجر</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">الدعم والقانون</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="/shipping" className="hover:text-primary transition-colors">الشحن والتوصيل</Link></li>
              <li><Link href="/returns" className="hover:text-primary transition-colors">الإرجاع والاستبدال</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-primary" />
                <span>جرجا، سوهاج، مصر</span>
              </li>
              <li className="flex gap-4 pt-4">
                <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-full hover:text-primary hover:border-primary transition-all">
                  <Facebook size={20} />
                </a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-full hover:text-primary hover:border-primary transition-all">
                  <Instagram size={20} />
                </a>
                <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-full hover:text-primary hover:border-primary transition-all" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13-.08-.26-.17-.38-.26V14.5c0 1.93-.6 3.81-1.72 5.39-1.22 1.71-3.12 3.01-5.21 3.51-1.1.27-2.24.31-3.37.15-2.02-.27-3.92-1.32-5.22-2.91C.73 18.57.04 16.51 0 14.44c.02-2.01.62-4.04 1.76-5.7 1.25-1.83 3.28-3.18 5.48-3.64 1.1-.23 2.25-.21 3.35.06V9.3c-.91-.25-1.9-.3-2.81-.07-1.34.33-2.52 1.18-3.19 2.37-.62 1.1-.82 2.41-.53 3.65.25 1.09.87 2.06 1.74 2.76.92.74 2.1 1.11 3.27 1.06 1.23-.05 2.42-.55 3.25-1.46.74-.83 1.11-1.92 1.11-3.02V.02z"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} محلك. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <span>صنع بكل حب في جرجا ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
