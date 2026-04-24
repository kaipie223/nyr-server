# DeepSeek 集成文档

> NYR 农智助 AI 对话功能集成指南

## 目录

1. [项目概述](#1-项目概述)
2. [技术架构](#2-技术架构)
3. [环境准备](#3-环境准备)
4. [后端实现](#4-后端实现)
5. [前端实现](#5-前端实现)
6. [流式响应原理](#6-流式响应原理)
7. [部署指南](#7-部署指南)
8. [测试方案](#8-测试方案)
9. [安全最佳实践](#9-安全最佳实践)
10. [常见问题](#10-常见问题)

---

## 1. 项目概述

### 1.1 功能介绍

农智助 AI 对话功能基于 DeepSeek 大语言模型，为用户提供智能农业金融咨询服务。用户可以通过自然语言与 AI 助手交互，咨询农业政策、信用贷款、农业技术等问题。

### 1.2 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 前端 | Taro 4.x + Vue 3 + TypeScript | 跨平台小程序框架 |
| 后端 | Vercel Serverless Functions | 无服务器函数 |
| AI 服务 | DeepSeek API v1.5.4 | DeepSeek-V3 模型 |
| 通信协议 | SSE (Server-Sent Events) | 流式响应 |

### 1.3 项目结构

```
nyr/
├── server/                      # 后端服务
│   ├── api/
│   │   └── chat.ts             # DeepSeek API 代理
│   ├── vercel.json             # Vercel 配置文件
│   ├── package.json
│   └── tsconfig.json
├── src/
│   └── pages/
│       └── ai/
│           ├── ai.tsx          # AI 对话页面组件
│           ├── ai.less         # 页面样式
│           └── services/
│               └── chatService.ts  # API 调用服务
├── .env.development            # 开发环境变量
└── .env.production             # 生产环境变量
```

---

## 2. 技术架构

### 2.1 整体架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                         用户层                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │  微信小程序  │  │     H5      │  │   其他平台   │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
└─────────┼────────────────┼────────────────┼─────────────────────┘
          │                │                │
          ▼                ▼                ▼
┌─────────────────────────────────────────────────────────────────┐
│                        前端层 (Taro)                              │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │                    chatService.ts                        │     │
│  │  • sendChatMessage()  - 流式调用                         │     │
│  │  • sendChatMessageSync() - 同步调用                       │     │
│  └──────────────────────────┬──────────────────────────────┘     │
│                             │ Fetch API                          │
└─────────────────────────────┼───────────────────────────────────┘
                              │ HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    后端代理层 (Vercel Serverless)                 │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │                      /api/chat                           │     │
│  │  • 接收前端请求                                              │     │
│  │  • 注入 API Key                                            │     │
│  │  • 转发到 DeepSeek                                         │     │
│  │  • 流式转发响应                                             │     │
│  └──────────────────────────┬──────────────────────────────┘     │
│                             │ 环境变量: DEEPSEEK_API_KEY           │
└─────────────────────────────┼───────────────────────────────────┘
                              │ HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     AI 服务层 (DeepSeek)                         │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │              https://api.deepseek.com                    │     │
│  │              Model: deepseek-chat (DeepSeek-V3)          │     │
│  └─────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 为什么需要后端代理？

```
┌────────────────────────────────────────────────────────────────┐
│  直接调用 (不安全)                后端代理 (安全)                │
│ ──────────────────────         ──────────────────────         │
│                                                                 │
│  [微信小程序]                          [微信小程序]              │
│       │                                    │                   │
│       │  API Key 暴露在前端代码            │  无敏感信息          │
│       ▼                                    ▼                   │
│  [DeepSeek API]          vs      [Vercel Serverless]           │
│       ▲                      │      │                          │
│       │                      │      ├── API Key 存储在环境变量  │
│  任何人可查看/盗用              │      ├── 后端处理所有逻辑       │
│  的 JavaScript 代码            │      └── 只暴露接口给前端      │
└────────────────────────────────────────────────────────────────┘
```

**核心原因：**
1. **安全性**：API Key 存储在服务端环境变量，前端代码无法访问
2. **跨域支持**：绕过浏览器跨域限制
3. **流量控制**：统一管理 API 调用频率和配额
4. **错误处理**：在服务端统一处理异常情况

---

## 3. 环境准备

### 3.1 获取 DeepSeek API Key

**步骤 1：注册/登录 DeepSeek 平台**

访问 [DeepSeek 开放平台](https://platform.deepseek.com/)，使用手机号或邮箱注册账号。

**步骤 2：创建 API Key**

1. 登录后进入控制台
2. 点击左侧菜单 **API Keys**
3. 点击 **Create API Key** 按钮
4. 输入 Key 名称（如 `nyr-wechat-app`）
5. 复制生成的 Key，格式类似：`sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

> ⚠️ **重要提示**：
> - API Key 只显示一次，请妥善保存
> - 不要将 Key 提交到 Git 仓库
> - 定期轮换 Key 以提高安全性

**步骤 3：充值/查看额度**

1. 进入 **账户中心** → **充值**
2. DeepSeek 提供一定的免费额度，新用户可先用免费额度测试
3. 查看调用价格：https://platform.deepseek.com/docs/pricing

### 3.2 环境变量配置

#### 开发环境 (.env.development)

```bash
# DeepSeek API 后端服务地址
# 开发环境：本地 Vercel 开发服务器
API_BASE_URL=http://localhost:3000
```

#### 生产环境 (.env.production)

```bash
# DeepSeek API 后端服务地址
# 部署后替换为实际的 Vercel 应用地址
API_BASE_URL=https://your-nyr-server.vercel.app
```

> 💡 **提示**：`.env.*` 文件已加入 `.gitignore`，不会被提交到 Git 仓库。

### 3.3 安装后端依赖

```bash
cd server
npm install
```

**server/package.json 依赖：**

```json
{
  "dependencies": {
    "@vercel/node": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0"
  }
}
```

---

## 4. 后端实现

### 4.1 核心代码 (server/api/chat.ts)

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';

// DeepSeek API 配置
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // ─────────────────────────────────────────────────────────────
  // 1. 方法验证：只允许 POST 请求
  // ─────────────────────────────────────────────────────────────
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // ─────────────────────────────────────────────────────────────
  // 2. 获取 API Key（从环境变量）
  // ─────────────────────────────────────────────────────────────
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    console.error('DeepSeek API Key not configured');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    // ─────────────────────────────────────────────────────────
    // 3. 解析请求参数
    // ─────────────────────────────────────────────────────────
    const { messages, stream = false } = req.body;

    // 验证消息格式
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid messages format' });
    }

    // ─────────────────────────────────────────────────────────
    // 4. 调用 DeepSeek API
    // ─────────────────────────────────────────────────────────
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: messages,
        stream: stream,
      }),
    });

    // ─────────────────────────────────────────────────────────
    // 5. 处理 API 错误响应
    // ─────────────────────────────────────────────────────────
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('DeepSeek API Error:', response.status, errorData);
      return res.status(response.status).json({
        error: errorData.error?.message || 'API request failed'
      });
    }

    // ─────────────────────────────────────────────────────────
    // 6. 处理流式响应
    // ─────────────────────────────────────────────────────────
    if (stream) {
      // 设置 SSE 响应头
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        return res.status(500).json({ error: 'Stream not available' });
      }

      try {
        // 持续读取流数据并转发
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          // 转发 DeepSeek 的流式数据
          res.write(chunk);
        }
        res.end();
      } catch (streamError) {
        console.error('Stream error:', streamError);
        res.end();
      }
    } else {
      // ─────────────────────────────────────────────────────
      // 7. 处理非流式响应
      // ─────────────────────────────────────────────────────
      const data = await response.json();
      return res.status(200).json(data);
    }
  } catch (error) {
    // ─────────────────────────────────────────────────────────
    // 8. 统一错误处理
    // ─────────────────────────────────────────────────────────
    console.error('Request error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
}
```

### 4.2 代码详解

#### 4.2.1 请求流程

```
POST /api/chat
    │
    ├─→ 1. 验证请求方法 (POST)
    │
    ├─→ 2. 获取环境变量中的 API Key
    │
    ├─→ 3. 解析请求体 { messages, stream }
    │
    ├─→ 4. 调用 DeepSeek API (携带 Key)
    │
    ├─→ 5. 处理响应
    │       │
    │       ├─→ stream=true: 流式转发
    │       └─→ stream=false: 返回完整响应
    │
    └─→ 6. 错误处理
```

#### 4.2.2 关键配置

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `DEEPSEEK_API_URL` | `https://api.deepseek.com/chat/completions` | DeepSeek 聊天完成接口 |
| `DEEPSEEK_MODEL` | `deepseek-chat` | 模型名称 (DeepSeek-V3) |
| `stream` | `true/false` | 是否启用流式输出 |

#### 4.2.3 消息格式

DeepSeek API 接受的消息格式：

```typescript
interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// 示例
const messages = [
  {
    role: 'system',
    content: '你是农智助，一个专业的农业金融助手。'
  },
  {
    role: 'user',
    content: '如何提高我的信用分？'
  }
];
```

### 4.3 Vercel 配置文件 (server/vercel.json)

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/chat",
      "dest": "/api/chat.ts"
    }
  ]
}
```

**配置说明：**

| 字段 | 说明 |
|------|------|
| `version: 2` | Vercel 2.0 构建配置格式 |
| `builds[].src` | 匹配 server/api 目录下所有 .ts 文件 |
| `builds[].use` | 使用 @vercel/node 构建器 |
| `routes[].src` | 访问路径 /api/chat |
| `routes[].dest` | 映射到 /api/chat.ts 文件 |

---

## 5. 前端实现

### 5.1 类型定义 (src/pages/ai/services/chatService.ts)

```typescript
// 消息类型定义
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// API 响应类型
interface ChatResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
    finish_reason?: string;
  }>;
  error?: {
    message?: string;
    type?: string;
  };
}

// 流式事件类型
export interface StreamEvent {
  choices?: Array<{
    delta?: {
      content?: string;
    };
    finish_reason?: string;
  }>;
}
```

### 5.2 API 地址获取

```typescript
// 获取 API 地址（兼容多端）
const getApiBaseUrl = (): string => {
  // 开发环境使用本地后端服务
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000';
  }
  // 生产环境使用 Vercel 部署的地址
  return process.env.API_BASE_URL || 'https://your-app.vercel.app';
};
```

> ⚠️ **注意**：微信小程序需要在微信公众平台配置合法域名，否则无法请求非 HTTPS 地址。

### 5.3 流式消息发送

```typescript
/**
 * 发送消息到 AI（流式响应）
 * @param messages 消息列表
 * @param onChunk 收到数据块的回调
 * @param onComplete 完成回调
 * @param onError 错误回调
 */
export const sendChatMessage = async (
  messages: ChatMessage[],
  onChunk: (content: string) => void,
  onComplete: () => void,
  onError: (error: string) => void
): Promise<void> => {
  const apiUrl = `${getApiBaseUrl()}/api/chat`;

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(errorData.error || `HTTP error ${response.status}`);
    }

    // 处理流式响应
    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Stream not available');
    }

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') {
            onComplete();
            return;
          }
          try {
            const event: StreamEvent = JSON.parse(data);
            const content = event.choices?.[0]?.delta?.content;
            if (content) {
              onChunk(content);
            }
          } catch (parseError) {
            console.error('Parse error:', parseError);
          }
        }
      }
    }

    onComplete();
  } catch (error) {
    console.error('Chat error:', error);
    onError(error instanceof Error ? error.message : 'Network error');
  }
};
```

### 5.4 AI 页面组件 (src/pages/ai/ai.tsx)

```typescript
import { View, Text, Input, Button, ScrollView } from '@tarojs/components';
import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from './services/chatService';
import './ai.less';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function AI() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: '您好，张伯伯！我是农智助，您的贴身农业金融小管家。有什么想了解的吗？比如"怎么提高信用分"或者"最近有什么惠农政策"？'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef<any>(null);

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      setTimeout(() => {
        scrollRef.current?.scrollToBottom?.();
      }, 100);
    }
  }, [messages]);

  // 发送消息
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: input.trim()
    };

    // 添加用户消息
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setError('');

    // 添加空的 AI 消息占位
    const aiMessageIndex = newMessages.length;
    setMessages([...newMessages, { role: 'assistant', content: '' }]);
    setIsLoading(true);

    // 收集流式响应
    let fullResponse = '';
    
    await sendChatMessage(
      newMessages,
      // onChunk: 收到数据块
      (chunk) => {
        fullResponse += chunk;
        setMessages((prev) => {
          const updated = [...prev];
          if (updated[aiMessageIndex]) {
            updated[aiMessageIndex].content = fullResponse;
          }
          return updated;
        });
      },
      // onComplete: 完成
      () => {
        setIsLoading(false);
      },
      // onError: 错误
      (errorMsg) => {
        setIsLoading(false);
        setError(errorMsg);
        setMessages((prev) => {
          const updated = [...prev];
          if (updated[aiMessageIndex]) {
            updated[aiMessageIndex].content = `抱歉，发生了错误：${errorMsg}。请稍后再试。`;
          }
          return updated;
        });
      }
    );
  };

  return (
    <View className="ai-page">
      {/* 顶部标题 */}
      <View className="ai-header">
        <View className="ai-avatar"></View>
        <View className="ai-info">
          <Text className="ai-name">农智助</Text>
          <Text className="ai-status">DeepSeek AI 智能助手</Text>
        </View>
      </View>

      {/* 错误提示 */}
      {error && (
        <View className="error-tip">
          <Text>{error}</Text>
        </View>
      )}

      {/* 聊天区域 */}
      <ScrollView 
        className="chat-area"
        scrollY
        scrollWithAnimation
        scrollTop={messages.length * 1000}
        ref={scrollRef}
      >
        {messages.map((msg, idx) => (
          <View 
            key={idx} 
            className={`chat-item ${msg.role === 'user' ? 'user-msg' : 'ai-msg'}`}
          >
            <View className="chat-avatar"></View>
            <View className="chat-content">
              {msg.role === 'assistant' && isLoading && idx === messages.length - 1 && !msg.content ? (
                <View className="loading-dots">
                  <Text className="dot">·</Text>
                  <Text className="dot">·</Text>
                  <Text className="dot">·</Text>
                </View>
              ) : (
                <Text>{msg.content}</Text>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* 输入区域 */}
      <View className="input-area">
        <Input
          className="chat-input"
          value={input}
          onInput={(e) => setInput(e.detail.value)}
          placeholder="输入您的问题..."
          confirmType="send"
          onConfirm={handleSend}
          disabled={isLoading}
        />
        <Button 
          className={`send-btn ${isLoading ? 'loading' : ''}`} 
          onClick={handleSend}
          disabled={isLoading}
        >
          {isLoading ? '发送中' : '发送'}
        </Button>
      </View>
    </View>
  );
}
```

### 5.5 组件状态管理

```
messages 状态：
┌──────────────────────────────────────────────────────────┐
│ [                                                          │
│   { role: 'assistant', content: '您好，我是农智助...' },  │
│   { role: 'user', content: '如何申请贷款？' },              │
│   { role: 'assistant', content: '申请贷款需要...' }        │
│ ]                                                          │
└──────────────────────────────────────────────────────────┘

┌─────────┬────────────┬────────────────────────────────────┐
│   状态   │     值      │              说明                  │
├─────────┼────────────┼────────────────────────────────────┤
│ messages│ ChatMessage[]│ 对话历史                          │
│ input   │ string      │ 当前输入框内容                    │
│ isLoading│ boolean    │ 是否正在等待回复                  │
│ error   │ string      │ 错误信息                          │
└─────────┴────────────┴────────────────────────────────────┘
```

---

## 6. 流式响应原理

### 6.1 什么是 SSE (Server-Sent Events)？

SSE 是一种允许服务器向浏览器推送实时更新的技术，适用于 AI 逐字生成响应的场景。

```
传统请求：                    SSE 流式请求：
┌────────┐                  ┌────────┐
│ Client │ ──── Request ───→│ Server │
│        │ ←─── Response ───│        │  (等待完成)
└────────┘                  └────────┘

┌────────┐                  ┌────────┐
│ Client │ ──── Request ───→│ Server │
│   ↓    │ ←─── chunk 1 ────│        │
│ 处理   │ ←─── chunk 2 ────│        │  (实时推送)
│   ↓    │ ←─── chunk 3 ────│        │
│   ↓    │ ←─── [DONE] ─────│        │
└────────┘                  └────────┘
```

### 6.2 DeepSeek 流式响应格式

```typescript
// 每个数据块格式
data: {"id":"chatcmpl-xxx","object":"chat.completion.chunk","created":1234567890,"model":"deepseek-chat","choices":[{"index":0,"delta":{"content":"你"},"finish_reason":null}]}

data: {"id":"chatcmpl-xxx","object":"chat.completion.chunk","created":1234567890,"model":"deepseek-chat","choices":[{"index":0,"delta":{"content":"好"},"finish_reason":null}]}

data: {"id":"chatcmpl-xxx","object":"chat.completion.chunk","created":1234567890,"model":"deepseek-chat","choices":[{"index":0,"delta":{"content":"！"},"finish_reason":null}]}

data: [DONE]
```

### 6.3 数据解析流程

```
原始数据块
     │
     ├─→ "data: {...chunk1...}\n"
     ├─→ "data: {...chunk2...}\n"
     ├─→ "data: {...chunk3...}\n"
     │
     ▼
按 '\n' 分割
     │
     ▼
["data: {...}", "data: {...}", ""]
     │
     ▼
去掉 "data: " 前缀
     │
     ▼
JSON.parse() 解析
     │
     ▼
提取 delta.content
     │
     ▼
拼接成完整回复
```

### 6.4 后端流式处理

```typescript
if (stream) {
  // 设置 SSE 响应头
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  // 获取 DeepSeek 响应的流
  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  // 持续读取并转发
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    // 解码并发送
    const chunk = decoder.decode(value);
    res.write(chunk);  // 直接转发原始数据
  }
  res.end();
}
```

### 6.5 前端流式处理

```typescript
const reader = response.body?.getReader();
const decoder = new TextDecoder();
let buffer = '';

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  // 累积数据
  buffer += decoder.decode(value, { stream: true });
  
  // 按换行分割
  const lines = buffer.split('\n');
  
  // 保留未完成的一行
  buffer = lines.pop() || '';

  // 处理每行数据
  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const data = line.slice(6);
      
      // 检查结束标记
      if (data === '[DONE]') {
        onComplete();
        return;
      }

      // 解析并提取内容
      const event = JSON.parse(data);
      const content = event.choices?.[0]?.delta?.content;
      if (content) {
        onChunk(content);
      }
    }
  }
}
```

---

## 7. 部署指南

### 7.1 本地开发

#### 步骤 1：启动后端服务

```bash
cd server

