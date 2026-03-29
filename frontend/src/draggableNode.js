export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
  className="cursor-grab min-w-[90px] h-[70px] flex items-center justify-center rounded-xl bg-slate-900 border border-slate-700 text-sm font-medium text-gray-200 hover:bg-slate-700 hover:scale-105 transition-all duration-200"
  draggable
  onDragStart={(e) => onDragStart(e, type)}
  onDragEnd={(e) => (e.target.style.cursor = 'grab')}
>
      <span>{label}</span>
    </div>
  );
};