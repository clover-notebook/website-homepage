#ifndef VEC_H
#define VEC_H
#include <math.h>

typedef struct { float x, y, z; } Vec;

static inline Vec vec(float x, float y, float z) { return (Vec){x, y, z}; }
static inline Vec add(Vec a, Vec b) { return vec(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline Vec sub(Vec a, Vec b) { return vec(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline Vec scale(Vec a, float s) { return vec(a.x * s, a.y * s, a.z * s); }
static inline float dot(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline Vec normalize(Vec a) { return scale(a, 1.0f / sqrtf(dot(a, a))); }
static inline Vec reflect(Vec d, Vec n) { return sub(d, scale(n, 2.0f * dot(d, n))); }
static inline Vec mix(Vec a, Vec b, float t) { return add(scale(a, 1.0f - t), scale(b, t)); }

#endif
