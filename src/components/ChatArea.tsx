// src/components/ChatArea.tsx

import React, { useState } from 'react';
import { Send } from 'lucide-react';

const models = [
  '@cf/meta/llama-2-7b-chat-int8',
  '@cf/mistral/mistral-7b-instruct-v0.1',
  '@cf/google/gemma-7b-it',
  '@cf/qwen/qwen1.5-7b-chat',
];

const ChatArea: React.FC = () => {
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState(models[0]);

  // 模拟对话气泡
  const messages = [
    { id: 1, role: 'user', content: '请给我一个使用 Cloudflare Workers AI 和 React 的项目结构。' },
    { 
      id: 2, 
      role: 'assistant', 
      content: '当然！我们将使用 Vite/React 和 Tailwind CSS 来构建一个美观的界面。核心的 AI 逻辑将部署在 Cloudflare Workers 上，通过 Fetch API 来调用 Workers AI 模型。' 
    },
  ];

  const handleSend = (e: React.FormEvent | React.KeyboardEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;
    
    console.log(`发送消息: ${input}, 使用模型: ${selectedModel}`);
    // 实际项目中：在这里调用 API 发送请求
    
    setInput('');
  };

  return (
    <div className="relative flex flex-col h-screen">
      
      {/* 对话区域 - 溢出滚动 */}
      {/* pt-16 是为了给侧边栏收缩按钮留出空间 */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-16 space-y-6">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-3xl p-4 rounded-xl shadow-md transition-colors 
                ${msg.role === 'user' 
                  // 用户气泡：蓝色背景，右下角尖角
                  ? 'bg-blue-600 text-white rounded-br-lg rounded-t-lg rounded-bl-lg' 
                  // 助手气泡：浅色/深色背景，左上角尖角，有边框
                  : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-tl-lg rounded-t-lg rounded-br-lg border border-gray-200 dark:border-gray-600'
                }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {/* 确保对话内容不会被输入框遮挡 */}
        <div className="h-40" /> 
      </div>

      {/* 底部输入框和模型选择区域 */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 flex justify-center bg-white dark:bg-gray-900 
                      border-t border-gray-200 dark:border-gray-700 shadow-2xl">
        <form 
          onSubmit={handleSend} 
          className="w-full max-w-4xl flex flex-col items-end space-y-2"
        >
          {/* 模型选择下拉框 */}
          <div className="flex justify-end w-full">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>

          {/* 输入框和发送按钮 */}
          {/* focus-within:ring-2 实现了输入框聚焦时边框变色的效果 */}
          <div className="flex w-full border border-gray-300 dark:border-gray-600 rounded-xl shadow-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-shadow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              // 监听 Enter 键发送消息 (Shift + Enter 换行)
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  handleSend(e);
                }
              }}
              rows={1}
              placeholder="向 Cloudflare AI 提问..."
              className="flex-1 p-4 resize-none focus:outline-none bg-white dark:bg-gray-800 text-base"
            />
            <button
              type="submit"
              className="p-4 bg-blue-600 hover:bg-blue-700 transition-colors text-white disabled:opacity-50"
              disabled={input.trim() === ''}
              title="发送 (Enter)"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatArea;