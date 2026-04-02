import React, { useState } from 'react';
import { 
  Search, RotateCcw, ChevronDown, RefreshCw, Edit3, Settings
} from 'lucide-react';
import { CategoryModal } from './CategoryModal';

interface CustomerItem {
  id: string;
  name: string;
  code: string;
}

const MOCK_CUSTOMERS: CustomerItem[] = [
  { id: '1', name: '政采云', code: '4' },
  { id: '2', name: '武汉市政府采购', code: '8' },
  { id: '3', name: '河北政府采购商城', code: '12' },
  { id: '4', name: '陕西地电', code: '17' },
  { id: '5', name: '中核电商', code: '25' },
  { id: '6', name: '新点商城', code: '26' },
  { id: '7', name: '蜀山政采2.0', code: '33' },
  { id: '8', name: '福建一卡通', code: '34' },
  { id: '9', name: '国网三产二级内蒙古', code: '69' },
  { id: '10', name: '昆明地铁', code: '93' },
];

const CustomerProductList: React.FC = () => {
  const [searchName, setSearchName] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const operations = [
    '客户商品清单', '客户推送管理', '库存管理', '商品信息订阅池(0)', 
    '项目配置', '品牌管理', '分类管理', '推送记录', 
    '一物多码稽查', '客户标准库管理'
  ];

  const handleOperationClick = (op: string) => {
    if (op === '分类管理') {
      setIsCategoryModalOpen(true);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f0f2f5] font-sans text-[12px]">
      <div className="flex-1 overflow-auto p-3 space-y-3 custom-scrollbar">
        {/* Search Form */}
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Search size={14} className="text-slate-400" />
              <span className="font-bold text-slate-700">筛选:</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-slate-500">客户名称</span>
              <div className="relative w-48">
                <input 
                  type="text" 
                  placeholder="请输入" 
                  value={searchName}
                  onChange={e => setSearchName(e.target.value)}
                  className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" 
                />
                {searchName && <button onClick={() => setSearchName('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300">×</button>}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-500">客户编码</span>
              <div className="relative w-48">
                <input 
                  type="text" 
                  placeholder="请输入" 
                  value={searchCode}
                  onChange={e => setSearchCode(e.target.value)}
                  className="w-full border border-slate-200 rounded px-2 py-1 outline-none focus:border-blue-500" 
                />
                {searchCode && <button onClick={() => setSearchCode('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300">×</button>}
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button className="p-1 border border-slate-200 rounded hover:bg-slate-50 text-blue-600"><Edit3 size={14} /></button>
              <button className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 font-bold">查询</button>
              <button className="px-4 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600">重置</button>
              <button className="p-1 border border-slate-200 rounded hover:bg-slate-50"><ChevronDown size={14} /></button>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-2 text-blue-600 px-1">
          <span className="text-slate-500">操作:</span>
          <button className="flex items-center gap-1 hover:underline"><RefreshCw size={12} /> 刷新</button>
        </div>

        {/* Table */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-3 font-bold text-slate-600 w-1/4">客户名称</th>
                <th className="px-6 py-3 font-bold text-slate-600 w-1/6">客户编码</th>
                <th className="px-6 py-3 font-bold text-slate-600">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_CUSTOMERS.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 text-slate-700 font-medium">{item.name}</td>
                  <td className="px-6 py-4 text-slate-700">{item.code}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-blue-600">
                      {operations.map(op => (
                        <button 
                          key={op} 
                          onClick={() => handleOperationClick(op)}
                          className="hover:underline whitespace-nowrap"
                        >
                          {op}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="p-4 flex items-center justify-end gap-2 text-slate-400">
            <button className="p-1 hover:text-blue-600">&lt;</button>
            <button className="px-2 py-0.5 rounded bg-blue-600 text-white">1</button>
            <button className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">2</button>
            <button className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">3</button>
            <button className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">4</button>
            <button className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">5</button>
            <span>...</span>
            <button className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">15</button>
            <button className="p-1 hover:text-blue-600">&gt;</button>
            <select className="border border-slate-200 rounded px-1 py-0.5 outline-none bg-white ml-2">
              <option>10 条/页</option>
              <option>20 条/页</option>
              <option>50 条/页</option>
            </select>
          </div>
        </div>
      </div>

      <CategoryModal 
        isOpen={isCategoryModalOpen} 
        onClose={() => setIsCategoryModalOpen(false)} 
      />
    </div>
  );
};

export default CustomerProductList;
