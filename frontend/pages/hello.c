#include <stdio.h>

int linearsearch(int arr[], int n, int key, int *comparison) {
    for (int i = 0; i < n; i++) {
        (*comparison)++;
        if (arr[i] == key) {
            return i;
        }
    }
    return -1;
}

int main() {
    int t;
    scanf("%d", &t);
    while (t--) {
        int n;
        scanf("%d", &n);
        int arr[n];
        for (int i = 0; i < n; i++) {
            scanf("%d", &arr[i]);
        }
        int key;
        scanf("%d", &key);
        int comparison = 0;
        int index = linearsearch(arr, n, key, &comparison);
        if (index != -1) {
            printf("Present %d\n", index);
        } else {
            printf("Not present %d\n", comparison);
        }
    }
    return 0;
}
