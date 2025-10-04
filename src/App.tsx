// src/App.tsx

import Sidebar from './components/Sidebar.tsx';  // 确认文件名和路径完全匹配
import ChatArea from './components/ChatArea.tsx'; // 确认文件名和路径完全匹配

function App() {
  return (
    // 使用 flexbox 实现主-侧边栏布局，min-h-screen 确保全屏高度
    // bg-gray-50/dark:bg-gray-900 模拟漂亮的浅色/深色模式切换背景
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      
      {/* 侧边栏组件 */}
      <Sidebar />
      
      {/* 主对话区域 - 占据剩余宽度 */}
      <main className="flex-1 overflow-hidden">
        <ChatArea />
      </main>
      
    </div>
  )
}

export default App