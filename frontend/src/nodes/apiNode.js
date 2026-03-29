import { BaseNode } from "./BaseNode";

export const ApiNode = ({ id, data }) => {
  return (
    <BaseNode
      title="API"
      inputs={[
        { id: `${id}-system` },
        { id: `${id}-prompt` }
      ]}
      outputs={[{ id: `${id}-response` }]}
    >
      <div className="space-y-2">
        

        <label className="text-slate-300 text-sm">URL</label>
        <input
          className="w-full px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
          type="text"
          value={data.url || ""}
          onChange={(e) => (data.url = e.target.value)}
        />

        <label className="text-slate-300 text-sm">Method</label>
        <select
          className="w-full px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
          value={data.method || "GET"}
          onChange={(e) => (data.method = e.target.value)}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
        </select>
      </div>
    </BaseNode>
  );
};