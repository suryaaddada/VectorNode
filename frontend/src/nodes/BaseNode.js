import { Handle, Position } from 'reactflow';

export const BaseNode = ({ title, children, inputs = [], outputs = [] }) => {
  return (
    <div className="min-w-[240px] bg-slate-800 text-white p-4 rounded-2xl border border-slate-600 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-200">
     {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${(index + 1) * (100 / (inputs.length + 1))}%` }}
        />
      ))}

      
     <div className="font-semibold text-sm mb-3 text-blue-400 tracking-wide">
        {title}
      </div>

      
      <div className="flex flex-col gap-3 text-xs text-gray-300">
        {children}
      </div>

      
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: `${(index + 1) * (100 / (outputs.length + 1))}%` }}
        />
      ))}
    </div>
  );
};