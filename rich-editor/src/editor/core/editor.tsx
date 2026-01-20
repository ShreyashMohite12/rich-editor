import React, { useEffect, useRef } from 'react';
import type { EditorProps } from './types';
import { sanitize } from '../utils/sanitizer';

export const Editor: React.FC<EditorProps> = ({ initialHTML, onChange }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && initialHTML) {
      ref.current.innerHTML = initialHTML;
      ref.current.setAttribute('dir', 'ltr'); // force LTR on load
    }
  }, [initialHTML]);

  const handleInput = () => {
    if (ref.current) {
      ref.current.setAttribute('dir', 'ltr'); // force LTR on every input
    }
    const html = sanitize(ref.current?.innerHTML || '');
    onChange?.(html);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key.toLowerCase() === 'b') { e.preventDefault(); document.execCommand('bold'); }
      else if (e.key.toLowerCase() === 'i') { e.preventDefault(); document.execCommand('italic'); }
      else if (e.key.toLowerCase() === 'u') { e.preventDefault(); document.execCommand('underline'); }
    }
  };

  return (
    <div
      ref={ref}
      contentEditable
      role="textbox"
      aria-label="Rich text editor"
      aria-multiline="true"
      spellCheck={true}
      onInput={handleInput}
      onKeyDown={handleKeyDown}
      style={{ direction: 'ltr', unicodeBidi: 'plaintext' }} 
      className="max-w-none p-6 min-h-[50vh] outline-none focus:ring-2 focus:ring-mint bg-white rounded-lg shadow border border-black/10"
      suppressContentEditableWarning
    />
  );
};