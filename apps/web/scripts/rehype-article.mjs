/** Article HTML tweaks: external links open in a new tab, tables scroll sideways on phones. */
export default function rehypeArticle() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      walk(child);
      if (child.type !== 'element') return child;
      if (child.tagName === 'a' && /^https?:/.test(child.properties?.href ?? '')) {
        child.properties = { ...child.properties, target: '_blank', rel: ['noopener'] };
      }
      if (child.tagName === 'table') {
        return { type: 'element', tagName: 'div', properties: { className: ['table-scroll'], role: 'region', tabIndex: 0 }, children: [child] };
      }
      return child;
    });
  };
  return walk;
}
