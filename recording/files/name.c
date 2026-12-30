#include <stdio.h>

int main(void) {
    char name[40];

    printf("Your name: ");
    if (scanf("%39s", name) != 1) return 1;

    printf("Hello, %s!\n", name);
    for (int leaf = 1; leaf <= 4; leaf++)
        printf("Leaf %d is for luck.\n", leaf);

    return 0;
}
