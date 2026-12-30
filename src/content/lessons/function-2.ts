import type { Lesson } from "../types";

export const function2: Lesson = {
  level: "function-2",
  sections: [
    {
      title: { id: "Fotokopi, bukan dokumen asli", en: "A photocopy, not the original" },
      body: {
        id: "Bayangkan kamu memberi temanmu fotokopi sebuah catatan. Ia boleh mencoret fotokopi itu sesukanya. Catatan aslimu tetap bersih.\n\nBegitu juga saat kamu mengirim angka, string, atau boolean ke function. Parameter menerima salinan nilainya. Mengubah parameter tidak mengubah variabel milik pemanggil.\n\nDi program ini, baris 6 mengirim nilai `price`, yaitu 100. Baris 2 mengubah salinannya menjadi 90. Baris 7 mencetak 90, sedangkan baris 8 tetap mencetak 100.",
        en: "Imagine you give a friend a photocopy of a note. They can scribble on the copy as much as they like. Your original note stays clean.\n\nThe same happens when you pass a number, a string or a boolean to a function. The parameter receives a copy of the value. Changing the parameter does not change the caller's variable.\n\nIn this program, line 6 passes the value of `price`, which is 100. Line 2 changes the copy to 90. Line 7 prints 90, while line 8 still prints 100.",
      },
      code: `function discount(value: number): number {
  value = value - 10;
  return value;
}
let price = 100;
const sale = discount(price);
console.log(sale);
console.log(price);`,
    },
    {
      title: { id: "Scope dan shadowing", en: "Scope and shadowing" },
      body: {
        id: "Parameter dan variabel yang dibuat di dalam function hanya hidup di scope function itu. Setiap pemanggilan membuat yang baru, lalu membuangnya saat function selesai.\n\nSaat function mencari sebuah nama, ia melihat ke dalam dirinya dulu. Kalau tidak ada, barulah ia melihat ke luar. Jika parameter punya nama sama dengan variabel luar, parameter menutupi variabel luar itu. Ini disebut shadowing.\n\nSelama tertutup, variabel luar tidak bisa disentuh lewat nama tersebut.",
        en: "Parameters and variables created inside a function live only in the scope of that function. Every call creates new ones and drops them when the function ends.\n\nWhen a function looks up a name, it looks inside itself first. Only if the name is not there does it look outside. If a parameter has the same name as an outer variable, the parameter hides the outer one. This is called shadowing.\n\nWhile it is hidden, you cannot reach the outer variable through that name.",
      },
    },
    {
      title: { id: "Contoh trace: mengubah variabel luar", en: "Worked trace: changing an outer variable" },
      body: {
        id: "Di program ini, `save` tidak punya variabel atau parameter bernama `total`. Jadi `total` di baris 3 adalah variabel luar dari baris 1.\n\nBaris 6 memanggil `save(5)`. Baris 3 mengubah `total` dari 0 menjadi 5, lalu baris 4 mengembalikan 5. Nilai itu disimpan di `first`.\n\nBaris 7 memanggil `save(10)`. `total` masih 5 dari pemanggilan sebelumnya, jadi sekarang menjadi 15. Baris 8 mencetak `5 15 15`. `first` tetap 5 karena ia menyimpan nilai return saat itu, bukan terhubung ke `total`.",
        en: "In this program, `save` has no variable or parameter named `total`. So `total` on line 3 is the outer variable from line 1.\n\nLine 6 calls `save(5)`. Line 3 changes `total` from 0 to 5, then line 4 returns 5. That value is stored in `first`.\n\nLine 7 calls `save(10)`. `total` is still 5 from the call before, so it becomes 15 now. Line 8 prints `5 15 15`. `first` stays 5 because it stores the value returned at that time and has no link to `total`.",
      },
      code: `let total = 0;
function save(amount: number): number {
  total += amount;
  return total;
}
const first = save(5);
const second = save(10);
console.log(first, second, total);`,
    },
    {
      title: { id: "Sekilas tentang array dan object", en: "A quick look at arrays and objects" },
      body: {
        id: "Array dan object adalah wadah berisi banyak nilai. Variabelnya menyimpan referensi, semacam alamat ke wadah itu. Saat dikirim ke function, yang disalin adalah alamatnya, bukan isinya.\n\nAkibatnya, mengubah isi wadah lewat parameter terlihat juga di luar. Baris 2 menambah nilai ke array yang sama dengan `nums`.\n\nTetapi mengisi ulang parameter, seperti baris 3, hanya mengganti alamat yang dipegang parameter. `nums` tetap menunjuk wadah lama, sehingga outputnya `1,2`.",
        en: "Arrays and objects are containers that hold many values. The variable stores a reference, a kind of address of the container. When you pass it to a function, the address is copied, not the contents.\n\nSo changing the contents through the parameter is visible outside too. Line 2 adds a value to the same array that `nums` uses.\n\nReassigning the parameter, as on line 3, only replaces the address that the parameter holds. `nums` still points to the old container, so the output is `1,2`.",
      },
      code: `function edit(list: number[]) {
  list.push(2);
  list = [100];
}
const nums = [1];
edit(nums);
console.log(nums.join(","));`,
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan pertama: mengira mengubah parameter angka akan mengubah variabel luar. Kedua: lupa bahwa perubahan pada variabel luar tetap ada untuk pemanggilan berikutnya.\n\nKetiga: tertukar antara nilai return dan variabel luar. Nilai return yang sudah disimpan tidak ikut berubah nanti.\n\nSaat membaca function, tanyakan untuk setiap nama: ini parameter, variabel lokal, atau variabel luar? Jawabannya menentukan apa yang berubah. Jika bisa, kirim data lewat parameter dan ambil hasilnya lewat `return`, supaya function mudah ditebak.",
        en: "First mistake: thinking that changing a number parameter changes the outer variable. Second: forgetting that a change to an outer variable is still there for the next call.\n\nThird: mixing up the return value and the outer variable. A return value you already stored does not change later.\n\nWhen you read a function, ask about each name: is it a parameter, a local variable or an outer variable? The answer decides what changes. When you can, pass data in through parameters and get the result out with `return`, so the function is easy to predict.",
      },
    },
  ],
};
