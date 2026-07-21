import type { VercelRequest, VercelResponse } from '@vercel/node';

// DeepSeek API 配置
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 获取 API Key
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    console.error('DeepSeek API Key not configured');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const { messages, stream = false } = req.body;

    // 验证消息格式
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid messages format' });
    }

    // 构建请求到 DeepSeek API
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

    // 检查 API 响应状态
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({})) as {
        error?: { message?: string }
      };
      console.error('DeepSeek API Error:', response.status, errorData);
      return res.status(response.status).json({
        error: typeof errorData === 'object' && errorData !== null && 'error' in (errorData as any)
  ? (errorData as { error?: { message?: string } }).error?.message || 'API request failed'
  : 'API request failed'
      });
    }

    // 处理流式响应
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
      // 处理非流式响应
      const data = await response.json();
      return res.status(200).json(data);
    }
  } catch (error) {
    console.error('Request error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
}
