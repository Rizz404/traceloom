/** What gets sorted, reached by position like in Go. */
export interface Sortable {
  less(i: number, j: number): boolean;
  swap(i: number, j: number): void;
}

const bitLength = (n: number) => (n ? 32 - Math.clz32(n) : 0);

// These follow the Go library step by step, so that equal elements end up in the same order and a
// comparison function that prints does so equally often.

function insertion(data: Sortable, a: number, b: number): void {
  for (let i = a + 1; i < b; i++) for (let j = i; j > a && data.less(j, j - 1); j--) data.swap(j, j - 1);
}

function siftDown(data: Sortable, low: number, high: number, first: number): void {
  let root = low;
  for (;;) {
    let child = 2 * root + 1;
    if (child >= high) return;
    if (child + 1 < high && data.less(first + child, first + child + 1)) child++;
    if (!data.less(first + root, first + child)) return;
    data.swap(first + root, first + child);
    root = child;
  }
}

function heapSort(data: Sortable, a: number, b: number): void {
  const high = b - a;
  for (let i = Math.trunc((high - 1) / 2); i >= 0; i--) siftDown(data, i, high, a);
  for (let i = high - 1; i >= 0; i--) {
    data.swap(a, a + i);
    siftDown(data, 0, i, a);
  }
}

function partition(data: Sortable, a: number, b: number, pivot: number): [middle: number, done: boolean] {
  data.swap(a, pivot);
  let i = a + 1;
  let j = b - 1;
  const move = () => {
    while (i <= j && data.less(i, a)) i++;
    while (i <= j && !data.less(j, a)) j--;
  };
  move();
  const done = i > j;
  while (i <= j) {
    data.swap(i++, j--);
    move();
  }
  data.swap(j, a);
  return [j, done];
}

function partitionEqual(data: Sortable, a: number, b: number, pivot: number): number {
  data.swap(a, pivot);
  let i = a + 1;
  let j = b - 1;
  for (;;) {
    while (i <= j && !data.less(a, i)) i++;
    while (i <= j && data.less(a, j)) j--;
    if (i > j) return i;
    data.swap(i++, j--);
  }
}

function partialInsertion(data: Sortable, a: number, b: number): boolean {
  let i = a + 1;
  for (let step = 0; step < 5; step++) {
    while (i < b && !data.less(i, i - 1)) i++;
    if (i === b) return true;
    if (b - a < 50) return false;
    data.swap(i, i - 1);
    if (i - a >= 2) for (let j = i - 1; j >= 1 && data.less(j, j - 1); j--) data.swap(j, j - 1);
    if (b - i >= 2) for (let j = i + 1; j < b && data.less(j, j - 1); j++) data.swap(j, j - 1);
  }
  return false;
}

function breakPatterns(data: Sortable, a: number, b: number): void {
  const length = b - a;
  if (length < 8) return;
  let random = BigInt(length);
  const mask = (1n << BigInt(bitLength(length))) - 1n;
  const middle = a + Math.trunc(length / 4) * 2;
  for (let i = middle - 1; i <= middle + 1; i++) {
    random ^= BigInt.asUintN(64, random << 13n);
    random ^= random >> 7n;
    random ^= BigInt.asUintN(64, random << 17n);
    const other = Number(random & mask);
    data.swap(i, a + (other >= length ? other - length : other));
  }
}

function choosePivot(data: Sortable, a: number, b: number): [pivot: number, hint: "up" | "down" | null] {
  const length = b - a;
  let swaps = 0;
  const median = (x: number, y: number, z: number) => {
    const order = (p: number, q: number) => {
      if (!data.less(q, p)) return [p, q];
      swaps++;
      return [q, p];
    };
    [x, y] = order(x, y);
    [y, z] = order(y, z);
    [x, y] = order(x, y);
    return y;
  };
  const quarter = Math.trunc(length / 4);
  let [i, j, k] = [a + quarter, a + quarter * 2, a + quarter * 3];
  if (length >= 8) {
    if (length >= 50) [i, j, k] = [median(i - 1, i, i + 1), median(j - 1, j, j + 1), median(k - 1, k, k + 1)];
    j = median(i, j, k);
  }
  return [j, swaps === 0 ? "up" : swaps === 12 ? "down" : null];
}

function quick(data: Sortable, a: number, b: number, limit: number): void {
  let balanced = true;
  let partitioned = true;
  for (;;) {
    const length = b - a;
    if (length <= 12) return insertion(data, a, b);
    if (!limit) return heapSort(data, a, b);
    if (!balanced) {
      breakPatterns(data, a, b);
      limit--;
    }
    let [pivot, hint] = choosePivot(data, a, b);
    if (hint === "down") {
      for (let i = a, j = b - 1; i < j; i++, j--) data.swap(i, j);
      pivot = b - 1 - (pivot - a);
      hint = "up";
    }
    if (balanced && partitioned && hint === "up" && partialInsertion(data, a, b)) return;
    if (a > 0 && !data.less(a - 1, pivot)) {
      a = partitionEqual(data, a, b, pivot);
      continue;
    }
    const [middle, done] = partition(data, a, b, pivot);
    partitioned = done;
    const [left, right] = [middle - a, b - middle];
    balanced = Math.min(left, right) >= Math.trunc(length / 8);
    if (left < right) {
      quick(data, a, middle, limit);
      a = middle + 1;
    } else {
      quick(data, middle + 1, b, limit);
      b = middle;
    }
  }
}

export const sort = (data: Sortable, length: number): void => quick(data, 0, length, bitLength(length));

function rotate(data: Sortable, a: number, m: number, b: number): void {
  const swapRange = (x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) data.swap(x + i, y + i);
  };
  let i = m - a;
  let j = b - m;
  while (i !== j)
    if (i > j) {
      swapRange(m - i, m, j);
      i -= j;
    } else {
      swapRange(m - i, m + j - i, i);
      j -= i;
    }
  swapRange(m - i, m, i);
}

/** The first position from `low` on where `test` no longer holds. */
function search(low: number, high: number, test: (at: number) => boolean): number {
  while (low < high) {
    const middle = (low + high) >> 1;
    if (test(middle)) low = middle + 1;
    else high = middle;
  }
  return low;
}

function merge(data: Sortable, a: number, m: number, b: number): void {
  if (m - a === 1) {
    const end = search(m, b, (h) => data.less(h, a));
    for (let k = a; k < end - 1; k++) data.swap(k, k + 1);
    return;
  }
  if (b - m === 1) {
    const end = search(a, m, (h) => !data.less(m, h));
    for (let k = m; k > end; k--) data.swap(k, k - 1);
    return;
  }
  const middle = (a + b) >> 1;
  const n = middle + m;
  const start = search(m > middle ? n - b : a, m > middle ? middle : m, (c) => !data.less(n - 1 - c, c));
  const end = n - start;
  if (start < m && m < end) rotate(data, start, m, end);
  if (a < start && start < middle) merge(data, a, start, middle);
  if (middle < end && end < b) merge(data, middle, end, b);
}

export function stableSort(data: Sortable, length: number): void {
  let size = 20;
  for (let a = 0; a < length; a += size) insertion(data, a, Math.min(a + size, length));
  for (; size < length; size *= 2)
    for (let a = 0; a + size < length; a += 2 * size) merge(data, a, a + size, Math.min(a + 2 * size, length));
}
