#include <iostream>
#include <vector>
using namespace std;

bool safe(vector<int>& q, int row, int col) {
    for (int i = 0; i < row; i++)
        if (q[i] == col || abs(q[i] - col) == abs(i - row))
            return false;
    return true;
}

bool solve(vector<int>& q, int row) {
    if (row == 8) return true;

    for (int col = 0; col < 8; col++) {
        if (safe(q, row, col)) {
            q[row] = col;
            if (solve(q, row + 1)) return true;
            q[row] = -1;
        }
    }

    return false;
}

int main() {
    vector<int> q(8, -1);

    if (solve(q, 0)) {
        for (int i = 0; i < 8; i++) {
            for (int j = 0; j < 8; j++)
                cout << (q[i] == j ? "Q " : ". ");
            cout << endl;
        }
    }

    return 0;
}
