export function sanitize(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = html;

  const unsafeTags = div.querySelectorAll('script, style');
  unsafeTags.forEach((el) => el.remove());

  const allElements = div.querySelectorAll('*');
  allElements.forEach((el) => {
    const attrs = Array.from(el.attributes);
    for (const attr of attrs) {
      if (attr.name.toLowerCase().startsWith('on')) {
        el.removeAttribute(attr.name);
      }
    }
    // Remove invisible RTL/LTR markers
    el.innerHTML = el.innerHTML.replace(/[\u200E\u200F\u202A-\u202E]/g, '');
  });

  return div.innerHTML;
}