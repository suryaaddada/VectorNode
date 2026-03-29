import { BaseNode } from "./BaseNode";

export const MathNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Math"
      inputs={[
        { id: `${id}-input1` },
        { id: `${id}-input2` }
      ]}
      outputs={[{ id: `${id}-output` }]}
    >
      <div className="space-y-2">

        <label className="text-slate-300 text-sm">Operation</label>
        <select
          className="w-full px-2 py-1 rounded bg-slate-700 border border-slate-600 text-white"
          value={data.operation || "add"}
          onChange={(e) => (data.operation = e.target.value)}
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </div>
    </BaseNode>
  );
};