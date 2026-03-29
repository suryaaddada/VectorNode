import { BaseNode } from "./BaseNode";

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode title="Logger" inputs={[{ id: `${id}-value` }]}>
      <div className="text-center text-slate-400 italic py-4">
        Logs data to console
      </div>
    </BaseNode>
  );
};