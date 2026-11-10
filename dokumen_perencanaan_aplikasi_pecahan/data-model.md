# Data Model

## 1. Prinsip
MVP menggunakan data statis di frontend. Struktur dibuat agar mudah dipindahkan ke database jika kelak dibutuhkan.

## 2. Entitas
### Topic
- `id`: string
- `title`: nama topik
- `slug`: identitas URL
- `summary`: ringkasan
- `order`: urutan belajar
- `content`: penjelasan konsep
- `rules`: aturan/rumus

### Example
- `id`
- `topicId`
- `question`
- `steps`: daftar langkah dan alasan
- `finalAnswer`

### Question
- `id`
- `topicId`
- `level`: basic/intermediate/challenge
- `prompt`
- `answer`
- `acceptedEquivalentAnswers`
- `hints`
- `explanation`

### Progress (lokal)
- `completedTopics`
- `attempts`
- `quizResults`
- `lastVisitedAt`

## 3. Contoh bentuk data TypeScript
```ts
type Step = {
  title: string;
  explanation: string;
  expression?: string;
};

type Topic = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  order: number;
  content: string[];
  rules: string[];
};

type Question = {
  id: string;
  topicId: string;
  level: "basic" | "intermediate" | "challenge";
  prompt: string;
  answer: { numerator: number; denominator: number };
  hints: string[];
  steps: Step[];
};
```

## 4. Catatan validasi
- Penyebut tidak boleh nol.
- Pecahan dapat memiliki jawaban ekuivalen, misalnya 1/2 dan 2/4.
- Normalisasi tanda negatif.
- Uji kasus bilangan negatif, pecahan senilai, dan hasil bilangan bulat.
- Jangan memeriksa jawaban pecahan hanya dengan membandingkan string.
