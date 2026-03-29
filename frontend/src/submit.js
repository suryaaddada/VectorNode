import { useStore } from './store';
import { useState } from 'react';
import { Modal } from './Modal';
import confetti from 'canvas-confetti';

export const SubmitButton = () => {
  const { nodes, edges,resetPipeline } = useStore();
  const [result, setResult] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:8000/pipelines/parse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nodes: nodes.map(n => ({ id: n.id })),
        edges: edges.map(e => ({
          source: e.source,
          target: e.target
        }))
      })
    });


    const data = await res.json();
    setResult(data); 
    if (data.is_dag) {
  const shoot = () => {
  confetti({
    particleCount: 100,
    spread: 100,
    origin: { y: 0.6 }
  });
};

shoot();
setTimeout(shoot, 200);
setTimeout(shoot, 400);
}



    };

  return (
    <>
    <div className="flex justify-center gap-4 mt-4">
  <button
    onClick={handleSubmit}
    className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg transition-all duration-200"
  >
    Submit
  </button>

  <button
    onClick={() => setShowConfirm(true)}
    className="bg-red-500 text-white px-5 py-2 rounded-lg"
  >
    Reset
  </button>
</div>
    {result && (
  <Modal
    title="Pipeline Result"
    onClose={() => setResult(null)}
  >
    <div>Nodes: {result.num_nodes}</div>
    <div>Edges: {result.num_edges}</div>
    <div>
      Status: {result.is_dag ? "Valid ✅" : "Cycle ❌"}
    </div>
  </Modal>
)}

   {showConfirm && (
  <Modal
    title="Confirm Reset"
    onClose={() => setShowConfirm(false)}
    showClose={false}
  >
    <div className="text-center">
      <p className="mb-3">Clear pipeline?</p>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setShowConfirm(false)}
          className="bg-gray-500 px-3 py-1 rounded"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            resetPipeline();
            setShowConfirm(false);
          }}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Yes
        </button>
      </div>
    </div>
  </Modal>
)}
    </>
  );
};