# 安装依赖
npm install

# 启动开发服务器
npm run dev
# 或
vercel dev
```

服务启动后运行在 `http://localhost:3000`

#### 步骤 2：配置环境变量

创建 `server/.env.local` 文件：

```bash
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

#### 步骤 3：启动前端

```bash
# 在项目根目录
npm run dev:weapp  # 微信小程序
# 或
npm run dev:h5     # H5
```

### 7.2 Vercel 部署

#### 方式一：通过 Vercel CLI 部署

```bash
cd server

# 登录 Vercel
vercel login

# 部署到测试环境
vercel

# 部署到生产环境
vercel --prod
```

#### 方式二：通过 GitHub 集成部署

1. 将 `server` 目录推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 **Import Project**
4. 选择你的 GitHub 仓库
5. 配置构建命令：
   - **Framework Preset**: Other
   - **Build Command**: (留空)
   - **Output Directory**: (留空)
6. 添加环境变量：
   - `DEEPSEEK_API_KEY`: 你的 API Key
7. 点击 **Deploy**

#### 步骤 3：配置自定义域名（可选）

1. 在 Vercel 项目设置中点击 **Domains**
2. 输入你的域名
3. 添加 DNS 记录
4. 等待验证

#### 步骤 4：更新前端配置

部署成功后，修改 `.env.production`：

```bash
API_BASE_URL=https://your-app.vercel.app
```

### 7.3 微信小程序域名配置

由于微信小程序只允许请求已备案的 HTTPS 域名，需要进行以下配置：

1. 登录 [微信公众平台](https://mp.weixinqq.com/)
2. 进入 **开发管理** → **开发设置**
3. 在 **服务器域名** 中添加：
   - `request 合法域名`：你的 Vercel 域名
   - `uploadFile 合法域名`：如需文件上传
   - `downloadFile 合法域名`：如需文件下载

> ⚠️ **注意**：域名必须已备案，且支持 HTTPS。

### 7.4 部署检查清单

```
□ DeepSeek API Key 已配置到 Vercel 环境变量
□ 后端服务已成功部署
□ 生产环境 API 地址已更新
□ 微信小程序域名白名单已配置
□ 小程序已上传并通过审核（体验版/正式版）
```

---

## 8. 测试方案

### 8.1 API 测试（使用 cURL）

```bash
# 测试非流式请求
curl -X POST https://your-app.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "你好，请介绍一下自己"}
    ],
    "stream": false
  }'

