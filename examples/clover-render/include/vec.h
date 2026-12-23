#ifndef VEC_H
#define VEC_H
#include <math.h>

typedef struct { float x, y; } Vec;
typedef struct { float r, g, b; } Color;

static inline Vec sub(Vec a, Vec b) { return (Vec){a.x - b.x, a.y - b.y}; }
static inline float length(Vec a) { return sqrtf(a.x * a.x + a.y * a.y); }

static inline Vec rotate(Vec a, float angle) {
    float c = cosf(angle), s = sinf(angle);
    return (Vec){c * a.x + s * a.y, c * a.y - s * a.x};
}

static inline Color rgb(int hex) {
    return (Color){(hex >> 16) / 255.0f, (hex >> 8 & 255) / 255.0f, (hex & 255) / 255.0f};
}

static inline Color mix(Color a, Color b, float t) {
    return (Color){a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t};
}

#endif
