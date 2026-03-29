// ui.js
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { LoggerNode } from './nodes/loggerNode';
import { ApiNode } from './nodes/apiNode';
import { MathNode } from './nodes/mathNode';  
import { FilterNode } from './nodes/filterNode';
import { ConditionNode } from './nodes/conditionNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  logger: LoggerNode,
  api: ApiNode,
  math: MathNode,
  filter: FilterNode,
  condition: ConditionNode

};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = useStore(selector, shallow);

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();

      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(
          event.dataTransfer.getData('application/reactflow')
        );

        const type = appData?.nodeType;

        if (!type) return;

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);

        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
   <div
  ref={reactFlowWrapper}
  className="w-full h-[70vh] bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl shadow-2xl"
>
  <ReactFlow
    nodes={nodes}
    edges={edges}
    onNodesChange={onNodesChange}
    onEdgesChange={onEdgesChange}
    onConnect={onConnect}
    onDrop={onDrop}
    onDragOver={onDragOver}
    onInit={setReactFlowInstance}
    nodeTypes={nodeTypes}
    proOptions={proOptions}
    snapGrid={[gridSize, gridSize]}
    connectionLineType="smoothstep"
    connectionLineStyle={{
      stroke: '#3b82f6',
      strokeWidth: 2
    }}
  >
    <svg>
      <defs>
        <linearGradient id="edge-gradient">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>

   
    <Background
      variant="dots"
      gap={20}
      size={1.5}
      color="#334155"
    />

    
    <Controls
      position="bottom-left"
      className="bg-slate-800 border border-slate-600 rounded-lg shadow-md"
    />


    <MiniMap
      nodeColor={(node) => {
        switch (node.type) {
          case 'customInput': return '#3b82f6';
          case 'llm': return '#320992';
          case 'customOutput': return '#10b981';
          case 'text': return '#f59e0b';
          case 'logger': return '#ef4444';
          case 'api': return '#b2e90e';
          case 'math': return '#f97316';
          case 'filter': return '#8b5cf6';
          case 'condition': return '#f30b0b';
          default: return '#64748b';
        }
      }}
      nodeStrokeWidth={3}
      nodeBorderRadius={6}
      maskColor="rgba(15, 23, 42, 0.7)"
      className="bg-slate-800 border border-slate-600 rounded-lg shadow-lg"
      style={{ height: 120, width: 180 }}
    />
  </ReactFlow>
</div>
  );
};