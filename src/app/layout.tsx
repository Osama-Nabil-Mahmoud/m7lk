import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'محلك - منصة التجارة الإلكترونية المحلية في جرجا',
  description: 'انضم إلى محلك، المنصة الرقمية الأولى لدعم تجار جرجا وسوهاج. سجل متجرك الآن وزد مبيعاتك مع خدمات التوصيل الذكي والكاشير المجاني.',
  keywords: ['جرجا', 'سوهاج', 'تجارة إلكترونية', 'محلك', 'تجار جرجا', 'بيع أونلاين', 'مصر'],
  openGraph: {
    title: 'محلك - بوابة تجار جرجا الرقمية',
    description: 'حوّل متجرك إلى العالم الرقمي مع محلك. كاشير مجاني، توصيل ذكي، وزيادة في المبيعات.',
    type: 'website',
    locale: 'ar_EG',
    url: 'https://m7lk.com',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary selection:text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}