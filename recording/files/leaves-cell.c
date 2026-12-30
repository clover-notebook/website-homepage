for (int k = first; k < first + 6; k++)
    printf("k = %d has %d leaves\n", k, k % 2 ? k : 2 * k);
