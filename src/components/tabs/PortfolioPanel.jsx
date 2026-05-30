const projects = [
  {
    id: 1,
    title: 'Intelligent Customer Agent',
    description: 'A multi-modal LLM agent designed for empathic and accurate automated support handling.',
    icon: 'support_agent',
    tags: ['NLP', 'Python'],
    cardClass: 'bg-surface-container-high asymmetric-tl',
    offsetClass: '',
  },
  {
    id: 2,
    title: 'Trip Planning Agent',
    description: 'Dynamic itinerary generation using real-time API orchestration and user preference mapping.',
    icon: 'travel_explore',
    tags: ['APIs', 'Agentic UI'],
    cardClass: 'bg-surface-container-low asymmetric-tr',
    offsetClass: 'md:mt-16',
  },
  {
    id: 3,
    title: 'Quantitative Trading',
    description: 'Automated engine for crypto-asset arbitration with real-time risk assessment modules.',
    icon: 'monitoring',
    tags: ['Rust', 'FinTech'],
    cardClass: 'bg-surface-container-highest asymmetric-tl',
    offsetClass: 'lg:mt-32',
  },
];

const PortfolioPanel = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
      {projects.map((project) => (
        <div
          key={project.id}
          className={`group flex flex-col gap-6 hover:-translate-y-2 transition-transform duration-500 ${project.offsetClass}`}
        >
          <div
            className={`aspect-[4/5] ${project.cardClass} border border-outline-variant overflow-hidden relative p-12 flex items-center justify-center transition-all duration-500 group-hover:shadow-[0_30px_50px_-20px_rgba(0,113,227,0.2)]`}
          >
            <span className="material-symbols-outlined text-[80px] text-primary transition-transform group-hover:scale-110">
              {project.icon}
            </span>
          </div>
          <div className="px-2">
            <h3 className="font-headline-md text-headline-md mb-2 text-[#1d1d1f]">{project.title}</h3>
            <p className="text-[#777777] mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioPanel;
