// The little formatting allowed inside a one-line text: *highlighted* and [a link](/somewhere/).
// Everything else is shown as typed, so nothing an editor writes can break the page.
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const rich = (text: string) =>
  escape(text)
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\/|#)[^)\s]*)\)/g, '<a href="$2">$1</a>')
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
