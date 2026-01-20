import { registerPlugin } from '../core/plugins';

function toggleHighlight() {
  // Wrap selection in <mark> or remove it
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  const content = range.extractContents();
  const mark = document.createElement('mark');
  mark.style.backgroundColor = '#fff59d'; // soft yellow
  mark.appendChild(content);
  range.insertNode(mark);
}

registerPlugin({
  id: 'highlight',
  buttons: [
    { id: 'highlight-btn', label: 'Highlight', run: toggleHighlight },
  ],
});