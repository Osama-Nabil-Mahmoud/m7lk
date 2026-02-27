import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InterestForm } from "@/components/sections/InterestForm";
import { Button } from "@/components/ui/button";
import { PRIMARY_SIGNUP_URL, CATEGORIES } from "@/lib/constants";
import { 
  CheckCircle2, 
  Rocket, 
  Store, 
  Truck, 
  Smartphone, 
  BarChart3, 
  ShieldCheck, 
  ArrowLeft,
  ChevronLeft,
  Zap,
  Clock,
  Globe
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 orange-gradient blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/4" />
          <div className="container mx-auto px-4 relative z-10 text-center md:text-right flex flex-col items-center">
            <div className="max-w-4xl text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/30 text-primary animate-bounce">
                <Rocket size={16} />
                <span className="text-sm font-bold">مستقبل التجارة في جرجا وصل!</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                حوّل متجرك إلى <span className="text-primary">أونلاين</span> <br /> 
                وضاعف مبيعاتك مع محلك
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                المنصة الرقمية الأولى لدعم تجار جرجا وسوهاج. سجل متجرك الآن واحصل على كاشير مجاني مدى الحياة وتوصيل ذكي حتى باب العميل.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild size="lg" className="orange-gradient text-xl px-12 py-8 h-auto shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
                  <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">سجّل محلك الآن</a>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white/20 text-xl px-12 py-8 h-auto hover:bg-white/5">
                  <a href="#contact">اطلب استشارة مجانية</a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-muted-foreground font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" size={20} /> كاشير مجاني</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" size={20} /> لا عمولات للأوائل</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" size={20} /> توصيل ذكي</div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Strip */}
        <div className="bg-primary/5 border-y border-white/5 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-right">
              <h3 className="text-2xl font-bold">متجرك يستحق يكون على الخريطة الرقمية</h3>
              <div className="flex flex-wrap justify-center gap-12">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary">500+</span>
                  <span className="text-sm text-muted-foreground">متجر محلي</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary">10k+</span>
                  <span className="text-sm text-muted-foreground">عميل نشط</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary">24/7</span>
                  <span className="text-sm text-muted-foreground">دعم فني</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Problem vs Solution */}
        <section className="py-24 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">لماذا تحتاج إلى التحول الرقمي الآن؟</h2>
                <div className="space-y-4">
                  <div className="p-6 glass-card rounded-2xl border-red-500/20">
                    <h4 className="font-bold text-lg mb-2 text-red-400">التحديات التقليدية</h4>
                    <p className="text-muted-foreground">المبيعات تقتصر على المارة فقط، صعوبة إدارة المخزون، وتكاليف توصيل مرتفعة.</p>
                  </div>
                  <div className="flex justify-center md:justify-start">
                    <ChevronLeft size={48} className="text-primary animate-pulse rotate-90 md:rotate-0" />
                  </div>
                  <div className="p-6 glass-card rounded-2xl border-green-500/20">
                    <h4 className="font-bold text-lg mb-2 text-green-400">حلول محلك</h4>
                    <p className="text-muted-foreground">وصول لكل بيت في جرجا، كاشير ذكي للمحل، وتوصيل احترافي يضمن رضا العميل.</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square glass-card rounded-3xl flex flex-col items-center justify-center p-6 space-y-4 hover-scale border-primary/20">
                  <Zap className="text-primary w-12 h-12" />
                  <span className="font-bold text-center">سرعة في التنفيذ</span>
                </div>
                <div className="aspect-square glass-card rounded-3xl flex flex-col items-center justify-center p-6 space-y-4 mt-8 hover-scale border-primary/20">
                  <Globe className="text-primary w-12 h-12" />
                  <span className="font-bold text-center">انتشار واسع</span>
                </div>
                <div className="aspect-square glass-card rounded-3xl flex flex-col items-center justify-center p-6 space-y-4 -mt-8 hover-scale border-primary/20">
                  <ShieldCheck className="text-primary w-12 h-12" />
                  <span className="font-bold text-center">أمان تام</span>
                </div>
                <div className="aspect-square glass-card rounded-3xl flex flex-col items-center justify-center p-6 space-y-4 hover-scale border-primary/20">
                  <BarChart3 className="text-primary w-12 h-12" />
                  <span className="font-bold text-center">نمو المبيعات</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section id="benefits" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">مميزات حصرية لمشتركي محلك</h2>
              <p className="text-xl text-muted-foreground">نحن لا نوفر لك منصة فحسب، بل شريكاً لنمو تجارتك</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Globe, title: "دليل رقمي شامل", text: "كل متاجر جرجا في مكان واحد لسهولة العثور عليك" },
                { icon: ShieldCheck, title: "كاشير مجاني", text: "نظام إدارة مبيعات متكامل مجاني للأوائل للأبد" },
                { icon: Truck, title: "توصيل ذكي", text: "فريق توصيل مدرب يضمن وصول طلباتك بأمان وبسرعة" },
                { icon: BarChart3, title: "تحليلات المبيعات", text: "لوحة تحكم توضح لك أكثر المنتجات مبيعاً وتفاعل العملاء" },
                { icon: Smartphone, title: "إدارة من الموبايل", text: "تابع متجرك واقبل الطلبات من أي مكان ومن أي جهاز" },
                { icon: Clock, title: "متاح 24/7", text: "اجعل متجرك يعمل حتى وأنت نائم واستقبل الطلبات دائماً" },
              ].map((benefit, i) => (
                <div key={i} className="p-8 glass-card rounded-3xl group hover:border-primary/50 transition-all hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-2xl orange-gradient flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                    <benefit.icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Timeline */}
        <section id="how-it-works" className="py-24 bg-card/50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16">كيف تتم الدورة البيعية؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2" />
              
              <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 rounded-full orange-gradient mx-auto flex items-center justify-center text-3xl font-black text-white shadow-xl">1</div>
                <h4 className="text-2xl font-bold">العميل يطلب</h4>
                <p className="text-muted-foreground">يتصفح العميل موقع محلك ويضيف منتجاتك للسلة</p>
              </div>
              <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 rounded-full orange-gradient mx-auto flex items-center justify-center text-3xl font-black text-white shadow-xl">2</div>
                <h4 className="text-2xl font-bold">إشعار فوري</h4>
                <p className="text-muted-foreground">تستقبل إشعاراً على لوحة تحكمك وتبدأ بتجهيز الطلب</p>
              </div>
              <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 rounded-full orange-gradient mx-auto flex items-center justify-center text-3xl font-black text-white shadow-xl">3</div>
                <h4 className="text-2xl font-bold">توصيل سريع</h4>
                <p className="text-muted-foreground">يصل مندوبنا لاستلام الطلب وتسليمه للعميل مباشرة</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-4">
              <h2 className="text-4xl font-bold">الأنشطة التي ندعمها</h2>
              <Button asChild variant="link" className="text-primary text-lg">
                <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">سجل نشاطك الآن <ArrowLeft className="mr-2" /></a>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {CATEGORIES.map((cat, i) => (
                <div key={i} className="p-6 glass-card rounded-2xl text-center hover:bg-primary/10 hover:border-primary/40 transition-all cursor-default">
                  <span className="font-bold">{cat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Urgency Section */}
        <section className="py-24 bg-primary relative">
          <div className="container mx-auto px-4 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-8 animate-pulse">فرصة ذهبية للمشتركين الأوائل! 🎁</h2>
            <div className="max-w-3xl mx-auto glass-card border-white/20 p-8 md:p-12 space-y-6">
              <p className="text-2xl font-bold">اشترك اليوم واحصل على:</p>
              <ul className="text-xl space-y-4 inline-block text-right">
                <li className="flex items-center gap-3"><CheckCircle2 /> إعفاء كامل من رسوم الاشتراك السنوية</li>
                <li className="flex items-center gap-3"><CheckCircle2 /> 0% عمولة على المبيعات لأول 100 تاجر</li>
                <li className="flex items-center gap-3"><CheckCircle2 /> أولوية الظهور في نتائج البحث الأولى</li>
                <li className="flex items-center gap-3"><CheckCircle2 /> تدريب مجاني لفريق العمل على النظام</li>
              </ul>
              <div className="pt-8">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 text-2xl font-black px-12 py-8 h-auto">
                  <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">احجز مكانك الآن</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-4xl font-bold text-center mb-16">الأسئلة الشائعة</h2>
            <div className="space-y-6">
              {[
                { q: "ما هو موقع محلك؟", a: "محلك هو منصة تجارة إلكترونية محلية تهدف لربط المتاجر في جرجا بالعملاء أونلاين لتسهيل عملية الشراء والتوصيل." },
                { q: "كيف يمكنني تسجيل متجري؟", a: "الأمر بسيط، اضغط على زر 'سجل كبائع'، أدخل بيانات المتجر، وسيقوم فريقنا بمراجعتها وتفعيل حسابك." },
                { q: "هل هناك عمولة على المبيعات؟", a: "حالياً للمشتركين الأوائل لا توجد أي عمولات، هدفنا هو دعم التجار في جرجا للتحول الرقمي." },
                { q: "من يقوم بعملية التوصيل؟", a: "محلك لديه فريق توصيل خاص ومتكامل مجهز بأحدث الوسائل لضمان وصول الطلب في أسرع وقت." },
                { q: "هل أحتاج لأجهزة خاصة لاستخدام النظام؟", a: "لا، نظام محلك يعمل على أي هاتف ذكي أو تابلت أو كمبيوتر متصل بالإنترنت." },
                { q: "كيف أستلم أرباحي؟", a: "نحن نوفر طرقاً متعددة لاستلام الأرباح سواء نقداً أو من خلال المحافظ الإلكترونية والحسابات البنكية." },
              ].map((faq, i) => (
                <div key={i} className="p-6 glass-card rounded-2xl">
                  <h4 className="text-xl font-bold mb-3">{faq.q}</h4>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interest Form */}
        <InterestForm />

        {/* Final CTA Block */}
        <section className="py-24 text-center space-y-8 container mx-auto px-4">
          <div className="glass-card p-12 rounded-[3rem] border-primary/20 relative overflow-hidden">
             <div className="absolute inset-0 orange-gradient opacity-5 -z-10" />
             <h2 className="text-4xl md:text-6xl font-black">لا تترك متجرك في الماضي</h2>
             <p className="text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">انضم لأكثر من 500 تاجر في جرجا بدأوا رحلة النجاح الرقمي</p>
             <Button asChild size="lg" className="orange-gradient text-2xl px-16 py-8 h-auto hover:scale-105 transition-transform">
                <a href={PRIMARY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">ابدأ البيع الآن</a>
             </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
