import type { Lesson } from "../types";

export const backtracking1: Lesson = {
  level: "backtracking-1",
  sections: [
    {
      title: { id: "Menyusuri labirin", en: "Walking a maze" },
      body: {
        id: `Di labirin, kamu memilih satu lorong dan mengikutinya. Saat mentok, kamu mundur ke persimpangan terakhir lalu mencoba lorong lain. Itulah backtracking.

Setiap langkah punya tiga bagian. Choose: ambil satu pilihan. Explore: lanjutkan secara rekursif. Undo: batalkan pilihan itu.

Keadaan yang sedang dibangun biasanya disimpan dalam array \`path\`. \`push\` untuk memilih, \`pop\` untuk membatalkan. Saat \`path\` sudah lengkap, itulah base case.

Mengapa harus undo? Semua cabang berbagi array yang sama. Tanpa undo, sisa pilihan dari cabang sebelumnya ikut terbawa ke cabang berikutnya. Dengan undo, setiap pilihan di satu level mulai dari keadaan yang persis sama, seperti saat kamu kembali ke persimpangan sebelum belok ke lorong lain.

Bentuk seluruh pencarian ini mirip pohon. Akarnya adalah keadaan kosong, setiap cabang adalah satu pilihan, dan setiap daun adalah hasil yang sudah lengkap.`,
        en: `In a maze you pick one corridor and follow it. At a dead end you walk back to the last junction and try another corridor. That is backtracking.

Each step has three parts. Choose: take one option. Explore: continue recursively. Undo: take that option back.

The thing being built is usually kept in an array called \`path\`. Use \`push\` to choose and \`pop\` to undo. When \`path\` is complete, you are at the base case.

Why undo? All branches share the same array. Without the undo, leftovers from an earlier branch travel into the next one. With it, every option on one level starts from exactly the same state, like standing at the junction again before you turn into another corridor.

The whole search is shaped like a tree. The root is the empty state, each branch is one choice and each leaf is a finished result.`,
      },
    },
    {
      title: { id: "Jejak satu program", en: "Tracing one program" },
      body: {
        id: `Program di bawah membentuk semua teks dua huruf dari a dan b. Baris 3 adalah base case. Baris 8 memilih, baris 9 menjelajah, baris 10 membatalkan.

Jejaknya: pilih a, pilih a, cetak \`aa\`, batalkan a. Masih di level kedua, pilih b, cetak \`ab\`, batalkan b. Level kedua habis, jadi batalkan a di level pertama. Lalu pilih b dan ulangi, mencetak \`ba\` dan \`bb\`.

Perhatikan bahwa rekursi menyelesaikan satu cabang sampai habis sebelum pindah. Setiap \`push\` punya pasangan \`pop\` di level yang sama.`,
        en: `The program below builds every two-letter text from a and b. Line 3 is the base case. Line 8 chooses, line 9 explores and line 10 undoes.

The trace: choose a, choose a, print \`aa\`, undo a. Still on the second level, choose b, print \`ab\`, undo b. The second level is done, so undo the a on the first level. Then choose b and repeat, printing \`ba\` and \`bb\`.

Notice that the recursion finishes a whole branch before it moves on. Every \`push\` has a matching \`pop\` on the same level.`,
      },
      code: `const path: string[] = [];
function go(): void {
  if (path.length === 2) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["a", "b"]) {
    path.push(ch);
    go();
    path.pop();
  }
}
go();`,
    },
    {
      title: { id: "Simpan salinan", en: "Store a copy" },
      body: {
        id: `\`path\` hanya satu array yang dipakai terus. Kalau kamu menulis \`result.push(path)\`, yang tersimpan adalah referensinya. Setelah semua \`pop\`, setiap isi \`result\` menunjuk array kosong yang sama.

Simpan potretnya dengan \`[...path]\`. String hasil \`join\` juga aman karena merupakan nilai baru.

Di program bawah, baris 7 mencetak \`[[],[1]]\`: isi pertama ikut menjadi kosong, sedangkan salinannya tetap.`,
        en: `\`path\` is a single array that is reused. If you write \`result.push(path)\`, only its reference is stored. After all the pops, every entry of \`result\` points to the same empty array.

Store a snapshot with \`[...path]\`. A string from \`join\` is safe too because it is a new value.

In the program below, line 7 prints \`[[],[1]]\`: the first entry became empty along with \`path\`, while the copy stayed.`,
      },
      code: `const result: number[][] = [];
const path: number[] = [];
path.push(1);
result.push(path);
result.push([...path]);
path.pop();
console.log(JSON.stringify(result));`,
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Tentukan kapan \`path\` dianggap lengkap. Tentukan pilihan apa saja yang ada di tiap level.

Pastikan setiap perubahan dibatalkan setelah panggilan rekursif, termasuk tanda seperti Set huruf yang sudah dipakai.

Jika hasilnya aneh, cek dua hal dulu: ada \`pop\` yang hilang, atau kamu menyimpan \`path\` tanpa menyalinnya. Jumlah hasil bisa tumbuh sangat cepat, jadi coba dengan input kecil.`,
        en: `Decide when \`path\` counts as complete. Decide which options each level has.

Make sure every change is undone after the recursive call, including markers such as a Set of used letters.

If the result looks odd, check two things first: a missing \`pop\`, or storing \`path\` without copying it. The number of results can grow very fast, so try small inputs.`,
      },
    },
  ],
};
