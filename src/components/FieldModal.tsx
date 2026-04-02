import React, { useState } from 'react';
import { 
  Plus, ChevronDown, X, Settings2
} from 'lucide-react';
import { ProjectField, ControlConfig, ControlRule, EnumValue, RelatedFieldConfig } from '../types';

const CONTROL_TYPE_MAP: Record<string, string> = {
  '1': '数字',
  '2': '文本',
  '3': '金额',
  '4': '时间',
  '5': '单选',
  '6': '多选'
};

const OPERATE_TYPES = [
  { value: '1', label: '推送' },
  { value: '3', label: '重推' },
  { value: '5', label: '改价' },
  { value: '2', label: '修改' },
  { value: '4', label: '上下架' }
];

const STANDARD_FIELDS_MOCK = [
  { key: 'material_name', name: '物料名称', desc: '物料在系统中的标准名称', controlType: '4' },
  { key: 'brand_name', name: '品牌名称', desc: '物料所属品牌', controlType: '3', fieldMeaning: '1' },
  { key: 'category_path', name: '类目路径', desc: '物料的标准分类路径', controlType: '3', fieldMeaning: '2' },
  { key: 'spec_info', name: '规格型号', desc: '物料的详细规格参数', controlType: '4' },
  { key: 'unit_code', name: '计量单位', desc: '法定的计量单位', controlType: '3' },
  { key: 'contract_price', name: '合同协议价', desc: '客户签署的生效协议价', controlType: '4', fieldMeaning: '3' },
];

const MOCK_FIELDS: ProjectField[] = [
  {
    id: '1', platformCode: 'PLAT_001', key: 'name', name: '商品别名', desc: '推送给客户的展示名称', remark: '', required: true,
    fieldType: 'varchar', relationType: '', ruleId: '', defaultValue: '-', controlType: '4', pushType: '50', isProjectField: false,
    alias: '', hasRange: false, isContrast: false, fieldMeaning: '', relateField: '-', relateFieldEnumValue: '-', fieldEnumValue: '',
    submitOperateType: ['1', '3', '5', '2'], sort: 1, excelType: '', showSrm: true, submissionFieldType: '1'
  }
];

// Sub-components for Control Config
const NumberConfigPanel: React.FC<{ config?: ControlConfig; onChange: (config: ControlConfig) => void; isAmount?: boolean }> = ({ config, onChange, isAmount }) => {
  const cfg = config || { type: isAmount ? '3' : '1', rules: [], amountDecimal: 2, numberType: 'integer', numberDecimal: 0 };
  const addRule = () => onChange({ ...cfg, rules: [...(cfg.rules || []), { id: Date.now().toString(), operator: '>', value: 0 }] });
  const removeRule = (id: string) => onChange({ ...cfg, rules: (cfg.rules || []).filter(r => r.id !== id) });
  const updateRule = (id: string, field: keyof ControlRule, value: any) => onChange({ ...cfg, rules: (cfg.rules || []).map(r => r.id === id ? {...r, [field]: value} : r) });

  return (
    <div className="space-y-3">
      {isAmount ? (
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-slate-600">小数位数:</span>
          <input 
            type="number" 
            value={cfg.amountDecimal} 
            onChange={e => onChange({...cfg, amountDecimal: parseInt(e.target.value)})} 
            className="w-20 px-2 py-1 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" 
            placeholder="输入框"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold text-slate-600">数字类型:</span>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input 
                  type="radio" 
                  name="numberType" 
                  checked={cfg.numberType === 'integer'} 
                  onChange={() => onChange({...cfg, numberType: 'integer', numberDecimal: 0})} 
                  className="w-3.5 h-3.5 accent-blue-600" 
                />
                <span className="text-[11px] text-slate-600">整数</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input 
                  type="radio" 
                  name="numberType" 
                  checked={cfg.numberType === 'decimal'} 
                  onChange={() => onChange({...cfg, numberType: 'decimal'})} 
                  className="w-3.5 h-3.5 accent-blue-600" 
                />
                <span className="text-[11px] text-slate-600">小数</span>
              </label>
            </div>
          </div>
          {cfg.numberType === 'decimal' && (
            <div className="flex items-center gap-2 pl-16">
              <span className="text-[11px] text-slate-500">设置位数:</span>
              <input 
                type="number" 
                value={cfg.numberDecimal} 
                onChange={e => onChange({...cfg, numberDecimal: parseInt(e.target.value)})} 
                className="w-16 px-2 py-1 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" 
              />
            </div>
          )}
        </div>
      )}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">验证规则</label>
        <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
          {(cfg.rules || []).map((rule) => (
            <div key={rule.id} className="flex gap-1.5 items-center p-1.5 bg-white rounded border border-slate-100">
              <select value={rule.operator} onChange={e => updateRule(rule.id, 'operator', e.target.value as any)} className="w-16 px-1 py-1 border border-slate-100 rounded text-[11px]">
                <option value=">">&gt;</option><option value="<">&lt;</option><option value="=">=</option><option value=">=">&gt;=</option><option value="<=">&lt;=</option>
              </select>
              <input type="number" value={rule.value} onChange={e => updateRule(rule.id, 'value', parseFloat(e.target.value))} className="flex-1 px-2 py-1 border border-slate-100 rounded text-[11px]" />
              <button onClick={() => removeRule(rule.id)} className="text-red-500 text-[11px] hover:bg-red-50 px-2 py-1 rounded">删除</button>
            </div>
          ))}
          {(!cfg.rules || cfg.rules.length === 0) && <div className="text-[10px] text-slate-400 py-1">暂无验证规则</div>}
        </div>
        <button onClick={addRule} className="text-[11px] text-blue-600 font-bold hover:underline">+ 添加规则</button>
      </div>
    </div>
  );
};

