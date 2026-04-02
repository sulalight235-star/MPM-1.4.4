import React, { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectOperationRecord } from '../types';

interface OperationLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ProjectOperationRecord[];
}

export const OperationLogModal: React.FC<OperationLogModalProps> = ({ isOpen, onClose, data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }, [data]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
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
          className="relative bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">操作记录</h3>
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto p-6 custom-scrollbar">
            <div className="border border-slate-100 rounded-lg overflow-hidden">              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-4 py-3 font-bold text-slate-600 whitespace-nowrap">变更时间</th>
                    <th className="px-4 py-3 font-bold text-slate-600">变更字段</th>
                    <th className="px-4 py-3 font-bold text-slate-600">操作</th>
                    <th className="px-4 py-3 font-bold text-slate-600 w-[26%]">变更前</th>
                    <th className="px-4 py-3 font-bold text-slate-600 w-[26%]">变更后</th>
                    <th className="px-4 py-3 font-bold text-slate-600">操作人</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {paginatedData.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50/30 transition-colors align-top">
                      <td className="px-4 py-3 text-slate-500 font-mono whitespace-nowrap">{record.time}</td>
                      <td className="px-4 py-3 text-slate-700 font-medium whitespace-nowrap">{record.field}</td>
                      <td className="px-4 py-3">
                        <span className={`font-bold ${
                          record.action === '新增' ? 'text-blue-600' :
                          record.action === '移除' ? 'text-red-500' : 'text-slate-700'
                        }`}>
                          {record.action}
                        </span>
                      </td>
                      {/* 变更前：逐行渲染属性快照 */}
                      <td className="px-4 py-3 text-slate-500">
                        {record.before.length === 0
                          ? <span className="text-slate-300">-</span>
                          : <div className="space-y-0.5">
                              {record.before.map((line, i) => (
                                <div key={i} className="leading-5">{line}</div>
                              ))}
                            </div>
                        }
                      </td>
                      {/* 变更后：逐行渲染属性快照 */}
                      <td className="px-4 py-3 text-slate-500">
                        {record.after.length === 0
                          ? <span className="text-slate-300">-</span>
                          : <div className="space-y-0.5">
                              {record.after.map((line, i) => (
                                <div key={i} className="leading-5">{line}</div>
                              ))}
                            </div>
                        }
                      </td>
                      <td className="px-4 py-3 text-slate-700">{record.operator}</td>
                    </tr>
                  ))}
                  {/* 不足 pageSize 时补空行维持高度 */}
                  {paginatedData.length < pageSize && Array.from({ length: pageSize - paginatedData.length }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[46px]">
                      <td colSpan={6} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 分页 + 关闭 — 固定在弹窗底部，不随内容滚动 */}
          <div className="shrink-0 px-6 py-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            {/* 分页 */}
            <div className="flex items-center gap-2 text-slate-400">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-8 h-8 flex items-center justify-center rounded text-sm font-bold transition-all ${
                      currentPage === i + 1
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'border border-slate-200 hover:bg-slate-50 text-slate-500'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="px-8 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-white transition-all shadow-sm active:scale-95"
            >
              关闭
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
