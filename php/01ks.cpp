#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> w = {1, 3, 4, 5};
    vector<int> p = {1, 4, 5, 7};
    int cap = 7, n = w.size();
    vector<vector<int>> dp(n + 1, vector<int>(cap + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= cap; j++) {
            dp[i][j] = dp[i - 1][j];
            if (w[i - 1] <= j)
                dp[i][j] = max(dp[i][j], p[i - 1] + dp[i - 1][j - w[i - 1]]);
        }
    }

    cout << "Maximum Profit: " << dp[n][cap];
    return 0;
}
