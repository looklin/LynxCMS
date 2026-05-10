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

export default function ArticleEditPage({ params }: { params: Promise<{ articleId: string }> }) {
  const router = useRouter();
  const [title, setTitle] = useState("使用 LLM 赋能内容创作：实践与思考");
  const [content, setContent] = useState("# 使用 LLM 赋能内容创作\n\n大语言模型正在改变内容创作的方式...");
  const [category, setCategory] = useState("ai");
  const [status, setStatus] = useState("DRAFT");
  const [tags, setTags] = useState("LLM, 内容创作, AI");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [showAiPanel, setShowAiPanel] = useState(false);

  const handleSave = () => {
    alert("保存成功！（演示模式）");
  };

  const handlePublish = () => {
    setStatus("PUBLISHED");
    alert("发布成功！（演示模式）");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
          <h1 className="text-2xl font-bold">编辑文章</h1>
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
                placeholder="文章标题"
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
                    <SelectValue />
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
                  placeholder="用逗号分隔"
                />
                <div className="flex flex-wrap gap-1 mt-2">
                  {tags.split(",").map((t, i) => t.trim() && (
                    <Badge key={i} variant="secondary">{t.trim()}</Badge>
                  ))}
                </div>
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
                  placeholder="留空则自动生成"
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
