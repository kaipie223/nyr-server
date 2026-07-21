/**
 * 腾讯云 SCF Web 函数 Handler
 * Web 函数会直接暴露 HTTP 接口，自动生成 URL
 */

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

export async function main(event: any, context: any): Promise<any> {
  // 获取 HTTP 请求方法和路径
  const httpMethod = event.httpMethod || event.requestContext?.http?.method || 'GET';
  const path = event.path || event.requestContext?.http?.path || '/';

  console.log(`收到请求: ${httpMethod} ${path}`);

  // CORS 预检请求
  if (httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: '',
    };
  }

  // 只允许 POST 请求
  if (httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  // 获取 API Key
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    console.error('缺少 DEEPSEEK_API_KEY 环境变量');
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Server configuration error' }),
    };
  }

  try {
    // 解析请求体
    const body = JSON.parse(event.body || '{}');+
    const { messages, stream = false } = body;

    // 验证参数
    if (!messages || !Array.isArray(messages) || messages.length === 0) {怕【