import SplitText from './Sclip_text';

const Hero = ({ onTabSwitch }) => {
  const handleTabClick = (tab) => {
    onTabSwitch(tab);
    const target = document.querySelector('#tabs');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center pt-24 fade-in max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop"
    >
      <h2 className="text-primary mb-4 font-['PingFang_SC',sans-serif] font-normal text-[96px] leading-tight">
        冯梓健
      </h2>
      <SplitText
        text="Grit outlasts talent"
        tag="h1"
        className="font-['PingFang_SC',sans-serif] font-normal text-display-lg-mobile md:text-display-lg text-[#1d1d1f] max-w-4xl leading-tight italic"
        delay={50}
        duration={1.25}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="left"
        onLetterAnimationComplete={handleAnimationComplete}
      />

      {/* Tab shortcut pills */}
      <div className="mt-16 flex flex-wrap gap-4 font-['PingFang_SC',sans-serif] font-normal">
        {[
          { label: '关于我', tab: 'about' },
          { label: '作品集', tab: 'portfolio' },
          { label: '联系我', tab: 'contact' },
        ].map(({ label, tab }) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className="border border-outline-variant text-on-surface-variant px-6 py-2 rounded-full text-label-md hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
