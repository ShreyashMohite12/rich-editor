import React, { useState } from "react";
import { Toolbar } from "./editor/ui/toolbar";

function App() {
  const [html, setHtml] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-green-200 to-green-400 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl backdrop-blur-lg bg-white/80 rounded-2xl shadow-2xl border border-mint overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-mint to-green-300 px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-gray-900 drop-shadow">
            Uzence Rich Text Editor
          </h1>
          <span className="px-3 py-1 rounded-full bg-black text-white text-sm shadow">
            Powered by Uzence
          </span>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Toolbar */}
          <Toolbar onCommand={() => {}} />

          {/* Editor */}
          <div
            contentEditable
            spellCheck={true}
            onInput={(e) => setHtml((e.target as HTMLDivElement).innerHTML)}
            style={{ direction: "ltr", unicodeBidi: "plaintext" }}
            className="w-full min-h-[250px] p-6 rounded-xl border-2 border-mint bg-white shadow-lg focus:outline-none focus:ring-4 focus:ring-mint transition-all text-gray-900 leading-relaxed hover:shadow-xl"
          >
            Start typing here...
          </div>

          {/* Output Preview */}
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">HTML Output</h2>
            <pre className="bg-black text-mint p-4 rounded-xl border border-mint text-sm font-mono whitespace-pre-wrap shadow-inner">
              {html}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 text-center py-3 text-sm text-gray-600">
          Built with ❤️ by Shreyash for Uzence Internship
        </div>
      </div>
    </div>
  );
}

export default App;