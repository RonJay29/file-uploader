import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Table() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    docType: "pdf",
    file: null,
  });
  const [filePreview, setFilePreview] = useState(null);
  const [textContent, setTextContent] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted document:", form);
    // Example navigation after submission
    navigate("/"); 
  }

  return (
    <div className="min-h-screen flex bg-blue-950 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6"
      >
        <h2 className="text-xl font-semibold text-center">
          Upload Document to IPFS
        </h2>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Document name"
            className="mt-1 block w-full rounded-lg border-2 border-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Short description (max 250 characters)"
            className="mt-1 block w-full rounded-lg border-2 border-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
            maxLength={250}
            required
          />
          <p className="mt-1 text-xs text-gray-400">{form.description.length}/250</p>
        </div>

        <div>
          <label htmlFor="docType" className="block text-sm font-medium text-gray-700">
            Document Type
          </label>
          <select
            id="docType"
            name="docType"
            value={form.docType}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-2 border-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
          >
            <option value="pdf">PDF</option>
            <option value="docx">DOCX</option>
            <option value="image">Image</option>
            <option value="txt">Text</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="file" className="block text-sm font-medium text-gray-700">
            Upload File
          </label>
          <input
            id="file"
            name="file"
            type="file"
            onChange={(e) => {
                const file = e.target.files[0];
                setForm((s) => ({ ...s, file }));

                if (!file) return;
                const reader = new FileReader();

                if (file.type.startsWith("image/") || file.type === "application/pdf") {
                    reader.onloadend = () => {
                    setFilePreview(reader.result);
                    setTextContent(null);
                    };
                    reader.readAsDataURL(file);
                } else if (file.type.startsWith("text/") || file.name.endsWith(".json")) {
                    reader.onloadend = () => {
                    setTextContent(reader.result);
                    setFilePreview(null);
                    };
                    reader.readAsText(file);
                } else {
                    setFilePreview(null);
                    setTextContent(null);
                }
                }}

            className="mt-1 block w-full rounded-lg border-2 border-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
          />
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-gray-900  focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Upload
          </button>

          <button
            type="button"
            onClick={() => navigate("/retrieve")} 
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-gray-900  focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Retrieve
          </button>
        </div>
      </form>

      {filePreview && (
            <div className="flex-1 p-4 bg-white shadow rounded-lg ms-2">
                <h3 className="font-medium mb-2">Preview</h3>
                {form.file?.type.startsWith("image/") ? (
                <img
                    src={filePreview}
                    alt="preview"
                    className="max-w-full h-[500px] rounded"
                />
                ) : form.file?.type === "application/pdf" ? (
                <embed
                    src={filePreview}
                    type="application/pdf"
                    width="100%"
                    height="500px"
                />
                ) : (
                <p className="text-gray-700">
                    File selected: <strong>{form.file?.name}</strong>
                </p>
                )}
            </div>
            )}

    </div>
  );
}

export default Table;
