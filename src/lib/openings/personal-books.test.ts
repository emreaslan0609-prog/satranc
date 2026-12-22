import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import scotch from '../../../static/openings/scotch.json';
import kid from '../../../static/openings/kings-indian.json';
import type { BookNode } from './types';
describe.each([scotch,kid])('personal seed book $id', tree => {
 it('has legal named paths, honest source and a substantial tree',()=>{
   expect(tree.source).toContain('seed-only');
   expect(tree.variations.length).toBeGreaterThan(40);
   for (const v of tree.variations) {
     const chess=new Chess();
     let nodes: BookNode[]=tree.root.children;
     for (const uci of v.uci) {
       const n=nodes.find(n=>n.uci===uci);
       expect(n).toBeDefined();
       expect(chess.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci.slice(4)||undefined})).toBeTruthy();
       nodes=n!.children;
     }
   }
 });
});
