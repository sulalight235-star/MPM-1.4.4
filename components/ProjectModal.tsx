
import React, { useState, useEffect, useRef } from 'react';
import { Project, RuleConfig, RuleCategory, RULE_SYMBOLS, ActionType, Supplier } from '../types';
import { processText } from '../services/ruleEngine';
import SupplierSelectorModal from './SupplierSelectorModal';
import OperationRecordModal from './OperationRecordModal';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onSave: (config: RuleConfig) => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onSave }) => {
  const [activeTab, setActiveTab] = useState('info');
  const [config, setConfig] = useState<RuleConfig>({ 
    ...project.config,
    enablePriceControl: project.config.enablePriceControl ?? false,
    isMallVisible: project.config.isMallVisible ?? true,
    materialBlacklistFile: project.config.materialBlacklistFile,
    materialBlacklistMode: project.config.materialBlacklistMode ?? 'OVERWRITE'
  });
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        setConfig(prev => ({ ...prev, materialBlacklistFile: file.name }));
      } else {
        alert('仅支持上传 Excel 文件 (.xlsx, .xls)');
      }
    }
  };

  const handleDownload = () => {
    const fileName = config.materialBlacklistFile || '物料黑名单模板.xlsx';
    const blob = new Blob(['mock content'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  
  // Test Area States
  const [testInput, setTestInput] = useState('测试文本：10×20mm, 价格100.00; 【特价】 ~@# 换行\n(内容)');
  const [testResult, setTestResult] = useState<{fixedText: string, violations: string[]}>({ fixedText: '', violations: [] });

  const tabs = [
    { id: 'info', label: '项目配置信息' },
    { id: 'textConfig', label: '项目导入校验配置' },
    { id: 'brand', label: '品牌限制清单配置' },
    { id: 'keywords', label: '违禁词库配置清单' },
    { id: 'price', label: '固定价格清单' },
    { id: 'supplierBlacklist', label: '供应商提报黑名单' }
  ];

  const handleToggleCategory = (cat: RuleCategory) => {
    setConfig(prev => ({
      ...prev,
      categoryConfigs: {
        ...prev.categoryConfigs,
        [cat]: {
          ...prev.categoryConfigs[cat],
          enabled: !prev.categoryConfigs[cat].enabled
        }
      }
    }));
  };

  const handleCategoryAction = (cat: RuleCategory, action: ActionType) => {
    setConfig(prev => ({
      ...prev,
      categoryConfigs: {
        ...prev.categoryConfigs,
        [cat]: {
          ...prev.categoryConfigs[cat],
          action: action
        }
      }
    }));
  };

  const handleSelectAll = () => {
    const all = Object.values(RuleCategory);
    const areAllEnabled = all.every(cat => config.categoryConfigs[cat].enabled);
    
    const newConfigs = { ...config.categoryConfigs };
    all.forEach(cat => {
      newConfigs[cat] = { ...newConfigs[cat], enabled: !areAllEnabled };
    });

    setConfig(prev => ({
      ...prev,
      categoryConfigs: newConfigs
    }));
  };

  const handleTest = () => {
    const res = processText(testInput, config);
    setTestResult(res);
  };

  const handleConfirmSuppliers = (suppliers: Supplier[]) => {
    setConfig(prev => ({
      ...prev,
      selectedSuppliers: suppliers
    }));
    setIsSupplierModalOpen(false);
    
    // Show success prompt
    setNotification('操作成功，等待执行结果');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSaveInfo = () => {
    onSave(config);
    setNotification('保存项目基本配置成功');
    setTimeout(() => setNotification(null), 3000);
  };

  const strategyOptions: { value: ActionType; label: string }[] = [
    { value: 'SPACE', label: '空格' },
    { value: 'CONVERT_FULL', label: '转全角' },
    { value: 'CONVERT_HALF', label: '转半角' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-5xl rounded-lg shadow-2xl flex flex-col max-h-[95vh] overflow-hidden relative">
        {/* Notification Toast */}
        {notification && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-300">
            <div className="bg-green-600 text-white px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2 font-medium">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              {notification}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-xl font-bold text-gray-800">项目配置</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Tabs - Styled based on image */}
        <div className="bg-white flex border-b border-gray-100 overflow-x-auto whitespace-nowrap flex-shrink-0 px-6 mt-4">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-[14px] transition-all border border-gray-200 -ml-[1px] ${
                  activeTab === tab.id 
                    ? 'bg-white text-blue-600 border-blue-400 ring-1 ring-blue-400 z-10' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-white relative">
          {activeTab === 'info' ? (
            <div className="animate-in fade-in duration-300 flex flex-col h-full">
              {/* Action record link */}
              <div className="flex justify-end mb-6">
                <button className="text-blue-600 text-[14px] hover:underline">操作记录</button>
              </div>

              {/* Basic Config Section */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-6">
                  <h3 className="text-[16px] font-bold text-gray-800">项目基础配置</h3>
                  <div className="flex-1 h-[1px] bg-gray-100"></div>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-8 max-w-4xl mx-auto px-10">
                  {/* Price Control */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 min-w-[120px] justify-end">
                      <span className="text-red-500 font-bold">*</span>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      <span className="text-[14px] text-gray-700">是否开启控价:</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="priceControl"
                          checked={config.enablePriceControl === true}
                          onChange={() => setConfig(prev => ({ ...prev, enablePriceControl: true }))}
                          className="w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-[14px] text-gray-700">是</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="priceControl"
                          checked={config.enablePriceControl === false}
                          onChange={() => setConfig(prev => ({ ...prev, enablePriceControl: false }))}
                          className="w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-[14px] text-gray-700">否</span>
                      </label>
                    </div>
                  </div>

                  {/* Mall Visibility */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 min-w-[180px] justify-end">
                      <span className="text-red-500 font-bold">*</span>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      <span className="text-[14px] text-gray-700">项目商品是否商城可见:</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="mallVisible"
                          checked={config.isMallVisible === true}
                          onChange={() => setConfig(prev => ({ ...prev, isMallVisible: true }))}
                          className="w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-[14px] text-gray-700">是</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="mallVisible"
                          checked={config.isMallVisible === false}
                          onChange={() => setConfig(prev => ({ ...prev, isMallVisible: false }))}
                          className="w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-[14px] text-gray-700">否</span>
                      </label>
                    </div>
                  </div>

                  {/* Material Blacklist (Conditional) */}
                  {config.isMallVisible && (
                    <div className="flex items-start gap-4 col-span-2 mt-4">
                      <div className="flex items-center gap-1 min-w-[120px] justify-end pt-1.5">
                        <svg 
                          className="w-4 h-4 text-gray-400 cursor-help" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                          title="商城可见支持设置商城黑名单，表示在商城不可见"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <span className="text-[14px] text-gray-700">物料黑名单:</span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={handleUploadClick}
                            className="px-3 py-1 bg-gray-200 text-gray-700 text-[13px] rounded hover:bg-gray-300 transition-colors"
                          >
                            上传文档
                          </button>
                          <button 
                            onClick={handleDownload}
                            className="text-blue-600 text-[13px] hover:underline"
                          >
                            下载
                          </button>
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange} 
                            accept=".xlsx, .xls" 
                            className="hidden" 
                          />
                        </div>
                        {config.materialBlacklistFile && (
                          <div className="flex flex-col gap-1">
                            <div className="text-blue-500 text-[14px] hover:underline cursor-pointer">
                              {config.materialBlacklistFile}
                            </div>
                            <div className="flex items-center gap-4 mt-1">
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="radio" 
                                  name="blacklistMode" 
                                  checked={config.materialBlacklistMode === 'OVERWRITE'}
                                  onChange={() => setConfig(prev => ({ ...prev, materialBlacklistMode: 'OVERWRITE' }))}
                                  className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-[13px] text-gray-700">覆盖</span>
                              </label>
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="radio" 
                                  name="blacklistMode" 
                                  checked={config.materialBlacklistMode === 'ADD'}
                                  onChange={() => setConfig(prev => ({ ...prev, materialBlacklistMode: 'ADD' }))}
                                  className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-[13px] text-gray-700">新增</span>
                              </label>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons at bottom of content area */}
              <div className="mt-auto flex justify-center gap-4 pb-10">
                <button 
                  onClick={handleSaveInfo}
                  className="bg-blue-600 text-white px-10 py-1.5 rounded text-[14px] hover:bg-blue-700 transition-colors shadow-sm"
                >
                  保存
                </button>
                <button 
                  onClick={onClose}
                  className="bg-blue-500 text-white px-10 py-1.5 rounded text-[14px] hover:bg-blue-600 transition-colors shadow-sm"
                >
                  取消
                </button>
              </div>
            </div>
          ) : activeTab === 'textConfig' ? (
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Section: Illegal Punctuation Interception */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-md font-bold text-gray-800 flex items-center gap-2">
                      <span className="w-1 h-4 bg-blue-600 rounded-full"></span>
                      非法标点拦截配置
                    </h3>
                    <p className="text-xs text-gray-400 ml-3 mt-0.5">已覆盖 PRD 定义的全部 30+ 种常用及特殊标点</p>
                  </div>
                  <button 
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 hover:underline font-medium"
                  >
                    {Object.values(RuleCategory).every(cat => config.categoryConfigs[cat].enabled) ? '取消全选' : '一键全选'}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  <div className="grid grid-cols-12 gap-4 px-4 py-2 bg-gray-50 rounded text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    <div className="col-span-1 text-center">开启</div>
                    <div className="col-span-7">规则分类与枚举符号范围</div>
                    <div className="col-span-4 text-center">处理策略 (独立配置)</div>
                  </div>

                  {(Object.keys(RULE_SYMBOLS) as RuleCategory[]).map(cat => (
                    <div 
                      key={cat} 
                      className={`grid grid-cols-12 gap-4 items-center p-3 rounded-lg border transition-all ${
                        config.categoryConfigs[cat].enabled ? 'border-blue-200 bg-blue-50/20' : 'border-gray-100'
                      }`}
                    >
                      <div className="col-span-1 flex justify-center">
                        <input 
                          type="checkbox" 
                          checked={config.categoryConfigs[cat].enabled}
                          onChange={() => handleToggleCategory(cat)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                        />
                      </div>
                      
                      <div className="col-span-7">
                        <span className="text-sm font-semibold text-gray-700 block">
                          {cat === RuleCategory.BASIC && '基础特殊号与标点'}
                          {cat === RuleCategory.BRACKETS && '括号分隔类 (全/半角)'}
                          {cat === RuleCategory.DECORATIVE && '特定装饰类'}
                          {cat === RuleCategory.MARKETING && '营销干扰类'}
                          {cat === RuleCategory.INVISIBLE && '隐形/空白类'}
                        </span>
                        <p className="text-xs text-gray-400 mt-0.5 font-mono truncate hover:whitespace-normal transition-all" title={RULE_SYMBOLS[cat]}>
                          {RULE_SYMBOLS[cat]}
                        </p>
                      </div>

                      <div className="col-span-4 flex justify-center">
                        <div className={`flex rounded-md shadow-sm overflow-hidden border ${config.categoryConfigs[cat].enabled ? 'border-blue-200' : 'border-gray-200 opacity-50 grayscale'}`}>
                          {strategyOptions.map((opt) => (
                            <button
                              key={opt.value}
                              disabled={!config.categoryConfigs[cat].enabled}
                              onClick={() => handleCategoryAction(cat, opt.value)}
                              className={`px-3 py-1.5 text-[10px] font-medium transition-colors whitespace-nowrap ${
                                config.categoryConfigs[cat].action === opt.value
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-gray-600 hover:bg-gray-50'
                              } ${opt.value !== 'CONVERT_HALF' ? 'border-r border-gray-100' : ''}`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section: Logic & Custom (Left-Right Layout) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-t border-gray-100">
                {/* Left: Core Logic Switch */}
                <section>
                  <h3 className="text-sm font-bold text-gray-800 mb-4">核心逻辑开关</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 shadow-sm">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-gray-700">F-02 乘号标准化*</span>
                        <span className="text-xs text-gray-400 italic">将 x / X / × 统一标准化为 * (Dimension Standard)</span>
                      </div>
                      <button 
                        onClick={() => setConfig(prev => ({ ...prev, enableF02: !prev.enableF02 }))}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${config.enableF02 ? 'bg-blue-600' : 'bg-gray-200'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${config.enableF02 ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                    
                    <div className="p-3 bg-yellow-50/50 rounded-lg border border-yellow-100">
                      <div className="flex gap-2">
                        <svg className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="text-[11px] text-yellow-700 leading-relaxed">
                          <b>说明:</b> 针对常用的中文标点，建议配置为“转半角”以满足数据库规范，或“转全角”以满足排版美观。
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Right: Custom Blacklist Configuration */}
                <section>
                  <h3 className="text-sm font-bold text-gray-800 mb-4">自定义黑名单配置</h3>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-tight">自定义拦截字符 (无间隔拼接)</label>
                      <input 
                        type="text" 
                        value={config.customBlacklist}
                        onChange={(e) => setConfig(prev => ({ ...prev, customBlacklist: e.target.value }))}
                        placeholder="在此输入需要额外拦截的字符..."
                        className="w-full text-sm border border-gray-200 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-tight">自定义处理策略</label>
                      <div className="flex gap-1">
                        {strategyOptions.map(opt => (
                          <button
                            key={opt.value}
                            onClick={() => setConfig(prev => ({ ...prev, customAction: opt.value }))}
                            className={`flex-1 py-1.5 text-[10px] font-medium border rounded-md transition-all shadow-sm whitespace-nowrap ${
                              config.customAction === opt.value ? 'border-blue-600 bg-blue-50 text-blue-600 font-bold' : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Section: Real-time Testing */}
              <section className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-blue-800 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    规则实时体检
                  </h3>
                  <button 
                    onClick={handleTest}
                    className="px-6 py-1.5 bg-blue-600 text-white rounded shadow-md text-sm font-bold hover:bg-blue-700 transition-all active:scale-95"
                  >
                    一键体检
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-500 uppercase">测试文本粘贴区</label>
                    <textarea 
                      value={testInput}
                      onChange={(e) => setTestInput(e.target.value)}
                      className="w-full h-36 p-4 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-inner font-mono"
                      placeholder="在此处粘贴测试文本以验证配置生效..."
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-500 uppercase">命中违规项诊断</label>
                      <div className="min-h-[64px] p-2 bg-white border border-gray-200 rounded-lg flex flex-wrap gap-1.5 content-start overflow-y-auto max-h-20 shadow-sm">
                        {testResult.violations.length > 0 ? (
                          testResult.violations.map((v, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-red-50 text-red-600 text-[10px] rounded border border-red-100 font-bold whitespace-nowrap">
                              {v}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 text-xs italic p-1">未检测到当前配置范围内的违规字符</span>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-500 uppercase">自动化修正结果</label>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-900 min-h-[50px] whitespace-pre-wrap font-mono relative shadow-sm">
                         {testResult.fixedText || <span className="text-gray-400 italic">等待体检报告...</span>}
                         {testResult.fixedText && (
                           <button className="absolute top-2 right-2 text-green-600 hover:text-green-800" title="复制结果" onClick={() => navigator.clipboard.writeText(testResult.fixedText)}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                           </button>
                         )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

            </div>
          ) : activeTab === 'supplierBlacklist' ? (
            <div className="p-4 animate-in fade-in duration-300">
               <div className="flex justify-end mb-4">
                 <button 
                  onClick={() => setIsRecordModalOpen(true)}
                  className="text-blue-600 text-[14px] hover:underline"
                 >
                   操作记录
                 </button>
               </div>
               <div className="flex items-center gap-4 text-sm">
                 <span className="font-medium text-gray-700 whitespace-nowrap">供应商提报黑名单：</span>
                 <button 
                  onClick={() => setIsSupplierModalOpen(true)}
                  className="text-blue-500 hover:text-blue-700 hover:underline flex-shrink-0"
                 >
                   请选择
                 </button>
                 <div className="flex flex-wrap gap-2">
                   {config.selectedSuppliers.length > 0 ? (
                     config.selectedSuppliers.map(s => (
                       <span key={s.code} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600 border border-gray-200">
                         {s.name}
                       </span>
                     ))
                   ) : (
                     <span className="text-gray-400">暂无数据</span>
                   )}
                 </div>
               </div>

               {isSupplierModalOpen && (
                 <SupplierSelectorModal 
                  initialSelection={config.selectedSuppliers}
                  onClose={() => setIsSupplierModalOpen(false)}
                  onConfirm={handleConfirmSuppliers}
                 />
               )}

               {isRecordModalOpen && (
                 <OperationRecordModal 
                  onClose={() => setIsRecordModalOpen(false)}
                 />
               )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-80 text-gray-400">
               <div className="p-4 bg-gray-50 rounded-full mb-4">
                 <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
               </div>
               <p className="text-lg font-bold text-gray-500">此模块配置逻辑开发中</p>
               <p className="text-sm">当前支持 “项目配置信息”、“项目导入校验配置” 与 “供应商提报黑名单”</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
