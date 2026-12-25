#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> a = {
        {1, 1, 0},
        {0, 1, 1},
        {0, 0, 1}
    };
    int n = a.size();

    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                a[i][j] = a[i][j] || (a[i][k] && a[k][j]);

    cout << "Transitive Closure:\n";
    for (auto& row : a) {
        for (int x : row)
            cout << x << " ";
        cout << endl;
    }

    return 0;
}
