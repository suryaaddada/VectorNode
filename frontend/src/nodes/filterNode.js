import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Filter"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <div className="space-y-2">
        

        <label className="text-slate-300 text-sm">Filter</label>
        <input
          className="w-full px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
          type="text"
          value={data.filter || ""}
          onChange={(e) => (data.filter = e.target.value)}
        />
      </div>
    </BaseNode>
  );
};