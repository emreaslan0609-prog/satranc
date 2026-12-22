import { describe, expect, it } from 'vitest';
import { explainTr } from './local-coach';
describe('Turkish local coach', () => {
 it('describes only known engine motifs', () => {
   expect(explainTr(null,'white')).toBeNull();
   expect(explainTr({kind:'allows-mate',mateIn:2},'white')).toContain('2 hamlede');
   expect(explainTr({kind:'hangs-piece',piece:'q',square:'h5',justMoved:true},'black')).toContain('vezir');
 });
});