const TextConfigPanel: React.FC<{ config?: ControlConfig; onChange: (config: ControlConfig) => void }> = ({ config, onChange }) => {
  const cfg = config || { type: '2', textCharConfig: { chinese: true, english: true, digit: true, symbol: true }, textLength: { min: 0, max: 100 } };
  const CHAR_TYPES = [
    { key: 'chinese', label: '中文' },
    { key: 'english', label: '英文' },
    { key: 'digit', label: '数字' },
    { key: 'symbol', label: '符号' }
  ];

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">字符类型</label>
        <div className="grid grid-cols-4 gap-2 bg-white p-2 border border-slate-100 rounded">
          {CHAR_TYPES.map(type => (
            <label key={type.key} className="flex items-center gap-1.5 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={(cfg.textCharConfig as any)?.[type.key] || false} 
                onChange={e => onChange({...cfg, textCharConfig: {...(cfg.textCharConfig || {}), [type.key]: e.target.checked}})} 
                className="w-3.5 h-3.5 accent-blue-600" 
              />
              <span className="text-[11px] text-slate-600 group-hover:text-blue-600 transition-colors">{type.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">长度限制</label>
        <div className="flex gap-3 items-center text-[11px] bg-white p-2 border border-slate-100 rounded">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">最小:</span>
            <input type="number" value={cfg.textLength?.min} onChange={e => onChange({...cfg, textLength: {...cfg.textLength!, min: parseInt(e.target.value)}})} className="w-16 px-2 py-1 border border-slate-100 rounded outline-none focus:border-blue-500" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">最大:</span>
            <input type="number" value={cfg.textLength?.max} onChange={e => onChange({...cfg, textLength: {...cfg.textLength!, max: parseInt(e.target.value)}})} className="w-16 px-2 py-1 border border-slate-100 rounded outline-none focus:border-blue-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

const TimeConfigPanel: React.FC<{ config?: ControlConfig; onChange: (config: ControlConfig) => void }> = ({ config, onChange }) => {
  const cfg = config || { type: '4', datetimeFormat: 'YYYY-MM-DD', datetimeRange: { start: '', end: '' } };
  const formats = [
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2024-02-11)' },
    { value: 'YYYY-MM', label: 'YYYY-MM (2024-02)' },
    { value: 'YYYY', label: 'YYYY (2024)' }
  ];

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">时间格式</label>
        <select 
          value={cfg.datetimeFormat} 
          onChange={e => onChange({...cfg, datetimeFormat: e.target.value as any})} 
          className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500"
        >
          {formats.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
        </select>
      </div>
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">时间起止范围</label>
        <div className="flex gap-2 items-center bg-white p-2 border border-slate-100 rounded">
          <input 
            type="text" 
            placeholder="开始时间" 
            value={cfg.datetimeRange?.start} 
            onChange={e => onChange({...cfg, datetimeRange: {...(cfg.datetimeRange || {}), start: e.target.value}})} 
            className="flex-1 px-2 py-1 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" 
          />
          <span className="text-slate-400">-</span>
          <input 
            type="text" 
            placeholder="结束时间" 
            value={cfg.datetimeRange?.end} 
            onChange={e => onChange({...cfg, datetimeRange: {...(cfg.datetimeRange || {}), end: e.target.value}})} 
            className="flex-1 px-2 py-1 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" 
          />
        </div>
      </div>
    </div>
  );
};

const SelectConfigPanel: React.FC<{ config?: ControlConfig; onChange: (config: ControlConfig) => void; isMulti: boolean }> = ({ config, onChange, isMulti }) => {
  const cfg = config || { type: isMulti ? '6' : '5', enumValues: [] };
  const addEnum = () => {
    if ((cfg.enumValues || []).length >= 99) return;
    onChange({ ...cfg, enumValues: [...(cfg.enumValues || []), { id: Date.now().toString(), value: '', label: '' }] });
  };
  const removeEnum = (id: string) => onChange({ ...cfg, enumValues: (cfg.enumValues || []).filter(e => e.id !== id) });
  const updateEnum = (id: string, field: keyof EnumValue, value: string) => onChange({ ...cfg, enumValues: (cfg.enumValues || []).map(e => e.id === id ? {...e, [field]: value} : e) });

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600">{isMulti ? '配置多选枚举值' : '配置单选枚举值'}</label>
        <div className="bg-white border border-slate-100 rounded overflow-hidden">
          <div className="grid grid-cols-[1fr_1fr_60px] bg-slate-50 border-b border-slate-100 px-2 py-1.5 text-[10px] font-bold text-slate-500">
            <span>值</span>
            <span>标签</span>
            <span className="text-center">删除</span>
          </div>
          <div className="max-h-48 overflow-y-auto divide-y divide-slate-100">
            {(cfg.enumValues || []).map((e) => (
              <div key={e.id} className="grid grid-cols-[1fr_1fr_60px] gap-2 items-center px-2 py-1.5 hover:bg-slate-50 transition-colors">
                <input 
                  value={e.value} 
                  onChange={v => updateEnum(e.id, 'value', v.target.value)} 
                  placeholder="值" 
                  className="w-full px-2 py-1 border border-slate-100 rounded text-[11px] outline-none focus:border-blue-500" 
                />
                <input 
                  value={e.label} 
                  onChange={v => updateEnum(e.id, 'label', v.target.value)} 
                  placeholder="标签" 
                  className="w-full px-2 py-1 border border-slate-100 rounded text-[11px] outline-none focus:border-blue-500" 
                />
                <div className="flex justify-center">
                  <button onClick={() => removeEnum(e.id)} className="text-red-500 hover:bg-red-50 p-1 rounded transition-colors">
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
            {(!cfg.enumValues || cfg.enumValues.length === 0) && (
              <div className="py-8 text-center text-[11px] text-slate-400">
                暂无枚举值，点击下方添加
              </div>
            )}
          </div>
        </div>
        <button 
          onClick={addEnum} 
          disabled={(cfg.enumValues || []).length >= 99}
          className={`flex items-center gap-1 text-[11px] font-bold py-1 transition-all ${
            (cfg.enumValues || []).length >= 99 
            ? 'text-slate-300 cursor-not-allowed' 
            : 'text-blue-600 hover:underline'
          }`}
        >
          <Plus size={14} /> 添加枚举值 {(cfg.enumValues || []).length >= 99 && '(上限99个)'}
        </button>
      </div>
    </div>
  );
};

const ControlConfigPanel: React.FC<{ controlType: string; config?: ControlConfig; onChange: (config: ControlConfig) => void }> = ({ controlType, config, onChange }) => {
  switch(controlType) {
    case '1': return <NumberConfigPanel config={config} onChange={onChange} />;
    case '2': return <TextConfigPanel config={config} onChange={onChange} />;
    case '3': return <NumberConfigPanel config={config} onChange={onChange} isAmount />;
    case '4': return <TimeConfigPanel config={config} onChange={onChange} />;
    case '5': case '6': case '7': return <SelectConfigPanel config={config} onChange={onChange} isMulti={controlType === '6'} />;
    default: return <div className="text-[10px] text-slate-400">该类型暂无特殊配置</div>;
  }
};

export const FieldModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (field: Partial<ProjectField>) => void;
  editingField: ProjectField | null;
  projectFields: ProjectField[];
}> = ({ onClose, onSave, editingField, projectFields }) => {
  const [formData, setFormData] = useState<Partial<ProjectField>>(editingField ? {
    ...editingField,
    controlConfig: editingField.controlConfig || { type: editingField.controlType as any },
    relatedFieldConfig: editingField.relatedFieldConfig || {
      enabled: false,
      relatedField: '',
      ruleType: 'price_calculation',
      priceRule: { type: 'backward', platformRate: '', calculationResultDigits: '', calculationResultMethod: 'round' }
    }
  } : {
    submissionFieldType: '1',
    key: '',
    name: '',
    desc: '',
    controlType: '1',
    controlConfig: { type: '1', rules: [] },
    required: true,
    defaultValue: '-',
    submitOperateType: ['1', '3', '5', '2'],
    relatedFieldConfig: {
      enabled: false,
      relatedField: '',
      ruleType: 'price_calculation',
      priceRule: { type: 'backward', platformRate: '', calculationResultDigits: '', calculationResultMethod: 'round' },
    }
  });

  const toggleOperateType = (val: string) => {
    const current = formData.submitOperateType || [];
    setFormData({ ...formData, submitOperateType: current.includes(val) ? current.filter(v => v !== val) : [...current, val] });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-full max-w-[650px] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-4 py-3 border-b flex items-center justify-between bg-white sticky top-0">
          <div className="flex items-center gap-2">
            <Settings2 className="text-blue-600" size={16} />
            <h3 className="font-bold text-slate-800 text-sm">{editingField ? '编辑字段' : '新增字段'}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700">字段Key *</label>
              <input value={formData.key} onChange={e => setFormData({...formData, key: e.target.value})} className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" placeholder="e.g. material_name" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700">字段名称 *</label>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" placeholder="显示的中文名" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700">字段描述</label>
            <input value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700">控件类型 *</label>
              <select 
                value={formData.controlType} 
                onChange={e => {
                  const newType = e.target.value;
                  setFormData({
                    ...formData, 
                    controlType: newType,
                    controlConfig: { type: newType as any }
                  });
                }} 
                className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500"
              >
                {Object.entries(CONTROL_TYPE_MAP).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700">是否必填 *</label>
              <select value={formData.required ? '1' : '0'} onChange={e => setFormData({...formData, required: e.target.value === '1'})} className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500">
                <option value="1">是</option><option value="0">否</option>
              </select>
            </div>
          </div>

          <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
            <h4 className="text-[11px] font-bold text-blue-800 mb-2">控件规则配置</h4>
            <ControlConfigPanel 
              controlType={formData.controlType!} 
              config={formData.controlConfig} 
              onChange={cfg => setFormData({...formData, controlConfig: cfg})} 
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-700">提报展示范围</label>
            <div className="flex flex-wrap gap-4 p-2 bg-slate-50 rounded border border-slate-100">
              {OPERATE_TYPES.map(t => (
                <label key={t.value} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={formData.submitOperateType?.includes(t.value)} onChange={() => toggleOperateType(t.value)} className="w-3.5 h-3.5 accent-blue-600" />
                  <span className="text-[11px] text-slate-600">{t.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Related Field Settings Section */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={formData.relatedFieldConfig?.enabled} 
                onChange={e => setFormData({
                  ...formData, 
                  relatedFieldConfig: {
                    ...(formData.relatedFieldConfig || { 
                      enabled: false, 
                      relatedField: '', 
                      ruleType: 'price_calculation',
                      priceRule: { type: 'backward', platformRate: '', calculationResultDigits: '', calculationResultMethod: 'round' }
                    }),
                    enabled: e.target.checked
                  }
                })} 
                className="w-4 h-4 accent-blue-600" 
              />
              <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">关联字段设置</span>
            </label>

            {formData.relatedFieldConfig?.enabled && (
              <div className="space-y-4 pl-6 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                  <label className="text-xs text-slate-600 font-medium">关联字段</label>
                  <select 
                    value={formData.relatedFieldConfig.relatedField}
                    onChange={e => setFormData({
                      ...formData,
                      relatedFieldConfig: { ...formData.relatedFieldConfig!, relatedField: e.target.value }
                    })}
                    className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500 bg-white"
                  >
                    <option value="">请选择关联字段</option>
                    {projectFields.filter(f => f.id !== editingField?.id).map(f => (
                      <option key={f.id} value={f.key}>{f.key} {f.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                  <label className="text-xs text-slate-600 font-medium">配置规则</label>
                  <select 
                    value={formData.relatedFieldConfig.ruleType}
                    onChange={e => setFormData({
                      ...formData,
                      relatedFieldConfig: { ...formData.relatedFieldConfig!, ruleType: e.target.value as any }
                    })}
                    className="w-full px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500 bg-white"
                  >
                    <option value="price_calculation">价格计算</option>
                  </select>
                </div>

                {formData.relatedFieldConfig.ruleType === 'price_calculation' && (
                  <div className="bg-blue-50/40 p-4 rounded-lg border border-blue-100 space-y-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-xs font-bold text-slate-800">逆向价格计算</span>
                      </div>
                      <span className="text-[10px] text-slate-500 leading-relaxed pl-3.5">
                        (系统按照平台折扣率计算【平台协议价】，计算公式：【平台协议价=客户点单价/（1+平台服务费率）】)
                      </span>
                    </div>

                    <div className="space-y-3 pl-3.5">
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-slate-600 w-24">平台服务费率</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="text" 
                            placeholder="请输入%" 
                            value={formData.relatedFieldConfig.priceRule?.platformRate}
                            onChange={e => setFormData({
                              ...formData,
                              relatedFieldConfig: {
                                ...formData.relatedFieldConfig!,
                                priceRule: { ...formData.relatedFieldConfig!.priceRule!, platformRate: e.target.value }
                              }
                            })}
                            className="w-32 px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500 bg-white"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xs text-slate-600 w-24">计算结果保留</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="number" 
                            max="9"
                            placeholder="请输入" 
                            value={formData.relatedFieldConfig.priceRule?.calculationResultDigits}
                            onChange={e => {
                              const val = e.target.value;
                              if (val !== '' && (parseInt(val) > 9 || parseInt(val) < 0)) return;
                              setFormData({
                                ...formData,
                                relatedFieldConfig: {
                                  ...formData.relatedFieldConfig!,
                                  priceRule: { ...formData.relatedFieldConfig!.priceRule!, calculationResultDigits: val }
                                }
                              });
                            }}
                            className="w-32 px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500 bg-white"
                          />
                          <span className="text-xs text-slate-500">位 (上限9位)</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xs text-slate-600 w-24">计算结果取值</span>
                        <select 
                          value={formData.relatedFieldConfig.priceRule?.calculationResultMethod}
                          onChange={e => setFormData({
                            ...formData,
                            relatedFieldConfig: {
                              ...formData.relatedFieldConfig!,
                              priceRule: { ...formData.relatedFieldConfig!.priceRule!, calculationResultMethod: e.target.value }
                            }
                          })}
                          className="w-32 px-2 py-1.5 border border-slate-100 rounded text-xs outline-none focus:border-blue-500 bg-white"
                        >
                          <option value="round">四舍五入</option>
                          <option value="ceil">直接进一</option>
                          <option value="floor">舍去末尾</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-3 bg-slate-50 border-t flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1.5 bg-white border rounded text-xs font-bold text-slate-600 hover:bg-slate-50">取消</button>
          <button onClick={() => onSave(formData)} className="px-6 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-200">保存</button>
        </div>
      </div>
    </div>
  );
};
