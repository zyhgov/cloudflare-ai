// src/components/Sidebar.tsx

import React, { useState } from 'react';
import { Menu, X, Plus } from 'lucide-react';

const Sidebar: React.FC = () => {
  // 控制侧边栏的展开/收缩状态
  const [isOpen, setIsOpen] = useState(true);

  // 占位符对话记录，包含您要求的 uuid 值
  const history = [
    { uuid: 'a1b2c3d4-e5f6-7890-1234', title: '新的项目计划草稿' },
    { uuid: 'f5g6h7i8-j9k0-1234-5678', title: 'Cloudflare AI 接口调试' },
    { uuid: 'x9y0z1a2-b3c4-5678-9012', title: 'React 组件样式问题' },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  // Tailwind CSS 动态类名实现宽度和过渡效果
  // w-64 为侧边栏宽度，min-w-0 在收缩时确保完全隐藏内容
  const sidebarWidthClass = isOpen ? 'w-64 min-w-64' : 'w-0 min-w-0';

  return (
    <>
      {/* 侧边栏本体 */}
      <aside
        className={`relative h-screen flex-shrink-0 transition-all duration-300 ease-in-out 
          ${sidebarWidthClass} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
          ${isOpen ? 'p-4' : 'p-0'} overflow-x-hidden`}
      >
        {/* 仅在侧边栏展开时渲染内容 */}
        {isOpen && (
          <div className="flex flex-col h-full">
            {/* 顶部标题和新建对话按钮 */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold">Cloudflare AI Web</h2>
              <button
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="新建对话"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {/* 对话历史列表 */}
            <nav className="flex-1 mt-4 space-y-2 overflow-y-auto">
              {history.map((item) => (
                <div 
                  key={item.uuid} 
                  title={`UUID: ${item.uuid}`} // 鼠标悬停显示 UUID
                  // 使用 group-hover 实现更复杂的交互效果
                  className="flex items-center justify-between p-2 text-sm rounded-lg cursor-pointer truncate
                             hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                >
                  <span className="truncate">{item.title}</span>
                </div>
              ))}
            </nav>

            {/* 底部用户/设置区域 */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                CF 账户 ID: 
                <span className="font-mono text-xs ml-1 block opacity-75 truncate">
                  {/* 使用您提供的账户ID */}
                  9c928de2c73dab8e3c9303f39e20d733
                </span>
              </div>
              <button className="w-full mt-2 p-2 text-left rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                设置与退出
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* 侧边栏伸缩按钮 - 放在主内容区的左上角，位置会随着 isOpen 变化 */}
      <button
        onClick={toggleSidebar}
        className={`absolute top-4 ${isOpen ? 'left-64 ml-[-1rem]' : 'left-4'} z-10 p-2 rounded-full 
                   bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md 
                   hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out`}
        title={isOpen ? '收起侧边栏' : '展开侧边栏'}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </>
  );
};

export default Sidebar;