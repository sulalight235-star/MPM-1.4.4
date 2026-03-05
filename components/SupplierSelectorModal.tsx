
import React, { useState } from 'react';
import { Supplier } from '../types';

interface SupplierSelectorModalProps {
  initialSelection: Supplier[];
  onClose: () => void;
  onConfirm: (suppliers: Supplier[]) => void;
}

const MOCK_SUPPLIERS: Supplier[] = [
  { code: 'HZS3202377', name: '南京索乐电子科技有限公司' },
  { code: 'HZS3305772', name: '义乌市好吉利实业有限公司' },
  { code: 'HZS5200641', name: '杭州市欣欣幼儿园' },
  { code: 'HZS5201317', name: '贵州明驰文化有限公司' },
  { code: 'HZS3700043', name: '山东锡安同信项目管理有限公司' },
  { code: 'HZS3300187', name: '长兴得力房地产有限公司' },
  { code: 'HZS5201316', name: '从江县天天见超市' },
  { code: 'HZS3300178', name: '衢州匠鑫装饰工程有限公司' },
  { code: 'HZS5200625', name: '海南核电有限公司' },
  { code: 'HZS3300163', name: '杭州小猪网络科技有限公司' },
];

const SupplierSelectorModal: React.FC<SupplierSelectorModalProps> = ({ initialSelection, onClose, onConfirm }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedList, setSelectedList] = useState<Supplier[]>(initialSelection);

  const toggleSupplier = (supplier: Supplier) => {
    setSelectedList(prev => {
      const isAlreadySelected = prev.find(s => s.code === supplier.code);
      if (isAlreadySelected) {
        return prev.filter(s => s.code !== supplier.code);
      } else {
        return [...prev, supplier];
      }
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-[600px] max-w-full rounded shadow-xl flex flex-col overflow-hidden animate-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-medium text-gray-800">供应商</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Selection Display & Search Area */}
        <div className="p-4 space-y-3">
          {/* Selected Tags Display */}
          <div className="flex flex-wrap gap-2 min-h-[38px] p-2 border border-gray-200 rounded-md bg-gray-50/50">
            {selectedList.length > 0 ? (
              selectedList.map(s => (
                <span key={s.code} className="inline-flex items-center px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded border border-blue-200 group">
                  {s.name}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSupplier(s);
                    }}
                    className="ml-1.5 text-blue-400 hover:text-red-500 transition-colors"
                    title="移除"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                </span>
              ))
            ) : (
              <span className="text-gray-400 text-xs italic">请在下方列表中选择供应商...</span>
            )}
          </div>

          {/* Search Input */}
          <div className="flex gap-0">
            <input 
              type="text" 
              placeholder="搜索供应商名称或编码" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 border border-gray-300 rounded-l px-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 rounded-r flex items-center justify-center hover:bg-blue-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto min-h-[300px] max-h-[450px]">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="sticky top-0 bg-[#f0f5ff] text-gray-700 z-10">
              <tr>
                <th className="px-4 py-2 font-medium w-10 text-center">
                  <div className="flex items-center justify-center">
                    <input type="checkbox" disabled className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500" />
                  </div>
                </th>
                <th className="px-4 py-2 font-medium border-r border-white last:border-0 w-1/3 text-center">编码</th>
                <th className="px-4 py-2 font-medium text-center">名称</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_SUPPLIERS.map((s) => {
                const isSelected = !!selectedList.find(item => item.code === s.code);
                return (
                  <tr 
                    key={s.code} 
                    className={`hover:bg-blue-50/50 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                    onClick={() => toggleSupplier(s)}
                  >
                    <td className="px-4 py-2.5 text-center" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-center">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => toggleSupplier(s)}
                          className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer" 
                        />
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-gray-500 text-center font-mono text-[13px]">{s.code}</td>
                    <td className="px-4 py-2.5 text-gray-700 text-center">{s.name}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination (Visual Only) */}
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-end text-[11px] text-gray-500 gap-2">
          <span>19347条数据</span>
          <button className="p-1 hover:text-blue-600"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg></button>
          <button className="px-1.5 py-0.5">1</button>
          <span>...</span>
          <button className="px-1.5 py-0.5 border border-blue-500 text-blue-600 rounded">5</button>
          <span>...</span>
          <button className="px-1.5 py-0.5">1935</button>
          <button className="p-1 hover:text-blue-600"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
        </div>

        {/* Footer Actions */}
        <div className="px-4 py-3 border-t border-gray-100 flex justify-end gap-2 bg-white">
          <button 
            onClick={onClose}
            className="px-4 py-1.5 border border-gray-300 text-sm text-gray-600 rounded hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button 
            onClick={() => onConfirm(selectedList)}
            className="px-6 py-1.5 bg-blue-600 text-sm text-white rounded hover:bg-blue-700 shadow-sm transition-all active:scale-95"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupplierSelectorModal;
