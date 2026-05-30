const Footer = () => {
  return (
    <footer className="w-full py-12 flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto border-t border-outline-variant/50 relative z-10">
      <p className="font-label-md text-label-md text-[#777777] mb-4 md:mb-0">
        © 2024 Feng Zijian (冯梓健). Grit outlasts talent.
      </p>
      <div className="flex gap-8">
        <a
          href="#"
          className="font-label-md text-label-md text-[#777777] hover:text-primary transition-colors"
        >
          GitHub
        </a>
        <a
          href="#"
          className="font-label-md text-label-md text-[#777777] hover:text-primary transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="mailto:hello@grit.com"
          className="font-label-md text-label-md text-[#777777] hover:text-primary transition-colors"
        >
          Email
        </a>
      </div>
    </footer>
  );
};

export default Footer;
