import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="text-4xl font-black mb-8">سياسة الإرجاع والاستبدال</h1>
        <div className="glass-card p-8 rounded-3xl space-y-8 leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">متى يمكنك إرجاع المنتج؟</h2>
            <ul className="list-disc pr-6 space-y-2">
              <li>إذا كان المنتج تالفاً أو به عيب صناعة.</li>
              <li>إذا كان المنتج يختلف عما تم طلبه من خلال الموقع.</li>
              <li>إذا كان المنتج غير مطابق للمواصفات المعروضة.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">شروط الإرجاع</h2>
            <ul className="list-disc pr-6 space-y-2">
              <li>يجب أن يكون المنتج في حالته الأصلية وبغلافه الأصلي.</li>
              <li>يجب تقديم طلب الإرجاع خلال 24 ساعة من تاريخ الاستلام للمنتجات الغذائية، و3 أيام للمنتجات الأخرى.</li>
              <li>يرجى إرفاق فاتورة الشراء مع المنتج المرتجع.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">كيفية استرداد الأموال</h2>
            <p>يتم فحص المنتج المرتجع أولاً، وفي حال الموافقة على الإرجاع، يتم رد المبلغ بنفس طريقة الدفع الأصلية أو كرصيد في محفظة محلك حسب رغبة العميل.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}