#include "../include/scene.h"

#define PI 3.14159265f

static const int greens[] = {0x1c5a49, 0x226b55, 0x1a5044, 0x2a7a5f};
static const int ground = 0x10362f, mint = 0x0ae2a2;

/// Distance to a heart that stands on its tip. Negative inside.
static float heart(Vec p) {
    p.x = fabsf(p.x);
    if (p.x + p.y > 1.0f)
        return length(sub(p, (Vec){0.25f, 0.75f})) - 0.3535534f;
    float top = length(sub(p, (Vec){0.0f, 1.0f}));
    float along = 0.5f * fmaxf(p.x + p.y, 0.0f);
    float side = length(sub(p, (Vec){along, along}));
    return copysignf(fminf(top, side), p.x - p.y);
}

/// Hearts around a center. Only the one closest to the point is computed.
static float clover(Vec p, int leaves, float turn) {
    float part = 2 * PI / leaves;
    float angle = atan2f(p.x, p.y) - turn;
    Vec leaf = rotate(p, -(roundf(angle / part) * part + turn));
    leaf.y -= 0.07f;
    if (leaves == 3) leaf.x *= 0.86f;
    return heart(leaf);
}

/// A number from 0 to 1 that looks random, but is always the same.
static float chance(float column, float row) {
    float wave = sinf(column * 127.1f + row * 311.7f) * 43758.547f;
    return wave - floorf(wave);
}

Color scene_color(Vec p) {
    const float spacing = 0.40f, size = 0.40f;
    Vec cell = {p.x / spacing, p.y / spacing};
    float row = roundf(cell.y);
    if (fmodf(row, 2.0f) != 0.0f) cell.x += 0.5f;
    float column = roundf(cell.x);
    Vec q = {(cell.x - column) / size, (cell.y - row) / size};

    // Everyone has three leaves, except one.
    if (column == 1.0f && row == 0.0f)
        return rgb(clover(q, 4, PI / 4 + 0.15f) < 0.0f ? mint : ground);
    float luck = chance(column + 7, row + 3);
    if (clover(q, 3, luck * 2 * PI) > 0.0f) return rgb(ground);
    return rgb(greens[(int)(luck * 3.99f)]);
}
