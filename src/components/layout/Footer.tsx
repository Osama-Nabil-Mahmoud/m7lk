import React from "react";
import Link from "next/link";
import { PRIMARY_SIGNUP_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { Store, Facebook, Instagram, Music2, Mail, MapPin } from "lucide-react";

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
                <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-full hover:text-primary hover:border-primary transition-all">
                  <Music2 size={20} />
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
