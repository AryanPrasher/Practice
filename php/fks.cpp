#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> weight = {10, 20, 30};
    vector<int> profit = {60, 100, 120};
    int capacity = 50;
    double total = 0;

    vector<pair<double, int>> items;
    for (int i = 0; i < weight.size(); i++)
        items.push_back({(double)profit[i] / weight[i], i});

    sort(items.rbegin(), items.rend());

    for (auto& item : items) {
        int i = item.second;
        if (capacity >= weight[i]) {
            total += profit[i];
            capacity -= weight[i];
        } else {
            total += item.first * capacity;
            break;
        }
    }

    cout << "Maximum Profit: " << total;
    return 0;
}
