int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    int a[] = {2, 3, 4};
    for (int i = 0; i < 3; i++)
        a[i] = factorial(a[i]);
    return 0;
}
