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

/// Four hearts around the center. Only one is computed.
static float leaves(Vec p) {
    const float quarter = 1.5707963f;
    float angle = atan2f(p.y, p.x) - 0.7853982f;
    float turn = roundf(angle / quarter) * quarter + 0.7853982f;
    float c = cosf(turn), s = sinf(turn);
    Vec q = {c * p.x + s * p.y, c * p.y - s * p.x, p.z};
    // A soft absolute value rounds the fold between both halves.
    q.y = sqrtf(q.y * q.y + 0.0022f);
    return lobe(q);
}

static float stem(Vec p) {
    float t = clampf(-p.y / 1.25f, 0.0f, 1.0f);
    float dx = p.x - 0.28f * t * t, dz = p.z + 0.12f - 0.1f * t;
    float dy = p.y + 1.25f * t;
    return (sqrtf(dx * dx + dy * dy + dz * dz) - 0.045f) * 0.8f;
}

float scene_distance(Vec p, Material *material) {
    // Turn the clover a little, so that it shows its depth.
    float c = cosf(0.5f), s = sinf(0.5f);
    Vec q = {c * p.x - s * p.z, p.y, s * p.x + c * p.z};

    float leaf = leaves(q), stalk = stem(q), floor = p.y + 1.15f;
    *material = LEAF;
    float nearest = leaf;
    if (stalk < nearest) { nearest = stalk; *material = STEM; }
    if (floor < nearest) { nearest = floor; *material = FLOOR; }
    return nearest;
}

static Vec normal_at(Vec p) {
    const float e = 0.0015f;
    Material m;
    return normalize(vec(
        scene_distance(vec(p.x + e, p.y, p.z), &m) - scene_distance(vec(p.x - e, p.y, p.z), &m),
        scene_distance(vec(p.x, p.y + e, p.z), &m) - scene_distance(vec(p.x, p.y - e, p.z), &m),
        scene_distance(vec(p.x, p.y, p.z + e), &m) - scene_distance(vec(p.x, p.y, p.z - e), &m)));
}

Hit scene_trace(Vec origin, Vec direction) {
    Hit hit = {.material = SKY};
    float travelled = 0.0f;
    for (int i = 0; i < STEPS && travelled < FAR; i++) {
        Vec p = add(origin, scale(direction, travelled));
        float distance = scene_distance(p, &hit.material);
        if (distance < 0.0008f) {
            hit.point = p;
            hit.normal = normal_at(p);
            return hit;
        }
        travelled += distance;
    }
    hit.material = SKY;
    return hit;
}
