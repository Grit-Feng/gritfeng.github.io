import AboutPanel from './tabs/AboutPanel';
import PortfolioPanel from './tabs/PortfolioPanel';
import ContactPanel from './tabs/ContactPanel';

const tabs = [
  { id: 'about', label: '关于我' },
  { id: 'portfolio', label: '作品集' },
  { id: 'contact', label: '联系我' },
];

const TabSection = ({ activeTab, onTabSwitch }) => {
  return (
    <section
      id="tabs"
      className="py-12 scroll-mt-24 min-h-screen max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop"
    >
      <div className="flex flex-col gap-12">
        {/* Tab controls */}
        <div className="flex gap-8 border-b border-outline-variant pb-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabSwitch(tab.id)}
                className={`font-headline-md text-headline-md whitespace-nowrap pb-2 border-b-2 transition-all duration-300 ${
                  isActive
                    ? 'text-[#1d1d1f] border-primary'
                    : 'text-[#777777] border-transparent hover:text-[#1d1d1f]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab panels */}
        <div className="relative overflow-hidden">
          <div className={`tab-panel ${activeTab === 'about' ? 'tab-panel-active' : 'tab-panel-hidden'}`}>
            <AboutPanel />
          </div>
          <div className={`tab-panel ${activeTab === 'portfolio' ? 'tab-panel-active' : 'tab-panel-hidden'}`}>
            <PortfolioPanel />
          </div>
          <div className={`tab-panel ${activeTab === 'contact' ? 'tab-panel-active' : 'tab-panel-hidden'}`}>
            <ContactPanel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TabSection;
