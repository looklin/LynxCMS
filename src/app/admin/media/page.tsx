"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, Trash2, FileText } from "lucide-react";

// Mock data
const mockMedia = [
  { id: "1", filename: "banner.jpg", mimeType: "image/jpeg", size: 245000, url: "/placeholder.jpg", createdAt: "2026-05-10" },
  { id: "2", filename: "logo.png", mimeType: "image/png", size: 12000, url: "/placeholder.jpg", createdAt: "2026-05-09" },
  { id: "3", filename: "report.pdf", mimeType: "application/pdf", size: 890000, url: "", createdAt: "2026-05-08" },
];

export default function MediaPage() {
  const [media, setMedia] = useState(mockMedia);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const newMedia = {
        id: String(Date.now() + Math.random()),
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        url: file.type.startsWith("image/") ? URL.createObjectURL(file) : "",
        createdAt: new Date().toISOString().split("T")[0],
      };
      setMedia((prev) => [newMedia, ...prev]);
    });
  };

  const deleteMedia = (id: string) => {
    setMedia(media.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">媒体库</h1>
        <Button onClick={handleUpload}>
          <Upload className="mr-2 h-4 w-4" />
          上传文件
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
          accept="image/*,.pdf,.doc,.docx"
        />
      </div>

      {/* Upload zone */}
      <Card
        className="border-dashed cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={handleUpload}
      >
        <CardContent className="flex flex-col items-center justify-center py-16">
          <Upload className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium">点击或拖拽文件上传</p>
          <p className="text-sm text-muted-foreground mt-1">
            支持图片、PDF、文档，最大 10MB
          </p>
        </CardContent>
      </Card>

      {/* Media grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {media.map((item) => (
          <Card key={item.id} className="group overflow-hidden">
            <div className="aspect-square bg-muted flex items-center justify-center relative">
              {item.mimeType.startsWith("image/") ? (
                <ImageIcon className="h-12 w-12 text-muted-foreground" />
              ) : (
                <FileText className="h-12 w-12 text-muted-foreground" />
              )}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteMedia(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-medium truncate">{item.filename}</p>
              <p className="text-xs text-muted-foreground">
                {formatSize(item.size)} · {item.createdAt}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
