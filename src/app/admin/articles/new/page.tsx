"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import AiPanel from "@/components/admin/ai-panel";
import MarkdownEditor from "@/components/editor/markdown-editor";
import { Save, ArrowLeft, Sparkles, Eye } from "lucide-react";

export default function NewArticlePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("DRAFT");
  const [tags, setTags] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [showAiPanel, setShowAiPanel] = useState(false);

  const handleSave = () => {
    alert("草稿保存成功！（演示模式）");
    router.push("/admin/articles");
  };

  const handlePublish = () => {
    alert("发布成功！（演示模式）");
    router.push("/admin/articles");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
          <h1 className="text-2xl font-bold">新建文章</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowAiPanel(!showAiPanel)}>
            <Sparkles className="mr-2 h-4 w-4" />
            AI 助手
          </Button>
          <Button variant="outline" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            保存草稿
          </Button>
          <Button onClick={handlePublish}>
            <Eye className="mr-2 h-4 w-4" />
            发布
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="pt-6">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="输入文章标题"
                className="text-xl font-bold mb-4 border-none px-0 focus-visible:ring-0"
              />
              <MarkdownEditor value={content} onChange={setContent} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>发布设置</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">分类</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai">AI</SelectItem>
                    <SelectItem value="tech">技术</SelectItem>
                    <SelectItem value="design">设计</SelectItem>
                    <SelectItem value="ops">运营</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">状态</label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DRAFT">草稿</SelectItem>
                    <SelectItem value="PUBLISHED">已发布</SelectItem>
                    <SelectItem value="ARCHIVED">已归档</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">标签</label>
                <Input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="用逗号分隔，如: React, Next.js"
                />
                {tags && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {tags.split(",").map((t, i) => t.trim() && (
                      <Badge key={i} variant="secondary">{t.trim()}</Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>SEO 设置</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">SEO 标题</label>
                <Input
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="留空则使用文章标题"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {seoTitle.length}/60
                </p>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">SEO 描述</label>
                <Textarea
                  value={seoDesc}
                  onChange={(e) => setSeoDesc(e.target.value)}
                  placeholder="留空则由 AI 自动生成"
                  className="resize-none"
                  rows={3}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {seoDesc.length}/160
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Panel */}
      {showAiPanel && <AiPanel />}
    </div>
  );
}
