// Real C for the scenes that show code. It draws the clovers of the clips.
export const snippet = `#include <math.h>

static float heart(Vec p) {
    p.x = fabsf(p.x);
    if (p.x + p.y > 1.0f)
        return length(sub(p, (Vec){0.25f, 0.75f})) - 0.3535534f;
    float top = length(sub(p, (Vec){0.0f, 1.0f}));
    float along = 0.5f * fmaxf(p.x + p.y, 0.0f);
    float side = length(sub(p, (Vec){along, along}));
    return copysignf(fminf(top, side), p.x - p.y);
}

static float clover(Vec p, int leaves, float turn) {
    float part = 2 * PI / leaves;
    float angle = atan2f(p.x, p.y) - turn;
    Vec leaf = rotate(p, -(roundf(angle / part) * part + turn));
    leaf.y -= 0.07f;
    if (leaves == 3) leaf.x *= 0.86f;
    return heart(leaf);
}

int main(void) {
    printf("Hello, Clover!\\n");
    return 0;
}`;
export const flat = snippet.replace(/\s+/g, " ") + " ";
