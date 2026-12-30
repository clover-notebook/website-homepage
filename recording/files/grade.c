#include <stdio.h>

static const char *leaves(int count) {
    if (count == 4) return "lucky";
    if (count == 3) return "common";
    if (count > 4) return "very rare";
    return "not a clover";
}

int main(void) {
    int found[] = {3, 3, 4, 3};
    for (int i = 0; i < 4; i++)
        printf("%d leaves: %s\n", found[i], leaves(found[i]));
    return 0;
}
