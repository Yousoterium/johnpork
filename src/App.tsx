import { useState, useEffect } from "react";
import { EarnpasteModal } from "./components/EarnpasteModal";
import { CaughtModal } from "./components/CaughtModal";

function App() {
  const [showEarnpaste, setShowEarnpaste] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isCaughtOpen, setIsCaughtOpen] = useState<boolean>(false);
  const [selectedProvider, setSelectedProvider] = useState<{
    name: string;
    icon: string;
  }>({
    name: "Earnpaste",
    icon: "https://yt3.ggpht.com/OV2tg0DmV-NvTvzSr6bxSXMXRG8TMBTOJOzgBfHTzV2x0KPSLDP5yufzsmKEmzfovbSDd3A1=s88-c-k-c0xffffffff-no-rj-mo",
  });

  // Check URL on initial load and handle anti-bypass detection
  useEffect(() => {
    document.title = "Soteria";

    const pathToken = window.location.pathname.replace(/^\//, "");
    const tokenRegex = /^[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}$/;
    const search = window.location.search;

    // Detect manual ?step or /caught bypass attempt
    if (search.includes("step") || window.location.pathname === "/caught") {
      triggerCaughtState();
      return;
    }

    if (tokenRegex.test(pathToken) || search.includes("token") || search.includes("verify")) {
      setShowEarnpaste(true);
      setIsModalOpen(true);
    }
  }, []);

  const triggerCaughtState = () => {
    setIsModalOpen(false);
    setIsCaughtOpen(true);
    window.history.replaceState({}, "", "/caught");
  };

  const handleRestart = () => {
    setIsCaughtOpen(false);
    setIsModalOpen(false);
    setShowEarnpaste(true);
    window.history.replaceState({}, "", "/");
  };

  const handleOpenEarnpaste = () => {
    setSelectedProvider({
      name: "Earnpaste",
      icon: "https://yt3.ggpht.com/OV2tg0DmV-NvTvzSr6bxSXMXRG8TMBTOJOzgBfHTzV2x0KPSLDP5yufzsmKEmzfovbSDd3A1=s88-c-k-c0xffffffff-no-rj-mo",
    });
    setIsModalOpen(true);
  };

  return (
    <div className="relative flex min-h-screen flex-1 flex-col items-center justify-center p-6 gap-8 overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_35%,#16161b_0%,#0e0e11_70%)]">
      <div className="relative flex flex-col items-center gap-8 z-10">
        {/* Logo */}
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663690201156/JENZdJJc5x8KiqieXexEyT/yousuck-logo-v3-UfpH3hrPHAYBWPNbmh6WvM.webp"
          alt="Soteria"
          className="w-28 h-28 object-contain drop-shadow-2xl"
        />

        {/* Brand name */}
        <h1 className="text-white text-7xl font-extrabold tracking-tight leading-none">
          Soteria
        </h1>

        {/* Get Key button - Custom key SVG icon */}
        <button
          onClick={() => setShowEarnpaste((prev) => !prev)}
          className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#1c1c21] border border-zinc-700/60 hover:bg-[#26262d] hover:border-zinc-500/70 transition-all duration-200 shadow-lg group cursor-pointer"
        >
          <svg
            className="mr-0.5 text-white/80 group-hover:text-white transition-colors shrink-0"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
            <circle cx="16.5" cy="7.5" r="0.5" fill="currentColor" />
          </svg>
          <span className="text-white text-xl font-bold tracking-wide">Get Key</span>
        </button>

        {/* Earnpaste option pill */}
        {showEarnpaste && (
          <button
            onClick={handleOpenEarnpaste}
            style={{ animation: "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both" }}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#1c1c21] border border-zinc-700/60 hover:bg-[#26262d] hover:border-zinc-500/70 transition-all duration-200 shadow-lg group cursor-pointer"
          >
            <img
              src="https://yt3.ggpht.com/OV2tg0DmV-NvTvzSr6bxSXMXRG8TMBTOJOzgBfHTzV2x0KPSLDP5yufzsmKEmzfovbSDd3A1=s88-c-k-c0xffffffff-no-rj-mo"
              alt="Earnpaste"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              className="w-6 h-6 rounded-full object-cover shrink-0"
            />
            <span className="text-white text-xl font-bold tracking-wide">Earnpaste</span>
          </button>
        )}
      </div>

      {/* Unlock Key Overlay Modal */}
      <EarnpasteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCaught={triggerCaughtState}
        providerName={selectedProvider.name}
        providerIcon={selectedProvider.icon}
      />

      {/* Anti-Bypass Caught Overlay Modal */}
      <CaughtModal
        isOpen={isCaughtOpen}
        onClose={() => setIsCaughtOpen(false)}
        onRestart={handleRestart}
      />

      <style>{`
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.7) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes modalIn {
          0%   { opacity: 0; transform: scale(0.95) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal-in {
          animation: modalIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>
    </div>
  );
}

export default App;
