"use client";

import { useState } from "react";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AI_ACTIONS = [
  { id: "generate", label: "生成文章", placeholder: "输入文章主题、大纲或关键词..." },
  { id: "translate", label: "翻译", placeholder: "输入要翻译的内容..." },
  { id: "summarize", label: "生成摘要", placeholder: "输入要摘要的长文..." },
  { id: "rewrite", label: "改写润色", placeholder: "输入要改写的内容..." },
  { id: "tags", label: "生成标签", placeholder: "输入文章标题和内容..." },
];

export default function AiCenterPage() {
  const [activeAction, setActiveAction] = useState("generate");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Additional options for translate
  const [targetLang, setTargetLang] = useState("English");

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");
    try {
      const body: any = { input };
      if (activeAction === "translate") {
        body.targetLang = targetLang;
      }

      const response = await fetch(`/api/ai/${activeAction === "tags" ? "generate" : activeAction}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.success) {
        setOutput(data.content);
      } else {
        setOutput(`错误：${data.error || "AI 调用失败，请检查 API 配置。"}`);
      }
    } catch (e) {
      setOutput(
        "网络请求失败。请确保已配置 OPENAI_API_KEY 环境变量，并启动了开发服务器。"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentAction = AI_ACTIONS.find((a) => a.id === activeAction)!;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          AI 中心
        </h1>
        <p className="text-muted-foreground mt-1">
          使用 AI 辅助内容创作、翻译、摘要和改写
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {AI_ACTIONS.map((action) => (
          <button
            key={action.id}
            onClick={() => {
              setActiveAction(action.id);
              setInput("");
              setOutput("");
            }}
            className={`p-4 rounded-lg border text-center transition-all ${
              activeAction === action.id
                ? "border-primary bg-primary/5 text-primary"
                : "hover:bg-accent"
            }`}
          >
            <p className="font-medium">{action.label}</p>
          </button>
        ))}
      </div>

      {/* Main Input/Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{currentAction.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeAction === "translate" && (
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-sm text-muted-foreground mb-1 block">目标语言</label>
                  <Select value={targetLang} onValueChange={setTargetLang}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="日本語">日本語</SelectItem>
                      <SelectItem value="한국어">한국어</SelectItem>
                      <SelectItem value="Français">Français</SelectItem>
                      <SelectItem value="Español">Español</SelectItem>
                      <SelectItem value="中文">中文</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            <Textarea
              placeholder={currentAction.placeholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[300px]"
            />
            <Button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  AI 处理中...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  执行 {currentAction.label}
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">生成结果</CardTitle>
              {output && (
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? "已复制" : "复制"}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="min-h-[300px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                  <p>AI 正在处理中...</p>
                </div>
              </div>
            ) : output ? (
              <div className="min-h-[300px] whitespace-pre-wrap bg-muted rounded-lg p-4 text-sm">
                {output}
              </div>
            ) : (
              <div className="min-h-[300px] flex items-center justify-center text-muted-foreground">
                <p>输入内容后点击执行按钮</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Stats */}
      <Card>
        <CardHeader>
          <CardTitle>今日 AI 统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-muted-foreground">调用次数</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">89,400</p>
              <p className="text-xs text-muted-foreground">消耗 Token</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">12</p>
              <p className="text-xs text-muted-foreground">生成文章</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">¥1.20</p>
              <p className="text-xs text-muted-foreground">估算费用</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
