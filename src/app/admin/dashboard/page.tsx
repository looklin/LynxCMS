import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  CheckCircle,
  FileEdit,
  FolderTree,
  Tag,
  Sparkles,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate, getStatusText } from "@/lib/utils";

// Mock data for dashboard
const mockStats = {
  totalArticles: 128,
  publishedArticles: 96,
  draftArticles: 24,
  archivedArticles: 8,
  totalCategories: 12,
  totalTags: 45,
  aiCalls: 342,
  aiTokens: 1250000,
};

const mockRecentActivity = [
  { id: "1", action: "发布文章", detail: "《Next.js 15 新特性解析》", time: "2分钟前" },
  { id: "2", action: "AI 生成", detail: "《TypeScript 高级类型指南》", time: "15分钟前" },
  { id: "3", action: "编辑文章", detail: "《React 19 性能优化》", time: "1小时前" },
  { id: "4", action: "删除草稿", detail: "《测试文章-草稿》", time: "2小时前" },
  { id: "5", action: "上传图片", detail: "banner-2024.png", time: "3小时前" },
  { id: "6", action: "AI 翻译", detail: "《AI 时代的内容创作》→ English", time: "5小时前" },
];

const mockTrendingArticles = [
  { title: "Next.js 15 新特性解析", views: 2340, trend: "+12%" },
  { title: "React Server Components 深入", views: 1890, trend: "+8%" },
  { title: "TypeScript 5.7 新特性", views: 1560, trend: "+15%" },
  { title: "Tailwind CSS 4 迁移指南", views: 1230, trend: "+5%" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">数据看板</h1>
        <span className="text-muted-foreground">{formatDate(new Date())}</span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">文章总数</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalArticles}</div>
            <p className="text-xs text-muted-foreground">
              较上月 +12%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">已发布</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{mockStats.publishedArticles}</div>
            <p className="text-xs text-muted-foreground">
              占比 {((mockStats.publishedArticles / mockStats.totalArticles) * 100).toFixed(0)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">草稿</CardTitle>
            <FileEdit className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{mockStats.draftArticles}</div>
            <p className="text-xs text-muted-foreground">
              待发布
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">AI 调用</CardTitle>
            <Sparkles className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.aiCalls}</div>
            <p className="text-xs text-muted-foreground">
              {(mockStats.aiTokens / 1000).toFixed(0)}K tokens
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              最近活动
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRecentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <Badge variant="secondary" className="mr-2 text-xs">
                        {item.action}
                      </Badge>
                      <span className="truncate">{item.detail}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trending */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpRight className="h-5 w-5" />
              热门趋势
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTrendingArticles.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.views.toLocaleString()} 次阅读</p>
                  </div>
                  <span className="text-green-500 text-sm font-medium ml-4">{item.trend}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>快捷操作</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/admin/articles"
              className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
            >
              <FileText className="h-6 w-6 text-primary" />
              <span className="text-sm">写文章</span>
            </a>
            <a
              href="/admin/ai"
              className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
            >
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-sm">AI 生成</span>
            </a>
            <a
              href="/admin/media"
              className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
            >
              <FolderTree className="h-6 w-6 text-primary" />
              <span className="text-sm">媒体库</span>
            </a>
            <a
              href="/admin/categories"
              className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
            >
              <Tag className="h-6 w-6 text-primary" />
              <span className="text-sm">分类标签</span>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
