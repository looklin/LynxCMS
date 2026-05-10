"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Globe, Mail } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "LynxCMS",
    siteDesc: "LLM + CMS 智能内容管理平台",
    siteUrl: "https://lynxcms.com",
    adminEmail: "admin@lynxcms.com",
    postsPerPage: "10",
    openAiKey: "",
    defaultModel: "gpt-4o-mini",
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">站点设置</h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            基本信息
          </CardTitle>
          <CardDescription>配置站点名称、描述和 URL</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>站点名称</Label>
            <Input
              value={settings.siteName}
              onChange={(e) =>
                setSettings({ ...settings, siteName: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>站点描述</Label>
            <Input
              value={settings.siteDesc}
              onChange={(e) =>
                setSettings({ ...settings, siteDesc: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>站点 URL</Label>
            <Input
              value={settings.siteUrl}
              onChange={(e) =>
                setSettings({ ...settings, siteUrl: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              管理员邮箱
            </Label>
            <Input
              type="email"
              value={settings.adminEmail}
              onChange={(e) =>
                setSettings({ ...settings, adminEmail: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>每页文章数</Label>
            <Input
              type="number"
              value={settings.postsPerPage}
              onChange={(e) =>
                setSettings({ ...settings, postsPerPage: e.target.value })
              }
            />
          </div>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            保存设置
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI 配置</CardTitle>
          <CardDescription>配置 OpenAI API 密钥和默认模型</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>OpenAI API Key</Label>
            <Input
              type="password"
              value={settings.openAiKey}
              onChange={(e) =>
                setSettings({ ...settings, openAiKey: e.target.value })
              }
              placeholder="sk-..."
            />
          </div>
          <div className="space-y-2">
            <Label>默认模型</Label>
            <Input
              value={settings.defaultModel}
              onChange={(e) =>
                setSettings({ ...settings, defaultModel: e.target.value })
              }
            />
          </div>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            保存 AI 配置
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
