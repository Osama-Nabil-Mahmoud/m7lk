import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Truck, Clock, ShieldCheck } from "lucide-react";

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 max-w-4xl text-center">
        <h1 className="text-4xl font-black mb-12">سياسة الشحن والتوصيل</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="p-8 glass-card rounded-2xl">
            <Clock className="mx-auto mb-4 text-primary" size={48} />
            <h3 className="text-xl font-bold mb-2">سرعة التوصيل</h3>
            <p className="text-muted-foreground">نسعى لتوصيل الطلبات داخل جرجا في أقل من 60 دقيقة.</p>
          </div>
          <div className="p-8 glass-card rounded-2xl">
            <Truck className="mx-auto mb-4 text-primary" size={48} />
            <h3 className="text-xl font-bold mb-2">تغطية شاملة</h3>
            <p className="text-muted-foreground">نغطي كافة أحياء مدينة جرجا والقرى المجاورة.</p>
          </div>
          <div className="p-8 glass-card rounded-2xl">
            <ShieldCheck className="mx-auto mb-4 text-primary" size={48} />
            <h3 className="text-xl font-bold mb-2">أمان الطلب</h3>
            <p className="text-muted-foreground">مناديبنا مدربون على التعامل مع كافة أنواع المنتجات بعناية.</p>
          </div>
        </div>
        <div className="glass-card p-8 rounded-3xl text-right space-y-6 text-muted-foreground">
          <p>نحن في محلك نفتخر بامتلاكنا لواحدة من أسرع وأذكى شبكات التوصيل في صعيد مصر.</p>
          <ul className="list-disc pr-6 space-y-4">
            <li>يتم احتساب رسوم التوصيل بناءً على المسافة ويتم توضيحها للعميل قبل الطلب.</li>
            <li>تتاح خدمة تتبع الطلب مباشرة من خلال التطبيق أو الموقع.</li>
            <li>يتم تسليم الطلبات من الساعة 8 صباحاً وحتى 12 منتصف الليل.</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}