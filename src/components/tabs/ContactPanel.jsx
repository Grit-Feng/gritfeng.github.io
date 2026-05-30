const ContactPanel = () => {
  return (
    <div className="flex flex-col items-center text-center w-full">
      <div className="bg-surface-container-high p-16 rounded-[3rem] w-full max-w-2xl border border-outline-variant relative overflow-hidden group hover:shadow-[0_30px_60px_-15px_rgba(0,113,227,0.1)] transition-shadow duration-500">
        <span className="material-symbols-outlined text-primary text-6xl mb-6 relative z-10 block">
          mail
        </span>
        <h2 className="font-headline-md text-headline-md mb-6 relative z-10 text-[#1d1d1f]">
          Let&apos;s create something enduring.
        </h2>
        <p className="font-body-lg text-body-lg text-[#777777] mb-12 max-w-md mx-auto relative z-10">
          Currently open to collaborations on AI safety, agentic frameworks, and system design.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
          <a
            href="mailto:hello@grit.com"
            className="inline-flex items-center justify-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-full font-headline-md hover:shadow-[0_15px_30px_-5px_rgba(0,113,227,0.3)] transition-all transform hover:-translate-y-1 hover:scale-105"
          >
            <span className="material-symbols-outlined">email</span>
            Email Me
          </a>
          <button className="inline-flex items-center justify-center gap-3 bg-surface border border-primary text-primary px-8 py-4 rounded-full font-headline-md hover:bg-primary/5 transition-all transform hover:-translate-y-1 hover:scale-105">
            <span className="material-symbols-outlined">forum</span>
            WeChat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPanel;
