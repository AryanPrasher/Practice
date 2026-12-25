# DAA / DSA Practical Guide (C++)

Compact revision sheet for all 15 practical programs. Click any filename to open the full formatted code.

## Universal Skeleton

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 1. Sample input
    // 2. Core algorithm
    // 3. Print output
    return 0;
}
```

Extra headers:
- `<string>` — `bms.cpp`, `kmp.cpp`, `perm.cpp`, `strmatch.cpp`
- `<algorithm>` — `bms.cpp` (`max`), `fks.cpp` (`sort`), `mstk.cpp` (`sort`)

---

## Quick Index

| # | Pattern | File | Algorithm | One-Line Trick |
|---|---|---|---|---|
| 1 | Divide & Search/Sort | [`bs.cpp`](./bs.cpp) | Binary Search | `mid = (low + high) / 2`, shrink left or right |
| 2 | Divide & Search/Sort | [`ms.cpp`](./ms.cpp) | Merge Sort | Split at `mid`, merge 2 halves into `temp` |
| 3 | Divide & Search/Sort | [`qs.cpp`](./qs.cpp) | Quick Sort | Pivot at `high`, swap `< pivot` left, place pivot at `i + 1` |
| 4 | Graph Matrices | [`apsfw.cpp`](./apsfw.cpp) | Floyd-Warshall | `k` outer: `min(d[i][j], d[i][k] + d[k][j])` |
| 5 | Graph Matrices | [`apswar.cpp`](./apswar.cpp) | Warshall Closure | `k` outer: `a[i][j] \|\| (a[i][k] && a[k][j])` |
| 6 | Greedy | [`fks.cpp`](./fks.cpp) | Fractional Knapsack | Sort `{profit/weight, i}` descending, take full or fraction |
| 7 | Greedy | [`mstk.cpp`](./mstk.cpp) | Kruskal's MST | Sort edges by weight, union-find skips cycles |
| 8 | Greedy | [`mstp.cpp`](./mstp.cpp) | Prim's MST | Repeat `n - 1`: smallest edge visited -> unvisited |
| 9 | Greedy | [`spairdik.cpp`](./spairdik.cpp) | Dijkstra | Repeat `n`: min unvisited `dist[u]`, relax neighbors |
| 10 | DP | [`01ks.cpp`](./01ks.cpp) | 0/1 Knapsack | Copy row above; if fits, `max` with `p + dp[i-1][j-w]` |
| 11 | Backtracking | [`nq.cpp`](./nq.cpp) | 8-Queens | Check col + diagonal, place, recurse, reset `-1` |
| 12 | Backtracking | [`perm.cpp`](./perm.cpp) | Permutations | `swap`, recurse `l + 1`, `swap` back |
| 13 | String Matching | [`strmatch.cpp`](./strmatch.cpp) | Naive Match | Slide `i`, advance `j` while chars match |
| 14 | String Matching | [`bms.cpp`](./bms.cpp) | Boyer-Moore | Bad-char table, compare right-to-left, shift `max(1, j - bad[c])` |
| 15 | String Matching | [`kmp.cpp`](./kmp.cpp) | KMP | Build `lps[]`, scan left-to-right, fallback `j = lps[j - 1]` |

---

## Core Lines to Memorize

### Divide & Search / Sort
- **[`bs.cpp`](./bs.cpp)** — Binary Search
  ```cpp
  while (low <= high) {
      int mid = (low + high) / 2;
      if (arr[mid] == key) return mid;
      if (arr[mid] > key) high = mid - 1;
      else low = mid + 1;
  }
  ```
- **[`ms.cpp`](./ms.cpp)** — Merge Sort
  - Recurse: `if (low >= high) return;` -> sort `[low, mid]`, `[mid + 1, high]` -> `merge`.
  - Merge: two pointers `i = low`, `j = mid + 1` into `temp`, drain leftovers, copy back to `arr[low + k]`.
- **[`qs.cpp`](./qs.cpp)** — Quick Sort
  ```cpp
  int pivot = arr[high], i = low - 1;
  for (int j = low; j < high; j++)
      if (arr[j] < pivot) swap(arr[++i], arr[j]);
  swap(arr[i + 1], arr[high]);
  return i + 1;
  ```

### Graph Matrices (`k` always outer loop)
- **[`apsfw.cpp`](./apsfw.cpp)** — Floyd-Warshall
  ```cpp
  if (d[i][k] != INF && d[k][j] != INF)
      d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
  ```
- **[`apswar.cpp`](./apswar.cpp)** — Warshall's Transitive Closure
  ```cpp
  a[i][j] = a[i][j] || (a[i][k] && a[k][j]);
  ```

### Greedy
- **[`fks.cpp`](./fks.cpp)** — Fractional Knapsack
  - Store `{(double)profit[i] / weight[i], i}` -> `sort(items.rbegin(), items.rend())` -> take full item or `item.first * capacity` and `break`.
- **[`mstk.cpp`](./mstk.cpp)** — Kruskal's MST
  - Sort edges by `e[2]`. Union-Find: `if (p[x] != x) p[x] = find(p, p[x]); return p[x];`. If `u != v`, take edge and set `parent[u] = v`.
- **[`mstp.cpp`](./mstp.cpp)** — Prim's MST
  - `visited[0] = true`. Repeat `n - 1`: find smallest non-zero `graph[i][j]` with `visited[i] && !visited[j]`, mark `visited[y] = true`.
- **[`spairdik.cpp`](./spairdik.cpp)** — Dijkstra
  - `dist[src] = 0`. Repeat `n`: pick unvisited `u` with min `dist[u]`, mark visited, relax `dist[u] + graph[u][v] < dist[v]`.

### Dynamic Programming
- **[`01ks.cpp`](./01ks.cpp)** — 0/1 Knapsack
  ```cpp
  dp[i][j] = dp[i - 1][j];
  if (w[i - 1] <= j)
      dp[i][j] = max(dp[i][j], p[i - 1] + dp[i - 1][j - w[i - 1]]);
  ```

### Backtracking (Try -> Recurse -> Undo)
- **[`nq.cpp`](./nq.cpp)** — 8-Queens
  - Safe check: `q[i] == col || abs(q[i] - col) == abs(i - row)`.
  - Place `q[row] = col`, recurse `row + 1`, undo `q[row] = -1`.
- **[`perm.cpp`](./perm.cpp)** — Permutations
  ```cpp
  for (int i = l; i <= r; i++) {
      swap(s[l], s[i]);
      permute(s, l + 1, r);
      swap(s[l], s[i]);
  }
  ```

### String Matching
- **[`strmatch.cpp`](./strmatch.cpp)** — Naive Match
  - For `i = 0..n-m`: `while (j < m && text[i + j] == pattern[j]) j++;` -> match if `j == m`.
- **[`bms.cpp`](./bms.cpp)** — Boyer-Moore
  - `bad[256] = -1`, record last index of each pattern char. Compare right-to-left (`j = m - 1`).
  - Match (`j < 0`): print `s`, `s++`. Mismatch: `s += max(1, j - bad[(unsigned char)text[s + j]]);`.
- **[`kmp.cpp`](./kmp.cpp)** — KMP
  - Build `lps[m]` (`i = 1, len = 0`): match -> `len++; lps[i++] = len;`, else if `len` -> `len = lps[len - 1]`, else `lps[i++] = 0`.
  - Match (`i = 0, j = 0`): on `j == m` print `i - j` & `j = lps[j - 1]`; on mismatch fall back `j = lps[j - 1]` or `i++`.
