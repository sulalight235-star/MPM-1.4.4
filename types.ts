
export enum RuleCategory {
  BASIC = 'BASIC',
  BRACKETS = 'BRACKETS',
  DECORATIVE = 'DECORATIVE',
  MARKETING = 'MARKETING',
  INVISIBLE = 'INVISIBLE'
}

export type ActionType = 'SPACE' | 'CONVERT_FULL' | 'CONVERT_HALF';

export interface CategoryRule {
  enabled: boolean;
  action: ActionType;
}

export interface Supplier {
  code: string;
  name: string;
}

export interface RuleConfig {
  id: string;
  name: string;
  enabled: boolean;
  // Per-category configuration
  categoryConfigs: Record<RuleCategory, CategoryRule>;
  customBlacklist: string;
  customAction: ActionType;
  enableF02: boolean; // Multiplication/Dimension standardization
  selectedSuppliers: Supplier[]; // New field for Supplier Blacklist
  // Project Info fields
  enablePriceControl?: boolean;
  isMallVisible?: boolean;
  materialBlacklistFile?: string;
  materialBlacklistMode?: 'OVERWRITE' | 'ADD';
}

export interface Project {
  id: string;
  name: string;
  config: RuleConfig;
}

// Comprehensive list based on PRD requirements
export const RULE_SYMBOLS: Record<RuleCategory, string> = {
  [RuleCategory.BASIC]: ', . : ; ? ! - _ ~ @ # $ % ^ & * + = | \\ / ， 。 ： ； ？ ！ － ＿ ～ ＠ ＃ ％ ＾ ＆ ＊ ＋ ＝ ｜ ＼ ／',
  [RuleCategory.BRACKETS]: '( ) [ ] { } < > （ ） ［ ］ ｛ ｝ ＜ ＞',
  [RuleCategory.DECORATIVE]: '“ ” ‘ ’ 《 》 『 』 【 】 ·',
  [RuleCategory.MARKETING]: '￥ € ￡ © ® ™ • √',
  [RuleCategory.INVISIBLE]: '\\t, \\n, \\r'
};
