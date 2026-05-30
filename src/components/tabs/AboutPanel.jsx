const AboutPanel = () => {
  return (
    <div className="w-full">
      {/* Intro + Strengths */}
      <div className="grid md:grid-cols-2 gap-gutter items-start mb-12">
        <div className="bg-surface p-10 md:p-12 rounded-xl shadow-sm hover:shadow-[0_20px_30px_-10px_rgba(0,113,227,0.1)] hover:-translate-y-1 transition-all duration-300 font-['PingFang_SC',sans-serif]">
          <p className="text-[18px] leading-[1.75] mb-6 text-[#1d1d1f] font-normal">
            专注 AI 产品领域，主攻大模型应用与智能 Agent 研发落地。{' '}
            <strong className="font-semibold">拥有 AI Agent 0-1 全生命周期搭建经验，</strong>
            深谙智能体的能力设计、任务链路规划、多模块协同设计。擅长联动研发、算法团队推进产品落地，持续研究行业前沿趋势，希望用产品思维释放 AI 技术的实际价值。
          </p>
          <p className="text-[16px] leading-relaxed text-[#888888] italic font-normal">
            &ldquo;整段文字是AI生成的，纯属CNB的。&rdquo;
          </p>
        </div>

        <div className="flex flex-col gap-8 mt-12 md:mt-0">
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-outline-variant">
            <h4 className="font-headline-md text-headline-md mb-2 text-[#1d1d1f]">Vibe Coding</h4>
            <p className="text-[#777777]">现在还不行，下周应该就可以了。</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-outline-variant">
            <h4 className="font-headline-md text-headline-md mb-2 text-[#1d1d1f]">Owner Ship</h4>
            <p className="text-[#777777]">擅长自我PUA，把公司当家的顶级牛马。</p>
          </div>
        </div>
      </div>

      {/* Experience + Capabilities */}
      <div className="grid md:grid-cols-2 gap-gutter">
        {/* Professional Experience */}
        <div className="flex flex-col gap-6">
          <h3 className="font-headline-md text-headline-md mb-4 border-b border-outline-variant pb-2 inline-block w-max text-[#1d1d1f]">
            个人经历
          </h3>

          <div className="flex gap-8 items-start hover:-translate-y-1 transition-transform duration-300">
            <span className="font-headline-md text-primary shrink-0">2026</span>
            <div className="pb-8 border-l border-outline-variant pl-8 relative">
              <div className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-primary"></div>
              <h5 className="font-bold text-body-lg text-[#1d1d1f]">XXX公司  AI产品经理-Senior</h5>
              <p className="text-[#777777]">主要负责AI量化交易方向的Agent构建与落地</p>
            </div>
          </div>

          <div className="flex gap-8 items-start hover:-translate-y-1 transition-transform duration-300">
            <span className="font-headline-md text-primary shrink-0">2024</span>
            <div className="pb-8 border-l border-outline-variant pl-8 relative">
              <div className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-primary"></div>
              <h5 className="font-bold text-body-lg text-[#1d1d1f]">某青蛙公司  AI产品经理</h5>
              <p className="text-[#777777]">主要负责AI旅游产品的构建，包括行程规划、智能产品推荐、本体需求在行中场景的应用与探索</p>
            </div>
          </div>

        <div className="flex gap-8 items-start hover:-translate-y-1 transition-transform duration-300">
            <span className="font-headline-md text-primary shrink-0">2023</span>
            <div className="pb-8 border-l border-outline-variant pl-8 relative">
              <div className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-primary"></div>
              <h5 className="font-bold text-body-lg text-[#1d1d1f]">某OTC公司  AI产品经理</h5>
              <p className="text-[#777777]">主要负责ChatBot搭建、RAG pipeline搭建、数据集构建、Prompt调优</p>
            </div>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="flex flex-col gap-6">
          <h3 className="font-headline-md text-headline-md mb-4 border-b border-outline-variant pb-2 inline-block w-max text-[#1d1d1f]">
            Core Capabilities（I wish）
          </h3>
          <div className="p-8 border border-outline-variant rounded-xl bg-surface-container-high hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <ul className="space-y-3 text-[#1d1d1f] font-body-lg">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">code</span>
                Python / Rust / C++
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">memory</span>
                PyTorch / TensorFlow / LLMs
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">architecture</span>
                Distributed Systems &amp; Domain-Driven Design
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">groups</span>
                Technical Leadership
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPanel;
