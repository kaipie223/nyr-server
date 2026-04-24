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

// 获取 API 地址（兼容多端）
const getApiBaseUrl = (): string => {
  // 开发环境使用本地后端服务
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000';
  }
  // 生产环境使用 Vercel 部署的地址（需要替换为你的实际地址）
  return process.env.API_BASE_URL || 'https://your-app.vercel.app';
};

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

/**
 * 发送消息到 AI（非流式响应）
 * @param messages 消息列表
 * @returns AI 回复内容
 */
export const sendChatMessageSync = async (
  messages: ChatMessage[]
): Promise<string> => {
  const apiUrl = `${getApiBaseUrl()}/api/chat`;

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages,
      stream: false,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(errorData.error || `HTTP error ${response.status}`);
  }

  const data: ChatResponse = await response.json();
  
  if (data.error) {
    throw new Error(data.error.message || 'API error');
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('No response content');
  }

  return content;
};
