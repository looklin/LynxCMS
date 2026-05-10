# LynxCMS — LLM + CMS 智能内容管理系统

## 一、产品概述

LynxCMS 是一个融合 **LLM（大语言模型）** 与 **传统 CMS（内容管理系统）** 的智能内容管理平台。通过 AI 能力赋能内容创作、审核、分类、翻译、摘要等环节，实现"人机协同"的现代化内容管理流程。

---

## 二、核心功能

### 2.1 智能内容创作
- **AI 辅助写作**: 输入主题/关键词，AI 生成文章草稿
- **续写/扩写**: 对已有内容进行扩写、续写
- **改写/润色**: AI 优化语言表达、调整风格
- **标题生成**: 一键生成多个候选标题
- **SEO 优化**: AI 分析并优化关键词密度、Meta 描述

### 2.2 智能内容管理
- **自动分类/标签**: AI 分析内容自动打标签、分类
- **智能摘要**: 自动生成文章摘要/简介
- **内容翻译**: 多语言互译（中英日韩等）
- **敏感词检测**: AI + 规则双重内容审核
- **相似内容检测**: 避免重复发布

### 2.3 传统 CMS 功能
- **文章管理**: 创建、编辑、发布、定时发布
- **分类/标签管理**: 多级分类、标签云
- **媒体库**: 图片/视频/文件上传管理
- **用户管理**: 多角色权限（管理员/编辑/作者）
- **评论管理**: 审核、回复、AI 自动过滤垃圾评论
- **站点设置**: SEO 配置、主题、导航

### 2.4 数据看板
- **内容统计**: 发布量、阅读量趋势
- **AI 使用统计**: Token 消耗、API 调用次数
- **内容质量评分**: AI 评估内容质量

---

## 三、技术架构

### 3.1 整体架构

```
┌─────────────────────────────────────────────────────────┐
│                    前端 (shadcn/ui)                        │
│  Next.js 15 (App Router) + React 19 + TypeScript          │
│  Tailwind CSS 4 + Zustand + React Query                   │
├─────────────────────────────────────────────────────────┤
│                    API 层                                  │
│  Next.js API Routes / Server Actions                      │
├─────────────────────────────────────────────────────────┤
│              业务逻辑层 (Node.js)                           │
│  ├── 文章服务 (CRUD / 发布 / 定时)                         │
│  ├── 媒体服务 (上传 / CDN)                                │
│  ├── 用户服务 (认证 / RBAC)                               │
│  └── AI 服务 (LLM 调用 / Prompt 管理)                      │
├─────────────────────────────────────────────────────────┤
│              AI 网关层                                     │
│  ├── OpenAI / Claude / 通义千问 / 本地模型                 │
│  ├── Prompt 模板管理                                      │
│  └── Token 统计 / 限流                                    │
├─────────────────────────────────────────────────────────┤
│              数据存储层                                    │
│  ├── SQLite / PostgreSQL (主数据)                          │
│  └── 本地文件系统 (媒体存储)                               │
└─────────────────────────────────────────────────────────┘
```

### 3.2 技术选型

| 层级 | 技术 | 说明 |
|------|------|------|
| 前端框架 | Next.js 15 (App Router) | SSR + API Routes 一体化 |
| UI 组件库 | shadcn/ui + Tailwind CSS 4 | 现代、可定制、无障碍 |
| 状态管理 | Zustand + React Query | 轻量状态 + 服务端缓存 |
| 后端 | Node.js + TypeScript | Next.js 内置 Server Actions |
| 数据库 | SQLite (开发) / PostgreSQL (生产) | Prisma ORM |
| AI 网关 | OpenAI SDK (兼容多模型) | 统一接口 |
| 认证 | NextAuth.js (v5) | JWT + Session |
| 文件存储 | 本地 + 可选 S3 | multer 处理上传 |

### 3.3 AI 模型支持

| 模型 | 提供商 | 用途 |
|------|--------|------|
| GPT-4o / GPT-4o-mini | OpenAI | 写作、翻译、摘要 |
| Claude 3.5 Sonnet | Anthropic | 深度写作、润色 |
| 通义千问 Qwen | 阿里云 | 中文场景优化 |
| 本地 Ollama | 自建 | 离线/低成本场景 |

---

## 四、数据库设计 (Prisma)

### 4.1 核心模型

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String
  role          Role      @default(AUTHOR)
  avatar        String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  articles      Article[]
}

