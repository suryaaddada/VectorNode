export const Modal = ({ title, children, onClose, showClose = true }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-slate-800 text-white p-6 rounded-xl w-[320px] shadow-xl">

        <div className="text-lg font-semibold mb-3 text-blue-400">
          {title}
        </div>

        <div className="text-sm text-slate-300 mb-4">
          {children}
        </div>

        {showClose && (
          <div className="text-center">
            <button
              onClick={onClose}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};