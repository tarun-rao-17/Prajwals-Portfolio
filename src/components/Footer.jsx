const Footer = () => (
  <footer className="relative border-t border-white/5 py-10">
    <div className="max-w-7xl mx-auto px-6 sm:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
          P
        </div>
        <span className="text-gray-400 text-sm">
          Prajwal<span className="gradient-text font-semibold">.</span>
        </span>
      </div>

      <p className="text-gray-500 text-xs text-center">
        © {new Date().getFullYear()} Prajwal. Crafted with{" "}
        <span className="text-pink-500">♥</span> and lots of coffee.
      </p>

      <div className="flex gap-6 text-gray-500 text-xs">
        {["about", "projects", "contact"].map((link) => (
          <button
            key={link}
            onClick={() => document.getElementById(link)?.scrollIntoView({ behavior: "smooth" })}
            className="capitalize hover:text-purple-400 transition-colors"
          >
            {link}
          </button>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
