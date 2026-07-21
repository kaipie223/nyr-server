# NYR Chat API - 腾讯云 SCF 部署指南

## 项目结构

```
server/
├── index.ts          # Express 服务器入口（SCF 适配）
├── scf-handler.ts    # SCF 兼容的 API Handler
├── scf_bootstrap    # SCF 启动脚本
├── serverless.yml    # Serverless Framework 部署配置
├── package.json
└── .env.example      # 环境变量示例
```

## 前置要求

1. **安装 Serverless Framework V3**（免费，无需登录）
   ```powershell
   # 卸载 V4 版本（如已安装）
   npm uninstall -g serverless

   # 安装 V3 版本
   npm install -g serverless@3
   ```

2. **配置腾讯云 credentials**
   ```powershell
   # 设置 SecretId
   serverless config --secretId your_secret_id
   
   # 设置 SecretKey  
   serverless config --secretKey your_secret_key
   ```

3. **获取 DeepSeek API Key**
   - 访问 [DeepSeek 开放平台](https://platform.deepseek.com/)
   - 创建 API Key 并妥善保存

## 部署步骤

### 方式一：使用 Serverless CLI

```powershell
# 进入 server 目录
cd server

# 安装依赖
npm install

# 设置环境变量（PowerShell）
$env:DEEPSEEK_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# 部署到腾讯云 SCF
npm run deploy
```

### 方式二：使用腾讯云控制台

1. 将 `server` 目录打包
2. 进入 [腾讯云 SCF 控制台](https://console.cloud.tencent.com/scf)
3. 创建函数，选择 `Node.js 18.x` 运行时
4. 上传代码包
5. 设置环境变量 `DEEPSEEK_API_KEY`
6. 配置 HTTP 触发器

## 配置环境变量

### 通过命令行
```bash
# 部署时指定环境变量
serverless deploy --env DEEPSEEK_API_KEY=sk-xxx
```

### 通过 serverless.yml
```yaml
inputs:
  environment:
    variables:
      DEEPSEEK_API_KEY: ${env:DEEPSEEK_API_KEY}
```

### 通过控制台
在 SCF 控制台函数的配置页面添加环境变量。

## 本地测试

```powershell
cd server
npm install
npm run dev

# 测试 API（PowerShell）
Invoke-RestMethod -Uri "http://localhost:3000/chat" -Method POST -ContentType "application/json" -Body '{"messages":[{"role":"user","content":"Hello"}],"stream":false}'
```

## 部署后配置

1. **获取 API 地址**
   部署成功后，在 SCF 控制台查看 HTTP 触发器的访问地址，格式如下：
   ```
   https://service-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.gz.apigw.tencentcs.com/release/chat
   ```

2. **更新前端环境变量**
   
   编辑项目根目录的 `.env.production` 文件：
   ```env
   API_BASE_URL=https://service-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.gz.apigw.tencentcs.com/release
   ```

3. **重新构建前端项目**
   ```powershell
   # 在项目根目录
   npm run build:prod
   ```

## 费用说明

腾讯云 SCF 免费额度：
- 每月 400,000 GB-秒
- 每月 1,000,000 次调用
- 对于个人项目通常足够使用

## 常见问题

### Q: 如何查看日志？
```powershell
serverless logs -f nyrc-chat-api
```

### Q: 如何更新函数？
```powershell
serverless deploy
```

### Q: 如何删除函数？
```powershell
serverless remove
```

### Q: 请求超时怎么办？
在 `serverless.yml` 中增加 timeout：
```yaml
inputs:
  timeout: 120  # 秒
```
