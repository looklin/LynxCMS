"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Edit, Trash2, Copy } from "lucide-react";

// Mock data
const mockPrompts = [
  {
    id: "1",
    name: "文章生成",
    template: "你是一位专业的内容创作者。请根据以下要求撰写文章：\n\n主题: {{topic}}\n关键词: {{keywords}}\n风格: {{style}}\n字数: {{wordCount}}",
    category: "writing",
    isActive: true,
  },
  {
    id: "2",
    name: "内容摘要",
    template: "请为以下内容生成一段简洁的摘要（{{maxLength}}字以内）：\n\n{{content}}",
    category: "summarize",
    isActive: true,
  },
  {
    id: "3",
    name: "中英翻译",
    template: "请将以下内容翻译成{{targetLang}}：\n\n{{content}}\n\n要求：保持原文语气和专业术语。",
    category: "translate",
    isActive: true,
  },
  {
    id: "4",
    name: "SEO 优化",
    template: "请分析以下内容的 SEO 要素：\n\n{{content}}\n\n请提供：\n1. SEO 标题（60字符以内）\n2. SEO 描述（160字符以内）\n3. 关键词列表",
    category: "seo",
    isActive: true,
  },
  {
    id: "5",
    name: "内容改写",
    template: "请改写以下内容，使其{{style}}：\n\n{{content}}",
    category: "rewrite",
    isActive: false,
  },
];

export default function PromptsPage() {
  const [prompts, setPrompts] = useState(mockPrompts);
  const [editing, setEditing] = useState<string | null>(null);

  const toggleActive = (id: string) => {
    setPrompts(prompts.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
  };

  const deletePrompt = (id: string) => {
    setPrompts(prompts.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Prompt 模板管理</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建模板
        </Button>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">全部</TabsTrigger>
          <TabsTrigger value="writing">写作</TabsTrigger>
          <TabsTrigger value="translate">翻译</TabsTrigger>
          <TabsTrigger value="summarize">摘要</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4">
            {prompts.map((prompt) => (
              <Card key={prompt.id} className={!prompt.isActive ? "opacity-60" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{prompt.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{prompt.category}</Badge>
                        <Badge variant={prompt.isActive ? "default" : "secondary"}>
                          {prompt.isActive ? "启用" : "禁用"}
                        </Badge>
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => toggleActive(prompt.id)}>
                        {prompt.isActive ? "禁用" : "启用"}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setEditing(editing === prompt.id ? null : prompt.id)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deletePrompt(prompt.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {editing === prompt.id && (
                  <CardContent>
                    <Textarea
                      value={prompt.template}
                      className="min-h-[120px] font-mono text-sm"
                      readOnly
                    />
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        {["writing", "translate", "summarize", "seo"].map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-6">
            <div className="grid gap-4">
              {prompts
                .filter((p) => p.category === cat)
                .map((prompt) => (
                  <Card key={prompt.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{prompt.name}</CardTitle>
                      <CardDescription>
                        <pre className="mt-2 text-sm bg-muted p-3 rounded whitespace-pre-wrap">
                          {prompt.template}
                        </pre>
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
