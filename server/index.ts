/**
 * 腾讯云 SCF + Express 服务器入口
 * 适配本地开发和 SCF 部署
 */

import express, { Request, Response } from 'express';
import serverless from 'serverless-http';
import { main as chatHandler } from './scf-handler';

const app = express();

// 解析 JSON 请求体
app.use(express.json({ limit: '10mb' }));

// 处理 CORS
app.use((req: Request, res: Response, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Chat API 路由
app.post('/chat', async (req: Request, res: Response) => {
  // 将 Express 请求转换为 SCF 格式
  const event = {
    httpMethod: req.method,
    headers: req.headers,
    body: JSON.stringify(req.body),
    path: req.path,
    queryStringParameters: req.query,
  };

  try {
    const result = await chatHandler(event as any);
    
    // 设置响应状态和头
    res.status(result.statusCode);
    Object.entries(result.headers || {}).forEach(([key, value]) => {
      res.setHeader(key, value as string);
    });
    
    // 如果是流式响应
    if (result.headers && result.headers['Content-Type'] === 'text/event-stream') {
      res.write(result.body);
      res.end();
    } else {
      res.json(JSON.parse(result.body));
    }
  } catch (error) {
    console.error('Handler error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 健康检查
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 本地开发服务器
const PORT = process.env.PORT || 3000;

// 本地运行时启动
if (process.env.NODE_ENV !== 'scf') {
  app.listen(PORT, () => {
    console.log(`NYR Chat API server running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/chat`);
  });
}

// 导出 SCF handler
export const handler = serverless(app);
