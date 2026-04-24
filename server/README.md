# DeepSeek API 集成后端服务

这是一个为 NYR 农业小程序提供 AI 对话功能的 Vercel Serverless 后端服务。

## 功能特性

- ✅ 安全代理 DeepSeek API 请求
- ✅ 支持流式响应（打字机效果）
- ✅ 支持 H5 和微信小程序
- ✅ 免费部署到 Vercel

## 快速开始

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local`，并填入你的 DeepSeek API Key：

```bash
cp .env.example .env.local
```

编辑 `.env.local`：

```env
DEEPSEEK_API_KEY=sk-your-actual-api-key
```

### 3. 本地开发

```bash
npm run dev
```

后端服务将在 http://localhost:3000 运行。

### 4. 测试 API

发送 POST 请求到 http://localhost:3000/api/chat：

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "你好"}
    ],
    "stream": false
  }'
```

## 部署到 Vercel

### 方式一：通过 GitHub 部署（推荐）

1. 将 `server` 文件夹推送到 GitHub 仓库
2. 在 Vercel 导入项目，选择 GitHub 仓库
3. 在 Vercel 控制台添加环境变量：
   - 名称：`DEEPSEEK_API_KEY`
   - 值：你的 DeepSeek API Key
4. 点击 Deploy

### 方式二：通过 Vercel CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd server
vercel

# 设置生产环境
vercel --prod
```

部署时需要在 Vercel 控制台添加 `DEEPSEEK_API_KEY` 环境变量。

## API 文档

### POST /api/chat

发送消息并获取 AI 回复。

**请求体：**

```json
{
  "messages": [
    {"role": "user", "content": "你的问题"},
    {"role": "assistant", "content": "AI 的回复（可选）"}
  ],
  "stream": true  // 是否使用流式响应
}
```

**响应（非流式）：**

```json
{
  "choices": [
    {
      "message": {
        "content": "AI 的回复内容"
      }
    }
  ]
}
```

**响应（流式）：**

使用 Server-Sent Events (SSE)，每个数据块格式为：

```
data: {"choices":[{"delta":{"content":"部"}}]}
data: {"choices":[{"delta":{"content":"分"}}]}
...
data: [DONE]
```

## 安全说明

- ✅ API Key 存储在后端环境变量中，不会暴露给前端
- ✅ 只允许 POST 请求
- ✅ 验证请求格式
- ✅ 错误处理和日志记录

## 常见问题

### Q: 如何获取 DeepSeek API Key？

访问 https://platform.deepseek.com/api_keys 注册并创建 API Key。

### Q: Vercel 免费套餐有限制吗？

Vercel Hobby 套餐：
- 每月 100GB 带宽
- 10GB 存储
- 100 小时 Serverless 函数执行
- 适合个人项目和学习使用

### Q: 微信小程序如何使用？

1. 将 Vercel 应用域名（如 `your-app.vercel.app`）添加到微信公众平台的服务器域名白名单
2. 在 `.env.production` 中配置 `API_BASE_URL` 为你的 Vercel 地址
3. 重新编译小程序即可

## 技术栈

- TypeScript
- Vercel Serverless Functions
- DeepSeek API
