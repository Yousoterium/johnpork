import { useState, useEffect } from "react";
import { EarnpasteModal } from "./components/EarnpasteModal";
import { CaughtModal } from "./components/CaughtModal";
import { WorkflowCanvas } from "./components/WorkflowCanvas";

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
      <div className="relative flex flex-col items-center z-10">
        {/* Logo */}
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663690201156/JENZdJJc5x8KiqieXexEyT/yousuck-logo-v3-UfpH3hrPHAYBWPNbmh6WvM.webp"
          alt="Soteria"
          className="w-28 h-28 object-contain drop-shadow-2xl mb-8"
        />

        {/* Brand name */}
        <h1 className="text-white text-7xl font-extrabold tracking-tight leading-none mb-8">
          Soteria
        </h1>

        {/* React Flow Workflow Canvas Node Diagram */}
        <WorkflowCanvas
          showEarnpaste={showEarnpaste}
          onGetKeyClick={() => setShowEarnpaste((prev) => !prev)}
          onEarnpasteClick={handleOpenEarnpaste}
        />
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
