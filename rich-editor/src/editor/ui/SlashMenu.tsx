import React, { useState } from 'react';
import { exec } from '../utils/commands';

const options = [
  { cmd: 'h1', label: 'Heading 1' },
  { cmd: 'h2', label: 'Heading 2' },
  { cmd: 'paragraph', label: 'Paragraph' },
  { cmd: 'ul', label: 'Bullet List' },
  { cmd: 'ol', label: 'Numbered List' },
  { cmd: 'code', label: 'Code Block' },
];

export const SlashMenu: React.FC = () => {
  const [visible, setVisible] = useState(false);

  const run = (cmd: string) => {
    exec(cmd);
    setVisible(false);
  };

  return (
    <div className="relative">
      {visible && (
        <div className="absolute bg-white border rounded shadow p-2 mt-2 z-20">
          {options.map(opt => (
            <button
              key={opt.cmd}
              onClick={() => run(opt.cmd)}
              className="block w-full text-left px-2 py-1 hover:bg-gray-100"
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
      {/* Toggle menu manually for now */}
      <button
        onClick={() => setVisible(!visible)}
        className="mt-2 px-3 py-1.5 rounded-md bg-mint text-black font-medium hover:bg-green-300 transition border border-black/10"
      >
        / Menu
      </button>
    </div>
  );
};