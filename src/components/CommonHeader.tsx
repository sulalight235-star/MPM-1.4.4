import React from 'react';
import {
  Layers, MessageSquare, ShieldCheck, ChevronDown,
} from 'lucide-react';

interface CommonHeaderProps {
  activeTab: string;
  onTabClick: (tab: string) => void;
  showDetailTab?: boolean;
}

const CommonHeader: React.FC<CommonHeaderProps> = ({ activeTab, onTabClick, showDetailTab }) => {
  const tabs = [
    { id: 'list', label: '待推送物料列表' },
    { id: 'pushList', label: '对接商品列表管理' },
    { id: 'project', label: '商品审核人配置' },
    { id: 'projectMgmt', label: '项目管理' },
    ...(showDetailTab ? [{ id: 'detail', label: '提报商品详情' }] : []),
  ];

  return (
    <div className="shrink-0">
      {/* Top Navbar */}
      <div className="bg-[#001529] text-white h-10 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="font-bold text-[14px] flex items-center gap-2">
            <Layers size={16} className="text-blue-400" />
            咸亨国际主数据管理平台
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
            🔥 切换系统
          </button>
        </div>
        <div className="flex items-center gap-4 text-slate-300 text-[12px]">
          <button className="hover:text-white flex items-center gap-1 relative">
            <MessageSquare size={14} /> 消息通知
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-[#001529]"></span>
          </button>
          <button className="hover:text-white flex items-center gap-1 relative">
            <ShieldCheck size={14} /> 价格审核
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-[#001529]"></span>
          </button>
          <div className="w-px h-4 bg-slate-700 mx-1"></div>
          <button className="hover:text-white">版本更新</button>
          <button className="hover:text-white flex items-center gap-1">推送ERP <span className="w-12 h-1 bg-slate-600 rounded-full inline-block ml-1"></span></button>
          <button className="hover:text-white">管理模块</button>
          <button className="hover:text-white flex items-center gap-1 relative">
            任务中心 <span className="bg-red-500 text-white text-[9px] px-1 rounded-full">9+</span>
          </button>
          <button className="hover:text-white relative">
            清洗任务
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-[#001529]"></span>
          </button>
          <button className="hover:text-white flex items-center gap-1">管理员 <ChevronDown size={14} /></button>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="bg-[#001529] text-slate-400 h-8 flex items-center px-2 shrink-0 border-t border-slate-700 text-[12px]">
        <div className="flex items-center h-full">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`px-3 h-full flex items-center border-r border-slate-700 hover:text-white cursor-pointer transition-colors ${
                (activeTab === tab.id || (tab.id === 'project' && (activeTab === 'reviewer')))
                  ? 'bg-white text-slate-800 rounded-t-sm'
                  : ''
              }`}
              onClick={() => onTabClick(tab.id)}
            >
              {tab.label} <XIcon size={10} className="ml-2 opacity-60 hover:opacity-100" />
            </div>
          ))}
        </div>
        <div className="ml-auto px-3 text-white cursor-pointer hover:bg-blue-700 h-full flex items-center">清除</div>
      </div>
    </div>
  );
};

const XIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default CommonHeader;
