import React, { useState, useMemo } from 'react';
import { 
  Search, Plus, Trash2, UserCheck, ShieldCheck, 
  Phone, Briefcase, History, X, Check
} from 'lucide-react';
import { Manager, Supplier, AuditRecord } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_MANAGERS: Manager[] = [
  { id: 'm1', name: '江政韬', supplierCount: 12, isReviewer: true },
  { id: 'm2', name: '计碧萍', supplierCount: 8, isReviewer: false },
  { id: 'm3', name: '张晓明', supplierCount: 5, isReviewer: false }
];

const MOCK_SUPPLIERS: Supplier[] = [
  { id: 's1', name: '管网新系统甲有限公司', code: 'GZ001', contact: '李四', phone: '138****8000' },
  { id: 's2', name: '管网新系统乙贸易行', code: 'GZ002', contact: '王五', phone: '139****9000' },
  { id: 's3', name: '哈尔滨元合商贸', code: 'GZ005', contact: '赵六', phone: '155****2211' },
  { id: 's4', name: '南京索乐电子科技有限公司', code: 'HZS3202377', contact: '张三', phone: '137****1111' },
  { id: 's5', name: '义乌市好吉利实业有限公司', code: 'HZS3305772', contact: '李四', phone: '138****2222' },
  { id: 's6', name: '杭州市欣欣幼儿园', code: 'HZS5200641', contact: '王五', phone: '139****3333' },
  { id: 's7', name: '贵州明驰文化有限公司', code: 'HZS5201317', contact: '赵六', phone: '150****4444' },
  { id: 's8', name: '山东锡安同信项目管理有限公司', code: 'HZS3700043', contact: '孙七', phone: '151****5555' },
  { id: 's9', name: '长兴得力房地产有限公司', code: 'HZS3300187', contact: '周八', phone: '152****6666' },
  { id: 's10', name: '从江县天天见超市', code: 'HZS5201316', contact: '吴九', phone: '153****7777' },
];

const MOCK_AUDIT_LOGS: AuditRecord[] = [
  { id: '1', type: '设置审核人', person: '江政韬', detail: '设为管网新系统的审核人', time: '2025-12-08 14:00', operator: '系统管理员' },
  { id: '2', type: '取消审核人', person: '计碧萍', detail: '取消管网新系统的审核人身份', time: '2025-12-08 11:30', operator: '江政韬' },
  { id: '3', type: '配置供应商', person: '江政韬', detail: '为供应商管网新系统甲分配负责人', time: '2025-12-07 10:00', operator: '系统管理员' }
];

