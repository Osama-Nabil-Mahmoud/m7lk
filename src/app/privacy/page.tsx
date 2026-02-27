import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="text-4xl font-black mb-8">سياسة الخصوصية</h1>
        <div className="glass-card p-8 rounded-3xl space-y-6 text-muted-foreground leading-relaxed">
          <p>نحن في "محلك" نقدر خصوصيتك ونلتزم بحماية بياناتك الشخصية وبيانات متجرك. توضح هذه الصفحة كيف نقوم بجمع واستخدام المعلومات الخاصة بك.</p>
          
          <h2 className="text-2xl font-bold text-foreground">1. المعلومات التي نجمعها</h2>
          <p>نجمع المعلومات الضرورية فقط لتقديم خدماتنا، مثل الاسم، اسم المتجر، رقم الهاتف، والعنوان، بالإضافة إلى بيانات المبيعات التي تتم عبر المنصة.</p>

          <h2 className="text-2xl font-bold text-foreground">2. كيف نستخدم معلوماتك</h2>
          <p>نستخدم البيانات لتحسين تجربة المستخدم، إدارة الطلبات، التواصل مع التجار والعملاء، وتطوير ميزات جديدة للمنصة.</p>

          <h2 className="text-2xl font-bold text-foreground">3. حماية البيانات</h2>
          <p>نستخدم تقنيات تشفير متطورة لحماية بياناتك من الوصول غير المصرح به. بياناتك المالية وبيانات عملائك هي في أمان تام.</p>

          <h2 className="text-2xl font-bold text-foreground">4. مشاركة المعلومات</h2>
          <p>لا نقوم ببيع بياناتك لأي جهة خارجية. قد نشارك بعض البيانات مع أطراف ثالثة ضرورية لإتمام الخدمة (مثل مناديب التوصيل) فقط بالقدر المطلوب لتنفيذ الطلب.</p>

          <p className="pt-8">آخر تحديث: فبراير 2025</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}