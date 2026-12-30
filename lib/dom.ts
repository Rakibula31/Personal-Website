/** Tiny DOM writers for the ride animation. Kept outside the hook so React's lint rules see plain helpers. */
export function setStyle(el: Element | null | undefined, props: Record<string, string | number>) {
  if (!el) return;
  const style = (el as HTMLElement).style;
  for (const k in props) style.setProperty(k, String(props[k]));
}
export function clearStyle(el: Element | null | undefined, ...names: string[]) {
  if (!el) return;
  const style = (el as HTMLElement).style;
  for (const n of names) style.removeProperty(n);
}
export function attr(el: Element | null | undefined, name: string, value: string | number | null) {
  if (!el) return;
  if (value === null) el.removeAttribute(name);
  else el.setAttribute(name, String(value));
}
