// Synchronizacja Skarbca: każdy zapisany kupiec to osobna pozycja, ustawienia MG (Edycja cen, osady) – jedna.
import { stan, pusteUstawienia } from './stan.svelte';
import { Synchronizacja, type Pozycje, type Program } from './synchronizacja';

export const program: Program = {
  id: 'skarbiec-imperium',
  czytaj() {
    const p: Pozycje = {}, { ust, kupcy } = stan.migawka();
    for (const k of kupcy) p['kupiec:' + k.uid] = k;
    if (stan.wlasne) p.ustawienia = ust;
    return p;
  },
  zapisz(p) {
    const kupcy = new Map(Object.entries(p).filter(([k]) => k.startsWith('kupiec:')).map(([, v]) => [(v as any).uid, v as any]));
    const kolejnosc = stan.migawka().kupcy.map(k => k.uid).filter(uid => kupcy.has(uid));
    const lista = [...new Set([...kolejnosc, ...kupcy.keys()])].map(uid => kupcy.get(uid));
    stan.zChmury(p.ustawienia ? { ...pusteUstawienia(), ...(p.ustawienia as object) } : null, lista);
  },
  nazwa: (k, v) => k === 'ustawienia' ? 'Edycja cen i osady MG' : 'Kupiec: ' + ((v as any)?.nazwa || 'bez nazwy'),
};

export const sync = new Synchronizacja(program);
stan.poZapisie = () => sync.zmiana();
