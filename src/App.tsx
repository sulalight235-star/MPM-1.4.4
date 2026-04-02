import React, { useState } from 'react';
import {
  Plus, ChevronDown, Settings2, History, Search, Filter, LayoutGrid, ShieldCheck
} from 'lucide-react';
import { ProjectField, ProjectInfo, ProjectOperationRecord } from './types';
import { FieldModal } from './components/FieldModal';
import { OperationLogModal } from './components/OperationLogModal';
import ReviewerConfig from './components/ReviewerConfig';
import MaterialPushList from './components/MaterialPushList';
import CustomerProductList from './components/CustomerProductList';
import CommonHeader from './components/CommonHeader';
import MaterialDetail, { MaterialDetailData } from './components/MaterialDetail';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_PROJECTS: ProjectInfo[] = [
  { id: 'p1', name: '管网新系统', code: 'PLAT_001', description: '管网物料提报标准流程', fieldCount: 24 },
  { id: 'p2', name: '国网商城', code: 'PLAT_002', description: '国家电网电子商务平台', fieldCount: 18 },
  { id: 'p3', name: '航发新系统', code: 'PLAT_003', description: '航空发动机集团物资平台', fieldCount: 32 },
];

const CONTROL_TYPE_MAP: Record<string, string> = {
  '1': '数字', '2': '文本', '3': '金额', '4': '时间', '5': '单选', '6': '多选', '7': '下拉框'
};

const OPERATE_TYPES = [
  { value: '1', label: '推送' }, { value: '3', label: '重推' }, { value: '5', label: '改价' }, { value: '2', label: '修改' }, { value: '4', label: '上下架' }
];

