import type { Lesson } from "../types";

export const spaceComplexity2: Lesson = {
  level: "space-complexity-2",
  sections: [
    {
      title: { id: "Panggilan yang menunggu", en: "Calls that wait" },
      body: {
        id: `Bayangkan tumpukan piring. Setiap kali function dipanggil, satu piring ditaruh di atas. Saat function selesai, piring teratas diambil. Piring itu disebut frame.

Frame menyimpan parameter, variabel lokal, dan tempat untuk kembali. Kalau \`outer\` memanggil \`inner\`, frame \`outer\` belum hilang. Ia menunggu di bawah. Jadi frame juga memakai memori, walaupun kamu tidak membuat list apa pun.`,
        en: `Imagine a stack of plates. Every time a function is called, one plate goes on top. When the function finishes, the top plate is taken away. That plate is called a frame.

A frame holds the parameters, the local variables and the place to return to. When \`outer\` calls \`inner\`, the frame of \`outer\` does not disappear. It waits underneath. So frames use memory too, even if you never create a list.`,
      },
    },
    {
      title: { id: "Bersarang atau berurutan", en: "Nested or in sequence" },
      body: {
        id: `Di program ini baris 10 memanggil \`first\`. Frame \`first\` ditaruh, lalu baris 6 memanggil \`second\`. Sekarang ada dua frame function. Setelah \`second\` selesai, framenya dibuang.

Baris 7 memanggil \`second\` lagi. Frame baru dipakai, dan tumpukannya kembali setinggi dua, bukan tiga. Panggilan berurutan memakai ulang tempat yang sama.

Jadi yang dihitung adalah tumpukan tertinggi, bukan banyaknya panggilan. Loop yang memanggil function \`n\` kali secara bergantian tetap memakai memori frame yang konstan.`,
        en: `In this program line 10 calls \`first\`. The frame of \`first\` goes on the stack, then line 6 calls \`second\`. Now there are two function frames. After \`second\` finishes, its frame is removed.

Line 7 calls \`second\` again. A new frame is used, and the stack is two high again, not three. Calls in sequence reuse the same space.

So what counts is the highest stack, not the number of calls. A loop that calls a function \`n\` times, one after another, still uses constant frame memory.`,
      },
      code: `function second(): void {
  console.log("second");
}

function first(): void {
  second();
  second();
}

first();`,
    },
    {
      title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
      body: {
        id: `Function boleh memanggil dirinya sendiri. Ini disebut rekursi, dan kamu akan mempelajarinya lebih dalam nanti. Sekarang cukup lihat tumpukannya.

\`dive(3)\` memanggil \`dive(2)\`, lalu \`dive(1)\`, lalu \`dive(0)\`. Saat \`dive(0)\` berjalan, tiga panggilan lain masih menunggu, jadi ada 4 frame. Kondisi di baris 2 menghentikan rantai itu.

Setelah \`dive(0)\` selesai, yang lain melanjutkan baris 4 satu per satu. Karena itu outputnya 1, 2, 3. Untuk input \`n\` ada \`n + 1\` frame, sehingga memorinya linear. Kedalaman yang terlalu besar bisa membuat program gagal dengan stack overflow.`,
        en: `A function may call itself. This is called recursion, and you will study it in depth later. For now just watch the stack.

\`dive(3)\` calls \`dive(2)\`, then \`dive(1)\`, then \`dive(0)\`. While \`dive(0)\` runs, three other calls are still waiting, so there are 4 frames. The condition on line 2 stops the chain.

After \`dive(0)\` finishes, the others continue on line 4 one by one. That is why the output is 1, 2, 3. For input \`n\` there are \`n + 1\` frames, so the memory is linear. A depth that is too large can make a program fail with a stack overflow.`,
      },
      code: `function dive(n: number): void {
  if (n > 0) {
    dive(n - 1);
    console.log(n);
  }
}
dive(3);`,
    },
    {
      title: { id: "Menukar memori dengan waktu", en: "Trading memory for time" },
      body: {
        id: `Kadang memori tambahan menghemat pekerjaan. Misalnya kamu sering butuh jumlah 1 sampai \`k\`. Tanpa catatan, setiap pertanyaan dihitung ulang dengan loop sepanjang \`k\`.

Dengan tabel \`totals\`, kamu menghitung sekali: setiap elemen adalah elemen sebelumnya ditambah satu angka. Sesudahnya, jawaban tinggal dibaca. Program ini membaca \`totals[4]\` dan mencetak 10.

Harganya memori linear. Pertukaran ini layak kalau pertanyaannya banyak. Kalau kamu hanya bertanya sekali, satu variabel \`sum\` lebih hemat.`,
        en: `Sometimes extra memory saves work. Say you often need the sum from 1 to \`k\`. Without notes, every question is computed again with a loop of length \`k\`.

With the table \`totals\`, you compute once: every element is the one before plus one number. After that you just read the answer. This program reads \`totals[4]\` and prints 10.

The price is linear memory. The trade is worth it when there are many questions. If you ask only once, a single variable \`sum\` is cheaper.`,
      },
      code: `const totals = [0];
for (let i = 1; i <= 5; i++) {
  totals.push(totals[i - 1] + i);
}
console.log(totals[4]);
console.log(totals[5]);`,
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Untuk menghitung memori, tanyakan dua hal. Data apa yang tetap hidup, dan berapa frame yang menunggu bersamaan.

Jangan menghitung panggilan berurutan sebagai tumpukan. Jangan lupa bahwa rekursi memakai memori walaupun tidak ada list. Sebelum menyimpan hasil, pastikan hasil itu memang akan dipakai lagi.`,
        en: `To work out memory, ask two things. Which data stays alive, and how many frames wait at the same time.

Do not count calls in sequence as a stack. Remember that recursion uses memory even without a list. Before you save results, make sure they will really be used again.`,
      },
    },
  ],
};
