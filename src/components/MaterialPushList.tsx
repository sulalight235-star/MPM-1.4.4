import React, { useState } from 'react';
import { 
  Search, RotateCcw, ChevronUp, ChevronDown, 
  Download, CheckSquare, Send, ShieldCheck,
  MessageSquare, Bell, RefreshCw, Layers, User, Settings
} from 'lucide-react';

interface MaterialItem {
  id: string;
  status: string;
  type: string;
  source: string;
  supplier: string;
  projectName: string;
  flowCode: string;
  productCode: string;
  productInfo: {
    name: string;
    spec: string;
    image: string;
  };
  unit: string;
  price: string;
  reportTime: string;
  reviewTime: string;
  reviewer: string;
  remarks: string;
}

const MOCK_DATA: MaterialItem[] = [
  {
    id: '1',
    status: '待推送',
    type: '商品新增',
    source: 'SCP',
    supplier: '重庆锐攀...',
    projectName: '长安汽车 (自...',
    flowCode: 'RP202511211...',
    productCode: 'B31030016...',
    productInfo: {
      name: '[天锻/TIANDUAN] 液压机主油缸甲',
      spec: 'THP37-200AN/1350×Φ18',
      image: 'https://picsum.photos/seed/tool1/40/40'
    },
    unit: '台',
    price: '-',
    reportTime: '2025-11-21 1...',
    reviewTime: '-',
    reviewer: '',
    remarks: ''
  },
  {
    id: '2',
    status: '待推送',
    type: '商品新增',
    source: 'SCP',
    supplier: '重庆锐攀...',
    projectName: '长安汽车 (自...',
    flowCode: 'RP202511211...',
    productCode: 'B31030016...',
    productInfo: {
      name: '[天锻/TIANDUAN] 液压机主油缸乙',
      spec: 'THP37-200AN/1350×Φ18',
      image: 'https://picsum.photos/seed/tool2/40/40'
    },
    unit: '台',
    price: '-',
    reportTime: '2025-11-21 1...',
    reviewTime: '-',
    reviewer: '',
    remarks: ''
  },
  {
    id: '3',
    status: '待推送',
    type: '商品新增',
    source: 'SCP',
    supplier: '宜宾市洪...',
    projectName: '五粮液',
    flowCode: 'RP202511280...',
    productCode: 'B15010165...',
    productInfo: {
      name: '[广辉阳光/GHYG] 标识牌',
      spec: '25cm*20cm',
      image: 'https://picsum.photos/seed/tool3/40/40'
    },
    unit: '张',
    price: '¥8.70',
    reportTime: '2025-11-28 0...',
    reviewTime: '-',
    reviewer: '',
    remarks: ''
  },
  {
    id: '4',
    status: '待推送',
    type: '商品新增',
    source: 'SCP',
    supplier: '四川泉恒...',
    projectName: '五粮液',
    flowCode: 'RP202511280...',
    productCode: 'B21010048...',
    productInfo: {
      name: '[科创人民/KECHUANGRENMIN] 三相异步电动机',
      spec: 'DT80K4/VS0.55KW',
      image: 'https://picsum.photos/seed/tool4/40/40'
    },
    unit: '台',
    price: '¥840.00',
    reportTime: '2025-11-28 0...',
    reviewTime: '-',
    reviewer: '',
    remarks: ''
  }
];

interface Props {
  onConfigClick: () => void;
  onViewDetail?: (item: MaterialItem) => void;
}

