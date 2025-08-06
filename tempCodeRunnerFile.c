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
    printf("Enter the number of test cases: ");
    scanf("%d", &t);

    while (t--) {
        int n;
        printf("\nEnter the number of elements in the array: ");
        scanf("%d", &n);

        int arr[n];
        printf("Enter %d elements separated by spaces: ", n);
        for (int i = 0; i < n; i++) {
            scanf("%d", &arr[i]);
        }

        int key;
        printf("Enter the key to search: ");
        scanf("%d", &key);

        int comparison = 0;
        int index = linearsearch(arr, n, key, &comparison);
        if (index != -1) {
            printf("Element %d found at index %d.\n", key, index);
        } else {
            printf("Element %d not found in the array. Number of comparisons: %d\n", key, comparison);
        }
    }
    return 0;
}
