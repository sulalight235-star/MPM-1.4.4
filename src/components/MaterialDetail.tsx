import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, History, X, ImageOff, ChevronDown } from 'lucide-react';

// ─── 新增校验字段子组件 ───────────────────────────────────────────

/** 数字类字段 */
const NumberField: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => {
  const [val, setVal] = useState('12312');
  const [focused, setFocused] = useState(false);
  const invalid = val !== '' && (Number(val) <= 10 || Number(val) >= 1000);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] text-slate-600">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}
      </label>
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full border rounded px-3 py-1.5 text-[13px] outline-none transition-colors ${
          invalid ? 'border-red-400 bg-red-50/30' : focused ? 'border-blue-500' : 'border-slate-300'
        }`}
      />
      <span className={`text-[11px] ${invalid ? 'text-red-500' : 'text-slate-400'}`}>
        输入请符合大于10，小于1000
      </span>
    </div>
  );
};

/** 文本类字段 */
const TextField: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => {
  const [val, setVal] = useState('12312世达45放大');
  const [focused, setFocused] = useState(false);
  const len = val.length;
  const invalid = val !== '' && (len < 3 || len > 20);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] text-slate-600">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}
      </label>
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full border rounded px-3 py-1.5 text-[13px] outline-none transition-colors ${
          invalid ? 'border-red-400 bg-red-50/30' : focused ? 'border-blue-500' : 'border-slate-300'
        }`}
      />
      <span className={`text-[11px] ${invalid ? 'text-red-500' : 'text-slate-400'}`}>
        请输入符合中文、英文、数字、符号；长度最小输入3个字符，最大输入20个字符
      </span>
    </div>
  );
};

