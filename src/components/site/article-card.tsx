import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatDate, truncate } from "@/lib/utils";

interface ArticleCardProps {
  article: {
    id: string;
    title: string;
    slug: string;
    excerpt?: string | null;
    coverImage?: string | null;
    status: string;
    publishedAt?: Date | string | null;
    category?: { name: string; slug: string } | null;
    tags?: { name: string; slug: string }[];
  };
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <Link href={`/articles/${article.slug}`}>
        {/* Cover image */}
        {article.coverImage && (
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        <div className="p-5">
          {/* Meta */}
          <div className="flex items-center gap-2 mb-3">
            {article.category && (
              <Badge variant="secondary" className="text-xs">
                {article.category.name}
              </Badge>
            )}
            {article.status === "PUBLISHED" && (
              <Badge variant="success" className="text-xs">
                已发布
              </Badge>
            )}
            {article.publishedAt && (
              <span className="text-xs text-muted-foreground">
                {formatDate(article.publishedAt)}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h2>

          {/* Excerpt */}
          {article.excerpt && (
            <p className="text-muted-foreground text-sm line-clamp-3">
              {truncate(article.excerpt, 150)}
            </p>
          )}

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {article.tags.slice(0, 3).map((tag) => (
                <Badge key={tag.slug} variant="outline" className="text-xs">
                  #{tag.name}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
