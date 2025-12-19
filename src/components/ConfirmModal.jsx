export default function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-md p-6 w-80 shadow-lg">
        <h2 className="text-lg font-bold mb-2">{title || "Are you sure?"}</h2>
        <p className="text-sm text-gray-600 mb-4 font-semibold">{message}</p>

        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-3 py-1 border rounded-md font-semibold hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-3 py-1 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}