/** 金额类字段 */
const AmountField: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => {
  const [val, setVal] = useState('123我去额外企鹅');
  const [focused, setFocused] = useState(false);
  const numVal = parseFloat(val);
  const invalid = val !== '' && (isNaN(numVal) || numVal <= 0 || numVal >= 1000000);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] text-slate-600">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}
      </label>
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full border rounded px-3 py-1.5 text-[13px] outline-none transition-colors ${
          invalid ? 'border-red-400 bg-red-50/30' : focused ? 'border-blue-500' : 'border-slate-300'
        }`}
      />
      <span className={`text-[11px] ${invalid ? 'text-red-500' : 'text-slate-400'}`}>
        输入请符合大于0，小于1000000，支持保留2小数点
      </span>
    </div>
  );
};

/** 时间类字段 */
const TimeField: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => {
  const [val, setVal] = useState('请问请问');
  const [focused, setFocused] = useState(false);
  const dateReg = /^\d{4}[\/\-]\d{2}[\/\-]\d{2}$/;
  const isValid = dateReg.test(val) && new Date(val) >= new Date('2020-01-01');
  const invalid = val !== '' && !isValid;
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] text-slate-600">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}
      </label>
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="YYYY/MM/DD"
        className={`w-full border rounded px-3 py-1.5 text-[13px] outline-none transition-colors ${
          invalid ? 'border-red-400 bg-red-50/30' : focused ? 'border-blue-500' : 'border-slate-300'
        }`}
      />
      <span className={`text-[11px] ${invalid ? 'text-red-500' : 'text-slate-400'}`}>
        请输入年\月\日，开始时间\截止时间在2020-01-01之后
      </span>
    </div>
  );
};

/** 单选/多选字段 */
const OPTIONS = ['选项A', '选项B', '选项C', '选项D', '选项E', '选项F'];
const MultiSelectField: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => {
  const [selected, setSelected] = useState<string[]>(['选项A', '选项B', '选项C', '选项D']);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggle = (opt: string) => {
    setSelected(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]);
  };
  const remove = (opt: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelected(prev => prev.filter(o => o !== opt));
  };

  return (
    <div className="flex flex-col gap-1 col-span-2">
      <label className="text-[12px] text-slate-600">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}
      </label>
      <div className="relative" ref={ref}>
        <div
          onClick={() => setOpen(o => !o)}
          className={`min-h-[32px] w-full border rounded px-2 py-1 flex items-center gap-1.5 flex-wrap cursor-pointer transition-colors ${
            open ? 'border-blue-500' : 'border-slate-300'
          }`}
        >
          {selected.length === 0 && <span className="text-slate-400 text-[12px]">请选择</span>}
          {selected.map(opt => (
            <span
              key={opt}
              className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 border border-blue-200 rounded px-1.5 py-0.5 text-[11px]"
            >
              {opt}
              <span
                onClick={e => remove(opt, e)}
                className="cursor-pointer hover:text-red-500 leading-none"
              >×</span>
            </span>
          ))}
          <ChevronDown
            size={13}
            className={`ml-auto text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </div>
        {open && (
          <div className="absolute z-20 top-full mt-1 left-0 right-0 bg-white border border-slate-200 rounded shadow-lg py-1 max-h-44 overflow-auto">
            {OPTIONS.map(opt => (
              <div
                key={opt}
                onClick={() => toggle(opt)}
                className={`px-3 py-1.5 text-[12px] cursor-pointer flex items-center gap-2 hover:bg-slate-50 ${
                  selected.includes(opt) ? 'text-blue-600 font-medium' : 'text-slate-700'
                }`}
              >
                <span className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 text-[9px] ${
                  selected.includes(opt) ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                }`}>
                  {selected.includes(opt) && '✓'}
                </span>
                {opt}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/** 平台协议价（只读计算结果） */
const PlatformPriceField: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[12px] text-slate-600">{label}</label>
    <input
      type="text"
      value="24730.43"
      readOnly
      className="w-full border border-slate-200 rounded px-3 py-1.5 text-[13px] bg-slate-50 text-slate-700 outline-none cursor-default"
    />
  </div>
);

export interface MaterialDetailData {
  id: string;
  flowCode: string;
  projectName: string;
  supplier: string;
  productName: string;
  reportStatus: string;
  reportType: string;
  reportTime: string;
  reviewer: string;
  reviewTime: string;
  reviewRemark: string;
  productCode: string;
  productFullName: string;
  agreementPrice: string;
  // 提报商品信息
  unit: string;
  customerPrice: string;
  minOrderQty: string;
  barcode: string;
  materialCode15: string;
  salesperson: string;
  reportRemark: string;
}

interface Props {
  data: MaterialDetailData;
  onClose: () => void;
}

const STATUS_COLOR: Record<string, string> = {
  '已驳回': 'text-red-500',
  '待推送': 'text-blue-500',
  '已推送': 'text-green-600',
  '审核通过': 'text-green-600',
  '待销售审核': 'text-orange-500',
  '销售审核中': 'text-orange-500',
};

const MaterialDetail: React.FC<Props> = ({ data, onClose }) => {
  const [showLogModal, setShowLogModal] = useState(false);

  const statusColor = STATUS_COLOR[data.reportStatus] ?? 'text-slate-600';

  return (
    <div className="flex flex-col h-full bg-[#f0f2f5] text-[12px] font-sans">

      {/* 顶部操作按钮区 */}
      <div className="bg-white border-b border-slate-200 px-5 py-2 flex items-center justify-end gap-2 shrink-0">
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 rounded text-slate-600 hover:bg-slate-50 transition-colors"
          onClick={() => alert('外链管理（原型暂未实现）')}
        >
          <ExternalLink size={13} />
          外链管理
        </button>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 rounded text-slate-600 hover:bg-slate-50 transition-colors"
          onClick={() => setShowLogModal(true)}
        >
          <History size={13} />
          流程记录
        </button>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 rounded text-slate-600 hover:bg-slate-50 transition-colors"
          onClick={onClose}
        >
          <X size={13} />
          关闭
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-3 custom-scrollbar">

        {/* 基础信息头部 */}
        <div className="bg-white rounded shadow-sm p-4">
          <div className="grid grid-cols-5 gap-x-6 gap-y-3">
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">流程编码：</span>
              <span className="text-blue-600 font-medium break-all">{data.flowCode}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">项目名称：</span>
              <span className="text-slate-800">{data.projectName}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">提报供应商：</span>
              <span className="text-slate-800">{data.supplier}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">商品名称：</span>
              <span className="text-slate-800">{data.productName}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">提报状态：</span>
              <span className={`font-medium ${statusColor}`}>{data.reportStatus}</span>
            </div>

            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">提报类型：</span>
              <span className="text-slate-800">{data.reportType || '-'}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">提报时间：</span>
              <span className="text-slate-800">{data.reportTime}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">审核人：</span>
              <span className="text-slate-800">{data.reviewer}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">审核时间：</span>
              <span className="text-slate-800">{data.reviewTime}</span>
            </div>
            <div className="flex items-start gap-1">
              <span className="text-slate-500 whitespace-nowrap">审核备注：</span>
              <span className="text-slate-800">{data.reviewRemark || '-'}</span>
            </div>
          </div>
        </div>

        {/* 核心物料信息整合区 */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <div className="px-4 py-2 border-b border-blue-100">
            <span className="text-blue-600 font-medium text-[13px]">核心物料信息整合区</span>
          </div>
          <div className="px-4 py-3">
            <div className="border border-dashed border-slate-300 rounded p-3 grid grid-cols-3 gap-x-6 gap-y-2">
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">商品编码：</span>
                <span className="text-blue-600 cursor-pointer hover:underline">{data.productCode}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">商品名称：</span>
                <span className="text-slate-800">{data.productFullName}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">协议价：</span>
                <span className="text-slate-800">{data.agreementPrice || '-'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 提报商品信息 */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <div className="px-4 py-2 border-b border-slate-100 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded-full inline-block"></span>
            <span className="font-bold text-slate-800 text-[13px]">提报商品信息</span>
          </div>
          <div className="px-4 py-4 space-y-4">
            <div className="grid grid-cols-4 gap-x-6 gap-y-3">
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">管网物料计量单位：</span>
                <span className="text-slate-800">{data.unit || '-'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">客户点单价：</span>
                <span className="text-slate-800">{data.customerPrice || '-'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">管网起订量：</span>
                <span className="text-slate-800">{data.minOrderQty || '-'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">条形码：</span>
                <span className="text-slate-800">{data.barcode || '/'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 whitespace-nowrap">管网物料编码(15位)：</span>
                <span className="text-slate-800">{data.materialCode15 || '-'}</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="text-slate-500 whitespace-nowrap">销售员：</span>
                <span className="text-slate-800">{data.salesperson || '-'}</span>
              </div>
              <div className="flex items-start gap-1 col-span-2">
                <span className="text-slate-500 whitespace-nowrap">提报备注：</span>
                <span className="text-slate-800">{data.reportRemark || '-'}</span>
              </div>
            </div>

            {/* 新增校验字段区块 */}
            <div className="pt-3 border-t border-slate-100">
              <div className="text-[12px] text-blue-600 mb-3 font-medium">新增校验字段</div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <NumberField label="数字类" required />
                <TextField label="文本类" required />
                <AmountField label="金额类" required />
                <TimeField label="时间类" required />
                <MultiSelectField label="单选/多选" required />
                <PlatformPriceField label="平台协议价" />
              </div>
            </div>
          </div>
        </div>

        {/* 图片资质区 */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[12px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-2 text-left font-medium text-slate-600 w-40">图片资质类型</th>
                  <th className="px-4 py-2 text-left font-medium text-slate-600">图片</th>
                  <th className="px-4 py-2 text-right font-medium text-slate-600 w-24">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="px-4 py-3 text-slate-600">主图</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <div className="w-14 h-14 bg-slate-100 border border-slate-200 rounded flex items-center justify-center text-slate-300">
                        <ImageOff size={20} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-blue-600 hover:underline">上传</button>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-16 text-center text-slate-400 col-span-3" colSpan={3}>
                    <div className="flex flex-col items-center gap-2">
                      <ImageOff size={32} className="text-slate-300" />
                      <span>暂无图片资质数据</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 流程记录弹窗 */}
      {showLogModal && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
          onClick={() => setShowLogModal(false)}
        >
          <div
            className="bg-white rounded-lg shadow-xl w-[560px] max-h-[70vh] flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-800">流程记录</span>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-slate-700">
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-5">
              <div className="space-y-3">
                {[
                  { time: '2025-09-11 17:53:32', action: '系统驳回', operator: '系统', remark: '未找到物料分类字段' },
                  { time: '2025-09-11 17:53:30', action: '提交审核', operator: '供应商', remark: '提报新商品' },
                ].map((log, i) => (
                  <div key={i} className="flex gap-4 pb-3 border-b border-slate-100 last:border-0">
                    <div className="w-36 shrink-0 text-slate-400">{log.time}</div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-700">{log.action}</div>
                      <div className="text-slate-500 mt-0.5">操作人：{log.operator}</div>
                      {log.remark && <div className="text-slate-500 mt-0.5">备注：{log.remark}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-5 py-3 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowLogModal(false)}
                className="px-4 py-1.5 border border-slate-300 rounded text-slate-600 hover:bg-slate-50"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialDetail;