# 测试流式请求
curl -N -X POST https://your-app.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "你好，请介绍一下自己"}
    ],
    "stream": true
  }'
```

### 8.2 预期响应

**非流式响应：**

```json
{
  "id": "chatcmpl-xxx",
  "object": "chat.completion",
  "created": 1234567890,
  "model": "deepseek-chat",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "你好！我是农智助..."
      },
      "finish_reason": "stop"
    }
  ]
}
```

**流式响应片段：**

```json
data: {"id":"chatcmpl-xxx","choices":[{"delta":{"content":"你"},"finish_reason":null}]}
data: {"id":"chatcmpl-xxx","choices":[{"delta":{"content":"好"},"finish_reason":null}]}
data: [DONE]
```

### 8.3 错误测试用例

| 测试场景 | 预期状态码 | 响应 |
|---------|----------|------|
| GET 请求 | 405 | `{ error: "Method not allowed" }` |
| 缺少 API Key | 500 | `{ error: "Server configuration error" }` |
| 无效消息格式 | 400 | `{ error: "Invalid messages format" }` |
| API Key 错误 | 401/403 | `{ error: "..." }` |
| DeepSeek 服务异常 | 502/503 | `{ error: "..." }` |

### 8.4 前端功能测试

```
测试用例：
□ 发送消息后显示加载动画
□ AI 回复逐字显示（打字机效果）
□ 错误时显示友好提示
□ 输入框清空后发送按钮状态正确
□ 滚动到最新消息
□ 网络错误时重试机制
```

---

## 9. 安全最佳实践

### 9.1 API Key 安全

```
❌ 错误做法：                        ✅ 正确做法：
─────────────────────              ─────────────────────
// 硬编码在前端代码                   // 存储在环境变量
const API_KEY = 'sk-xxx';          const apiKey = process.env.DEEPSEEK_API_KEY;

