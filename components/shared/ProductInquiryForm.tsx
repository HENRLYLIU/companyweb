"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone } from "lucide-react";

const inquirySchema = z.object({
  name: z.string().min(1, "请输入姓名"),
  phone: z.string().regex(/^1[3-9]\d{9}$/, "请输入正确的11位手机号"),
  quantity: z.string().max(20).optional(),
  message: z.string().max(340).optional(),
  captchaAnswer: z.string().min(1, "请输入验证码"),
});

type InquiryFields = z.infer<typeof inquirySchema>;

export default function ProductInquiryForm({ productName }: { productName: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [captcha, setCaptcha] = useState<{ a: number; b: number; ts: number; token: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFields>({ resolver: zodResolver(inquirySchema) });

  const fetchCaptcha = useCallback(async () => {
    const res = await fetch("/api/captcha");
    const data = await res.json();
    setCaptcha(data);
  }, []);

  useEffect(() => { fetchCaptcha(); }, [fetchCaptcha]);

  const onSubmit = async (fields: InquiryFields) => {
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          phone: fields.phone,
          type: "消防设备采购",
          message: `产品：${productName}\n数量：${fields.quantity ?? ""}\n备注：${fields.message ?? ""}`,
          captchaA: captcha?.a,
          captchaB: captcha?.b,
          captchaAnswer: parseInt(fields.captchaAnswer),
          captchaTs: captcha?.ts,
          captchaToken: captcha?.token,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        fetchCaptcha();
        throw new Error(data.error || "提交失败");
      }
      setSubmitted(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "提交失败，请稍后重试");
    }
  };

  return (
    <div id="inquiry" className="space-y-4">
      <div className="bg-[#D42B2B] text-white rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-2">获取报价</h3>
        <p className="text-white/80 text-sm mb-4">告知需求数量，立即获取优惠报价</p>
        <a href="tel:400-888-9999" className="flex items-center gap-2 bg-white text-[#D42B2B] font-bold px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors">
          <Phone size={18} /> 400-888-9999
        </a>
      </div>

      {submitted ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">✓</div>
          <p className="text-green-800 text-sm font-medium">询价已提交，我们将尽快联系您！</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="border border-gray-200 rounded-2xl p-5 space-y-3">
          <h3 className="font-bold text-[#1A1A2E]">在线询价</h3>
          <div>
            <input
              type="text"
              {...register("name")}
              placeholder="您的姓名 *"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#D42B2B]"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <input
              type="tel"
              {...register("phone")}
              placeholder="手机号码 *"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#D42B2B]"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>
          <input
            type="text"
            {...register("quantity")}
            placeholder="采购数量（如：10台）"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#D42B2B]"
          />
          <textarea
            rows={3}
            {...register("message")}
            placeholder="其他要求（选填）"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#D42B2B] resize-none"
          />
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 bg-gray-100 px-3 py-2 rounded-lg font-mono whitespace-nowrap">
              {captcha ? `${captcha.a} + ${captcha.b} = ?` : "…"}
            </span>
            <input
              type="number"
              {...register("captchaAnswer")}
              placeholder="验证码"
              disabled={!captcha}
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#D42B2B] disabled:opacity-50"
            />
          </div>
          {errors.captchaAnswer && <p className="text-red-500 text-xs">{errors.captchaAnswer.message}</p>}
          {serverError && <p className="text-red-600 text-xs">{serverError}</p>}
          <button
            type="submit"
            disabled={isSubmitting || !captcha}
            className="w-full bg-[#D42B2B] hover:bg-[#A81E1E] disabled:opacity-60 text-white font-bold py-2.5 rounded-lg transition-colors text-sm"
          >
            {isSubmitting ? "提交中..." : "立即询价"}
          </button>
        </form>
      )}
    </div>
  );
}
