# Tarot Random Draw CLI

Chương trình Node.js đơn giản để:

1. Nhập câu hỏi.
2. Chọn 1 bộ bài Tarot.
3. Chọn 1 bộ bài Guide.
4. Rút 4 pile Tarot.
5. Rút 1 pile Guide.
6. In output, không giải bài.

## Cách chạy

```bash
node src/index.js
```

Hoặc:

```bash
npm start
```

Không cần cài package ngoài.

## Input

```txt
1. Câu hỏi của bạn:
2. Chọn bộ bài Tarot
3. Chọn bộ bài Guide
```

## Output

```txt
CÂU HỎI
BỘ BÀI ĐÃ CHỌN
KẾT QUẢ RÚT TAROT
PILE GUIDE
```

## Architecture

```txt
tarot-random-draw/
├── package.json
├── README.md
└── src/
    ├── index.js
    ├── utils/
    │   └── random.js
    └── data/
        ├── index.js
        ├── tarot/
        │   ├── index.js
        │   ├── riderWaiteSmith.js
        │   ├── tarotDeMarseille.js
        │   ├── solaBusca.js
        │   └── minchiate.js
        └── guide/
            ├── index.js
            ├── petitLenormand.js
            ├── elderFutharkRunes.js
            └── iChingHexagrams.js
```

## Tarot decks hiện có

1. Rider–Waite–Smith Tarot — 78 lá.
2. Tarot de Marseille — 78 lá.
3. Sola Busca Tarot — 78 lá.
4. Minchiate / Expanded Historical Tarot — 97 lá.

## Guide decks hiện có

1. Petit Lenormand Guide — 36 lá.
2. Elder Futhark Rune Guide — 24 lá.
3. I Ching Hexagram Guide — 64 quẻ.

## Cách thêm bộ Tarot mới

Tạo file mới trong:

```txt
src/data/tarot/myNewDeck.js
```

Format:

```js
const myNewDeck = {
  id: "my-new-deck",
  name: "My New Deck",
  description: "Mô tả ngắn.",
  sourceNote: "Ghi chú nguồn.",
  cards: [
    { id: "my-new-deck-1", name: "Card 1" },
    { id: "my-new-deck-2", name: "Card 2" }
  ]
};

module.exports = myNewDeck;
```

Sau đó import vào:

```txt
src/data/tarot/index.js
```

## Cách thêm bộ Guide mới

Tạo file mới trong:

```txt
src/data/guide/myNewGuide.js
```

Format:

```js
const myNewGuide = {
  id: "my-new-guide",
  name: "My New Guide",
  description: "Mô tả ngắn.",
  sourceNote: "Ghi chú nguồn.",
  cards: [
    { id: "guide-1", name: "Guide 1", text: "Short guide message." },
    { id: "guide-2", name: "Guide 2", text: "Short guide message." }
  ]
};

module.exports = myNewGuide;
```

Sau đó import vào:

```txt
src/data/guide/index.js
```

## Nguồn public / public-friendly đã tham khảo

Mục tiêu của project này là random card names và guide text ngắn, không dùng ảnh và không copy guidebook thương mại.

- Rider–Waite–Smith: cấu trúc 78 lá; bản gốc RWS được ghi nhận public domain ở nhiều khu vực, nhưng các bản phục chế/màu hóa/guidebook hiện đại có thể vẫn có bản quyền.
  - https://en.wikipedia.org/wiki/Rider%E2%80%93Waite_Tarot
  - https://github.com/metabismuth/tarot-json
  - https://github.com/ekelen/tarot-api

- Tarot de Marseille: hệ 78 lá cổ điển, phổ biến tại Pháp thế kỷ 17–18.
  - https://en.wikipedia.org/wiki/Tarot_of_Marseilles
  - https://collections.library.yale.edu/catalog/10991686

- Sola Busca Tarot: được xem là bộ Tarot hoàn chỉnh 78 lá cổ nhất còn tồn tại.
  - https://publicdomainreview.org/collection/sola-busca/
  - https://en.wikipedia.org/wiki/Sola_Busca_tarot

- Minchiate: biến thể Tarot mở rộng 97 lá.
  - https://en.wikipedia.org/wiki/Minchiate
  - https://www.pagat.com/tarot/minchiate.html

- Petit Lenormand: hệ oracle/cartomancy 36 lá. Text guide trong project là bản viết lại, không copy guidebook.
  - https://labyrinthos.co/blogs/lenormand-cards

- Elder Futhark Runes: rune-row 24 ký tự. Text guide trong project là bản viết lại.
  - https://www.worldhistory.org/runes/

- I Ching / Book of Changes: 64 quẻ theo King Wen order. Text guide trong project là bản viết lại.
  - https://en.wikipedia.org/wiki/List_of_hexagrams_of_the_I_Ching
  - https://github.com/adamblvck/iching-wilhelm-dataset

## Lưu ý bản quyền

Project này không phải tư vấn pháp lý. Nếu bạn định dùng thương mại, hãy kiểm tra license của từng nguồn, nhất là khi thêm ảnh lá bài hoặc copy nội dung giải nghĩa từ guidebook.
# advised-tarot-decks
