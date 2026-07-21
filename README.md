# 农易融

农业智能辅助系统 —— 面向农户的微信小程序金融服务平台，提供信用评估、贷款申请、还款管理与智能咨询服务。

## 技术栈

**前端**

- Taro 4.2（React + TypeScript + Less）
- 微信小程序原生能力

**后端**

- Express + serverless-http
- 部署于腾讯云 SCF（Node.js 18.9）
- AI 能力由 DeepSeek API 提供

## 项目结构

```
nyr/
├── src/
│   ├── app.config.ts          # 全局配置（路由、TabBar、窗口）
│   ├── app.less               # 全局样式
│   ├── images/                # 静态资源
│   └── pages/
│       ├── index/             # 首页（信用仪表盘）
│       ├── credit/            # 信用提升（趋势、提分）
│       ├── loan/              # 贷款产品（搜索、详情）
│       ├── repayment/         # 还款管理（计划、延期申请、明细）
│       ├── consultant/        # 咨询中心（FAQ）
│       ├── login/             # 登录
│       ├── privacy/           # 隐私政策
│       └── agreement/         # 用户协议
├── server/
│   ├── index.ts               # Express 入口（SCF 适配）
│   ├── scf-handler.ts         # 腾讯云 SCF Handler
│   ├── serverless.yml         # Serverless 部署配置
│   └── api/chat.ts            # Chat API（备用 Vercel 部署）
├── .env.development           # 开发环境变量
├── .env.production            # 生产环境变量
├── project.config.json        # 微信小程序项目配置
└── package.json
```

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 8
- 微信开发者工具

### 本地开发

```bash
# 1. 安装前端依赖
npm install

# 2. 安装后端依赖
cd server && npm install && cd ..

# 3. 启动后端（终端一）
cd server && npm run dev

# 4. 启动小程序（终端二）
npm run dev:weapp
```

将 `dist/` 目录导入微信开发者工具即可预览。

### 构建发布

```bash
npm run build:weapp
```

构建产物在 `dist/` 目录，通过微信开发者工具上传。

## 功能模块

### 首页

展示用户信用评分仪表盘，包含动画圆环、农信分、信用等级及排名信息。提供信用提升、贷款申请、还款管家快捷入口。

### 信用提升

展示信用趋势曲线与本月提升分数。提供提分建议，支持查看每条加减分明细。

### 贷款产品

支持搜索农业项目与金融产品。内置惠农e贷、乡村振兴贷、农商贷、农机购置贷四款产品，每款产品展示额度、利率、期限、申请条件、产品特点、申请流程及注意事项。

### 还款管理

展示下期应还金额与还款计划列表。支持立即还款、延期还款申请（选择原因、填写说明、上传证明材料）。还款明细页提供累计已还/待还统计，按贷款查看还款记录。

### 咨询中心

分类展示常见问题（信用提升、贷款申请、还款管理、惠农政策等）。支持展开/收起查看答案。

## 后端部署

后端部署于腾讯云 SCF，通过 Serverless Framework 管理。

### 前置条件

```bash
npm install -g serverless@3
serverless config --secretId <YOUR_SECRET_ID>
serverless config --secretKey <YOUR_SECRET_KEY>
```

### 部署

```bash
cd server
npm run deploy
```

部署前需设置 DeepSeek API Key：

```bash
# Windows PowerShell
$env:DEEPSEEK_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# macOS / Linux
export DEEPSEEK_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/chat` | Chat API（支持 SSE 流式） |
| GET | `/health` | 健康检查 |

部署后更新 `.env.production` 中的 `API_BASE_URL` 为 SCF HTTP 触发器地址，重新执行 `npm run build:weapp` 即可。

详细部署说明见 [`server/README.md`](server/README.md)。

## 环境变量

| 变量 | 文件 | 说明 |
|------|------|------|
| `API_BASE_URL` | `.env.development` | 开发环境 API 地址 |
| `API_BASE_URL` | `.env.production` | 生产环境 API 地址 |
| `DEEPSEEK_API_KEY` | 部署时传入 | DeepSeek API 密钥 |

## NPM 脚本

**前端**

| 命令 | 说明 |
|------|------|
| `npm run dev:weapp` | 微信小程序开发（watch） |
| `npm run build:weapp` | 微信小程序构建 |
| `npm run dev:h5` | H5 开发 |
| `npm run build:h5` | H5 构建 |

**后端（`server/`）**

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发（tsx） |
| `npm run build` | 编译 TypeScript |
| `npm run deploy` | 构建并部署到 SCF |

## 开发规范

- 使用 Commitlint + Husky 规范 Git 提交信息，格式：`<type>(<scope>): <subject>`
- ESLint（`@tarojs/eslint-config-taro`）+ Stylelint 代码检查
- 提交前 lint-staged 自动检查
