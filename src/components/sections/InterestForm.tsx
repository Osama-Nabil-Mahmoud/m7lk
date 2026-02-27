"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, LEADS_API_URL, WHATSAPP_NUMBER, CONTACT_EMAIL } from "@/lib/constants";
import { Loader2, Send, MessageCircle, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون أكثر من حرفين"),
  shopName: z.string().min(2, "اسم المحل مطلوب"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "رقم هاتف مصري صحيح"),
  category: z.string().min(1, "يرجى اختيار النشاط"),
  address: z.string().min(5, "يرجى إدخال العنوان بالتفصيل"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function InterestForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      shopName: "",
      phone: "",
      category: "",
      address: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const response = await fetch(LEADS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source: "firebase-landing",
          createdAtISO: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error();

      toast({
        title: "تم استلام طلبك بنجاح!",
        description: "سنتواصل معك في أقرب وقت لمساعدتك في إطلاق متجرك.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "عذراً، حدث خطأ في الإرسال",
        description: "يمكنك محاولة الإرسال عبر واتساب مباشرة.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleWhatsApp = () => {
    const values = form.getValues();
    const text = `طلب انضمام لمحلك:\nالاسم: ${values.name}\nالمتجر: ${values.shopName}\nالهاتف: ${values.phone}\nالنشاط: ${values.category}\nالعنوان: ${values.address}\nالرسالة: ${values.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div id="contact" className="container mx-auto px-4 py-24">
      <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 orange-gradient opacity-10 rounded-full -translate-y-16 translate-x-16" />
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">مهتم بالانضمام إلينا؟</h2>
          <p className="text-muted-foreground text-lg">سجل بياناتك وسيتواصل معك فريقنا لمساعدتك في رحلة التحول الرقمي</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الاسم بالكامل</FormLabel>
                    <FormControl>
                      <Input placeholder="محمد علي..." {...field} className="bg-white/5" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="shopName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>اسم المحل</FormLabel>
                    <FormControl>
                      <Input placeholder="سوبر ماركت..." {...field} className="bg-white/5" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رقم الموبايل (واتساب)</FormLabel>
                    <FormControl>
                      <Input placeholder="01xxxxxxxxx" {...field} className="bg-white/5" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نشاط المحل</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-white/5">
                          <SelectValue placeholder="اختر النشاط" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>العنوان في جرجا</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: شارع المحطة، بجوار..." {...field} className="bg-white/5" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رسالة إضافية (اختياري)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="هل لديك أي استفسار؟" {...field} className="bg-white/5 resize-none h-24" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button type="submit" size="lg" disabled={isSubmitting} className="flex-1 orange-gradient text-lg h-14">
                {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Send className="ml-2 h-5 w-5" />}
                إرسال الطلب
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={handleWhatsApp} className="flex-1 border-primary text-primary hover:bg-primary/10 text-lg h-14">
                <MessageCircle className="ml-2 h-5 w-5" />
                تواصل عبر واتساب
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Mail size={16} /> أو راسلنا عبر: <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}