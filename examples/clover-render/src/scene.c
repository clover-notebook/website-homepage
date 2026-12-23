#include "../include/scene.h"

#define PI 3.14159265f

typedef struct {
    Vec center;
    float size, turn;
    int leaves;
    int light, dark; // The two halves of a leaf.
} Clover;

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

/// Paints a clover over a color: a stem, and hearts around the center.
static Color paint_clover(Color color, const Clover *clover, Vec p) {
    Vec q = sub(p, clover->center);
    q.x /= clover->size;
    q.y /= clover->size;

    float bend = 0.10f * q.y * q.y;
    if (q.y < 0.0f && fabsf(q.x - bend) < 0.045f) color = rgb(clover->dark);

    float part = 2 * PI / clover->leaves;
    float angle = atan2f(q.x, q.y) - clover->turn;
    Vec leaf = rotate(q, -(roundf(angle / part) * part + clover->turn));
    leaf.y -= 0.07f;
    if (clover->leaves == 3) leaf.x *= 0.86f;
    if (heart(leaf) < 0.0f)
        color = rgb(leaf.x < 0.0f ? clover->light : clover->dark);
    return color;
}

/// How high a hill is at x.
static float hill(float x, float base, float height, float start) {
    return base + height * (sinf(1.7f * x + start) + 0.35f * sinf(3.9f * x + 2 * start));
}

static const Clover meadow[] = {
    {{-1.22f, -0.52f}, 0.20f, 0.30f, 3, 0x0b7a5c, 0x096650},
    {{1.20f, -0.46f}, 0.23f, -0.20f, 3, 0x0b7a5c, 0x096650},
    {{-0.80f, -0.68f}, 0.15f, -0.35f, 3, 0x0b7a5c, 0x096650},
    {{0.84f, -0.72f}, 0.14f, 0.25f, 3, 0x0b7a5c, 0x096650},
    {{0.0f, 0.10f}, 0.52f, PI / 4 + 0.14f, 4, 0x0ae2a2, 0x08bd8a},
};

Color scene_color(Vec p) {
    Color color = mix(rgb(0x14504c), rgb(0x0e1a2a), fminf(1.0f, 0.55f + 0.5f * p.y));

    // The moon, with two rings of light around it.
    float moon = length(sub(p, (Vec){0.0f, 0.12f}));
    if (moon < 1.02f) color = mix(color, rgb(0xbdf5dd), 0.07f);
    if (moon < 0.88f) color = mix(color, rgb(0xbdf5dd), 0.10f);
    if (moon < 0.74f) color = rgb(0xe4faf0);

    if (p.y < hill(p.x, -0.38f, 0.10f, 0.6f)) color = rgb(0x14605a);
    if (p.y < hill(p.x, -0.58f, 0.09f, 2.9f)) color = rgb(0x0f4a48);
    for (int i = 0; i < 4; i++) color = paint_clover(color, &meadow[i], p);
    color = paint_clover(color, &meadow[4], p);
    if (p.y < hill(p.x, -0.84f, 0.05f, 4.4f)) color = rgb(0x0a2f33);
    return color;
}
