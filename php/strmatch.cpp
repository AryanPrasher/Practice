#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "AABAACAADAABAABA";
    string pattern = "AABA";
    int n = text.length(), m = pattern.length();

    for (int i = 0; i <= n - m; i++) {
        int j = 0;
        while (j < m && text[i + j] == pattern[j])
            j++;

        if (j == m)
            cout << "Pattern found at index " << i << endl;
    }

    return 0;
}
