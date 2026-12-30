import type { Lesson } from "../types";

export const backtracking2: Lesson = {
  level: "backtracking-2",
  sections: [
    {
      title: { id: "Berhenti di jalan buntu lebih awal", en: "Leave dead ends early" },
      body: {
        id: `Bayangkan kamu menyusun jadwal dan dua kelas pertama sudah bentrok. Tidak ada gunanya mengisi sisa minggu. Kamu langsung ganti pilihan itu.

Pruning berarti memangkas cabang yang sudah pasti tidak menghasilkan jawaban. Constraint adalah aturan yang harus dipenuhi jawaban. Kalau aturan sudah dilanggar dan tidak bisa diperbaiki, jangan lanjutkan.

Memeriksa sebelum memanggil rekursi membuang seluruh subpohon di bawahnya sekaligus, bukan hanya satu hasil.

Bedakan dua cara ini. Cara pertama membentuk semua kemungkinan sampai lengkap, lalu menyaring yang valid. Cara kedua menolak pilihan buruk sejak awal. Keduanya bisa memberi jawaban yang sama, tetapi cara kedua tidak membuang waktu pada cabang yang sudah gagal.

Tempat memeriksa bisa di dalam loop sebelum memanggil, seperti pada contoh berikut, atau di awal fungsi sebagai base case tambahan. Keduanya sah. Yang pertama menghindari panggilan yang sia-sia.`,
        en: `Imagine planning a timetable where the first two classes already clash. Filling in the rest of the week is pointless. You change that choice right away.

Pruning means cutting a branch that can no longer produce an answer. A constraint is a rule an answer must satisfy. If a rule is already broken and cannot be repaired, do not go on.

Checking before the recursive call removes the whole subtree below it at once, not just one result.

Compare two approaches. The first builds every possibility in full and then filters the valid ones. The second rejects bad choices right away. Both can give the same answer, but the second wastes no time on branches that have already failed.

The check can sit inside the loop before the call, as in the next example, or at the start of the function as an extra base case. Both are valid. The first avoids useless calls.`,
      },
    },
    {
      title: { id: "Contoh: tanpa dua huruf sama berurutan", en: "Example: no equal neighbors" },
      body: {
        id: `Program di bawah membentuk teks tiga huruf dari a dan b, tanpa dua huruf sama bersebelahan. Baris 7 memangkas: jika huruf baru sama dengan huruf terakhir, lewati.

Jejaknya: mulai a. Huruf a dilewati, jadi lanjut b, lalu di level ketiga hanya a yang lolos, mencetak \`aba\`. Kembali ke awal, pilih b, dan hasilnya \`bab\`.

Tanpa pruning ada 8 teks. Dengan aturan ini hanya 2 yang dibentuk, dan cabang \`aa\` tidak pernah dijelajahi.`,
        en: `The program below builds three-letter texts from a and b with no two equal letters side by side. Line 7 prunes: if the new letter equals the last one, skip it.

The trace: start with a. Another a is skipped, so go on with b, then on the third level only a passes, printing \`aba\`. Back at the start, choose b, which gives \`bab\`.

Without pruning there are 8 texts. With this rule only 2 are built, and the \`aa\` branch is never explored.`,
      },
      code: `function go(text: string): void {
  if (text.length === 3) {
    console.log(text);
    return;
  }
  for (const ch of "ab") {
    if (text.endsWith(ch)) continue;
    go(text + ch);
  }
}
go("");`,
    },
    {
      title: { id: "Pruning harus aman", en: "Pruning must be safe" },
      body: {
        id: `Pangkas hanya jika kamu yakin tidak ada jawaban di bawah cabang itu. Contoh: mencari subset berjumlah 6. Jika semua angka tidak negatif dan total sudah 7, menambah angka tidak akan menurunkannya. Aman.

Jika ada angka negatif, total 7 masih bisa turun menjadi 6. Memangkas di sini membuang jawaban.

Di program bawah, angkanya positif. Baris 5 menghentikan cabang yang melewati target, dan baris 6 mencetak \`found\` saat total tepat 6.`,
        en: `Prune only when you are sure there is no answer below that branch. Example: searching for a subset that sums to 6. If no number is negative and the total is already 7, adding numbers will not lower it. That is safe.

With negative numbers, a total of 7 can still drop to 6. Pruning here throws away answers.

In the program below the numbers are positive. Line 5 stops branches that pass the target, and line 6 prints \`found\` when the total is exactly 6.`,
      },
      code: `const nums = [4, 3, 2];
function go(i: number, total: number): void {
  if (i === nums.length) return;
  const next = total + nums[i];
  if (next <= 6) {
    if (next === 6) console.log("found");
    go(i + 1, next);
  }
  go(i + 1, total);
}
go(0, 0);`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Tulis dulu aturannya dengan kalimat biasa. Lalu tanyakan: kapan pelanggaran sudah pasti terlihat? Periksa di titik itu.

Pruning mengurangi pekerjaan nyata, tetapi tidak selalu mengubah pertumbuhan kasus terburuk. Jumlah jawaban valid sendiri masih bisa tumbuh eksponensial.

Saat menjejaki, tandai cabang yang dilewati supaya kamu tidak ikut menelusurinya.`,
        en: `First write the rules in plain words. Then ask: when is a violation certain to be visible? Check at that point.

Pruning cuts real work but does not always change worst-case growth. The number of valid answers itself can still grow exponentially.

When you trace, mark the skipped branches so you do not walk into them.`,
      },
    },
  ],
};
