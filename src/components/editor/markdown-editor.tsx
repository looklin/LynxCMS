"use client";

import { useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function MarkdownEditor({
  value,
  onChange,
  placeholder = "开始写作...",
  className,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  const insertText = useCallback(
    (before: string, after: string = "") => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selected = value.slice(start, end);
      const newText = value.slice(0, start) + before + selected + after + value.slice(end);
      onChange(newText);

      // Reset cursor
      setTimeout(() => {
        textarea.focus();
        textarea.selectionStart = start + before.length;
        textarea.selectionEnd = start + before.length + selected.length;
      }, 0);
    },
    [value, onChange]
  );

  const toolbarButtons = [
    { label: "B", title: "粗体", action: () => insertText("**", "**"), className: "font-bold" },
    { label: "I", title: "斜体", action: () => insertText("*", "*"), className: "italic" },
    { label: "H1", title: "标题1", action: () => insertText("# ", ""), className: "text-sm font-bold" },
    { label: "H2", title: "标题2", action: () => insertText("## ", ""), className: "text-sm font-bold" },
    { label: "H3", title: "标题3", action: () => insertText("### ", ""), className: "text-sm font-bold" },
    { label: "🔗", title: "链接", action: () => insertText("[", "](url)") },
    { label: "🖼", title: "图片", action: () => insertText("![alt](", ")") },
    { label: "```", title: "代码块", action: () => insertText("\n```\n", "\n```\n") },
    { label: "•", title: "无序列表", action: () => insertText("- ", "") },
    { label: "1.", title: "有序列表", action: () => insertText("1. ", "") },
    { label: ">", title: "引用", action: () => insertText("> ", "") },
    { label: "—", title: "分割线", action: () => insertText("\n---\n", "") },
  ];

  // Simple markdown preview using marked-like rendering
  const renderMarkdown = (text: string): string => {
    if (typeof window === "undefined") return text;
    try {
      // @ts-ignore
      const { marked } = require("marked");
      return marked(text);
    } catch {
      return text;
    }
  };

  return (
    <div className={cn("border rounded-lg overflow-hidden", className)}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 border-b bg-muted/50">
        {toolbarButtons.map((btn, i) => (
          <Button
            key={i}
            variant="ghost"
            size="sm"
            className={cn("h-8 w-8 p-0", btn.className)}
            onClick={btn.action}
            title={btn.title}
          >
            {btn.label}
          </Button>
        ))}
        <div className="ml-auto">
          <Button
            variant={preview ? "default" : "outline"}
            size="sm"
            onClick={() => setPreview(!preview)}
          >
            {preview ? "编辑" : "预览"}
          </Button>
        </div>
      </div>

      {/* Editor / Preview */}
      {preview ? (
        <div
          className="markdown-body p-6 min-h-[400px] max-h-[70vh] overflow-y-auto prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
        />
      ) : (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full min-h-[400px] max-h-[70vh] p-6 resize-none focus:outline-none font-mono text-sm bg-background"
        />
      )}
    </div>
  );
}
