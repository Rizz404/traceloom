import type { Lesson } from "../types";

export const combinationPermutation2: Lesson = {
  level: "combination-permutation-2",
  sections: [
    {
      title: { id: "Antrean foto", en: "Lining up for a photo" },
      body: {
        id: `Tiga teman berdiri berjajar untuk foto. Ana di kiri dan Budi di tengah berbeda dengan Budi di kiri dan Ana di tengah. Pada permutation, urutan penting.

Untuk posisi pertama ada 3 pilihan, posisi kedua 2, dan posisi ketiga 1. Totalnya 3 × 2 × 1 = 6, ditulis 3!. Jumlah ini tumbuh sangat cepat: 10! sudah lebih dari tiga juta.

Dalam backtracking, setiap level mengisi satu posisi dengan elemen yang belum terpakai, lalu membebaskannya lagi.

Bandingkan dengan combination. Di sana, \`ab\` dan \`ba\` adalah pilihan yang sama, sehingga hanya dihitung sekali. Di permutation keduanya berbeda dan harus muncul. Itu sebabnya kita tidak memakai \`start\`: setiap posisi boleh mengambil elemen mana pun yang masih bebas.

Hasil baru dicatat saat semua posisi terisi. Itulah base case. Urutan keluarnya mengikuti urutan elemen di input, karena loop selalu mencoba dari kiri.`,
        en: `Three friends line up for a photo. Ana on the left with Budi in the middle differs from Budi on the left with Ana in the middle. In a permutation, order matters.

The first position has 3 options, the second 2 and the third 1. That makes 3 × 2 × 1 = 6, written 3!. The number grows very fast: 10! is already over three million.

In backtracking, each level fills one position with an element that is not in use, then frees it again.

Compare this with combinations. There, \`ab\` and \`ba\` are the same pick and are counted once. In permutations they differ and both must appear. That is why there is no \`start\`: each position may take any element that is still free.

A result is recorded only when every position is filled. That is the base case. The output order follows the input order, because the loop always tries from the left.`,
      },
    },
    {
      title: { id: "Menandai yang sudah dipakai", en: "Marking what is used" },
      body: {
        id: `Array \`used\` mencatat posisi elemen yang sedang dipakai. Baris 9 melewati elemen itu, baris 10 menandai, baris 12 membebaskan.

Jejak program di bawah: ambil a, lalu b, cetak \`ab\`. b dibebaskan, a dibebaskan. Ambil b, lalu a, cetak \`ba\`.

Berbeda dari combination, loop selalu mulai dari 0, karena elemen di sebelah kiri boleh muncul belakangan.`,
        en: `The \`used\` array records which positions are in use. Line 9 skips such an element, line 10 marks it and line 12 frees it.

Trace of the program below: take a, then b, print \`ab\`. b is freed, then a. Take b, then a, print \`ba\`.

Unlike combinations, the loop always starts at 0, because an element from the left may appear later.`,
      },
      code: `const items = "ab";
const used = [false, false];
function go(text: string): void {
  if (text.length === items.length) {
    console.log(text);
    return;
  }
  for (let i = 0; i < items.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    go(text + items[i]);
    used[i] = false;
  }
}
go("");`,
    },
    {
      title: { id: "Elemen kembar", en: "Equal elements" },
      body: {
        id: `Untuk \`aab\`, cara di atas menghasilkan setiap teks dua kali, karena kedua a dianggap berbeda.

Salah satu perbaikan: urutkan dulu agar yang kembar bersebelahan. Lalu lewati elemen jika sama dengan tetangga kirinya dan tetangga itu belum dipakai. Akibatnya, elemen kembar selalu diambil dari kiri ke kanan.

Di program bawah, \`Set\` dipakai di tiap level sebagai cara lain: satu huruf hanya dicoba sekali di posisi yang sama. Hasilnya \`aab\`, \`aba\`, \`baa\`.`,
        en: `For \`aab\`, the method above produces every text twice, because the two a letters are treated as different.

One fix: sort first so equal elements are neighbors. Then skip an element when it equals its left neighbor and that neighbor is not in use. Equal elements are then always taken from left to right.

The program below shows another way, a \`Set\` on each level: each letter is tried only once at the same position. It prints \`aab\`, \`aba\` and \`baa\`.`,
      },
      code: `function go(text: string, rest: string): void {
  if (rest === "") console.log(text);
  const tried = new Set<string>();
  for (let i = 0; i < rest.length; i++) {
    if (tried.has(rest[i])) continue;
    tried.add(rest[i]);
    go(text + rest[i], rest.slice(0, i) + rest.slice(i + 1));
  }
}
go("", "aab");`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Urutan penting berarti permutation. Tandai yang dipakai, dan batalkan tandanya setelah rekursi.

Kalau ada nilai kembar, cegah cabang ganda sejak awal. Itu lebih hemat daripada membentuk semuanya lalu membuang duplikat.

Selalu uji dengan input kecil, karena n! membesar jauh lebih cepat daripada 2^n untuk n yang besar.`,
        en: `If order matters, it is a permutation. Mark what you use and remove the mark after the recursion.

With equal values, stop the duplicate branches from the start. That is cheaper than building everything and then removing repeats.

Always test with small inputs, because n! grows far faster than 2^n for large n.`,
      },
    },
  ],
};
