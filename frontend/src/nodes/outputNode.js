import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      title="Output"
      inputs={[{ id: `${id}-value` }]} 
    >
      <label className="flex flex-col">
        Name:
        <input
  value={currName}
  onChange={(e) => setCurrName(e.target.value)}
  className="bg-slate-700 text-white px-2 py-1 rounded-md border border-slate-600 focus:ring-1 focus:ring-blue-400 outline-none"
/>
      </label>

      <label className="flex flex-col">
        Type:
        <select
  value={outputType}
  onChange={(e) => setOutputType(e.target.value)}
  className="bg-slate-700 text-white px-2 py-1 rounded-md border border-slate-600 focus:ring-1 focus:ring-blue-400 outline-none"
>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};