

import { useBlog } from "../context/BlogContext";
import { useState } from "react";
import ConfirmModal from "../components/ConfirmModal";

export default function TrashPage() {
  const { deletedBlogs, restoreBlog, purgeBlog } = useBlog();

  const [modalOpen, setModalOpen] = useState(false);
  const [purgeId, setPurgeId] = useState(null);

  const confirmPurge = (id) => {
    setPurgeId(id);
    setModalOpen(true);
  };

  return (
    <div className="bg-gray-200 p-6 rounded shadow mx-4 my-4">
      <h1 className="text-xl font-bold mb-4">Trash</h1>

      {deletedBlogs.length === 0 ? (
        <p className="text-gray-600 font-semibold">Trash is empty.</p>
      ) : (
        <table className="w-full border text-sm text-center">
          <thead >
            <tr className="bg-gray-200 border-b ">
              <th className="p-2">Image</th>
              <th className="p-2">Title</th>
              <th className="p-2">Deleted On</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {deletedBlogs.map((b) => (
              <tr key={b.id} className="border-b">
                <td className="p-2">
                  <img
                    src={b.image}
                    className="h-12 w-12 object-cover rounded"
                  />
                </td>
                <td className="p-2 font-semibold">{b.title}</td>
                <td className="p-2">
                  {new Date(b.deletedAt).toLocaleDateString()}
                </td>
                <td className="p-2 lg:space-x-2 ">
                 <div className=" space-y-2 lg:space-x-2  ">
                   <button
                    onClick={() => restoreBlog(b.id)}
                    className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Restore
                  </button>

                  <button
                    onClick={() => confirmPurge(b.id)}
                    className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Purge
                  </button>
                 </div>
                </td>



              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmModal
        open={modalOpen}
        title="Permanently Delete?"
        message="This action cannot be undone."
        onCancel={() => setModalOpen(false)}
        onConfirm={() => {
          purgeBlog(purgeId);
          setModalOpen(false);
        }}
      />
    </div>
  );
}
