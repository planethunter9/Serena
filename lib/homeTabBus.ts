// Permite a outros sítios (ex.: o tutorial) mudar o separador do ecrã inicial
// entre "Visão geral" e "Estatísticas".
export type HomeTab = 'overview' | 'stats';
type Fn = (t: HomeTab) => void;
const listeners = new Set<Fn>();

export function setHomeTab(t: HomeTab) {
  listeners.forEach((fn) => fn(t));
}
export function onHomeTab(fn: Fn) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
