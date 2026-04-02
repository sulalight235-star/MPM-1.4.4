import React, { useState } from 'react';
import { X, Search, Plus, Download, Upload, ChevronLeft, ChevronRight, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CategoryItem {
  code: string;
  name: string;
  type: string;
  level: string;
  parentCode: string;
  discount: string;
  limitPrice: string;
  visible: string;
}

const MOCK_CATEGORIES: CategoryItem[] = [
  { code: '0101', name: '无缝钢管', type: '', level: '2', parentCode: '01', discount: '84', limitPrice: '', visible: '是' },
  { code: '0913011', name: '标准气体', type: '', level: '3', parentCode: '0913', discount: '84', limitPrice: '', visible: '-' },
  { code: '2002027', name: '胶带', type: '', level: '3', parentCode: '2002', discount: '84', limitPrice: '', visible: '-' },
  { code: '2001019', name: '文件柜', type: '', level: '3', parentCode: '2001', discount: '86', limitPrice: '', visible: '-' },
  { code: '2001007', name: '电脑椅', type: '', level: '3', parentCode: '2001', discount: '86', limitPrice: '', visible: '-' },
  { code: '1903001', name: '平板电脑', type: '', level: '3', parentCode: '1903', discount: '86', limitPrice: '', visible: '-' },
  { code: '0424047', name: '各种厨房用具', type: '', level: '3', parentCode: '0424', discount: '86', limitPrice: '', visible: '-' },
  { code: '1906016', name: '各种计算机配件', type: '', level: '3', parentCode: '1906', discount: '86', limitPrice: '', visible: '-' },
  { code: '1504004', name: '清管器', type: '', level: '3', parentCode: '1504', discount: '84', limitPrice: '', visible: '-' },
  { code: '01', name: '管道材料类', type: '', level: '1', parentCode: '', discount: '84', limitPrice: '', visible: '-' },
];

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({ isOpen, onClose }) => {
  const [searchCode, setSearchCode] = useState('');
  const [searchName, setSearchName] = useState('');
  const [scpDiscountVisible, setScpDiscountVisible] = useState(true);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleToggleClick = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirmToggle = () => {
    setScpDiscountVisible(!scpDiscountVisible);
    setIsConfirmOpen(false);
    showToast('操作成功');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-6xl rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">分类管理</h3>
              <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 space-y-6 custom-scrollbar">
              {/* Action Buttons Row */}
              <div className="flex items-center justify-end gap-6">
                {/* Global Config Toggle */}
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-bold text-slate-600">SCP分类折扣展示</span>
                  <button 
                    onClick={handleToggleClick}
                    className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors focus:outline-none ${
                      scpDiscountVisible ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        scpDiscountVisible ? 'translate-x-5.5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex gap-3">
                  <button className="bg-blue-600 text-white px-4 py-1.5 rounded text-[12px] font-bold hover:bg-blue-700 flex items-center gap-1.5 shadow-sm">
                    分类新增
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-1.5 rounded text-[12px] font-bold hover:bg-blue-700 flex items-center gap-1.5 shadow-sm">
                    分类导出
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-1.5 rounded text-[12px] font-bold hover:bg-blue-700 flex items-center gap-1.5 shadow-sm">
                    批量导入
                  </button>
                </div>
              </div>

              {/* Search Form */}
              <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-600 shrink-0 w-20 text-right">分类编码:</span>
                  <input 
                    type="text" 
                    placeholder="请输入" 
                    className="flex-1 border border-slate-200 rounded px-3 py-1.5 text-[12px] outline-none focus:border-blue-500" 
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-600 shrink-0 w-20 text-right">分类名称:</span>
                  <input 
                    type="text" 
                    placeholder="请输入" 
                    className="flex-1 border border-slate-200 rounded px-3 py-1.5 text-[12px] outline-none focus:border-blue-500" 
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-600 shrink-0 w-20 text-right">分类性质:</span>
                  <select className="flex-1 border border-slate-200 rounded px-3 py-1.5 text-[12px] outline-none focus:border-blue-500 bg-white">
                    <option value="">请选择</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-600 shrink-0 w-20 text-right">分类等级:</span>
                  <input 
                    type="text" 
                    placeholder="请输入" 
                    className="flex-1 border border-slate-200 rounded px-3 py-1.5 text-[12px] outline-none focus:border-blue-500" 
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-600 shrink-0 w-20 text-right">提报是否可见:</span>
                  <select className="flex-1 border border-slate-200 rounded px-3 py-1.5 text-[12px] outline-none focus:border-blue-500 bg-white">
                    <option value="">请选择</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <button className="bg-blue-600 text-white px-6 py-1.5 rounded text-[12px] font-bold hover:bg-blue-700 shadow-sm">
                    查询
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="border border-slate-100 rounded overflow-hidden">
                <table className="w-full text-left border-collapse text-[12px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 font-bold text-slate-600">分类编码</th>
                      <th className="px-4 py-3 font-bold text-slate-600">分类名称</th>
                      <th className="px-4 py-3 font-bold text-slate-600">分类性质</th>
                      <th className="px-4 py-3 font-bold text-slate-600">分类等级</th>
                      <th className="px-4 py-3 font-bold text-slate-600">父级分类编码</th>
                      <th className="px-4 py-3 font-bold text-slate-600">分类折扣</th>
                      <th className="px-4 py-3 font-bold text-slate-600">分类限价</th>
                      <th className="px-4 py-3 font-bold text-slate-600">提报是否可见</th>
                      <th className="px-4 py-3 font-bold text-slate-600">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MOCK_CATEGORIES.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-slate-700">{item.code}</td>
                        <td className="px-4 py-3 text-slate-700">{item.name}</td>
                        <td className="px-4 py-3 text-slate-700">{item.type || '-'}</td>
                        <td className="px-4 py-3 text-slate-700">{item.level}</td>
                        <td className="px-4 py-3 text-slate-700">{item.parentCode || '-'}</td>
                        <td className="px-4 py-3 text-slate-700">{item.discount}</td>
                        <td className="px-4 py-3 text-slate-700">{item.limitPrice || '-'}</td>
                        <td className="px-4 py-3">
                          <span className={item.visible === '是' ? 'text-emerald-600 font-bold' : 'text-slate-500'}>
                            {item.visible}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3 text-blue-600">
                            <button className="hover:underline">修改</button>
                            <button className="hover:underline">操作记录</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-end gap-3 text-[12px] text-slate-500 pt-4">
                <span>共5414条</span>
                <div className="flex items-center gap-1">
                  <button className="p-1 hover:text-blue-600 disabled:opacity-30"><ChevronLeft size={14} /></button>
                  <button className="w-6 h-6 flex items-center justify-center rounded border border-blue-600 bg-white text-blue-600">1</button>
                  <button className="w-6 h-6 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">2</button>
                  <button className="w-6 h-6 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">3</button>
                  <button className="w-6 h-6 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">4</button>
                  <button className="w-6 h-6 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">5</button>
                  <span>...</span>
                  <button className="w-8 h-6 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">542</button>
                  <button className="p-1 hover:text-blue-600"><ChevronRight size={14} /></button>
                </div>
                <select className="border border-slate-200 rounded px-1 py-0.5 outline-none bg-white">
                  <option>10 条/页</option>
                </select>
                <div className="flex items-center gap-1">
                  <span>跳至</span>
                  <input type="text" className="w-10 border border-slate-200 rounded px-1 py-0.5 text-center outline-none" />
                  <span>页</span>
                </div>
              </div>
            </div>

            {/* Secondary Confirmation Modal */}
            <AnimatePresence>
              {isConfirmOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsConfirmOpen(false)}
                    className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]"
                  />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative bg-white w-full max-w-md rounded-xl shadow-2xl p-6"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-amber-50 p-2 rounded-full">
                        <AlertCircle className="text-amber-500" size={24} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-slate-800 mb-2">提示</h4>
                        <p className="text-[12px] text-slate-600 leading-relaxed">
                          {scpDiscountVisible 
                            ? '确认关闭分类折扣可见？关闭之后将在SCP供应商提报不可见分类折扣率；' 
                            : '确认开启分类折扣可见？开启之后将在SCP供应商提报可见分类折扣率；'}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                      <button 
                        onClick={() => setIsConfirmOpen(false)}
                        className="px-4 py-1.5 border border-slate-200 rounded text-[12px] font-bold text-slate-500 hover:bg-slate-50"
                      >
                        取消
                      </button>
                      <button 
                        onClick={handleConfirmToggle}
                        className="px-4 py-1.5 bg-blue-600 text-white rounded text-[12px] font-bold hover:bg-blue-700"
                      >
                        确认
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Toast Notification */}
            <AnimatePresence>
              {toast && (
                <motion.div 
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 20 }}
                  exit={{ opacity: 0, y: -50 }}
                  className="fixed top-0 left-1/2 -translate-x-1/2 z-[120] bg-emerald-500 text-white px-6 py-2.5 rounded shadow-2xl flex items-center gap-2 text-[12px] font-bold"
                >
                  <Check size={16} />
                  {toast}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
