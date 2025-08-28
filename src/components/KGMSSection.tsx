'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { ArrowRight, CheckCircle, Clock, Target, Users, Shield, TrendingUp, FileText, Settings, Eye, Zap, ArrowDown, ArrowUpRight } from 'lucide-react';

const KGMSSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  const mainSteps = [
    { 
      id: 'planning',
      name: '환경분석', 
      eng: 'Planning', 
      icon: Target, 
      color: 'from-gray-500 to-gray-600',
      description: '현재 환경과 업무 현황을 체계적으로 분석합니다'
    },
    { 
      id: 'security-analysis',
      name: '보안분석', 
      eng: 'Security Analysis', 
      icon: Shield, 
      color: 'from-gray-500 to-gray-600',
      description: '보안 취약점과 위험 요소를 종합적으로 진단합니다'
    },
    { 
      id: 'response-plan',
      name: '대응방안', 
      eng: 'Response Plan', 
      icon: TrendingUp, 
      color: 'from-blue-500 to-purple-600',
      description: '분석 결과를 바탕으로 체계적인 대응 방안을 수립합니다'
    },
    { 
      id: 'implementation-check',
      name: '이행점검', 
      eng: 'Implementation Check', 
      icon: CheckCircle, 
      color: 'from-gray-500 to-gray-600',
      description: '수립된 방안의 실행과 결과를 점검합니다'
    },
    { 
      id: 'support',
      name: '지원', 
      eng: 'Support', 
      icon: Users, 
      color: 'from-purple-500 to-purple-600',
      description: '지속적인 지원과 교육을 제공합니다'
    }
  ];

  const workflowSteps = {
    planning: [
      { id: 'req-analysis', name: '고객 요구사항 파악', level: 1 },
      { id: 'scope-org', name: '사업 범위 확정', level: 2, parent: 'req-analysis' },
      { id: 'org-structure', name: '조직 체계 구성', level: 2, parent: 'req-analysis' },
      { id: 'schedule', name: '사업 일정 수립', level: 3, parent: ['scope-org', 'org-structure'] },
      { id: 'training', name: '수행원 직무교육', level: 4, parent: 'schedule' }
    ],
    'security-analysis': [
      { id: 'env-work', name: '환경 분석', level: 1 },
      { id: 'work-status', name: '업무현황 파악', level: 1 },
      { id: 'asset-eval', name: '자산식별/평가', level: 2, parent: ['env-work', 'work-status'] },
      { id: 'vuln-diagnosis', name: '취약점 진단', level: 3, parent: 'asset-eval' },
      { id: 'mgmt-diagnosis', name: '관리 진단', level: 4, parent: 'vuln-diagnosis' },
      { id: 'physical-diagnosis', name: '물리 진단', level: 4, parent: 'vuln-diagnosis' },
      { id: 'tech-diagnosis', name: '기술진단', level: 4, parent: 'vuln-diagnosis' },
      { id: 'pen-test', name: '모의해킹', level: 4, parent: 'vuln-diagnosis' },
      { id: 'risk-analysis', name: '위험 분석·평가', level: 5, parent: ['mgmt-diagnosis', 'physical-diagnosis', 'tech-diagnosis', 'pen-test'] }
    ],
    'response-plan': [
      { id: 'response-selection', name: '대응방안 선정', level: 1, parent: 'risk-analysis' },
      { id: 'action-plan', name: '도출된 취약점에 대한 조치방안 마련', level: 2, parent: 'response-selection' },
      { id: 'action-schedule', name: '조치 일정 수립 (단기/중기/장기)', level: 3, parent: 'action-plan' },
      { id: 'hot-fix', name: '단기보안대책 구현 (Hot fix)', level: 4, parent: 'action-schedule' }
    ],
    'implementation-check': [
      { id: 'improvement-plan', name: '개선방안 계획', level: 1, parent: 'response-selection' },
      { id: 'implementation-schedule', name: '이행조치 일정수립', level: 2, parent: 'improvement-plan' },
      { id: 'implementation-check', name: '이행조치 확인', level: 3, parent: 'implementation-schedule' }
    ],
    support: [
      { id: 'cert-support', name: '인증심사준비 지원', level: 1 },
      { id: 'it-audit', name: 'IT 내부감사', level: 1 },
      { id: 'education', name: '정보보호 교육', level: 1 }
    ]
  };

  const standards = {
    international: [
      'ISO/IEC 27001',
      'ISO/IEC 27017, 27018',
      'ISO/IEC 23806 (해양선박 사이버보안)',
      'TISAX (자동차 정보보안 평가)',
      'CSMS(ISO/SAE 21434) 자동차 사이버보안 관리',
      'PCI-DSS'
    ],
    domestic: [
      '정보통신기반보호법 (주요정보통신기반 취약점 점검)',
      '전자금융감독규정 (전자금융 취약점 점검)',
      '정보보호관리체계(ISMS)',
      '정보보호 및 개인정보보호 관리체계(ISMS-P)'
    ]
  };

  const technologies = [
    'ORACLE', 'TIBERO Database', 'ubuntu', 'MySQL', 'MariaDB', 
    'Linux', 'IBM AIX', 'Windows Server'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const getActiveColor = (stepId: string) => {
    if (hoveredStep === stepId) {
      return 'from-blue-500 to-purple-600';
    }
    return mainSteps.find(step => step.id === stepId)?.color || 'from-gray-500 to-gray-600';
  };

  type WorkflowStep = {
    id: string;
    name: string;
    level: number;
    parent?: string | string[];
  };

  const renderWorkflowStep = (step: WorkflowStep, stepIndex: number) => {
    // hoveredStep이 null일 수 있으므로 안전하게 체크
    const isHighlighted =
      hoveredStep !== null && (
        hoveredStep === step.id ||
        hoveredStep === step.parent ||
        (Array.isArray(step.parent) && step.parent.includes(hoveredStep))
      );
  
    return (
      <motion.div
        key={step.id}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: isHighlighted ? 1 : 0.6, 
          scale: isHighlighted ? 1 : 0.9,
          y: isHighlighted ? 0 : 5
        }}
        transition={{ duration: 0.3 }}
        className={`relative ${step.level === 1 ? 'col-span-1' : 'col-span-1'} ${
          step.level === 2 ? 'col-start-2' : 
          step.level === 3 ? 'col-start-3' : 
          step.level === 4 ? 'col-start-4' : 
          step.level === 5 ? 'col-start-5' : ''
        }`}
      >
        <div className={`
          p-3 rounded-lg border-2 text-center text-xs font-medium transition-all duration-300
          ${isHighlighted 
            ? 'bg-blue-600/20 border-blue-500/50 text-blue-200 shadow-lg shadow-blue-500/20' 
            : 'bg-gray-800/50 border-gray-600/30 text-gray-300'
          }
          ${step.level === 1 ? 'h-16' : 
            step.level === 2 ? 'h-14' : 
            step.level === 3 ? 'h-12' : 
            step.level === 4 ? 'h-10' : 'h-12'
          }
        `}>
          {step.name}
        </div>
        
        {/* 화살표 연결 */}
        {step.parent && (
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
            <ArrowDown className={`w-4 h-4 ${isHighlighted ? 'text-blue-400' : 'text-gray-500'}`} />
          </div>
        )}
      </motion.div>
    );
  };
  

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
      <div className="max-w-7xl mx-auto">
        {/* 섹션 헤더 */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            최적화된 컨설팅방법론(KGMS) 적용
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            KG ICT만의 체계적인 보안 인증 컨설팅 방법론을 적용해 기업 맞춤형 컨설팅 프로세스를 구축하고 대응합니다.
          </p>
        </motion.div>

        {/* 메인 프로세스 단계 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
            {mainSteps.map((step, index) => (
              <motion.div
                key={step.id}
                variants={itemVariants}
                className="flex items-center cursor-pointer group"
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-r ${getActiveColor(step.id)} rounded-full flex items-center justify-center shadow-lg transition-all duration-300`}
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    scale: hoveredStep === step.id ? 1.1 : 1,
                    boxShadow: hoveredStep === step.id ? "0 20px 40px rgba(59, 130, 246, 0.3)" : "0 4px 6px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="ml-3 text-center">
                  <div className={`font-bold text-sm transition-colors duration-300 ${
                    hoveredStep === step.id ? 'text-blue-400' : 'text-white'
                  }`}>
                    {step.name}
                  </div>
                  <div className="text-gray-400 text-xs">{step.eng}</div>
                </div>
                {index < mainSteps.length - 1 && (
                  <ArrowRight className={`w-6 h-6 mx-4 transition-colors duration-300 ${
                    hoveredStep === step.id ? 'text-blue-400' : 'text-gray-500'
                  }`} />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 프로세스 그룹링 바 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex justify-center items-center space-x-8">
            <div className="flex items-center">
              <div className="w-32 h-3 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full"></div>
              <span className="ml-3 text-gray-300 font-medium">AS-IS Analysis</span>
            </div>
            <ArrowUpRight className="w-6 h-6 text-purple-400" />
            <div className="flex items-center">
              <div className="w-32 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
              <span className="ml-3 text-gray-300 font-medium">TO-BE Modeling</span>
            </div>
            <ArrowUpRight className="w-6 h-6 text-purple-400" />
            <div className="flex items-center">
              <div className="w-32 h-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
              <span className="ml-3 text-gray-300 font-medium">지원 (Support)</span>
            </div>
          </div>
        </motion.div>

        {/* 상세 워크플로우 다이어그램 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-16"
        >
          <div className="bg-gray-900/90 backdrop-blur-sm rounded-2xl p-8 border-2 border-red-500/30">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">KGMS 상세 워크플로우</h3>
            
            {/* 워크플로우 그리드 */}
            <div className="grid grid-cols-5 gap-6 relative">
              {/* 각 단계별 워크플로우 */}
              {mainSteps.map((mainStep, mainIndex) => (
                <div key={mainStep.id} className="space-y-4">
                  {/* 단계 제목 */}
                  <div className="text-center mb-4">
                    <h4 className="text-sm font-bold text-gray-300 mb-2">{mainStep.name}</h4>
                    <div className="w-full h-1 bg-gray-600 rounded"></div>
                  </div>
                  
                  {/* 워크플로우 단계들 */}
                  <div className="space-y-2">
                    {workflowSteps[mainStep.id as keyof typeof workflowSteps]?.map((step, stepIndex) => 
                      renderWorkflowStep(step, stepIndex)
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* 연결선들 */}
            <div className="absolute inset-0 pointer-events-none">
              {/* 수행원 직무교육 → 환경 분석/업무현황 파악 */}
              <svg className="w-full h-full absolute inset-0">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                    refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
                <path d="M 20% 80% Q 30% 60% 40% 20%" 
                  stroke="#6b7280" strokeWidth="2" fill="none" 
                  markerEnd="url(#arrowhead)" opacity="0.6" />
                <path d="M 20% 80% Q 30% 60% 40% 40%" 
                  stroke="#6b7280" strokeWidth="2" fill="none" 
                  markerEnd="url(#arrowhead)" opacity="0.6" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* 기준 및 기술 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 국내외 기준 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gray-900/60 rounded-2xl p-8 border border-gray-700/50"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">KGMS 방법론 기준</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-blue-400 mb-3">국외 기준</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {standards.international.map((standard, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.9 + index * 0.05 }}
                      className="flex items-center space-x-2"
                    >
                      <Shield className="w-3 h-3 text-blue-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{standard}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-green-400 mb-3">국내 기준</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {standards.domestic.map((standard, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1.0 + index * 0.05 }}
                      className="flex items-center space-x-2"
                    >
                      <Shield className="w-3 h-3 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{standard}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 점검 대상 기술 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="bg-gray-900/60 rounded-2xl p-8 border border-gray-700/50"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">점검 대상 기술</h3>
            
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <p className="text-gray-300 text-sm">다양한 기술 스택 지원</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1.1 + index * 0.05 }}
                    className="bg-gray-800/80 rounded-lg p-3 text-center hover:bg-gray-700/80 transition-colors duration-300"
                  >
                    <span className="text-gray-300 text-sm font-medium">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 하단 요약 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 rounded-2xl p-8 border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              체계적이고 검증된 컨설팅 방법론
            </h3>
            <p className="text-gray-300 text-lg max-w-4xl mx-auto">
              KGMS 방법론을 통해 기업의 보안 요구사항을 체계적으로 분석하고, 
              <br className="hidden sm:block" />
              최적화된 솔루션을 제안하여 성공적인 보안 체계 구축을 지원합니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KGMSSection;
