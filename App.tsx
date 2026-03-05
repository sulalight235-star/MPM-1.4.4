
import React, { useState, useEffect } from 'react';
import { Project, RuleConfig, RuleCategory, ActionType, CategoryRule } from './types';
import ProjectModal from './components/ProjectModal';

const INITIAL_CATEGORY_CONFIGS: Record<RuleCategory, { enabled: boolean; action: ActionType }> = {
  [RuleCategory.BASIC]: { enabled: true, action: 'SPACE' },
  [RuleCategory.BRACKETS]: { enabled: false, action: 'CONVERT_HALF' },
  [RuleCategory.DECORATIVE]: { enabled: false, action: 'CONVERT_HALF' },
  [RuleCategory.MARKETING]: { enabled: false, action: 'SPACE' },
  [RuleCategory.INVISIBLE]: { enabled: true, action: 'SPACE' },
};

const INITIAL_CONFIG: RuleConfig = {
  id: 'default-config',
  name: '基础清洗规则',
  enabled: true,
  categoryConfigs: INITIAL_CATEGORY_CONFIGS,
  customBlacklist: '',
  customAction: 'SPACE',
  enableF02: true,
  selectedSuppliers: []
};

const INITIAL_PROJECTS: Project[] = [
  { id: 'CSSC_001', name: '中国船舶项目', config: { ...INITIAL_CONFIG } },
  { id: 'CRRC_002', name: '中车项目', config: { ...INITIAL_CONFIG, categoryConfigs: { ...INITIAL_CATEGORY_CONFIGS, [RuleCategory.BASIC]: { enabled: true, action: 'CONVERT_HALF' } } } },
  { id: 'SGCC_003', name: '国网项目', config: { 
    ...INITIAL_CONFIG, 
    categoryConfigs: Object.keys(INITIAL_CATEGORY_CONFIGS).reduce((acc, key) => {
      acc[key as RuleCategory] = { enabled: true, action: 'SPACE' };
      return acc;
    }, {} as Record<RuleCategory, { enabled: boolean; action: ActionType }>)
  } }
];

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleOpenConfig = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsModalOpen(true);
  };

  const handleSaveConfig = (updatedConfig: RuleConfig) => {
    setProjects(prev => prev.map(p => p.id === selectedProjectId ? { ...p, config: updatedConfig } : p));
    setIsModalOpen(false);
  };

  const currentProject = projects.find(p => p.id === selectedProjectId);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">通用数据稽查系统</h1>
            <p className="text-gray-500 mt-1">项目级文本规范化配置中心 v1.0</p>
          </div>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition-all"
            onClick={() => alert('新建项目功能开发中...')}
          >
            + 新建项目
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div key={project.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
                  <span className="text-xs text-gray-400 font-mono uppercase">ID: {project.id}</span>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${project.config.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {project.config.enabled ? '规则已开启' : '规则已禁用'}
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">拦截项</span>
                  <span className="text-gray-800 font-medium">
                    {(Object.values(project.config.categoryConfigs) as CategoryRule[]).filter(c => c.enabled).length} 类
                  </span>
                </div>
                <div className="text-xs text-gray-400 truncate">
                  策略: {(Object.values(project.config.categoryConfigs) as CategoryRule[])
                    .filter(c => c.enabled)
                    .map(c => c.action === 'SPACE' ? '空' : '转')
                    .join(', ')}
                </div>
              </div>

              <button 
                onClick={() => handleOpenConfig(project.id)}
                className="w-full py-2 bg-gray-50 group-hover:bg-blue-50 text-gray-600 group-hover:text-blue-600 rounded-lg border border-gray-100 group-hover:border-blue-200 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                项目规则配置
              </button>
            </div>
          ))}
        </div>

        {isModalOpen && currentProject && (
          <ProjectModal 
            project={currentProject} 
            onClose={() => setIsModalOpen(false)} 
            onSave={handleSaveConfig}
          />
        )}
      </div>
    </div>
  );
};

export default App;
