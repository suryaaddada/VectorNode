import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id);
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      title="Input"
      outputs={[{ id: `${id}-value` }]}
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
        <select value={inputType}
           onChange={(e) => setInputType(e.target.value)}
            className="bg-slate-700 text-white px-2 py-1 rounded-md border border-slate-600 focus:ring-1 focus:ring-blue-400 outline-none">
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};