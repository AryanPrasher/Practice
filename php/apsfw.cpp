#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int INF = 9999;
    vector<vector<int>> d = {
        {0, 5, INF, 10},
        {INF, 0, 3, INF},
        {INF, INF, 0, 1},
        {INF, INF, INF, 0}
    };
    int n = d.size();

    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (d[i][k] != INF && d[k][j] != INF)
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);

    cout << "Shortest Distance Matrix:\n";
    for (auto& row : d) {
        for (int x : row) {
            if (x == INF) cout << "INF ";
            else cout << x << " ";
        }
        cout << endl;
    }

    return 0;
}
