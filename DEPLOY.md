# Praiser.ai 部署指南

## 1. 准备工作
在部署之前，请确保停止本地开发服务器，以避免文件锁定问题。
- 在终端中按 `Ctrl + C` 停止 `npm run dev`。

## 2. 验证生产构建（本地）
在部署之前，最好先在本地测试生产构建。

```bash
# 构建应用
npm run build

# 启动生产服务器
npm start
```

打开 [http://localhost:3000](http://localhost:3000) 确认一切显示正常（特别是“万物皆有裂痕”标题和语言下拉菜单）。

## 3. 部署到 Vercel（推荐）
最简单的部署方式是使用 [Vercel](https://vercel.com)。

1.  **将代码推送到 GitHub**。
git remote add origin https://github.com/yuewolf/praiser.git
git branch -M main
git push -u origin main
2.  进入 [Vercel Dashboard](https://vercel.com/dashboard) 点击 **"Add New..."** -> **"Project"**。
3.  导入您的 `praiser` 仓库。
4.  **配置环境变量**：
    *   Vercel 会要求输入环境变量。您必须添加以下变量（从您的 `.env.local` 复制）：
        *   `AI_API_KEY`
        *   `AI_API_URL`
        *   `AI_MODEL`
        *   `AI_SYSTEM_PROMPT`
        *   `AI_USER_PROMPT_TEMPLATE`
        *   `AI_EXTRA_PARAMS` (可选)
5.  点击 **"Deploy"**。

## 4. 环境变量清单
确保您的 Vercel 项目包含以下设置：

| 变量名 | 值 |
| :--- | :--- |
| `AI_API_URL` | (您的 AI 提供商 URL, 例如 `https://api.openai.com/v1/chat/completions`) |
| `AI_MODEL` | (您的模型名称, 例如 `gpt-4o`) |
| `AI_API_KEY` | (您的密钥) |
