import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

// Mock data
const articles: Record<string, { title: string; content: string; excerpt: string; category: { name: string; slug: string }; tags: { name: string; slug: string }[]; publishedAt: string; author: { name: string } }> = {
  "llm-content-creation": {
    title: "使用 LLM 赋能内容创作：实践与思考",
    excerpt: "探索如何利用大语言模型提升内容创作效率...",
    content: `## 引言

大语言模型（LLM）的出现正在改变内容创作的方式。从选题分析到最终成文，AI 可以在每个环节提供辅助。

## 1. AI 辅助选题

通过向 LLM 提供目标受众和行业信息，可以快速生成大量选题方向。

## 2. 大纲生成

有了选题后，让 AI 生成文章大纲：

- 核心观点提炼
- 逻辑结构梳理
- 关键论据准备

## 3. 内容创作

AI 可以根据大纲逐段生成内容，作者在此基础上修改和润色。

## 4. 审核优化

最后用 AI 进行语法检查、风格统一和 SEO 优化。

## 总结

AI 不是取代创作者，而是让创作者专注于最有价值的部分——思考、判断和创意。`,
    category: { name: "AI", slug: "ai" },
    tags: [{ name: "LLM", slug: "llm" }, { name: "内容创作", slug: "content" }],
    publishedAt: "2026-05-10",
    author: { name: "管理员" },
  },
  "nextjs-15-server-actions": {
    title: "Next.js 15 新特性解读：Server Actions 进阶",
    excerpt: "Next.js 15 带来了更强大的 Server Actions...",
    content: `## 概述

Next.js 15 对 Server Actions 进行了重大改进。

## 新特性

- 更好的错误处理
- 支持流式响应
- 改进的缓存机制

## 实践建议

在生产环境中使用 Server Actions 时，注意以下几点：

1. 做好输入验证
2. 使用 Zod 进行类型检查
3. 合理配置超时时间`,
    category: { name: "技术", slug: "tech" },
    tags: [{ name: "Next.js", slug: "nextjs" }, { name: "React", slug: "react" }],
    publishedAt: "2026-05-09",
    author: { name: "技术编辑" },
  },
};

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (params as any).slug;
  const article = articles[slug as keyof typeof articles];

  if (!article) {
    notFound();
  }

  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{line.slice(3)}</h2>;
      if (line.startsWith("### ")) return <h3 key={i} className="text-xl font-semibold mt-6 mb-3">{line.slice(4)}</h3>;
      if (line.startsWith("- ")) return <li key={i} className="ml-4 list-disc">{line.slice(2)}</li>;
      if (line.trim() === "") return <br key={i} />;
      return <p key={i} className="my-2 leading-relaxed">{line}</p>;
    });
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-3xl">
      <Link href="/">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回首页
        </Button>
      </Link>

      <article>
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Badge>{article.category.name}</Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {article.publishedAt}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <User className="h-3 w-3" />
              {article.author.name}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
          <p className="text-lg text-muted-foreground">{article.excerpt}</p>
        </header>

        <div className="prose prose-lg max-w-none dark:prose-invert">
          {renderContent(article.content)}
        </div>

        <footer className="mt-12 pt-6 border-t">
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="h-4 w-4 text-muted-foreground" />
            {article.tags.map((tag) => (
              <Badge key={tag.slug} variant="secondary">
                {tag.name}
              </Badge>
            ))}
          </div>
        </footer>
      </article>
    </main>
  );
}
