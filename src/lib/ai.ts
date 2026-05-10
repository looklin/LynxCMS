import OpenAI from "openai";
import { prisma } from "./db";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
  baseURL: process.env.OPENAI_BASE_URL,
});

const DEFAULT_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

export interface AiGenerateOptions {
  prompt: string;
  systemPrompt?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AiResult {
  content: string;
  tokens: number;
  model: string;
}

/**
 * 替换模板中的变量 {{var}}
 */
export function renderTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] || `{{${key}}}`);
}

/**
 * 调用 AI 生成内容
 */
export async function aiChat(options: AiGenerateOptions): Promise<AiResult> {
  const {
    prompt,
    systemPrompt = "你是一个专业的内容创作助手，请用中文回答。",
    model = DEFAULT_MODEL,
    maxTokens = 4000,
    temperature = 0.7,
  } = options;

  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt },
    ],
    max_tokens: maxTokens,
    temperature,
  });

  const content = response.choices[0]?.message?.content || "";
  const tokens = response.usage?.total_tokens || 0;

  // 记录 AI 调用日志
  try {
    await prisma.aiLog.create({
      data: {
        model,
        action: "generate",
        prompt,
        response: content,
        tokens,
      },
    });
  } catch (e) {
    // 忽略日志记录错误
  }

  return { content, tokens, model };
}

/**
 * 生成文章
 */
export async function generateArticle(options: {
  title: string;
  category?: string;
  tags?: string[];
  length?: "short" | "medium" | "long";
  tone?: string;
  systemPrompt?: string;
}): Promise<AiResult> {
  const { title, category, tags, length = "medium", tone = "专业", systemPrompt } = options;

  const prompt = `请根据以下要求生成一篇文章：

标题：${title}
${category ? `分类：${category}` : ""}
${tags && tags.length > 0 ? `标签：${tags.join("、")}` : ""}
长度：${length === "short" ? "500字左右" : length === "long" ? "2000字以上" : "1000字左右"}
风格：${tone}

要求：
1. 使用 Markdown 格式
2. 包含清晰的段落结构
3. 内容要有深度和价值
4. 语言流畅自然

请直接输出文章内容，不要包含标题（标题已另设）。`;

  return aiChat({
    prompt,
    systemPrompt: systemPrompt || "你是一个专业的内容创作助手，擅长撰写高质量的中文文章。",
  });
}

/**
 * 翻译内容
 */
export async function translateContent(options: {
  content: string;
  targetLang: string;
  sourceLang?: string;
}): Promise<AiResult> {
  const { content, targetLang, sourceLang = "中文" } = options;

  const prompt = `请将以下${sourceLang}内容翻译成${targetLang}：

${content}`;

  return aiChat({
    prompt,
    systemPrompt: "你是一个专业的翻译助手，请提供准确、流畅、地道的翻译。",
    temperature: 0.3,
  });
}

/**
 * 生成摘要
 */
export async function summarizeContent(options: {
  content: string;
  maxLength?: number;
}): Promise<AiResult> {
  const { content, maxLength = 200 } = options;

  const prompt = `请将以下内容生成一段简洁的摘要，不超过${maxLength}字：

${content}`;

  return aiChat({
    prompt,
    systemPrompt: "你是一个专业的摘要生成助手，请提取核心要点，生成简洁准确的摘要。",
    temperature: 0.3,
  });
}

/**
 * 改写/润色
 */
export async function rewriteContent(options: {
  content: string;
  style?: string;
}): Promise<AiResult> {
  const { content, style = "更加专业流畅" } = options;

  const prompt = `请将以下内容进行改写，使其${style}：

${content}`;

  return aiChat({
    prompt,
    systemPrompt: "你是一个专业的写作编辑，擅长润色和改写文章。",
  });
}

/**
 * 生成标签
 */
export async function generateTags(options: {
  title: string;
  content: string;
  maxTags?: number;
}): Promise<AiResult> {
  const { title, content, maxTags = 5 } = options;

  const prompt = `请为以下文章生成${maxTags}个标签，每行一个标签，只输出标签文字：

标题：${title}
内容：${content.slice(0, 2000)}`;

  return aiChat({
    prompt,
    systemPrompt: "你是一个内容分析助手，请提取最相关、最有价值的标签。",
    temperature: 0.5,
  });
}
