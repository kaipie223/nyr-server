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
        // 更新最后一条消息为错误提示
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