const MaterialPushList: React.FC<Props> = ({ onConfigClick, onViewDetail }) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(true);
  const [activeStatus, setActiveStatus] = useState('待推送');

  const statusTabs = ['全部', '待推送', '已驳回', '已推送', '审核通过', '待销售审核', '销售审核中'];

  return (
    <div className="flex flex-col h-full bg-[#f0f2f5] font-sans text-[12px]">
      <div className="flex-1 overflow-auto p-3 space-y-3 custom-scrollbar">
        {/* Search Form */}
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="grid grid-cols-4 gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <span className="w-20 text-right text-slate-500">项目名称</span>
              <select className="flex-1 border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500 bg-white">
                <option>请选择</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-20 text-right text-slate-500">商品编码</span>
              <input type="text" placeholder="多个商品编码英文逗号间隔;或在表格中复制一列数据" className="flex-1 border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-20 text-right text-slate-500">商品名称</span>
              <div className="flex-1 relative">
                <input type="text" placeholder="请输入" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                <X size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-pointer" />
              </div>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <button 
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className="text-blue-600 flex items-center gap-1 px-3 py-1 border border-blue-600 rounded hover:bg-blue-50"
              >
                {isSearchExpanded ? '收起' : '展开'} {isSearchExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              <button className="flex items-center gap-1 px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"><RotateCcw size={14} /> 重置</button>
              <button className="flex items-center gap-1 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"><Search size={14} /> 查询</button>
              <button className="p-1 border border-slate-200 rounded hover:bg-slate-50"><Settings size={14} /></button>
            </div>

            {isSearchExpanded && (
              <>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">审核人</span>
                  <div className="flex-1 relative">
                    <input type="text" placeholder="请输入" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <X size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-pointer" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">提报供应商</span>
                  <div className="flex-1 relative">
                    <input type="text" placeholder="请输入" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <X size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-pointer" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">提报时间</span>
                  <div className="flex-1 flex items-center gap-1">
                    <input type="text" placeholder="请选择" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <span>-</span>
                    <input type="text" placeholder="请选择" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">审核时间</span>
                  <div className="flex-1 flex items-center gap-1">
                    <input type="text" placeholder="请选择" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <span>-</span>
                    <input type="text" placeholder="请选择" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">提报来源</span>
                  <select className="flex-1 border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500 bg-white">
                    <option value=""></option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">提报类型</span>
                  <select className="flex-1 border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500 bg-white">
                    <option>请选择</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">协议价范围</span>
                  <div className="flex-1 flex items-center gap-1">
                    <input type="text" placeholder="最低价格" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <span>~</span>
                    <input type="text" placeholder="最高价格" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">审核备注</span>
                  <div className="flex-1 relative">
                    <input type="text" placeholder="请输入" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <X size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-pointer" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-slate-500">审批流编码</span>
                  <div className="flex-1 relative">
                    <input type="text" placeholder="请输入" className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" />
                    <X size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-pointer" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Status Tabs and Action Buttons */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <div className="flex items-center border-b border-slate-100">
            {statusTabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveStatus(tab)}
                className={`px-4 py-3 font-medium transition-all relative ${
                  activeStatus === tab ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'
                }`}
              >
                {tab}
                {activeStatus === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>}
              </button>
            ))}
          </div>
          
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"><CheckSquare size={14} /> 批量审核</button>
              <button className="flex items-center gap-1 px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"><Download size={14} /> 物料导出</button>
              <button className="flex items-center gap-1 px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"><Download size={14} /> 提报明细导出</button>
              <button className="flex items-center gap-1 px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"><Send size={14} /> 提交销售审核</button>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={onConfigClick}
                className="flex items-center gap-1 px-3 py-1 border border-red-500 text-red-500 rounded hover:bg-red-50 font-bold"
                style={{ borderWidth: '2px' }} // Highlighted as requested
              >
                <ShieldCheck size={14} /> 商品审核人配置
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#e6f7ff] border-b border-slate-200">
                  <th className="px-3 py-2 w-10"><input type="checkbox" className="rounded" /></th>
                  <th className="px-3 py-2 font-medium">操作</th>
                  <th className="px-3 py-2 font-medium">提报状态</th>
                  <th className="px-3 py-2 font-medium">提报类型</th>
                  <th className="px-3 py-2 font-medium">提报来源</th>
                  <th className="px-3 py-2 font-medium">提报供...</th>
                  <th className="px-3 py-2 font-medium">项目名称</th>
                  <th className="px-3 py-2 font-medium">审批流编码</th>
                  <th className="px-3 py-2 font-medium">商品编码</th>
                  <th className="px-3 py-2 font-medium">商品信息</th>
                  <th className="px-3 py-2 font-medium">计量单位</th>
                  <th className="px-3 py-2 font-medium">协议价(元)</th>
                  <th className="px-3 py-2 font-medium">提报时间 <ChevronDown size={12} className="inline" /></th>
                  <th className="px-3 py-2 font-medium">审核时间 <ChevronDown size={12} className="inline" /></th>
                  <th className="px-3 py-2 font-medium">审核人</th>
                  <th className="px-3 py-2 font-medium">审核备注</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_DATA.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3"><input type="checkbox" className="rounded" /></td>
                    <td className="px-3 py-3">
                      <div className="flex gap-2 text-blue-600">
                        <button className="hover:underline">通过</button>
                        <button className="hover:underline">驳回</button>
                        <button className="hover:underline" onClick={() => onViewDetail?.(item)}>查看</button>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] border border-blue-100">{item.status}</span>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{item.type}</td>
                    <td className="px-3 py-3 text-slate-600">{item.source}</td>
                    <td className="px-3 py-3 text-slate-600">{item.supplier}</td>
                    <td className="px-3 py-3 text-slate-600">{item.projectName}</td>
                    <td className="px-3 py-3 text-slate-600">{item.flowCode}</td>
                    <td className="px-3 py-3 text-slate-600">{item.productCode}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <img src={item.productInfo.image} alt="" className="w-10 h-10 rounded border border-slate-200" />
                        <div className="flex flex-col">
                          <span className="text-blue-600 font-medium hover:underline cursor-pointer">{item.productInfo.name}</span>
                          <span className="text-slate-400 text-[10px]">{item.productInfo.spec}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{item.unit}</td>
                    <td className="px-3 py-3 text-red-500 font-medium">{item.price}</td>
                    <td className="px-3 py-3 text-slate-400">{item.reportTime}</td>
                    <td className="px-3 py-3 text-slate-400">{item.reviewTime}</td>
                    <td className="px-3 py-3 text-slate-600">{item.reviewer}</td>
                    <td className="px-3 py-3 text-slate-600">{item.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Floating Action Icons */}
      <div className="fixed right-2 bottom-20 flex flex-col gap-2">
        <button className="w-8 h-8 bg-white border border-slate-200 rounded shadow-md flex items-center justify-center text-slate-400 hover:text-blue-600"><RefreshCw size={16} /></button>
        <button className="w-8 h-8 bg-white border border-slate-200 rounded shadow-md flex items-center justify-center text-slate-400 hover:text-blue-600"><Bell size={16} /></button>
      </div>
    </div>
  );
};

const X: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default MaterialPushList;