const MOCK_OPERATION_LOGS: ProjectOperationRecord[] = [
  // ── 商品别名（文本类型：名称、描述、控件类型、必填、字符限制、长度、展示范围）──
  {
    id: 'a1', time: '2026-03-20 09:12:04', field: '商品别名', action: '新增',
    before: [],
    after: ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：是', '字符限制：中文、英文', '长度：2~50', '展示范围：推送、重推、改价、修改'],
    operator: '吴家文'
  },
  {
    id: 'a2', time: '2026-03-22 14:35:18', field: '商品别名', action: '编辑',
    before: ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：是', '字符限制：中文、英文', '长度：2~50', '展示范围：推送、重推、改价、修改'],
    after:  ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：是', '字符限制：中文、英文、数字、符号', '长度：2~50', '展示范围：推送、重推、改价、修改'],
    operator: '计碧萍'
  },
  {
    id: 'a3', time: '2026-03-28 10:08:55', field: '商品别名', action: '编辑',
    before: ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：是', '字符限制：中文、英文、数字、符号', '长度：2~50', '展示范围：推送、重推、改价、修改'],
    after:  ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：否', '字符限制：中文、英文、数字、符号', '长度：2~50', '展示范围：推送、重推'],
    operator: '吴家文'
  },
  {
    id: 'a4', time: '2026-04-01 16:22:33', field: '商品别名', action: '编辑',
    before: ['名称：商品别名', '描述：推送给客户的展示名称', '控件类型：文本', '必填：否', '字符限制：中文、英文、数字、符号', '长度：2~50', '展示范围：推送、重推'],
    after:  ['名称：商品别名', '描述：用于平台展示的商品别称，不超过50字', '控件类型：文本', '必填：否', '字符限制：中文、英文、数字、符号', '长度：2~50', '展示范围：推送、重推'],
    operator: '系统管理员'
  },

  // ── 销售单价（金额类型：名称、描述、控件类型、必填、展示范围）──────────────
  {
    id: 'b1', time: '2026-03-15 11:00:00', field: '销售单价', action: '新增',
    before: [],
    after: ['名称：销售单价', '描述：商品在平台的销售价格', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改'],
    operator: '系统管理员'
  },
  {
    id: 'b2', time: '2026-03-18 09:45:12', field: '销售单价', action: '编辑',
    before: ['名称：销售单价', '描述：商品在平台的销售价格', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改'],
    after:  ['名称：销售单价', '描述：商品在平台的最终销售单价', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改'],
    operator: '吴家文'
  },
  {
    id: 'b3', time: '2026-03-25 15:30:47', field: '销售单价', action: '编辑',
    before: ['名称：销售单价', '描述：商品在平台的最终销售单价', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改'],
    after:  ['名称：销售单价', '描述：商品在平台的最终销售单价', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改、上下架'],
    operator: '计碧萍'
  },
  {
    id: 'b4', time: '2026-04-01 11:18:29', field: '销售单价', action: '编辑',
    before: ['名称：销售单价', '描述：商品在平台的最终销售单价', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改、上下架'],
    after:  ['名称：销售单价', '描述：商品在平台的最终销售单价', '控件类型：金额', '必填：是', '展示范围：推送、重推、改价、修改、上下架'],
    operator: '吴家文'
  },

  // ── 发布日期（时间类型：名称、描述、控件类型、必填、展示范围）──────────────
  {
    id: 'c1', time: '2026-03-10 08:30:00', field: '发布日期', action: '新增',
    before: [],
    after: ['名称：发布日期', '描述：商品的发布时间', '控件类型：时间', '必填：否', '展示范围：推送、修改'],
    operator: '吴家文'
  },
  {
    id: 'c2', time: '2026-03-16 13:22:08', field: '发布日期', action: '编辑',
    before: ['名称：发布日期', '描述：商品的发布时间', '控件类型：时间', '必填：否', '展示范围：推送、修改'],
    after:  ['名称：发布日期', '描述：商品正式发布的具体日期', '控件类型：时间', '必填：否', '展示范围：推送、修改'],
    operator: '计碧萍'
  },
  {
    id: 'c3', time: '2026-03-30 17:05:44', field: '发布日期', action: '编辑',
    before: ['名称：发布日期', '描述：商品正式发布的具体日期', '控件类型：时间', '必填：否', '展示范围：推送、修改'],
    after:  ['名称：发布日期', '描述：商品正式上线的发布日期', '控件类型：时间', '必填：是', '展示范围：推送、重推、修改'],
    operator: '吴家文'
  },

  // ── 控价（金额类型）──────────────────────────────────────────────────────
  {
    id: 'd1', time: '2026-02-09 14:20:00', field: '控价', action: '新增',
    before: [],
    after: ['名称：控价', '描述：（空）', '控件类型：数字', '必填：否', '展示范围：推送'],
    operator: '吴家文'
  },
  {
    id: 'd2', time: '2026-02-09 16:17:22', field: '控价', action: '编辑',
    before: ['名称：控价', '描述：（空）', '控件类型：数字', '必填：否', '展示范围：推送'],
    after:  ['名称：控价', '描述：用于控制商品最高售价', '控件类型：金额', '必填：是', '展示范围：推送、改价'],
    operator: '吴家文'
  },

  // ── 合同协议价（金额类型）────────────────────────────────────────────────
  {
    id: 'd3', time: '2026-02-09 14:20:22', field: '合同协议价', action: '新增',
    before: [],
    after: ['名称：合同协议价', '描述：客户签署的生效协议价', '控件类型：金额', '必填：是', '展示范围：推送、改价'],
    operator: '吴家文'
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('list');
  const [selectedProject, setSelectedProject] = useState('PLAT_001');
  const [detailData, setDetailData] = useState<MaterialDetailData | null>(null);
  const [fields, setFields] = useState<ProjectField[]>([
    {
      id: '1', platformCode: 'PLAT_001', key: 'name', name: '商品别名', desc: '推送给客户的展示名称', remark: '', required: true,
      fieldType: 'varchar', relationType: '', ruleId: '', defaultValue: '-', controlType: '2', pushType: '50', isProjectField: false,
      alias: '', hasRange: false, isContrast: false, fieldMeaning: '', relateField: '-', relateFieldEnumValue: '-', fieldEnumValue: '',
      submitOperateType: ['1', '3', '5', '2'], sort: 1, excelType: '', showSrm: true, submissionFieldType: '1',
      controlConfig: {
        type: '2',
        textCharConfig: { chinese: true, english: true, digit: true, symbol: true },
        textLength: { min: 2, max: 50 }
      }
    },
    {
      id: '2', platformCode: 'PLAT_001', key: 'price', name: '销售单价', desc: '商品在平台的销售价格', remark: '', required: true,
      fieldType: 'decimal', relationType: '', ruleId: '', defaultValue: '0.00', controlType: '3', pushType: '50', isProjectField: false,
      alias: '', hasRange: false, isContrast: false, fieldMeaning: '', relateField: '-', relateFieldEnumValue: '-', fieldEnumValue: '',
      submitOperateType: ['1', '3', '5', '2'], sort: 2, excelType: '', showSrm: true, submissionFieldType: '1',
      controlConfig: {
        type: '3',
        amountDecimal: 2,
        rules: [{ id: 'r1', operator: '>', value: 0 }]
      }
    },
    {
      id: '3', platformCode: 'PLAT_001', key: 'publish_date', name: '发布日期', desc: '商品的发布时间', remark: '', required: false,
      fieldType: 'datetime', relationType: '', ruleId: '', defaultValue: '-', controlType: '4', pushType: '50', isProjectField: false,
      alias: '', hasRange: false, isContrast: false, fieldMeaning: '', relateField: '-', relateFieldEnumValue: '-', fieldEnumValue: '',
      submitOperateType: ['1', '2'], sort: 3, excelType: '', showSrm: true, submissionFieldType: '1',
      controlConfig: {
        type: '4',
        datetimeFormat: 'YYYY-MM-DD',
        datetimeRange: { start: '2020-01-01', end: '2030-12-31' }
      }
    }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [logField, setLogField] = useState<string | null>(null); // 当前查看记录的字段名
  const [editingField, setEditingField] = useState<ProjectField | null>(null);
  const [configSubTab, setConfigSubTab] = useState<'project' | 'reviewer'>('project');

  // 打开某字段的操作记录（null 表示全部）
  const openLog = (fieldName: string | null) => {
    setLogField(fieldName);
    setIsLogModalOpen(true);
  };

  // 按字段名过滤日志；fieldName 为 null 时返回全部
  const logsForField = logField
    ? MOCK_OPERATION_LOGS.filter(r => r.field === logField)
    : MOCK_OPERATION_LOGS;

  const handleSaveField = (updated: Partial<ProjectField>) => {
    if (editingField) {
      setFields(fields.map(f => f.id === editingField.id ? { ...f, ...updated } as ProjectField : f));
    } else {
      setFields([...fields, { ...updated, id: Date.now().toString(), platformCode: selectedProject } as ProjectField]);
    }
    setIsModalOpen(false);
  };

  const handleViewDetail = (item: any) => {
    setDetailData({
      id: item.id,
      flowCode: item.flowCode,
      projectName: item.projectName,
      supplier: item.supplier,
      productName: item.productInfo.name,
      reportStatus: item.status,
      reportType: item.type,
      reportTime: item.reportTime,
      reviewer: item.reviewer || '系统',
      reviewTime: item.reviewTime || '2025-09-11 17:53:32',
      reviewRemark: item.remarks || '未找到物料分类字段',
      productCode: item.productCode,
      productFullName: item.productInfo.name,
      agreementPrice: item.price === '-' ? '' : item.price,
      unit: item.unit,
      customerPrice: '115',
      minOrderQty: '',
      barcode: '/',
      materialCode15: '222701500000116',
      salesperson: '',
      reportRemark: '',
    });
    setActiveTab('detail');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'list':
        return <MaterialPushList onConfigClick={() => { setActiveTab('project'); setConfigSubTab('project'); }} onViewDetail={handleViewDetail} />;
      case 'detail':
        return detailData ? (
          <MaterialDetail data={detailData} onClose={() => setActiveTab('list')} />
        ) : null;
      case 'pushList':
        return <CustomerProductList />;
      case 'project':
      case 'reviewer':
        return (
          <div className="flex flex-col h-full bg-[#f8fafc]">
            {/* Sub Navigation for Config Center */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
              <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h1 className="text-sm font-bold text-slate-700">配置中心</h1>
                  <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                    <button 
                      onClick={() => setConfigSubTab('project')}
                      className={`px-4 py-1 rounded-md text-xs font-bold transition-all ${
                        configSubTab === 'project' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      项目提报配置
                    </button>
                    <button 
                      onClick={() => setConfigSubTab('reviewer')}
                      className={`px-4 py-1 rounded-md text-xs font-bold transition-all ${
                        configSubTab === 'reviewer' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      审核权限配置
                    </button>
                  </nav>
                </div>
              </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-6 flex-1 w-full overflow-auto custom-scrollbar">
              <AnimatePresence mode="wait">
                {configSubTab === 'project' ? (
                  <motion.div 
                    key="project"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    {/* Project Selector Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">当前配置项目</label>
                        <div className="relative w-full md:w-80">
                          <select 
                            value={selectedProject}
                            onChange={e => setSelectedProject(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                          >
                            {MOCK_PROJECTS.map(p => <option key={p.id} value={p.code}>{p.name} ({p.code})</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                          <p className="text-xs text-slate-400 font-medium">字段总数</p>
                          <p className="text-xl font-bold text-blue-600">{fields.length}</p>
                        </div>
                      </div>
                    </div>

                    {/* Filters & Search */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="relative w-full sm:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text" 
                          placeholder="搜索字段名称或 Key..." 
                          className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Fields Table Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-800 border-l-4 border-blue-600 pl-3">提报字段配置</h2>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setEditingField(null); setIsModalOpen(true); }}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-600 text-blue-600 text-[12px] font-bold rounded hover:bg-blue-50 transition-all active:scale-95"
                          >
                            <Plus size={14} /> 添加提报展示字段
                          </button>
                          <button
                            onClick={() => openLog(null)}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-600 text-[12px] font-bold rounded hover:bg-slate-50 transition-all active:scale-95"
                          >
                            <History size={14} /> 操作记录
                          </button>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-200">
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">字段信息</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">描述</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">控件类型</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">必填</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">展示范围</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">操作</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {fields.map((field) => (
                              <tr key={field.id} className="hover:bg-slate-50/80 transition-colors group">
                                <td className="px-6 py-5">
                                  <div className="flex flex-col">
                                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-tight">{field.key}</span>
                                    <span className="text-sm font-bold text-slate-800">{field.name}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-5">
                                  <p className="text-sm text-slate-500 max-w-xs truncate" title={field.desc}>{field.desc || '-'}</p>
                                </td>
                                <td className="px-6 py-5 text-center">
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                                    {CONTROL_TYPE_MAP[field.controlType] || '-'}
                                  </span>
                                </td>
                                <td className="px-6 py-5 text-center">
                                  {field.required ? (
                                    <span className="text-red-500 font-bold text-xs">必填</span>
                                  ) : (
                                    <span className="text-slate-300 text-xs">选填</span>
                                  )}
                                </td>
                                <td className="px-6 py-5">
                                  <div className="flex flex-wrap gap-1.5">
                                    {field.submitOperateType.map(t => (
                                      <span key={t} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold border border-blue-100">
                                        {OPERATE_TYPES.find(o => o.value === t)?.label}
                                      </span>
                                    ))}
                                  </div>
                                </td>
                                <td className="px-6 py-5 text-right">
                                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                      onClick={() => { setEditingField(field); setIsModalOpen(true); }}
                                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all text-xs"
                                    >
                                      编辑
                                    </button>
                                    <button
                                      onClick={() => setFields(fields.filter(f => f.id !== field.id))}
                                      className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all text-xs"
                                    >
                                      移除
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {fields.length === 0 && (
                        <div className="py-20 text-center">
                          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                            <Settings2 size={32} />
                          </div>
                          <p className="text-slate-500 font-medium">暂无配置字段，请点击上方按钮添加</p>
                        </div>
                      )}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="reviewer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <ReviewerConfig />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-400 bg-[#f8fafc]">
            模块开发中...
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <CommonHeader activeTab={activeTab} onTabClick={(tab) => setActiveTab(tab)} showDetailTab={activeTab === 'detail'} />
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isModalOpen && (
          <FieldModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            editingField={editingField}
            onSave={handleSaveField}
            projectFields={fields}
          />
        )}
        {isLogModalOpen && (
          <OperationLogModal
            isOpen={isLogModalOpen}
            onClose={() => setIsLogModalOpen(false)}
            data={logsForField}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
