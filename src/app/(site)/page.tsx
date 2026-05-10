import Link from "next/link";
import ArticleCard from "@/components/site/article-card";

// Mock data
const articles = [
  {
    id: "1",
    title: "使用 LLM 赋能内容创作：实践与思考",
    slug: "llm-content-creation",
    excerpt: "探索如何利用大语言模型提升内容创作效率，从选题到成文的完整流程...",
    coverImage: null,
    category: { name: "AI", slug: "ai" },
    tags: [{ name: "LLM", slug: "llm" }, { name: "内容创作", slug: "content" }],
    publishedAt: "2026-05-10",
    status: "PUBLISHED", author: { name: "管理员" },
  },
  {
    id: "2",
    title: "Next.js 15 新特性解读：Server Actions 进阶",
    slug: "nextjs-15-server-actions",
    excerpt: "Next.js 15 带来了更强大的 Server Actions，本文将深入解析其原理与最佳实践...",
    coverImage: null,
    category: { name: "技术", slug: "tech" },
    tags: [{ name: "Next.js", slug: "nextjs" }, { name: "React", slug: "react" }],
    publishedAt: "2026-05-09",
    status: "PUBLISHED", author: { name: "技术编辑" },
  },
  {
    id: "3",
    title: "shadcn/ui 设计系统实战指南",
    slug: "shadcn-ui-design-system",
    excerpt: "从零开始搭建基于 shadcn/ui 的设计系统，包含组件库、主题定制...",
    coverImage: null,
    category: { name: "设计", slug: "design" },
    tags: [{ name: "UI", slug: "ui" }, { name: "Tailwind", slug: "tailwind" }],
    publishedAt: "2026-05-08",
    status: "PUBLISHED", author: { name: "设计师" },
  },
  {
    id: "4",
    title: "Prisma ORM 在 Node.js 项目中的最佳实践",
    slug: "prisma-orm-best-practices",
    excerpt: "Prisma 如何简化数据库操作，以及在实际项目中的常见用法和注意事项...",
    coverImage: null,
    category: { name: "技术", slug: "tech" },
    tags: [{ name: "Prisma", slug: "prisma" }, { name: "数据库", slug: "db" }],
    publishedAt: "2026-05-07",
    status: "PUBLISHED", author: { name: "后端开发" },
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
        {/* Hero */}
        <section className="text-center py-16 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            欢迎来到 <span className="text-primary">LynxCMS</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            LLM + CMS 智能内容管理平台 — AI 赋能创作，让内容管理更智能
          </p>
        </section>

        {/* Latest Articles */}
        <section>
          <h2 className="text-2xl font-bold mb-6">最新文章</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Link key={article.id} href={`/articles/${article.slug}`}>
                <ArticleCard article={article} />
              </Link>
            ))}
          </div>
        </section>
    </div>
  );
}
