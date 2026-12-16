export function ensureKeyframes() {
  const existingStyle = (window as any).__rno_kf_s;
  if (!existingStyle || !document.contains(existingStyle)) {
    const style = (window as any).__rno_kf_s = document.createElement('style');
    style.textContent = `@keyframes rough-notation-dash { to { stroke-dashoffset: 0; } }`;
    document.head.appendChild(style);
  }
}
