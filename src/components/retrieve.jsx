import React, { useState } from "react";

export default function retrieve() {
  const [fileName, setFileName] = useState("");
  const [uniqueId, setUniqueId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Retrieving:", { fileName, uniqueId });
    // Later: call backend or IPFS retrieval logic here
  };

  return (
    <div className="min-h-screen h-[500px] flex bg-blue-950 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md  bg-white rounded-2xl shadow-lg p-6 space-y-6"
      >
        <h2 className="text-xl font-semibold text-center">
          Retrieve File from IPFS
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            File Name
          </label>
          <input
            type="text"
            placeholder="Enter the filename"
            className="mt-1 block w-full border-2 rounded-lg border-gray-900 shadow-sm  focus:border-indigo-500 focus:ring-indigo-500 p-2"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Unique ID
          </label>
          <input
            type="text"
            placeholder="Enter the CID"
            className="mt-1 block w-full rounded-lg border-2 border-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
            value={uniqueId}
            onChange={(e) => setUniqueId(e.target.value)}
            required
          />
        </div>

            <div className="flex items-center justify-center ">
                    <button
                   
                     onClick={() => navigate("/")}
                     className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-gray-900  focus:outline-none focus:ring-2 focus:ring-indigo-500 mr-3"
                    >
                    Back
                    </button>

                    <button
                        onClick={() => navigate("/retrieve")}
                         className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-gray-900  focus:outline-none focus:ring-2 focus:ring-indigo-500 mr-3"
                    >
                        Retrieve
                    </button>
                </div>

      </form>
    </div>
  );
}
    
