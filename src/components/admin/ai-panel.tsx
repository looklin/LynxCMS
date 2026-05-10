"use client";

import { useState } from "react";
import { Sparkles, Loader2, Copy, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AiPanelProps {
  onInsert?: (content: string) => void;
  onClose?: () => void;
}

export default function AiPanel({ onInsert, onClose }: AiPanelProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState("generate");
  const [copied, setCopied] = useState(false);

  const handleAction = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/ai/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await response.json();
      if (data.success) {
        setOutput(data.content);
      } else {
        setOutput(`错误：${data.error || "AI 调用失败"}`);
      }
    } catch (e) {
      setOutput("网络请求失败，请检查 API 配置。");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsert = () => {
    onInsert?.(output);
  };

  const actionLabels: Record<string, string> = {
    generate: "生成文章",
    translate: "翻译",
    summarize: "生成摘要",
    rewrite: "改写润色",
  };

  return (
    <Card className="w-full max-w-md p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">AI 助手</h3>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Tabs value={action} onValueChange={setAction}>
        <TabsList className="w-full">
          <TabsTrigger value="generate" className="flex-1">生成</TabsTrigger>
          <TabsTrigger value="translate" className="flex-1">翻译</TabsTrigger>
          <TabsTrigger value="summarize" className="flex-1">摘要</TabsTrigger>
          <TabsTrigger value="rewrite" className="flex-1">改写</TabsTrigger>
        </TabsList>
      </Tabs>

      <Textarea
        placeholder={
          action === "generate"
            ? "输入文章主题或大纲..."
            : action === "translate"
            ? "输入要翻译的内容..."
            : action === "summarize"
            ? "输入要摘要的内容..."
            : "输入要改写的内容..."
        }
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="min-h-[120px]"
      />

      <Button onClick={handleAction} disabled={loading || !input.trim()} className="w-full">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            AI 处理中...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            {actionLabels[action]}
          </>
        )}
      </Button>

      {output && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">生成结果：</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
              {onInsert && (
                <Button variant="outline" size="sm" onClick={handleInsert}>
                  插入编辑器
                </Button>
              )}
            </div>
          </div>
          <div className="bg-muted rounded-lg p-3 text-sm whitespace-pre-wrap max-h-[300px] overflow-y-auto">
            {output}
          </div>
        </div>
      )}
    </Card>
  );
}
