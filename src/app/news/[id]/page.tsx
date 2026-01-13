import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NEWS_DATA } from "@/lib/news-data";

export function generateStaticParams() {
  return NEWS_DATA.map((post) => ({
    id: post.id,
  }));
}

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = NEWS_DATA.find((n) => n.id === id);

  if (!article) return notFound();

  return (
    <main className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <article className="pt-32 pb-24 flex-grow">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Back Link */}
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors"
            >
              <ArrowLeft size={16} />
              返回文章列表
            </Link>

            {/* Header */}
            <header className="mb-10">
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                <span className="flex items-center gap-1 text-cyan-500 bg-cyan-500/10 px-3 py-1 rounded-full">
                  <Tag size={14} />
                  {article.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {article.readTime}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                {article.title}
              </h1>
            </header>

            {/* Content */}
            <div 
              className="prose prose-invert prose-lg max-w-none prose-headings:text-slate-100 prose-p:text-slate-300 prose-a:text-cyan-400 hover:prose-a:text-cyan-300 prose-strong:text-white"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
