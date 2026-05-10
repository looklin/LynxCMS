import { Article, User, Category, Tag, Media, AiLog, AiPrompt } from "@prisma/client";

export type Role = "ADMIN" | "EDITOR" | "AUTHOR";
export type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface ArticleWithRelations extends Article {
  author: User;
  category: Category | null;
  tags: Tag[];
}

export interface MediaWithUrl extends Media {}

export interface AiLogWithMeta extends AiLog {}

export interface AiPromptFull extends AiPrompt {}

export interface DashboardStats {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  totalCategories: number;
  totalTags: number;
  aiCalls: number;
  aiTokens: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  createdAt: Date;
}

export type ArticleFormData = {
  title: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  status: Status;
  categoryId?: string;
  tags?: string[];
  seoTitle?: string;
  seoDesc?: string;
  keywords?: string;
};

export type LoginForm = {
  email: string;
  password: string;
};
