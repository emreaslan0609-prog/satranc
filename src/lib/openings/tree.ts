import { base } from '$app/paths';
import type { BookNode, OpeningIndex, OpeningTree } from './types';

// A personal six-opening curriculum; upstream books remain in the source tree.
const PERSONAL = ['italian', 'scotch', 'london', 'sicilian', 'kings-indian', 'caro-kann'];
const TR: Record<string, [string,string]> = {
 italian: ['İtalyan Açılışı','Giuoco Piano ve Pianissimo: gelişim, merkez ve uzun vadeli baskı.'],
 scotch: ['İskoç Açılışı','3.d4 ile merkezi aç. İsimlendirilmiş teori hatları; oyun sıklığı verisi yok.'],
 london: ['Londra Sistemi','d4 ve Bf4: sağlam yapı ve tipik planlar.'],
 sicilian: ['Sicilya Savunması','Najdorf ve Sicilya karşıtı sistemlere cevaplar.'],
 'kings-indian': ['Şah Hint Savunması','Şah kanadı fianchetto ve merkez karşı oyunu. İsimlendirilmiş teori hatları; oyun sıklığı verisi yok.'],
 'caro-kann': ['Caro-Kann Savunması','1.e4 c6: İlerleme, Değişim, Klasik, Fantasy, Panov.']
};
function localize<T extends {id:string;name:string;description?:string}>(o:T):T {
 const tr=TR[o.id]; return tr ? {...o,name:tr[0],description:tr[1]} : o;
}
const treeCache = new Map<string, Promise<OpeningTree>>();
let indexCache: Promise<OpeningIndex> | null = null;

export function loadIndex(): Promise<OpeningIndex> {
	indexCache ??= fetch(`${base}/openings/index.json`).then(async (r) => {
		if (!r.ok) throw new Error(`Failed to load openings index: ${r.status}`);
		const data: OpeningIndex = await r.json();
		return {openings: PERSONAL.flatMap(id => data.openings.filter(o => o.id === id).map(localize))};
	});
	return indexCache;
}

export function loadOpening(id: string): Promise<OpeningTree> {
	let cached = treeCache.get(id);
	if (!cached) {
		cached = fetch(`${base}/openings/${id}.json`).then((r) => {
			if (!r.ok) throw new Error(`Failed to load opening "${id}": ${r.status}`);
			return r.json().then((tree: OpeningTree) => localize(tree));
		});
		treeCache.set(id, cached);
	}
	return cached;
}

/**
 * Walk the tree along a UCI move sequence.
 * Returns the node reached (whose children are the book continuations),
 * or null once the game has left the book.
 */
export function follow(
	root: { children: BookNode[] },
	uciMoves: string[]
): { children: BookNode[] } | null {
	let node: { children: BookNode[] } = root;
	for (const uci of uciMoves) {
		const child = node.children.find((c) => c.uci === uci);
		if (!child) return null;
		node = child;
	}
	return node;
}
