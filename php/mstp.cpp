#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int INF = 9999;
    vector<vector<int>> graph = {
        {0, 2, 0, 6, 0},
        {2, 0, 3, 8, 5},
        {0, 3, 0, 0, 7},
        {6, 8, 0, 0, 9},
        {0, 5, 7, 9, 0}
    };

    int n = graph.size(), cost = 0;
    vector<bool> visited(n, false);
    visited[0] = true;

    cout << "Edges in MST:\n";
    for (int edges = 0; edges < n - 1; edges++) {
        int minWeight = INF, x = -1, y = -1;

        for (int i = 0; i < n; i++) {
            if (!visited[i]) continue;
            for (int j = 0; j < n; j++) {
                if (!visited[j] && graph[i][j] && graph[i][j] < minWeight) {
                    minWeight = graph[i][j];
                    x = i;
                    y = j;
                }
            }
        }

        if (x == -1) break;

        cout << x << " - " << y << " : " << minWeight << endl;
        visited[y] = true;
        cost += minWeight;
    }

    cout << "Minimum cost: " << cost;
    return 0;
}
