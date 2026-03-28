import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-[#D42B2B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          有消防安全需求？立即联系我们
        </h2>
        <p className="text-white/80 text-lg mb-8">
          免费提供消防安全评估与方案咨询，专业工程师一对一解答您的问题。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:400-888-9999"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#D42B2B] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <Phone size={20} />
            400-888-9999
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
          >
            <MessageSquare size={20} />
            在线咨询
          </Link>
        </div>
      </div>
    </section>
  );
}
