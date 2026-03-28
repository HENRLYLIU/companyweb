"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(1, "请输入姓名"),
  phone: z.string().regex(/^1[3-9]\d{9}$/, "请输入正确的11位手机号"),
  company: z.string().optional(),
  type: z.string().optional(),
  message: z.string().min(1, "请输入需求描述").max(500, "需求描述不能超过500字"),
  captchaAnswer: z.string().min(1, "请输入验证码"),
});

type ContactFields = z.infer<typeof contactSchema>;

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [captcha, setCaptcha] = useState<{ a: number; b: number; ts: number; token: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFields>({ resolver: zodResolver(contactSchema) });

  const messageValue = watch("message", "");

  const fetchCaptcha = useCallback(async () => {
    const res = await fetch("/api/captcha");
    const data = await res.json();
    setCaptcha(data);
  }, []);

  useEffect(() => { fetchCaptcha(); }, [fetchCaptcha]);

  const onSubmit = async (fields: ContactFields) => {
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          phone: fields.phone,
          company: fields.company ?? "",
          type: fields.type ?? "",
          message: fields.message,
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
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">联系我们</h1>
          <p className="text-white/70 text-lg">
            有任何消防安全需求，请随时联系我们，专业工程师将在30分钟内响应。
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <div>
                <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-4">联系方式</div>
                <div className="space-y-4">
                  {[
                    { icon: Phone, label: "服务热线", value: "400-888-9999", sub: "24小时紧急服务" },
                    { icon: Mail, label: "电子邮箱", value: "service@huadunfire.com", sub: "1个工作日内回复" },
                    { icon: MapPin, label: "公司地址", value: "北京市朝阳区建国路88号消防大厦", sub: "工作日 9:00-18:00" },
                    { icon: Clock, label: "工作时间", value: "周一至周五 9:00-18:00", sub: "紧急服务全年无休" },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-[#D42B2B]" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">{item.label}</div>
                        <div className="font-medium text-[#1A1A2E]">{item.value}</div>
                        <div className="text-xs text-gray-400">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#D42B2B] text-white rounded-2xl p-6">
                <div className="text-lg font-bold mb-2">紧急消防服务</div>
                <p className="text-white/80 text-sm mb-4">消防设施故障？立即拨打24小时紧急热线</p>
                <a
                  href="tel:400-888-9999"
                  className="flex items-center gap-2 bg-white text-[#D42B2B] font-bold px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <Phone size={18} />
                  400-888-9999
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {/* AMap embed */}
              <div className="rounded-2xl h-52 overflow-hidden mb-6 border border-gray-200">
                <iframe
                  src="https://uri.amap.com/marker?position=116.473168,39.993015&name=华盾消防（北京总部）&coordinate=gaode&callnative=0"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="华盾消防公司位置"
                />
              </div>

              {/* Branch offices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { city: "北京总部", addr: "朝阳区建国路88号消防大厦", tel: "010-8888-9999" },
                  { city: "天津分公司", addr: "滨海新区泰达大街100号", tel: "022-8888-9999" },
                  { city: "上海分公司", addr: "浦东新区张江高科技园区", tel: "021-8888-9999" },
                  { city: "广州分公司", addr: "天河区珠江新城花城大道", tel: "020-8888-9999" },
                ].map((branch) => (
                  <div key={branch.city} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="font-semibold text-[#1A1A2E] text-sm mb-1">{branch.city}</div>
                    <div className="text-xs text-gray-500 mb-1">{branch.addr}</div>
                    <a href={`tel:${branch.tel}`} className="text-xs text-[#D42B2B] font-medium">{branch.tel}</a>
                  </div>
                ))}
              </div>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">提交成功！</h3>
                  <p className="text-green-700">我们已收到您的留言，专业顾问将在30分钟内与您联系。</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-5">
                  <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">在线留言</div>
                  <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">免费获取消防安全方案</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">
                        姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        {...register("name")}
                        placeholder="您的姓名"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1">
                        手机号 <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        {...register("phone")}
                        placeholder="您的手机号"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium text-gray-700 mb-1">公司名称</label>
                    <input
                      id="contact-company"
                      type="text"
                      {...register("company")}
                      placeholder="您所在的公司"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-sm font-medium text-gray-700 mb-1">需求类型</label>
                    <select
                      id="contact-type"
                      {...register("type")}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors bg-white"
                    >
                      <option value="">请选择需求类型</option>
                      <option value="消防工程设计与施工">消防工程设计与施工</option>
                      <option value="消防设备采购">消防设备采购</option>
                      <option value="维保与检测">维保与检测</option>
                      <option value="消防安全培训">消防安全培训</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
                      需求描述 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      {...register("message")}
                      placeholder="请描述您的具体需求，如场所类型、面积、需要的服务等..."
                      maxLength={500}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors resize-none"
                    />
                    <div className="flex justify-between mt-1">
                      {errors.message
                        ? <p className="text-red-500 text-xs">{errors.message.message}</p>
                        : <span />}
                      <span className="text-xs text-gray-400">{messageValue.length}/500</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-captcha" className="block text-sm font-medium text-gray-700 mb-1">
                      验证码 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 bg-gray-100 px-4 py-3 rounded-xl font-mono whitespace-nowrap">
                        {captcha ? `${captcha.a} + ${captcha.b} = ?` : "加载中…"}
                      </span>
                      <input
                        id="contact-captcha"
                        type="number"
                        {...register("captchaAnswer")}
                        placeholder="请输入计算结果"
                        disabled={!captcha}
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D42B2B] transition-colors disabled:opacity-50"
                      />
                    </div>
                    {errors.captchaAnswer && <p className="text-red-500 text-xs mt-1">{errors.captchaAnswer.message}</p>}
                  </div>

                  {serverError && (
                    <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2">{serverError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#D42B2B] hover:bg-[#A81E1E] disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-colors text-lg"
                  >
                    {isSubmitting ? "提交中..." : "立即提交，获取免费方案"}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    提交即表示您同意我们的隐私政策，我们承诺不会泄露您的个人信息
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
