/**
 * 腾讯云 SCF 事件函数 Handler
 * 配合 HTTP 触发器使用
 */
const DEEPSEEK_API_URL = "https://api.deepseek.com/chat/completions";
const DEEPSEEK_MODEL = "deepseek-chat";

exports.main = async function(event, context) {
  const httpMethod = event.httpMethod || (event.requestContext && event.requestContext.http && event.requestContext.http.method) || "GET";
  const path = event.path || (event.requestContext && event.requestContext.http && event.requestContext.http.path) || "/";

  console.log("收到请求: " + httpMethod + " " + path);

  // CORS 预检
  if (httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization" }, body: "" };
  }

  // 健康检查
  if (path === "/health" || (httpMethod === "GET" && path === "/")) {
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }) };
  }

  // 只允许 POST /chat
  if (httpMethod !== "POST" || path !== "/chat") {
    return { statusCode: 404, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Not found" }) };
  }

  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    console.error("缺少 DEEPSEEK_API_KEY 环境变量");
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Server configuration error: missing API key" }) };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { messages, stream = false } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Invalid messages format" }) };
    }

    console.log("调用 DeepSeek API, stream:", stream);

    // SCF 事件函数不支持流式响应，强制使用非流式
    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
      body: JSON.stringify({ model: DEEPSEEK_MODEL, messages: messages, stream: false }),
    });

    if (!response.ok) {
      let errorData = {};
      try { errorData = await response.json(); } catch (e) {}
      const errMsg = (errorData.error && errorData.error.message) || "API request failed";
      console.error("DeepSeek API 错误:", response.status, errMsg);
      return { statusCode: response.status, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: errMsg }) };
    }

    const data = await response.json();
    return { statusCode: 200, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }, body: JSON.stringify(data) };
  } catch (error) {
    console.error("服务器错误:", error);
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: error.message || "Internal server error" }) };
  }
};
