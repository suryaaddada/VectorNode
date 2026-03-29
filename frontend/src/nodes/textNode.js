import { useState, useMemo } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');

  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      matches.push(match[1]);
    }

    return [...new Set(matches)];
  }, [text]);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((v) => ({ id: `${id}-${v}` }))} // dynamic handles
      outputs={[{ id: `${id}-output` }]}
    >
      <label className="flex flex-col">
        Text:
       <textarea
  value={text}
  onChange={(e) => {
    setText(e.target.value);
    
    // auto resize height
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  }}
  className="bg-slate-700 text-white px-2 py-1 rounded-md border border-slate-600 focus:ring-1 focus:ring-blue-400 outline-none w-full resize-none overflow-hidden"
/>
      </label>
    </BaseNode>
  );
};