import { BaseNode } from "./BaseNode";

export const ConditionNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Condition"
      inputs={[{ id: `${id}-condition` }]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <div className="space-y-2">
        

        <label className="text-slate-300 text-sm">Condition</label>
        <input
          className="w-full px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
          type="text"
          value={data.condition || ""}
          onChange={(e) => (data.condition = e.target.value)}
        />
      </div>
    </BaseNode>
  );
};