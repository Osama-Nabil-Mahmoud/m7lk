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
import { CATEGORIES, CONTACT_EMAIL } from "@/lib/constants";
import { Send, Mail } from "lucide-react";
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

  function onSubmit(values: FormValues) {
    const subject = encodeURIComponent(`طلب انضمام جديد - ${values.shopName}`);
    const body = encodeURIComponent(
      `بيانات طلب الانضمام:\n\n` +
      `الاسم: ${values.name}\n` +
      `اسم المحل: ${values.shopName}\n` +
      `رقم الهاتف: ${values.phone}\n` +
      `النشاط: ${values.category}\n` +
      `العنوان: ${values.address}\n` +
      `الرسالة: ${values.message || "لا توجد"}`
    );

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    
    // استخدام window.location.href هو الطريقة الصحيحة لفتح روابط mailto 
    // لضمان فتح تطبيق البريد دون ترك صفحة بيضاء فارغة
    window.location.href = mailtoUrl;

    toast({
      title: "جاري تحويلك لتطبيق البريد",
      description: "تم تجهيز كافة البيانات، يرجى الضغط على زر 'إرسال' داخل تطبيق البريد الخاص بك.",
    });
  }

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
                    <FormLabel>رقم الموبايل</FormLabel>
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

            <div className="flex flex-col gap-4 pt-4">
              <Button type="submit" size="lg" className="w-full orange-gradient text-lg h-14">
                <Send className="ml-2 h-5 w-5" />
                إرسال الطلب عبر البريد الإلكتروني
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Mail size={16} /> أو راسلنا مباشرة عبر: <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
