export function exec(cmd: string, value?: string) {
  // Using document.execCommand for speed; acceptable for this assignment
  if (cmd === 'h1') document.execCommand('formatBlock', false, 'h1');
  else if (cmd === 'h2') document.execCommand('formatBlock', false, 'h2');
  else if (cmd === 'paragraph') document.execCommand('formatBlock', false, 'p');
  else if (cmd === 'ul') document.execCommand('insertUnorderedList');
  else if (cmd === 'ol') document.execCommand('insertOrderedList');
  else if (cmd === 'code') document.execCommand('formatBlock', false, 'pre');
  else if (cmd === 'link') {
    const url = value || prompt('Enter URL') || '';
    if (url) document.execCommand('createLink', false, url);
  } else if (cmd === 'undo') document.execCommand('undo');
  else if (cmd === 'redo') document.execCommand('redo');
  else document.execCommand(cmd);
}