
import { RuleConfig, RuleCategory, ActionType } from '../types';

const SYMBOL_MAP: Record<RuleCategory, string[]> = {
  [RuleCategory.BASIC]: [
    ',', '.', ':', ';', '?', '!', '-', '_', '~', '@', '#', '$', '%', '^', '&', '*', '+', '=', '|', '\\', '/',
    '，', '。', '：', '；', '？', '！', '－', '＿', '～', '＠', '＃', '％', '＾', '＆', '＊', '＋', '＝', '｜', '＼', '／'
  ],
  [RuleCategory.BRACKETS]: [
    '(', ')', '[', ']', '{', '}', '<', '>',
    '（', '）', '［', '］', '｛', '｝', '＜', '＞'
  ],
  [RuleCategory.DECORATIVE]: [
    '“', '”', '‘', '’', '《', '》', '『', '』', '【', '】', '·'
  ],
  [RuleCategory.MARKETING]: [
    '￥', '€', '￡', '©', '®', '™', '•', '√'
  ],
  [RuleCategory.INVISIBLE]: [
    '\t', '\n', '\r'
  ]
};

/**
 * Converts half-width characters to full-width
 */
const toFullWidth = (str: string) => {
  return str.replace(/[\x21-\x7e]/g, (char) => 
    String.fromCharCode(char.charCodeAt(0) + 65248)
  ).replace(/\x20/g, '\u3000');
};

/**
 * Converts full-width characters to half-width
 */
const toHalfWidth = (str: string) => {
  return str.replace(/[\uff01-\uff5e]/g, (char) => 
    String.fromCharCode(char.charCodeAt(0) - 65248)
  ).replace(/\u3000/g, '\x20');
};

export const processText = (text: string, config: RuleConfig) => {
  let result = text;
  let violations: string[] = [];

  // 1. F-02 Multiplication/Dimension standardization 
  if (config.enableF02) {
    const original = result;
    // Standardize x, X, and × to * (Dimension standard)
    result = result.replace(/(\d)([xX×])(\d)/g, '$1*$3');
    result = result.replace(/(\d)×(\d)/g, '$1*$2');
    
    if (original !== result) {
       violations.push('F-02: 乘号标准化 (x/X/× -> *)');
    }
  }

  // 2. Process Categories with independent actions
  (Object.keys(SYMBOL_MAP) as RuleCategory[]).forEach(cat => {
    const catConfig = config.categoryConfigs[cat];
    if (catConfig.enabled) {
      const symbols = SYMBOL_MAP[cat];
      
      symbols.forEach(symbol => {
        if (result.includes(symbol)) {
          violations.push(`违规(${cat}): ${symbol === '\n' ? '\\n' : symbol === '\t' ? '\\t' : symbol}`);
          
          const escapedSymbol = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const regex = new RegExp(escapedSymbol, 'g');
          
          if (catConfig.action === 'SPACE') {
            result = result.replace(regex, ' ');
          } else if (catConfig.action === 'CONVERT_FULL') {
            result = result.replace(regex, (match) => toFullWidth(match));
          } else if (catConfig.action === 'CONVERT_HALF') {
            result = result.replace(regex, (match) => toHalfWidth(match));
          }
        }
      });
    }
  });

  // 3. Custom Blacklist handling
  if (config.customBlacklist) {
    const customSymbols = config.customBlacklist.split('');
    customSymbols.forEach(symbol => {
      if (result.includes(symbol)) {
        violations.push(`自定义违规: ${symbol}`);
        const escapedSymbol = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escapedSymbol, 'g');
        
        if (config.customAction === 'SPACE') {
          result = result.replace(regex, ' ');
        } else if (config.customAction === 'CONVERT_FULL') {
          result = result.replace(regex, (match) => toFullWidth(match));
        } else if (config.customAction === 'CONVERT_HALF') {
          result = result.replace(regex, (match) => toHalfWidth(match));
        }
      }
    });
  }

  return {
    fixedText: result,
    violations: Array.from(new Set(violations))
  };
};
