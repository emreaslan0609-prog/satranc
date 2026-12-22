// A lightweight Turkish explanation layer using only verified Stockfish motif data.
// No model downloads, API keys, network requests, or hallucinated chess moves.
import type { Motif } from './explain';
const piece = { p:'piyon', n:'at', b:'fil', r:'kale', q:'vezir', k:'şah' };
export function explainTr(motif: Motif | null, side: 'white'|'black'): string | null {
 if (!motif) return null;
 const who = side === 'white' ? 'Beyaz' : 'Siyah';
 switch (motif.kind) {
 case 'allows-mate': return motif.mateIn === 1 ? 'Bu hamle tek hamlede mata izin veriyor.' : `Bu hamle ${motif.mateIn} hamlede zorunlu mata izin veriyor.`;
 case 'missed-mate': return `${who} ${motif.mateIn} hamlede mat fırsatını kaçırdı.`;
 case 'hangs-piece': return `${who} ${motif.square} karesindeki ${piece[motif.piece]} taşını savunmasız bırakıyor.`;
 case 'fork': return `${motif.san} hamlesi ${who.toLowerCase()} tarafın ${motif.targets.map(t=>piece[t]).join(' ve ')} taşlarına aynı anda saldırıyor.`;
 case 'loses-material': return `Motorun devam yolunda ${who.toLowerCase()} taraf yaklaşık ${Math.abs(motif.net)} piyon değerinde materyal kaybediyor.`;
 }
}
