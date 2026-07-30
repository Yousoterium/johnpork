import React, { useMemo } from "react";
import ReactFlow, {
  Handle,
  Position,
  Edge,
  Node,
  Background,
} from "reactflow";
import "reactflow/dist/style.css";

interface WorkflowCanvasProps {
  showEarnpaste: boolean;
  onGetKeyClick: () => void;
  onEarnpasteClick: () => void;
}

// Custom Node for Get Key Button
const GetKeyNode = ({ data }: { data: { onClick: () => void } }) => {
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={data.onClick}
        className="flex items-center justify-center px-8 py-4 rounded-full bg-[#1c1c21] border border-zinc-700/60 hover:bg-[#26262d] hover:border-zinc-500/70 transition-all duration-200 shadow-lg group cursor-pointer"
      >
        <span className="text-white text-xl font-bold tracking-wide">Get Key</span>
      </button>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-white !w-2.5 !h-2.5 !border-0 !bottom-[-5px] shadow-[0_0_8px_rgba(255,255,255,0.9)]"
      />
    </div>
  );
};

// Custom Node for Earnpaste Button
const EarnpasteNode = ({ data }: { data: { onClick: () => void } }) => {
  return (
    <div className="relative flex flex-col items-center">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-white !w-2.5 !h-2.5 !border-0 !top-[-5px] shadow-[0_0_8px_rgba(255,255,255,0.9)]"
      />
      <button
        type="button"
        onClick={data.onClick}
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
    </div>
  );
};

const nodeTypes = {
  getKeyNode: GetKeyNode,
  earnpasteNode: EarnpasteNode,
};

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  showEarnpaste,
  onGetKeyClick,
  onEarnpasteClick,
}) => {
  // Define ReactFlow nodes
  const nodes: Node[] = useMemo(() => {
    const list: Node[] = [
      {
        id: "get-key",
        type: "getKeyNode",
        position: { x: 140, y: 10 },
        data: { onClick: onGetKeyClick },
      },
    ];

    if (showEarnpaste) {
      list.push({
        id: "earnpaste",
        type: "earnpasteNode",
        position: { x: 125, y: 130 },
        data: { onClick: onEarnpasteClick },
      });
    }

    return list;
  }, [showEarnpaste, onGetKeyClick, onEarnpasteClick]);

  // Define ReactFlow edge
  const edges: Edge[] = useMemo(() => {
    if (!showEarnpaste) return [];

    return [
      {
        id: "edge-getkey-earnpaste",
        source: "get-key",
        target: "earnpaste",
        animated: true,
        style: {
          stroke: "#ffffff",
          strokeWidth: 2.5,
          filter: "drop-shadow(0 0 6px rgba(255,255,255,0.7))",
        },
      },
    ];
  }, [showEarnpaste]);

  return (
    <div className={`relative transition-all duration-300 w-[450px] ${showEarnpaste ? "h-[220px]" : "h-[90px]"}`}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        panOnScroll={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleTap={false}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
        fitView={false}
        className="w-full h-full bg-transparent overflow-visible"
      />
    </div>
  );
};
