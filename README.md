# emreaslan — Satranç Açılış Antrenörü

Satranç açılışlarını tahta üzerinde oynayarak öğrenmek ve derinlemesine çalışmak için hazırlanmış, Türkçe arayüzlü, açık kaynaklı kişisel antrenman uygulaması.

**[Antrenmana başla](https://emreaslan0609-prog.github.io/satranc/)**

Hesap, sunucu veya ücretli yapay zekâ API'si gerektirmez. Stockfish 18 doğrudan tarayıcıda çalışır. Bulmaca ve günlük süre takibi yerine açılış pratiğine odaklanır.

## Açılış repertuvarı

| Beyaz | Siyah |
| --- | --- |
| İtalyan Açılışı | Sicilya Savunması (Najdorf ve anti-Sicilya) |
| İskoç Açılışı | Şah Hint Savunması |
| Londra Sistemi | Caro-Kann Savunması |

## Nasıl çalışır?

1. Çalışmak istediğin açılışı ve varsa varyantını seç.
2. Satranç tahtasında hamlelerini yap; rakip açılış kitabına göre yanıt verir.
3. İpuçlarını, hamle değerlendirmelerini ve Türkçe taktik açıklamalarını incele.
4. Hamleleri geri alarak alternatifleri dene ve aynı varyantı tekrar çalış.

## Özellikler

- Altı açılış için isimlendirilmiş varyantlar ve dallanan açılış ağaçları.
- Açılış kitabına göre oynayan rakip; seçilen hattın tekrar edilebilmesi.
- Tarayıcıda çalışan Stockfish 18 ile hamle değerlendirmesi, motor önerileri ve ayarlanabilir oyun gücü.
- Mat, taş kaybı ve çatal gibi taktik durumlar için motor verisine dayanan Türkçe geri bildirim.
- Tahta üzerinde ipucu okları, hamle listesi ve geri alma.
- Basit, tahta odaklı arayüz; bulmaca, günlük süre takibi ve özel API anahtarı yok.

## Açılış verileri

İskoç için 59, Şah Hint için 125 isimlendirilmiş çalışma hattı eklenmiştir. Bu iki açılışın hatları [Lichess açılış adları kataloğu](https://github.com/lichess-org/chess-openings) (CC0, kaynak commit: `48a8c0e733facfdc9a3723fe882e51ec28014074`) ve Türkçe başlangıç hatlarından oluşturulmuştur. Bu hatlar gerçek oyun frekansları içermediği için sahte yüzdeler gösterilmez; değerlendirme Stockfish ile yapılır.

İtalyan, Londra, Sicilya ve Caro-Kann açılışları orijinal projenin hazır açılış ağaçlarına dayanır. Bazı varyant adları ve ileri seviye açıklamalar henüz İngilizcedir.

Türkçe antrenör şu anda kural tabanlıdır; ayrı bir üretken dil modeli kullanılmaz.

## Yerel kurulum

Node.js ve npm ile:

```bash
git clone https://github.com/emreaslan0609-prog/satranc.git
cd satranc
npm ci
npm run dev
```

`npm ci` motor dosyalarını da hazırlayan kurulum adımını çalıştırır.

### Test ve derleme

```bash
npm run check
npm test
BASE_PATH=/satranc npm run build
BASE_PATH=/satranc npm run preview
```

GitHub Pages dağıtımı `main` dalındaki `.github/workflows/deploy.yml` iş akışı üzerinden yapılır.

### Açılış kitaplarını yeniden oluşturma

Açılış ağaçları `static/openings/` altında tutulur. Yapılandırma ve varyantlar `scripts/openings.config.ts` dosyasındadır.

```bash
npm run build:openings -- --seed-only
npm run build:variations -- scotch
```

Gerçek oyun istatistikleriyle kitap oluşturmak için [Lichess erişim belirteci](https://lichess.org/account/oauth/token) kullanılabilir:

```bash
LICHESS_TOKEN=... npm run build:openings -- london
```

## Teknolojiler

Svelte 5, SvelteKit, TypeScript, Chessground, chess.js, Stockfish 18 (WASM/NNUE, Web Worker) ve Vitest.

## License & credits

**Lisans ve katkılar:** emreaslan, [Maxime Vincent'ın OpenChessTrainer projesinin](https://github.com/maximevince/OpenChessTrainer) Türkçeleştirilmiş ve kişisel açılış repertuvarına uyarlanmış sürümüdür (kaynak commit: `d8785a7`). Orijinal yazarın ve üçüncü tarafların hakları ile atıfları korunur.

Proje [GPL-3.0](LICENSE) ile dağıtılır. Uygulanabilir hukukun izin verdiği ölçüde garanti verilmez. GPL-3.0 koşulları altında yeniden dağıtılabilir. [İlgili kaynak kodu](https://github.com/emreaslan0609-prog/satranc) bu depoda bulunmaktadır.

- [Chessground](https://github.com/lichess-org/chessground) satranç tahtası — GPL-3.0.
- Colin M. L. Burnett (cburnett) satranç taşı görselleri — [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- [Stockfish](https://stockfishchess.org/) ve [Stockfish.js WASM uyarlaması](https://github.com/nmrugg/stockfish.js) — GPL-3.0.
- [chess.js](https://github.com/jhlywa/chess.js) — BSD-2-Clause.
- [Lichess Opening Explorer](https://lichess.org/analysis#explorer) açılış istatistikleri ve [açılış adları kataloğu](https://github.com/lichess-org/chess-openings) — CC0.
