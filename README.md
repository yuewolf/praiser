# Praiser.ai

## 项目说明

`praiser.ai` 是一个 **即时的、风趣的、诗意化的"万物皆可夸"的生成器。**

**永远只输出一句精练的"夸赞金句"。**

页面内容分两部分：

导航 - 位于上方，左侧为文字LOGO，右侧预留

主体 - 默认是一个输入框，用户输入内容，点生成。生成后，显示“金句”卡片，卡片下方有下载、分享按钮，还有“再来一次”，可回到首页。

### 核心功能

1. 输入框（用户输入内容）
2. 输出一句"精练夸赞金句"
3. 生成卡片，可供下载、分享
4. 保持扩展性

## 技术框架

* 前端：Next.js 14 (App Router)
* UI：Tailwind CSS
* 语言：TypeScript
* 部署：Vercel
* 数据库：Supabase（预留）
* 卡片生成：html2canvas (HTML → Canvas)



## 功能说明

### 1. 输入与生成

用户输入任意内容，点击"生成夸赞金句"按钮，系统会生成一句精练的、富有诗意的夸赞。

### 2. 卡片生成

生成的夸赞会自动显示为精美的卡片格式，用户可以：
- 下载卡片为 PNG 图片
- 分享卡片（支持 Web Share API）

### 3. 灵活的配置系统

- 所有 AI 参数，统一通过环境变量配置
- 支持多种 AI 提供商（OpenAI、Anthropic、自定义）
- 提示词、模型、参数均可自定义
- 无需修改代码即可切换配置

### 4. 扩展性

- 支持集成真实的 AI API（OpenAI、Claude 等）
- 支持使用 Supabase 存储历史记录
- 组件化设计，易于扩展新功能

## 运行项目

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置环境变量**
   复制 `.env.example` 为 `.env.local`，并填入你的 API Key。
   ```bash
   cp .env.example .env.local
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

   打开 [http://localhost:3000](http://localhost:3000) 即可访问。



## 部署到 Vercel



## License

MIT

