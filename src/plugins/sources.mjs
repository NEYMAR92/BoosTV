// Repère un paragraphe « Sources » (ou « Sources : ») dans un article et
// applique un style discret à ce titre et à la liste qui le suit.
const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));

export default function rehypeSources() {
  return (tree) => {
    const kids = tree.children;
    for (let i = 0; i < kids.length; i++) {
      const n = kids[i];
      if (n.type !== 'element' || n.tagName !== 'p') continue;
      if (!/^\s*sources?\s*:?\s*$/i.test(text(n))) continue;
      n.properties = { ...(n.properties || {}), className: ['sources-title'] };
      for (let j = i + 1; j < kids.length; j++) {
        const m = kids[j];
        if (m.type === 'text' && !m.value.trim()) continue;
        if (m.type === 'element' && ['ul', 'ol', 'p'].includes(m.tagName)) {
          m.properties = { ...(m.properties || {}), className: ['sources'] };
          continue;
        }
        break;
      }
    }
  };
}