// 提交到 Git 仓库                   // 添加到 .gitignore
git add .                          # .env
git commit -m "add key"            # .env.*

// 日志输出 Key                      // 日志脱敏
console.log(key);                  console.log('Key loaded:', key.slice(0, 4) + '...');
```

### 9.2 请求验证

后端应添加更多验证：

```typescript
// 验证消息数量（防止恶意大量消息）
if (messages.length > 20) {
  return res.status(400).json({ error: 'Too many messages' });
}

// 验证单条消息长度
for (const msg of messages) {
  if (msg.content.length > 4000) {
    return res.status(400).json({ error: 'Message too long' });
  }
}
```

### 9.3 速率限制

建议在 Vercel 配置文件或代码中添加速率限制：

```typescript
// 简单的速率限制（基于 IP）
const rateLimit = new Map();
const LIMIT = 10; // 每分钟 10 次
const WINDOW = 60 * 1000; // 1 分钟

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const ip = req.headers['x-forwarded-for'] || 'unknown';
  const now = Date.now();
  
  const record = rateLimit.get(ip);
  if (record && now - record.start < WINDOW) {
    if (record.count >= LIMIT) {
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }
    record.count++;
  } else {
    rateLimit.set(ip, { start: now, count: 1 });
  }
  
  // ... 继续处理
}
```

### 9.4 敏感信息过滤

```typescript
// 移除响应中的敏感信息
const sanitizedResponse = {
  ...response,
  // 只返回必要字段
};