const ReviewerConfig: React.FC = () => {
  const [selectedManager, setSelectedManager] = useState<string | null>('m1');
  const [blacklist, setBlacklist] = useState<Supplier[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const blacklistHistory = [
    { time: '2025-12-12 12:23:23', field: '供应商提报黑名单', before: '', after: '南京索乐电子科技有限公司, 义乌市好吉利实业有限公司', operator: '王云龙' },
    { time: '2025-12-11 10:15:45', field: '供应商提报黑名单', before: '南京索乐电子科技有限公司', after: '', operator: '系统管理员' },
  ];

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRemoveFromBlacklist = (id: string) => {
    setBlacklist(prev => prev.filter(s => s.id !== id));
  };

  const handleSaveBlacklist = (selected: Supplier[]) => {
    setBlacklist(selected);
    setIsModalOpen(false);
    showToast('操作成功，等待执行结果');
  };

  return (
    <div className="flex flex-col space-y-6 animate-in fade-in duration-500">
      {/* 顶部控制栏 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-50 p-2 rounded-xl">
               <ShieldCheck className="text-indigo-600" size={24} />
            </div>
            <div>
              <h4 className="font-black text-slate-800 text-lg">审核人权限与范围配置</h4>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm text-slate-400 font-bold uppercase tracking-widest">项目:</span>
                <select className="text-sm font-black text-indigo-600 bg-transparent outline-none cursor-pointer hover:text-indigo-700">
                  <option>管网新系统项目</option>
                  <option>国网商城项目</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 供应商黑名单模块 */}
        <div className="pt-4 border-t border-slate-100 flex items-start justify-between">
          <div className="flex items-start gap-2 flex-1">
            <span className="text-sm font-bold text-slate-600 shrink-0 mt-1">供应商提报黑名单:</span>
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium underline underline-offset-4"
              >
                请选择
              </button>
              
              {blacklist.length === 0 ? (
                <span className="text-sm text-slate-400">暂无数据</span>
              ) : (
                <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto custom-scrollbar pr-2">
                  {blacklist.map(s => (
                    <div 
                      key={s.id} 
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium border border-slate-200 group hover:bg-slate-200 transition-colors"
                    >
                      {s.name}
                      <button 
                        onClick={() => handleRemoveFromBlacklist(s.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <button 
            onClick={() => setIsHistoryModalOpen(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium ml-4 shrink-0"
          >
            操作记录
          </button>
        </div>
      </div>

      {/* 主配置区域 */}
      <div className="grid grid-cols-12 gap-6 min-h-[400px]">
        {/* 左侧：负责人列表 */}
        <div className="col-span-12 lg:col-span-4 flex flex-col space-y-3">
          <div className="flex items-center justify-between px-2">
            <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest">项目负责人 ({MOCK_MANAGERS.length})</h5>
          </div>
          {MOCK_MANAGERS.map(manager => (
            <div
              key={manager.id}
              onClick={() => setSelectedManager(manager.id)}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative overflow-hidden group ${
                selectedManager === manager.id 
                ? 'bg-white border-blue-500 shadow-xl shadow-blue-500/10' 
                : 'bg-white border-transparent hover:border-slate-100 opacity-90'
              }`}
            >
              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-base ${
                  selectedManager === manager.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {manager.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-black text-slate-800 flex items-center gap-2">
                    {manager.name}
                    {manager.isReviewer && <span className="bg-emerald-50 text-emerald-600 text-[9px] px-1.5 py-0.5 rounded-full border border-emerald-100">审核人</span>}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase">负责 {manager.supplierCount} 家供应商</p>
                </div>
                <div className="flex flex-col gap-1">
                   {manager.isReviewer ? (
                     <button className="text-[9px] font-bold text-red-400 hover:text-red-600">取消审核</button>
                   ) : (
                     <button className="text-[9px] font-bold text-blue-500 hover:text-blue-700">设为审核</button>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 右侧：供应商分配 */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Briefcase className="text-blue-600" size={16} />
              <h5 className="font-black text-slate-700 text-xs uppercase tracking-widest">
                {MOCK_MANAGERS.find(m => m.id === selectedManager)?.name} 分配清单
              </h5>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="搜索供应商..." className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] outline-none w-48 focus:ring-2 focus:ring-blue-500/10" />
              </div>
              <button className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-1 hover:bg-emerald-700">
                <Plus size={12} /> 分配供应商
              </button>
            </div>
          </div>
          
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">
            {MOCK_SUPPLIERS.map(supplier => (
              <div key={supplier.id} className="p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all group relative bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h6 className="font-bold text-slate-800 text-xs">{supplier.name}</h6>
                    <p className="text-[9px] text-slate-400 mt-1 font-mono uppercase">编码: {supplier.code}</p>
                  </div>
                  <button className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="mt-3 flex gap-4 text-[10px]">
                  <div className="flex items-center gap-1 text-slate-500">
                    <UserCheck size={12} /> {supplier.contact}
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 font-mono">
                    <Phone size={12} /> {supplier.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部：操作审计记录 */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <History size={16} className="text-slate-400" />
          <h5 className="font-black text-slate-700 text-xs uppercase tracking-widest">近期操作审计日志</h5>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/20">
              <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">操作类型</th>
              <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">涉及人员</th>
              <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">操作详情</th>
              <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">时间</th>
              <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">操作人</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_AUDIT_LOGS.map(log => (
              <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 text-[11px] font-bold text-slate-700">{log.type}</td>
                <td className="p-4 text-[11px] text-blue-600 font-bold text-center">{log.person}</td>
                <td className="p-4 text-[11px] text-slate-500">{log.detail}</td>
                <td className="p-4 text-[11px] font-mono text-slate-400 text-center">{log.time}</td>
                <td className="p-4 text-[11px] font-bold text-slate-600 text-center">{log.operator}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
           <div className="flex gap-2">
             <button className="px-3 py-1 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-400">&lt;</button>
             <button className="px-3 py-1 rounded bg-blue-600 text-white text-[10px] font-bold">1</button>
             <button className="px-3 py-1 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-400">&gt;</button>
           </div>
        </div>
      </div>

      {/* Supplier Selection Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <SupplierSelectModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            initialSelected={blacklist}
            onConfirm={handleSaveBlacklist}
          />
        )}
      </AnimatePresence>

      {/* Operation History Modal */}
      <AnimatePresence>
        {isHistoryModalOpen && (
          <HistoryModal 
            onClose={() => setIsHistoryModalOpen(false)}
            data={blacklistHistory}
          />
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 font-bold"
          >
            <Check size={18} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSelected: Supplier[];
  onConfirm: (selected: Supplier[]) => void;
}

const SupplierSelectModal: React.FC<ModalProps> = ({ onClose, initialSelected, onConfirm }) => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Supplier[]>(initialSelected);

  const filteredSuppliers = useMemo(() => {
    return MOCK_SUPPLIERS.filter(s => 
      s.name.includes(search) || s.code.includes(search)
    );
  }, [search]);

  const toggleSupplier = (supplier: Supplier) => {
    setSelected(prev => {
      const exists = prev.find(s => s.id === supplier.id);
      if (exists) {
        return prev.filter(s => s.id !== supplier.id);
      }
      return [...prev, supplier];
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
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
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-black text-slate-800">供应商</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-4 flex-1 overflow-hidden flex flex-col">
          {/* Selected Tags Preview */}
          <div className="min-h-[48px] p-2 bg-slate-50 rounded-xl border border-slate-100 flex flex-wrap gap-2 overflow-y-auto custom-scrollbar">
            {selected.length === 0 ? (
              <span className="text-xs text-slate-400 px-2 py-1">暂未选择供应商</span>
            ) : (
              selected.map(s => (
                <div key={s.id} className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold border border-blue-100">
                  {s.name}
                  <button onClick={() => toggleSupplier(s)} className="hover:text-blue-800">
                    <X size={10} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="搜索供应商名称或编码" 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" 
              />
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">
              <Search size={18} />
            </button>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto border border-slate-100 rounded-xl custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-slate-50 z-10">
                <tr>
                  <th className="p-3 w-10 border-b border-slate-100">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">编码</th>
                  <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">名称</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredSuppliers.map(s => (
                  <tr 
                    key={s.id} 
                    onClick={() => toggleSupplier(s)}
                    className="hover:bg-blue-50/30 cursor-pointer transition-colors"
                  >
                    <td className="p-3">
                      <input 
                        type="checkbox" 
                        checked={!!selected.find(item => item.id === s.id)}
                        onChange={() => {}} // Handled by row click
                        className="rounded text-blue-600 focus:ring-blue-500" 
                      />
                    </td>
                    <td className="p-3 text-xs font-mono text-slate-500 uppercase">{s.code}</td>
                    <td className="p-3 text-xs font-bold text-slate-700">{s.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Mock */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 px-2">
            <span>19347条数据</span>
            <div className="flex items-center gap-1">
              <button className="p-1 hover:text-blue-600">&lt;</button>
              <button className="px-2 py-0.5 rounded bg-blue-600 text-white">1</button>
              <span>...</span>
              <button className="px-2 py-0.5 rounded border border-slate-200">5</button>
              <span>...</span>
              <button className="px-2 py-0.5 rounded border border-slate-200">1935</button>
              <button className="p-1 hover:text-blue-600">&gt;</button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:bg-white transition-all"
          >
            取消
          </button>
          <button 
            onClick={() => onConfirm(selected)}
            className="px-8 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            确定
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const HistoryModal: React.FC<{ onClose: () => void; data: any[] }> = ({ onClose, data }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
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
        className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
      >
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-black text-slate-800">操作记录</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-left border-collapse border border-slate-100">
            <thead className="bg-slate-50 sticky top-0">
              <tr>
                <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border border-slate-100 text-center">变更时间</th>
                <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border border-slate-100 text-center">变更字段</th>
                <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border border-slate-100 text-center">变更前</th>
                <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border border-slate-100 text-center">变更后</th>
                <th className="p-3 text-xs font-black text-slate-400 uppercase tracking-widest border border-slate-100 text-center">操作人</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-3 text-[11px] font-mono text-slate-500 border border-slate-100 text-center">{item.time}</td>
                  <td className="p-3 text-[11px] font-bold text-slate-700 border border-slate-100 text-center">{item.field}</td>
                  <td className="p-3 text-[11px] text-slate-500 border border-slate-100">{item.before}</td>
                  <td className="p-3 text-[11px] text-slate-500 border border-slate-100">{item.after}</td>
                  <td className="p-3 text-[11px] font-bold text-slate-600 border border-slate-100 text-center">{item.operator}</td>
                </tr>
              ))}
              {/* Fill empty rows to match the visual style of the image */}
              {Array.from({ length: 10 - data.length }).map((_, idx) => (
                <tr key={`empty-${idx}`}>
                  <td className="p-3 border border-slate-100 h-10"></td>
                  <td className="p-3 border border-slate-100 h-10"></td>
                  <td className="p-3 border border-slate-100 h-10"></td>
                  <td className="p-3 border border-slate-100 h-10"></td>
                  <td className="p-3 border border-slate-100 h-10"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default ReviewerConfig;
