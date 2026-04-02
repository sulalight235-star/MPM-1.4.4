export interface Manager {
  id: string;
  name: string;
  supplierCount: number;
  isReviewer: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  code: string;
  contact: string;
  phone: string;
}

export interface AuditRecord {
  id: string;
  type: string;
  person: string;
  detail: string;
  time: string;
  operator: string;
}

export interface EnumValue {
  id: string;
  value: string;
  label: string;
}

export interface ControlRule {
  id: string;
  operator: '>' | '<' | '=' | '>=' | '<=';
  value: number | string;
}

export interface ControlConfig {
  type: '1' | '2' | '3' | '4' | '5' | '6' | '7';
  rules?: ControlRule[];
  textCharConfig?: {
    chinese?: boolean;
    english?: boolean;
    digit?: boolean;
    symbol?: boolean;
  };
  textLength?: {
    min: number;
    max: number;
  };
  textRegex?: string;
  numberType?: 'integer' | 'decimal';
  numberDecimal?: number;
  amountDecimal?: number;
  datetimeFormat?: 'YYYY-MM-DD' | 'YYYY-MM' | 'YYYY';
  datetimeRange?: {
    start?: string;
    end?: string;
  };
  enumValues?: EnumValue[];
}

export interface RelatedFieldConfig {
  enabled: boolean;
  relatedField: string;
  ruleType: 'price_calculation' | 'custom_relation';
  priceRule?: {
    type: 'forward' | 'backward';
    platformRate: string;
    calculationResultDigits: string;
    calculationResultMethod: string;
  };
  customRule?: {
    relatedFieldValue: string;
    triggerCondition?: string;
    triggerConditionType: 'input' | 'enum';
  };
}

export interface ProjectField {
  id: string;
  platformCode: string;
  key: string;
  name: string;
  desc: string;
  remark: string;
  required: boolean;
  fieldType: string;
  relationType: string;
  ruleId: string;
  defaultValue: string;
  controlType: string;
  pushType: string;
  isProjectField: boolean;
  alias: string;
  hasRange: boolean;
  isContrast: boolean;
  fieldMeaning: string;
  relateField: string;
  relateFieldEnumValue: string;
  fieldEnumValue: string;
  submitOperateType: string[];
  sort: number;
  excelType: string;
  showSrm: boolean;
  submissionFieldType: string;
  controlConfig?: ControlConfig;
  relatedFieldConfig?: RelatedFieldConfig;
}

export interface ProjectOperationRecord {
  id: string;
  time: string;
  field: string;
  action: '新增' | '编辑' | '移除';
  // 每个元素是一行属性，如 "名称：控价"；编辑时前后分别是完整属性快照
  before: string[];
  after: string[];
  operator: string;
}

export interface ProjectInfo {
  id: string;
  name: string;
  code: string;
  description: string;
  fieldCount: number;
}
