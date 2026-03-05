
import React from 'react';

interface OperationRecordModalProps {
  onClose: () => void;
}

const OperationRecordModal: React.FC<OperationRecordModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-[800px] max-w-full rounded shadow-xl flex flex-col overflow-hidden animate-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-medium text-gray-800">操作记录</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Table Header */}
        <div className="bg-gray-50/50 flex border-b border-gray-100">
          <div className="flex-1 px-4 py-3 text-sm text-gray-600 text-center border-r border-gray-100 last:border-0">变更时间</div>
          <div className="flex-1 px-4 py-3 text-sm text-gray-600 text-center border-r border-gray-100 last:border-0">变更字段</div>
          <div className="flex-1 px-4 py-3 text-sm text-gray-600 text-center border-r border-gray-100 last:border-0">变更前</div>
          <div className="flex-1 px-4 py-3 text-sm text-gray-600 text-center border-r border-gray-100 last:border-0">变更后</div>
          <div className="flex-1 px-4 py-3 text-sm text-gray-600 text-center border-r border-gray-100 last:border-0">操作人</div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center mb-4 relative">
            <svg className="w-12 h-12 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20"></div>
          </div>
          <p className="text-gray-400 text-sm">暂无数据</p>
        </div>

        {/* Footer (Optional, but usually good for consistency) */}
        <div className="px-4 py-3 border-t border-gray-100 bg-white flex justify-end">
           {/* No specific footer in the image, but we could add a close button if needed */}
        </div>
      </div>
    </div>
  );
};

export default OperationRecordModal;
