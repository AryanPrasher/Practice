#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int find(vector<int>& p, int x) {
    if (p[x] != x) p[x] = find(p, p[x]);
    return p[x];
}

int main() {
    int n = 4, cost = 0;
    vector<vector<int>> edges = {
        {0, 1, 10},
        {0, 2, 6},
        {0, 3, 5},
        {1, 3, 15},
        {2, 3, 4}
    };

    sort(edges.begin(), edges.end(), [](vector<int>& a, vector<int>& b) {
        return a[2] < b[2];
    });

    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;

    cout << "MST Edges:\n";
    for (auto& e : edges) {
        int u = find(parent, e[0]);
        int v = find(parent, e[1]);
        if (u != v) {
            cout << e[0] << " - " << e[1] << " : " << e[2] << endl;
            parent[u] = v;
            cost += e[2];
        }
    }

    cout << "Minimum Cost: " << cost;
    return 0;
}
