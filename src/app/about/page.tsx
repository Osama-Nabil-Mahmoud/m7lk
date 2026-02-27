import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRIMARY_SIGNUP_URL } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="text-5xl font-black mb-12 text-center">عن محلك</h1>
        <div className="glass-card p-8 md:p-12 rounded-3xl space-y-8 text-xl leading-relaxed">
          <p>
            بدأنا "محلك" برؤية طموحة في قلب مدينة جرجا بمحافظة سوهاج. لاحظنا أن هناك فجوة كبيرة بين التجار المحليين الذين يمتلكون أجود المنتجات، وبين المستهلكين الذين يبحثون عن الراحة والسرعة في الطلب.
          </p>
          <p>
            نحن نؤمن أن التاجر المصري، وخصوصاً في صعيد مصر، هو عمود الاقتصاد. لذا قررنا توفير التكنولوجيا اللازمة ليتمكن كل صاحب محل، مهما كان حجم نشاطه، من المنافسة في العالم الرقمي.
          </p>
          <h2 className="text-3xl font-bold pt-6">رسالتنا</h2>
          <p>
            تمكين المتاجر المحلية في جرجا من خلال توفير منصة بيع متكاملة، نظام إدارة مبيعات (كاشير) احترافي، وشبكة توصيل ذكية، مما يعود بالنفع على التاجر والمستهلك والمجتمع المحلي.
          </p>
          <h2 className="text-3xl font-bold pt-6">قيمنا</h2>
          <ul className="list-disc pr-6 space-y-4">
            <li><strong className="text-primary">دعم المحلي:</strong> الأولوية دائماً لأبناء جرجا وسوهاج.</li>
            <li><strong className="text-primary">الابتكار:</strong> نسعى دائماً لتطوير أدواتنا لتكون الأسهل والأسرع.</li>
            <li><strong className="text-primary">الشفافية:</strong> لا توجد تكاليف خفية، نحن شركاء في النجاح.</li>
          </ul>
          <div className="pt-12 text-center">
            <Button asChild size="lg" className="orange-gradient text-2xl px-12 py-8 h-auto">
              <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">سجل معنا الآن</a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
