#include "../include/scene.h"

#define STEPS 110
#define FAR 14.0f

static float clampf(float x, float low, float high) {
    return x < low ? low : x > high ? high : x;
}

/// Half a heart: a cone that grows from its tip into a ball.
static float lobe(Vec p) {
    const Vec axis = {0.9466f, 0.3227f, 0.0f};
    const float length = 0.69f, growth = 0.40f;
    p.z *= 1.45f;
    float along = dot(p, axis);
    Vec side = sub(p, scale(axis, along));
    float across = sqrtf(dot(side, side));
    // The nearest point of the cone lies further out than straight below.
    float lean = growth / sqrtf(1.0f - growth * growth);
    float t = clampf(along + across * lean, 0.0f, length);
    Vec d = sub(p, scale(axis, t));
    return (sqrtf(dot(d, d)) - growth * t - 0.012f) * 0.64f;
}

/// Hearts around a center. Only the one closest to the point is computed.
static float leaves(Vec p, int count) {
    const float part = 6.2831853f / count;
    float turn = roundf(atan2f(p.y, p.x) / part) * part;
    float c = cosf(turn), s = sinf(turn);
    Vec q = {c * p.x + s * p.y, c * p.y - s * p.x, p.z};
    // A soft absolute value rounds the fold between both halves.
    q.y = sqrtf(q.y * q.y + 0.0022f);
    if (count == 3) q.y *= 0.86f;
    // Thin leaves, folded a little and bending down at their ends.
    q.z = 2.6f * (q.z - 0.16f * q.y + 0.07f * q.x * q.x);
    return lobe(q) * 0.36f;
}

/// The pale mark on a leaf, from 0 to 1.
static float mark_at(Vec p, int count) {
    const float part = 6.2831853f / count;
    float angle = atan2f(p.y, p.x);
    float turn = angle - roundf(angle / part) * part;
    float r = sqrtf(p.x * p.x + p.y * p.y);
    float along = r * cosf(turn), across = fabsf(r * sinf(turn));
    float arch = fabsf(along - 0.60f + 0.55f * across) / 0.085f;
    return expf(-arch * arch);
}

static float stem(Vec p) {
    float t = clampf(-p.y / 1.6f, 0.0f, 1.0f);
    float dx = p.x - 0.35f * t * t, dz = p.z + 0.10f + 0.25f * t;
    float dy = p.y + 1.6f * t;
    return (sqrtf(dx * dx + dy * dy + dz * dz) - 0.035f) * 0.8f;
}

typedef struct {
    float x, y, z, size, turn;
    int leaves;
} Clover;

/// One lucky clover among ordinary ones.
static const Clover meadow[] = {
    {0.0f, 0.02f, 0.0f, 1.0f, 0.62f, 4},
    {-1.75f, 0.75f, -0.30f, 0.78f, 0.3f, 3},
    {1.80f, 0.62f, -0.28f, 0.74f, 1.2f, 3},
    {-1.62f, -0.92f, -0.32f, 0.66f, 1.9f, 3},
    {1.62f, -0.98f, -0.34f, 0.70f, 0.1f, 3},
};

/// Where a point is, seen from a clover.
static Vec inside(const Clover *clover, Vec p) {
    float c = cosf(clover->turn), s = sinf(clover->turn);
    p = scale(sub(p, vec(clover->x, clover->y, clover->z)), 1.0f / clover->size);
    return vec(c * p.x + s * p.y, c * p.y - s * p.x, p.z);
}

float scene_distance(Vec p, Hit *hit) {
    float nearest = p.z + 0.62f;
    hit->material = GROUND;
    for (int i = 0; i < (int)(sizeof meadow / sizeof *meadow); i++) {
        const Clover *clover = &meadow[i];
        Vec q = inside(clover, p);
        // Far clovers don't need their exact shape.
        float around = sqrtf(dot(q, q)) - 1.75f;
        if (around * clover->size > nearest) continue;
        float leaf = leaves(q, clover->leaves) * clover->size;
        float stalk = stem(q) * clover->size;
        if (leaf < nearest) {
            nearest = leaf;
            hit->material = LEAF;
            hit->mark = mark_at(q, clover->leaves);
        }
        if (stalk < nearest) { nearest = stalk; hit->material = STEM; }
    }
    return nearest;
}

static Vec normal_at(Vec p) {
    const float e = 0.0015f;
    Hit h;
    return normalize(vec(
        scene_distance(vec(p.x + e, p.y, p.z), &h) - scene_distance(vec(p.x - e, p.y, p.z), &h),
        scene_distance(vec(p.x, p.y + e, p.z), &h) - scene_distance(vec(p.x, p.y - e, p.z), &h),
        scene_distance(vec(p.x, p.y, p.z + e), &h) - scene_distance(vec(p.x, p.y, p.z - e), &h)));
}

Hit scene_trace(Vec origin, Vec direction) {
    Hit hit = {.material = NOTHING};
    float travelled = 0.0f;
    for (int i = 0; i < STEPS && travelled < FAR; i++) {
        Vec p = add(origin, scale(direction, travelled));
        float distance = scene_distance(p, &hit);
        if (distance < 0.0012f) {
            hit.point = p;
            hit.normal = normal_at(p);
            return hit;
        }
        travelled += distance;
    }
    hit.material = NOTHING;
    return hit;
}
