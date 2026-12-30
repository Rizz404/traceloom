import type { Lesson } from "../types";

export const timeComplexity1: Lesson = {
  level: "time-complexity-1",
  sections: [
    {
      title: { id: "Apa yang dihitung", en: "What we count" },
      body: {
        id: `Bayangkan kamu membagikan selebaran. Makin banyak tamu, makin banyak pekerjaanmu. Kita ingin tahu seberapa cepat pekerjaan bertambah saat input membesar.

Ukuran input biasanya disebut \`n\`. Di level ini kita memilih satu satuan hitung saja: pemanggilan console.log. Assignment, perbandingan, dan \`i++\` tidak dihitung.

Hitungan ini adalah alat bantu belajar, bukan waktu jalan yang sebenarnya.

Di program ini, baris 2 mencetak sekali. Baris 4 mencetak sekali per putaran. Baris 5 bekerja, tetapi tidak dihitung. Untuk \`n\` = 3, jumlahnya 1 + 3 = 4. Rumusnya \`n\` + 1.`,
        en: `Imagine you hand out flyers. More guests mean more work. We want to know how fast the work grows when the input gets bigger.

The input size is usually called \`n\`. At this level we pick just one unit to count: calls to console.log. Assignments, comparisons and \`i++\` are not counted.

This count is a tool for learning, not the real running time.

In this program, line 2 prints once. Line 4 prints once per turn. Line 5 does work, but it is not counted. For \`n\` = 3, the count is 1 + 3 = 4. The formula is \`n\` + 1.`,
      },
      code: `function greet(n: number): void {
  console.log("start");
  for (let i = 0; i < n; i++) {
    console.log("hello");
    const double = i * 2;
  }
}
greet(3);`,
    },
    {
      title: { id: "Hitung per baris, lalu jumlahkan", en: "Count each line, then add" },
      body: {
        id: `Ambil satu baris log, tanyakan berapa kali baris itu berjalan, tulis jawabannya, lalu pindah ke baris berikutnya. Baru di akhir jumlahkan.

Baris 2 berjalan 1 kali. Baris 4, 5, dan 6 masing-masing berjalan \`n\` kali. Baris 8 berjalan 1 kali, begitu juga baris 9.

Totalnya 1 + \`n\` + \`n\` + \`n\` + 1 + 1 = 3\`n\` + 3. Angka 3 di belakang adalah konstanta: log di luar loop, yang jumlahnya tidak bergantung pada \`n\`.

Periksa rumusmu dengan mengisi \`n\` yang konkret. Untuk \`n\` = 4, rumusnya memberi 3 × 4 + 3 = 15. Hitung manual: 1 judul, 12 log dari loop, 2 log penutup. Hasilnya juga 15.`,
        en: `Take one log line, ask how many times it runs, write the answer down, then move to the next line. Add them up only at the end.

Line 2 runs once. Lines 4, 5 and 6 each run \`n\` times. Line 8 runs once, and so does line 9.

The total is 1 + \`n\` + \`n\` + \`n\` + 1 + 1 = 3\`n\` + 3. The 3 at the end is a constant: logs outside the loop, whose number does not depend on \`n\`.

Check your formula by filling in a concrete \`n\`. For \`n\` = 4 the formula gives 3 × 4 + 3 = 15. Count by hand: 1 title, 12 logs from the loop, 2 closing logs. That is also 15.`,
      },
      code: `function report(n: number): void {
  console.log("title");
  for (let i = 0; i < n; i++) {
    console.log("name", i);
    console.log("price", i);
    console.log("stock", i);
  }
  console.log("line");
  console.log("end");
}
report(4);`,
    },
    {
      title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
      body: {
        id: `Untuk loop bersarang, tanyakan dua hal: berapa putaran loop luar, dan berapa putaran loop dalam setiap kali ia dimulai. Lalu kalikan.

Di program ini loop luar berjalan \`n\` kali dan loop dalam juga \`n\` kali. Baris 4 berjalan \`n\` × \`n\` = n² kali. Untuk \`n\` = 3 hasilnya 9: tiga baris, masing-masing tiga sel.

Tetapi loop bersarang tidak selalu kuadratik. Kalau kondisi di baris 3 diganti menjadi \`col < 2\`, loop dalam selalu berjalan 2 kali. Jumlahnya menjadi 2\`n\`, yaitu linear. Jadi lihat batas setiap loop, jangan hanya menghitung banyaknya loop. Dua loop yang berurutan juga dijumlahkan, bukan dikalikan.`,
        en: `For nested loops, ask two things: how many turns the outer loop takes, and how many turns the inner loop takes each time it starts. Then multiply.

In this program the outer loop runs \`n\` times and the inner loop also runs \`n\` times. Line 4 runs \`n\` × \`n\` = n² times. For \`n\` = 3 that is 9: three rows with three cells each.

But nested loops are not always quadratic. If the condition on line 3 becomes \`col < 2\`, the inner loop always runs 2 times. The count becomes 2\`n\`, which is linear. So look at the limit of every loop, not just the number of loops. Loops in sequence are also added, not multiplied.`,
      },
      code: `function grid(n: number): void {
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      console.log(row, col);
    }
  }
}
grid(3);`,
    },
    {
      title: { id: "Jumlah tepat dan pola pertumbuhan", en: "Exact count and growth pattern" },
      body: {
        id: `Jumlah tepat menjawab "berapa kali", misalnya 3\`n\` + 3. Pola pertumbuhan menjawab "bagaimana jumlah itu bertambah saat \`n\` membesar".

Konstan: jumlahnya tetap, misalnya selalu 3, berapa pun \`n\`. Linear: jumlahnya naik sebanding dengan \`n\`, misalnya \`n\` + 1 atau 3\`n\` + 3. Kalau \`n\` menjadi dua kali lipat, jumlahnya kira-kira dua kali lipat. Kuadratik: ada suku n², misalnya n² + 5. Kalau \`n\` menjadi dua kali lipat, jumlahnya kira-kira empat kali lipat untuk \`n\` besar.

Bandingkan 3\`n\` dengan n². Untuk \`n\` = 2, hasilnya 6 dan 4. Untuk \`n\` = 3, keduanya 9. Untuk \`n\` = 10, hasilnya 30 dan 100. Untuk \`n\` = 100, hasilnya 300 dan 10000. Pada input kecil 3\`n\` bisa lebih besar, tetapi n² akhirnya jauh melampauinya.`,
        en: `The exact count answers "how many times", for example 3\`n\` + 3. The growth pattern answers "how does that count increase as \`n\` gets bigger".

Constant: the count stays the same, for example always 3, whatever \`n\` is. Linear: the count rises in proportion to \`n\`, for example \`n\` + 1 or 3\`n\` + 3. When \`n\` doubles, the count roughly doubles. Quadratic: there is an n² term, for example n² + 5. When \`n\` doubles, the count becomes roughly four times larger for large \`n\`.

Compare 3\`n\` with n². For \`n\` = 2 they give 6 and 4. For \`n\` = 3 both give 9. For \`n\` = 10 they give 30 and 100. For \`n\` = 100 they give 300 and 10000. On small inputs 3\`n\` can be larger, but n² eventually passes it by a wide margin.`,
      },
    },
    {
      title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
      body: {
        id: `Kesalahan yang sering terjadi: menghitung satu putaran sebagai satu log padahal isinya beberapa log, ikut mengalikan log yang berada di luar loop, menganggap setiap loop bersarang pasti n², dan menganggap setiap angka \`n\` di dalam console.log menambah jumlah panggilan.

Checklist. Pertama, tandai semua baris console.log. Kedua, hitung berapa kali setiap baris berjalan. Ketiga, jumlahkan. Keempat, uji rumus dengan \`n\` kecil seperti 0, 1, atau 3. Kelima, tentukan polanya: konstan, linear, atau kuadratik.`,
        en: `Common mistakes: counting one turn as one log when the body has several logs, multiplying a log that is outside the loop, assuming every nested loop is n², and assuming that an \`n\` printed by console.log adds more calls.

Checklist. First, mark every console.log line. Second, count how many times each line runs. Third, add them. Fourth, test the formula with a small \`n\` such as 0, 1 or 3. Fifth, name the pattern: constant, linear or quadratic.`,
      },
    },
  ],
};
