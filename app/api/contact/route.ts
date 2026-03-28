import { NextRequest, NextResponse } from "next/server";
import { verifyCaptcha } from "../captcha/route";

export const dynamic = "force-static";

// Rate limiter: in-memory for dev; replace with Upstash Redis for Vercel production.
// Set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN env vars and swap this
// implementation with @upstash/ratelimit for distributed enforcement.
const rateLimitMap = new Map<string, number>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const last = rateLimitMap.get(ip);
  if (last && now - last < 60_000) return true;
  rateLimitMap.set(ip, now);
  if (rateLimitMap.size > 100) {
    for (const [key, ts] of rateLimitMap.entries()) {
      if (now - ts > 60_000) rateLimitMap.delete(key);
    }
  }
  return false;
}

function notifyCompany(payload: Record<string, string>) {
  // Option A: Send via webhook (set NOTIFY_WEBHOOK_URL in .env.local)
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL;
  if (webhookUrl) {
    const text = `📬 新留言\n姓名：${payload.name}\n手机：${payload.phone}\n公司：${payload.company || "未填写"}\n类型：${payload.type || "未选择"}\n内容：${payload.message}\n时间：${payload.time}`;
    // Fire-and-forget: never block the response on webhook latency or failure
    fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }).catch(() => {/* webhook failure is non-fatal */});
  }
  // Option B: Log to server console (always runs as fallback)
  console.log("[ContactForm] New submission:", payload);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "请求过于频繁，请稍后再试" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const { name, phone, company, type, message, captchaA, captchaB, captchaAnswer, captchaTs, captchaToken } = body;

    if (!captchaToken || !verifyCaptcha(Number(captchaA), Number(captchaB), Number(captchaAnswer), Number(captchaTs), captchaToken)) {
      return NextResponse.json({ error: "验证码错误" }, { status: 400 });
    }

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ error: "手机号格式不正确" }, { status: 400 });
    }
    if (message.length > 500) {
      return NextResponse.json({ error: "需求描述不能超过500字" }, { status: 400 });
    }

    notifyCompany({ name, phone, company: company ?? "", type: type ?? "", message, time: new Date().toISOString() });

    return NextResponse.json({ success: true, message: "留言已接收" });
  } catch {
    return NextResponse.json({ error: "服务器错误，请稍后重试" }, { status: 500 });
  }
}