// 错误日志脱敏
console.error('API Error:', {
  status: error.status,
  message: error.message,
  timestamp: new Date().toISOString()
});
```

### 9.5 HTTPS 强制

确保所有请求通过 HTTPS：

```typescript
// 在 Vercel 配置中强制 HTTPS
// vercel.json
{
  "routes": [
    { "src": "/api/(.*)", "headers": { "Location": "https://$host/$1" } }
  ]
}
```

---

## 10. 常见问题

### Q1: 部署后提示 "Server configuration error"

**原因**：环境变量 `DEEPSEEK_API_KEY` 未配置

**解决**：
1. 登录 Vercel Dashboard
2. 进入项目 → Settings → Environment Variables
3. 添加变量：
   - Name: `DEEPSEEK_API_KEY`
   - Value: `sk-xxxxxxxxxxxxxxxx`（你的 API Key）
4. 重新部署或在 Build & Development 设置中添加强制重新部署

### Q2: 小程序请求失败，提示域名不合法

**原因**：未在微信公众平台配置服务器域名

**解决**：
1. 登录 [微信公众平台](https://mp.weixinqq.com/)
2. 开发 → 开发管理 → 开发设置
3. 配置 `request 合法域名` 为你的 Vercel 地址
4. 确保域名已备案且支持 HTTPS

### Q3: 流式响应中断或不稳定

**可能原因**：
- Vercel 函数超时（默认 10 秒）
- 网络连接不稳定

**解决**：
1. 增加 Vercel 函数的超时时间
2. 在前端添加重试机制
3. 考虑使用 Vercel Pro 套餐获得更长超时时间

### Q4: API 响应很慢

**可能原因**：
- DeepSeek 服务端负载高
- 请求消息过长

**解决**：
1. 限制单次请求的消息数量
2. 考虑添加请求队列
3. 监控 DeepSeek 服务状态

### Q5: 如何切换到其他 AI 模型？

**步骤**：
1. 修改 `server/api/chat.ts` 中的模型名称
2. 重新部署

```typescript
// DeepSeek-V3
const DEEPSEEK_MODEL = 'deepseek-chat';