model Article {
  id          String    @id @default(cuid())
  title       String
  slug        String    @unique
  content     String    // Markdown
  excerpt     String?   // AI 自动生成
  coverImage  String?
  status      Status    @default(DRAFT)
  publishedAt DateTime?
  authorId    String
  author      User      @relation(fields: [authorId])
  categoryId  String?
  category    Category? @relation(fields: [categoryId])
  tags        Tag[]     @relation("ArticleTags")
  seoTitle    String?
  seoDesc     String?
  keywords    String?   // AI 生成
  qualityScore Float?   // AI 评分
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Category {
  id       String    @id @default(cuid())
  name     String
  slug     String    @unique
  parentId String?
  parent   Category? @relation("CategoryTree", fields: [parentId], references: [id])
  children Category[] @relation("CategoryTree")
  articles Article[]
}

model Tag {
  id       String    @id @default(cuid())
  name     String    @unique
  slug     String    @unique
  articles Article[] @relation("ArticleTags")
}

model Media {
  id        String    @id @default(cuid())
  filename  String
  url       String
  mimeType  String
  size      Int
  createdAt DateTime  @default(now())
}

model AiLog {
  id        String    @id @default(cuid())
  model     String    // GPT-4o, Claude, Qwen
  action    AiAction  // generate, translate, summarize, rewrite
  prompt    String
  response  String    @db.Text
  tokens    Int       // Token 消耗
  cost      Float     // 费用估算
  createdAt DateTime  @default(now())
}

model AiPrompt {
  id        String    @id @default(cuid())
  name      String    // 模板名称
  template  String    @db.Text  // Prompt 模板 (支持变量 {{var}})
  category  String    // writing / translate / seo
  isActive  Boolean   @default(true)
  createdAt DateTime  @default(now())
}

enum Role { ADMIN EDITOR AUTHOR }
enum Status { DRAFT PUBLISHED ARCHIVED }
enum AiAction { generate translate summarize rewrite classify }
```

---

## 五、页面结构 (Next.js App Router)

```
app/
├── (admin)/                        # 后台管理 (需登录)
│   ├── layout.tsx                  # 管理后台布局
│   ├── dashboard/                  # 数据看板
│   │   └── page.tsx
│   ├── articles/                   # 文章管理
│   │   ├── page.tsx                # 列表
│   │   ├── new/page.tsx            # 新建 (AI 辅助)
│   │   └── [id]/page.tsx           # 编辑
│   ├── media/                      # 媒体库
│   │   └── page.tsx
│   ├── categories/                 # 分类管理
│   │   └── page.tsx
│   ├── tags/                       # 标签管理
│   │   └── page.tsx
│   ├── ai/                         # AI 中心
│   │   ├── prompts/page.tsx        # Prompt 模板管理
│   │   ├── logs/page.tsx           # AI 调用日志
│   │   └── settings/page.tsx       # AI 模型配置
│   ├── users/                      # 用户管理
│   │   └── page.tsx
│   └── settings/                   # 站点设置
│       └── page.tsx
│
├── (site)/                         # 前台展示
│   ├── layout.tsx                  # 前台布局
│   ├── page.tsx                    # 首页
│   ├── articles/[slug]/page.tsx    # 文章详情
│   ├── categories/[slug]/page.tsx  # 分类列表
│   └── tags/[slug]/page.tsx        # 标签列表
│
├── api/                            # API Routes
│   ├── ai/                         # AI 相关 API
│   │   ├── generate/route.ts
│   │   ├── translate/route.ts
│   │   ├── summarize/route.ts
│   │   └── rewrite/route.ts
│   ├── articles/route.ts
│   ├── media/route.ts
│   ├── auth/[...nextauth]/route.ts
│   └── upload/route.ts
│
└── login/page.tsx                  # 登录页
```

---

## 六、核心 AI 服务设计

### 6.1 统一 AI 客户端

```typescript
// lib/ai/client.ts
export class AiService {
  async generate(prompt: string, options?: AiOptions): Promise<string>
  async translate(text: string, targetLang: string): Promise<string>
  async summarize(text: string, maxLength?: number): Promise<string>
  async rewrite(text: string, style?: string): Promise<string>
  async classify(text: string): Promise<{ category: string; tags: string[] }>
  async scoreQuality(text: string): Promise<number>
}
```

### 6.2 Prompt 模板系统

```typescript
// lib/ai/prompts.ts
const ARTICLE_GENERATE = `
你是一位专业的内容创作者。请根据以下要求撰写文章：

主题: {{topic}}
关键词: {{keywords}}
风格: {{style}}
字数: {{wordCount}}
语言: {{language}}

请直接输出文章内容，不要包含标题。
`;

const EXTRACT_SUMMARY = `
请为以下内容生成一段简洁的摘要（{{maxLength}}字以内）：

{{content}}
`;

const SEO_OPTIMIZE = `
请分析以下内容的 SEO 要素：

{{content}}

请提供：
1. SEO 标题（60字符以内）
2. SEO 描述（160字符以内）
3. 关键词列表（5-10个）
4. 优化建议
`;
```

---

## 七、UI 设计风格

- **管理后台**: 侧边栏 + 顶部导航，shadcn/ui Data Table 管理内容
- **编辑器**: Monaco Editor / TipTap 富文本编辑器
- **AI 面板**: 右侧悬浮 AI 助手面板，支持对话式交互
- **前台主题**: 简洁博客风格，响应式设计
- **暗色模式**: 完整支持 light/dark theme

---

## 八、开发阶段

| 阶段 | 内容 | 预计工时 |
|------|------|----------|
| Phase 1 | 项目初始化 + 数据库 + 认证 | 2h |
| Phase 2 | 文章 CRUD + 分类/标签 | 2h |
| Phase 3 | AI 服务集成 (写作/翻译/摘要) | 2h |
| Phase 4 | 媒体库 + Prompt 管理 | 1.5h |
| Phase 5 | 前台展示 + SEO | 1.5h |
| Phase 6 | 数据看板 + AI 日志 | 1h |

---

## 九、环境变量

```env
# Database
DATABASE_URL="file:./dev.db"        # SQLite (开发)
# DATABASE_URL="postgresql://..."   # PostgreSQL (生产)

# Auth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# AI Providers (至少配置一个)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
QWEN_API_KEY="..."

# AI 默认模型
AI_DEFAULT_MODEL="gpt-4o-mini"

# 文件上传
UPLOAD_DIR="./public/uploads"
MAX_UPLOAD_SIZE=10485760  # 10MB
```
