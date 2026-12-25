#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string text = "ABAAABCD";
    string pattern = "ABC";
    int n = text.length(), m = pattern.length();

    vector<int> bad(256, -1);
    for (int i = 0; i < m; i++)
        bad[(unsigned char)pattern[i]] = i;

    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && pattern[j] == text[s + j])
            j--;

        if (j < 0) {
            cout << "Pattern found at index " << s << endl;
            s++;
        } else {
            s += max(1, j - bad[(unsigned char)text[s + j]]);
        }
    }

    return 0;
}