// DeepSeek-Coder（编程场景）
// const DEEPSEEK_MODEL = 'deepseek-coder';
```

### Q6: 如何添加系统提示词？

**方法一：前端发送时添加**

```typescript
const messages = [
  {
    role: 'system',
    content: '你是一个专业的农业金融助手，回答要简洁明了。'
  },
  {
    role: 'user',
    content: '如何申请贷款？'
  }
];
```

**方法二：后端统一添加**

```typescript
// 在 server/api/chat.ts 中
const systemPrompt = {
  role: 'system',
  content: '你是农智助，一个专业的农业金融助手。请用简洁友好的语言回答用户问题。'
};

const allMessages = [systemPrompt, ...messages];
```

### Q7: 如何监控 API 使用量？

**方法**：
1. DeepSeek 平台控制台 → API Keys → 查看使用统计
2. Vercel Dashboard → Analytics 查看请求量
3. 添加自定义埋点统计

### Q8: 如何降低成本？

**建议**：
1. 限制上下文长度，避免发送过多历史消息
2. 使用流式响应减少等待时间
3. 设置消息频率限制
4. 定期查看 DeepSeek 定价页面优化成本

---

## 附录

### A. DeepSeek API 文档

- 官方文档：https://platform.deepseek.com/docs
- API 定价：https://platform.deepseek.com/docs/pricing
- 状态页面：https://status.deepseek.com

### B. Vercel 文档

- Serverless Functions：https://vercel.com/docs/functions
- 环境变量：https://vercel.com/docs/environment-variables
- 部署配置：https://vercel.com/docs/projects/project-configuration

### C. 相关资源

| 资源 | 链接 |
|------|------|
| Taro 框架 | https://taro.jd.com |
| Vue 3 文档 | https://vuejs.org |
| SSE 规范 | https://html.spec.whatwg.org/multipage/server-sent-events.html |
| 微信小程序开发 | https://developers.weixin.qq.com/miniprogram/dev/framework/ |

---

*文档版本：1.0.0*  
*最后更新：2026-04-24*  
*维护者：NYR 开发团队*
