// Coach marks (tutorial de abertura): escurece o ecrã, realça um elemento real
// e mostra um balão com título, texto, "Anterior / Seguinte / Saltar" e pontos
// de progresso. Sem bibliotecas — mede os elementos com measureInWindow.
//
// Um passo pode trazer `show`, chamado antes de medir, para mudar de separador
// (ou abrir o ecrã) onde o elemento vive. Assim o tutorial percorre vários ecrãs.
// Um passo sem `name` (ou cujo alvo não aparece) mostra o balão ao centro.
//
// Uso:
//   <CoachProvider> ... </CoachProvider>   (à volta da app)
//   <CoachTarget name="pillars">…</CoachTarget>   (à volta do que se realça)
//   const { start } = useCoach();
//   start([{ name?, title?, text, show? }, …], onDone)

import { ReactNode, RefObject, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tutorialPack } from '../data/tutorial';
import { clampRect, Rect } from '../lib/coachGeometry';
import { DURATION, enterFade, PressableScale, useReducedMotion } from '../lib/motion';
import Animated, { FadeInDown, ReduceMotion, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { useLang } from '../i18n/i18n';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/theme';

// O balão de cada passo entra a subir, com uma mola suave.
const tooltipIn = FadeInDown.springify().damping(16).stiffness(170).reduceMotion(ReduceMotion.System);

export type CoachStep = { name?: string; title?: string; text: string; show?: () => void; icon?: keyof typeof Ionicons.glyphMap };

type Scroller = (deltaY: number) => void;
type CoachCtx = {
  register: (name: string, ref: RefObject<any>) => void;
  registerScroller: (fn: Scroller) => () => void;
  unregister: (name: string) => void;
  start: (steps: CoachStep[], onDone?: () => void) => void;
  active: boolean;
};

const Ctx = createContext<CoachCtx>({ register: () => {}, registerScroller: () => () => {}, unregister: () => {}, start: () => {}, active: false });
export const useCoach = () => useContext(Ctx);

// Envolve o que se quer realçar. collapsable={false} garante que é mensurável no Android.
export function CoachTarget({ name, children, style }: { name: string; children: ReactNode; style?: any }) {
  const { register, unregister } = useCoach();
  const ref = useRef<any>(null);
  useEffect(() => { register(name, ref); return () => unregister(name); }, [name, register, unregister]);
  return (
    <View ref={ref} collapsable={false} style={style}>
      {children}
    </View>
  );
}

// Dá a um ScrollView a capacidade de ser deslocado pelo tutorial, para trazer
// à vista um elemento que esteja abaixo (ou acima) do ecrã. Espalhar no ScrollView:
//   const coachScroll = useCoachScroll();  <ScrollView {...coachScroll} …>
export function useCoachScroll() {
  const { registerScroller } = useCoach();
  const ref = useRef<any>(null);
  const offset = useRef(0);
  useEffect(() => registerScroller((delta) => {
    ref.current?.scrollTo?.({ y: Math.max(0, offset.current + delta), animated: true });
  }), [registerScroller]);
  return {
    ref,
    scrollEventThrottle: 16,
    onScroll: (e: { nativeEvent: { contentOffset: { y: number } } }) => { offset.current = e.nativeEvent.contentOffset.y; },
  };
}

const PAD = 8;
const DIM = 'rgba(0,0,0,0.62)';
const MAX_TRIES = 15; // × 120 ms

export function CoachProvider({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const { lang } = useLang();
  const ui = tutorialPack(lang).ui;
  const insets = useSafeAreaInsets();
  const SCREEN = useWindowDimensions();

  const refs = useRef<Record<string, RefObject<any>>>({});
  const onDoneRef = useRef<(() => void) | undefined>(undefined);
  const [steps, setSteps] = useState<CoachStep[]>([]);
  const [idx, setIdx] = useState(-1);
  const [rect, setRect] = useState<Rect | null>(null);
  const [ready, setReady] = useState(false); // medição concluída (com ou sem alvo)
  const [tipH, setTipH] = useState(200);

  const register = useCallback((name: string, ref: RefObject<any>) => { refs.current[name] = ref; }, []);
  // O ScrollView do ecrã visível (o último a registar-se).
  // Pilha: ao desmontar o mais recente, volta a valer o anterior (ex.: Estatísticas → Visão geral).
  const scrollers = useRef<Scroller[]>([]);
  const scrollerRef = useRef<Scroller | null>(null);
  const registerScroller = useCallback((fn: Scroller) => {
    scrollers.current = [...scrollers.current.filter((f) => f !== fn), fn];
    scrollerRef.current = fn;
    return () => {
      scrollers.current = scrollers.current.filter((f) => f !== fn);
      scrollerRef.current = scrollers.current[scrollers.current.length - 1] ?? null;
    };
  }, []);
  // Medidas do ecrã para usar dentro do efeito de medição.
  const geo = useRef({ h: 0, top: 0, bottom: 0 });
  useEffect(() => { geo.current = { h: SCREEN.height, top: insets.top, bottom: insets.bottom }; });
  const unregister = useCallback((name: string) => { if (refs.current[name]) delete refs.current[name]; }, []);
  const goTo = (i: number) => { setRect(null); setReady(false); setIdx(i); };
  const start = useCallback((s: CoachStep[], onDone?: () => void) => {
    onDoneRef.current = onDone; setSteps(s); setRect(null); setReady(false); setIdx(0);
  }, []);
  const finish = () => { scrollerRef.current?.(-100000); setIdx(-1); setRect(null); setReady(false); const cb = onDoneRef.current; onDoneRef.current = undefined; if (cb) cb(); };

  // Ao entrar num passo: muda de ecrã (show) e depois mede o elemento, com
  // várias tentativas até o ecrã novo montar e o alvo ter layout.
  useEffect(() => {
    if (idx < 0 || !steps[idx]) return;
    const step = steps[idx];
    try { step.show?.(); } catch {}
    let cancelled = false;
    let tries = 0;
    let scrolled = false; // só se desloca o ecrã uma vez por passo
    const giveUp = () => { if (!cancelled) { setRect(null); setReady(true); } };
    const retry = () => { if (tries++ < MAX_TRIES) setTimeout(measure, 120); else giveUp(); };
    const measure = () => {
      if (cancelled) return;
      const node = step.name ? refs.current[step.name]?.current : null;
      if (!step.name) { giveUp(); return; }
      if (node && typeof node.measureInWindow === 'function') {
        node.measureInWindow((x: number, y: number, w: number, h: number) => {
          if (cancelled) return;
          if (w === 0 && h === 0) { retry(); return; }
          // Fora de vista (ou demasiado em baixo para o balão)? Desloca o ecrã e volta a medir.
          const g = geo.current;
          const visibleH = Math.min(h, g.h * 0.45);
          if (!scrolled && scrollerRef.current && (y < g.top || y + visibleH > g.h - g.bottom - 220)) {
            scrolled = true;
            scrollerRef.current(y - (g.top + 130));
            setTimeout(measure, 450);
            return;
          }
          setRect({ x, y, w, h });
          setReady(true);
        });
      } else retry();
    };
    // pequeno atraso para o ecrã que acabou de ser mostrado montar
    const first = setTimeout(measure, step.name ? 120 : 0);
    return () => { cancelled = true; clearTimeout(first); };
  }, [idx, steps]);

  // Leitores de ecrã: anuncia o passo.
  const step = idx >= 0 ? steps[idx] : undefined;
  useEffect(() => {
    if (step && ready) AccessibilityInfo.announceForAccessibility?.([step.title, step.text].filter(Boolean).join('. '));
  }, [step, ready]);

  const active = !!step;
  const isLast = idx === steps.length - 1;
  const next = () => { if (isLast) finish(); else goTo(idx + 1); };
  const prev = () => { if (idx > 0) goTo(idx - 1); };

  const r = rect ? clampRect(rect, SCREEN.width, SCREEN.height, insets.top) : null;

  // Posição do balão: por baixo do elemento se couber, senão por cima; se não
  // couber em lado nenhum, fica em baixo, por cima da barra; sem alvo, ao centro.
  // A seta do balão aponta para o centro do elemento realçado.
  const GAP = PAD + 12;
  const minTop = insets.top + 12;
  const maxTop = SCREEN.height - insets.bottom - 12 - tipH;
  let tooltipTop = (SCREEN.height - tipH) / 2;
  let place: 'below' | 'above' | 'none' = 'none';
  if (r) {
    if (r.y + r.h + GAP + tipH <= SCREEN.height - insets.bottom - 12) { tooltipTop = r.y + r.h + GAP; place = 'below'; }
    else if (r.y - GAP - tipH >= minTop) { tooltipTop = r.y - GAP - tipH; place = 'above'; }
    else tooltipTop = maxTop;
  }
  tooltipTop = Math.max(minTop, Math.min(tooltipTop, maxTop));
  const TIP_L = spacing.xl;
  const tipW = SCREEN.width - TIP_L * 2;
  const arrowX = r ? Math.max(18, Math.min(r.x + r.w / 2 - TIP_L - 9, tipW - 36)) : 0;

  // ---- Animação do "buraco" (zona realçada) ----------------------------------
  // O buraco desliza de um elemento para o seguinte; nos passos sem alvo fecha-se
  // no centro (efeito de íris). O anel à volta pulsa devagar.
  const reduce = useReducedMotion();
  const hx = useSharedValue(SCREEN.width / 2);
  const hy = useSharedValue(SCREEN.height / 2);
  const hw = useSharedValue(0);
  const hh = useSharedValue(0);
  const ringOp = useSharedValue(0);

  const tx = r ? r.x - PAD : SCREEN.width / 2;
  const ty = r ? r.y - PAD : SCREEN.height / 2;
  const tw = r ? r.w + PAD * 2 : 0;
  const th = r ? r.h + PAD * 2 : 0;
  useEffect(() => {
    if (!active) {
      // Prepara a próxima abertura: o buraco começa fechado no centro.
      hx.set(SCREEN.width / 2); hy.set(SCREEN.height / 2); hw.set(0); hh.set(0); ringOp.set(0);
      return;
    }
    if (!ready) return; // enquanto mede, mantém a posição anterior
    const go = (v: number) => (reduce ? v : withSpring(v, { damping: 22, stiffness: 170, mass: 0.9 }));
    hx.set(go(tx)); hy.set(go(ty)); hw.set(go(tw)); hh.set(go(th));
    ringOp.set(withTiming(tw > 0 ? 1 : 0, { duration: DURATION.base }));
  }, [active, ready, tx, ty, tw, th, reduce, SCREEN.width, SCREEN.height, hx, hy, hw, hh, ringOp]);


  const topS = useAnimatedStyle(() => ({ height: Math.max(0, hy.get()) }));
  const bottomS = useAnimatedStyle(() => ({ top: hy.get() + hh.get() }));
  const leftS = useAnimatedStyle(() => ({ top: hy.get(), height: hh.get(), width: Math.max(0, hx.get()) }));
  const rightS = useAnimatedStyle(() => ({ top: hy.get(), height: hh.get(), left: hx.get() + hw.get() }));
  const ringS = useAnimatedStyle(() => ({
    left: hx.get(), top: hy.get(), width: hw.get(), height: hh.get(),
    opacity: ringOp.get(),
  }));

  return (
    <Ctx.Provider value={{ register, registerScroller, unregister, start, active }}>
      {children}
      {active && (
        // Sem animação de saída: no iOS (nova arquitetura) uma vista com "exiting"
        // pode ficar invisível por cima da app e apanhar toques.
        <Animated.View entering={enterFade} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }} accessibilityViewIsModal>
          {/* Tocar em qualquer sítio fora do balão avança (como nas apps modernas) */}
          <Pressable onPress={() => { if (ready) next(); }} accessible={false} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }} />
          {/* Zonas escuras à volta do buraco */}
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 0, right: 0, backgroundColor: DIM }, topS]} />
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: DIM }, bottomS]} />
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, backgroundColor: DIM }, leftS]} />
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', right: 0, backgroundColor: DIM }, rightS]} />
          {/* Anel de destaque */}
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', borderRadius: radius.lg, borderWidth: 2, borderColor: 'rgba(255,255,255,0.85)' }, ringS]} />

          {/* Balão (só depois de medir, para não saltar de sítio); entra a cada passo.
              Com alvo: balão escuro com seta. Sem alvo (início/fim): cartão ao centro. */}
          {ready && (r ? (
            <Animated.View
              key={idx}
              entering={tooltipIn}
              onLayout={(e) => { const h = Math.round(e.nativeEvent.layout.height); if (Math.abs(h - tipH) > 2) setTipH(h); }}
              style={{ position: 'absolute', left: TIP_L, width: tipW, top: tooltipTop }}
            >
              {place === 'below' && <View style={{ marginLeft: arrowX, width: 18, height: 18, backgroundColor: colors.text, transform: [{ rotate: '45deg' }], marginBottom: -10, borderRadius: 3 }} />}
              <View style={{ backgroundColor: colors.text, borderRadius: radius.lg, padding: spacing.lg, gap: 10, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  {!!step!.title && (
                    <Text accessibilityRole="header" style={{ color: colors.background, fontSize: 16, fontWeight: '700', flex: 1 }}>{step!.title}</Text>
                  )}
                  <Text style={{ color: colors.background, opacity: 0.55, fontSize: 12, fontWeight: '700', fontVariant: ['tabular-nums'] }}>{idx + 1}/{steps.length}</Text>
                </View>
                <Text style={{ color: colors.background, opacity: 0.9, fontSize: 14, lineHeight: 20 }}>{step!.text}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  {/* Progresso: o passo atual é uma pílula */}
                  <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center', flex: 1, flexWrap: 'wrap' }} accessible accessibilityLabel={`${idx + 1}/${steps.length}`}>
                    {steps.map((_, i) => (
                      <View key={i} style={{ width: i === idx ? 16 : 5, height: 5, borderRadius: 3, backgroundColor: colors.background, opacity: i === idx ? 1 : i < idx ? 0.55 : 0.25 }} />
                    ))}
                  </View>
                  {!isLast && (
                    <Pressable onPress={finish} hitSlop={8} accessibilityRole="button" style={{ paddingHorizontal: 6, paddingVertical: 6 }}>
                      <Text style={{ color: colors.background, opacity: 0.65, fontWeight: '600', fontSize: 13 }}>{ui.skip}</Text>
                    </Pressable>
                  )}
                  {idx > 0 && (
                    <PressableScale onPress={prev} hitSlop={4} accessibilityRole="button" accessibilityLabel={ui.back} style={{ width: 36, height: 36, borderRadius: radius.md, borderWidth: 1, borderColor: 'rgba(127,127,127,0.5)', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="arrow-back" size={18} color={colors.background} />
                    </PressableScale>
                  )}
                  <PressableScale onPress={next} accessibilityRole="button" accessibilityLabel={isLast ? ui.done : ui.next} style={{ width: 36, height: 36, borderRadius: radius.md, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name={isLast ? 'checkmark' : 'arrow-forward'} size={18} color={colors.text} />
                  </PressableScale>
                </View>
              </View>
              {place === 'above' && <View style={{ marginLeft: arrowX, width: 18, height: 18, backgroundColor: colors.text, transform: [{ rotate: '45deg' }], marginTop: -10, borderRadius: 3 }} />}
            </Animated.View>
          ) : (
            <Animated.View
              key={idx}
              entering={tooltipIn}
              onLayout={(e) => { const h = Math.round(e.nativeEvent.layout.height); if (Math.abs(h - tipH) > 2) setTipH(h); }}
              style={{ position: 'absolute', left: TIP_L, width: tipW, top: tooltipTop, backgroundColor: colors.card, borderRadius: radius.lg * 1.3, padding: spacing.xl, gap: 12, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 12 }}
            >
              <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={step!.icon ?? (idx === 0 ? 'sparkles' : isLast ? 'checkmark-done' : 'information-circle-outline')} size={30} color={colors.primary} />
              </View>
              {!!step!.title && (
                <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 20, fontWeight: '700', textAlign: 'center' }}>{step!.title}</Text>
              )}
              <Text style={{ color: colors.textMuted, fontSize: 15, lineHeight: 22, textAlign: 'center' }}>{step!.text}</Text>
              <PressableScale onPress={next} accessibilityRole="button" style={{ alignSelf: 'stretch', backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: 14, alignItems: 'center', marginTop: 4, flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
                <Text style={{ color: colors.onPrimary, fontWeight: '700', fontSize: 16 }}>{isLast ? ui.done : idx === 0 ? ui.start : ui.next}</Text>
                <Ionicons name={isLast ? 'checkmark' : 'arrow-forward'} size={18} color={colors.onPrimary} />
              </PressableScale>
              {!isLast && (
                <Pressable onPress={finish} hitSlop={8} accessibilityRole="button" style={{ padding: 4 }}>
                  <Text style={{ color: colors.textMuted, fontWeight: '600', fontSize: 14 }}>{ui.skip}</Text>
                </Pressable>
              )}
            </Animated.View>
          ))}
        </Animated.View>
      )}
    </Ctx.Provider>
  );
}
