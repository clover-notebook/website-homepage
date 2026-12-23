#include "../include/render.h"
#include "../include/scene.h"

static const Vec mint = {0.004f, 0.50f, 0.26f};
static const Vec ink = {0.004f, 0.0055f, 0.010f};

static Vec sky(Vec d) {
    // Two soft lamps, which the leaves reflect.
    float key = powf(fmaxf(0.0f, dot(d, normalize(vec(-0.5f, 0.75f, 0.6f)))), 90.0f);
    float rim = powf(fmaxf(0.0f, dot(d, normalize(vec(0.9f, 0.35f, -0.1f)))), 24.0f);
    Vec glow = scale(vec(0.003f, 0.055f, 0.038f), powf(1.0f - fabsf(d.y), 7.0f));
    return add(add(ink, glow), add(scale(vec(9, 9, 9), key), scale(vec(0.3f, 1.3f, 1.0f), rim)));
}

static float shadow(Vec p, Vec light) {
    float lit = 1.0f, t = 0.03f;
    Material m;
    for (int i = 0; i < 36 && t < 4.0f; i++) {
        float d = scene_distance(add(p, scale(light, t)), &m);
        if (d < 0.001f) return 0.0f;
        lit = fminf(lit, 9.0f * d / t);
        t += fmaxf(d, 0.02f);
    }
    return lit;
}

/// The color a ray sees. Shiny surfaces send it on `bounces` times.
static Vec shade(Vec origin, Vec direction, int bounces) {
    Hit hit = scene_trace(origin, direction);
    if (hit.material == SKY) return sky(direction);

    Vec light = normalize(vec(-0.5f, 0.75f, 0.6f));
    Vec start = add(hit.point, scale(hit.normal, 0.004f));
    float lit = fmaxf(0.0f, dot(hit.normal, light)) * shadow(start, light);
    float edge = powf(1.0f - fmaxf(0.0f, -dot(hit.normal, direction)), 5.0f);
    float shine = 0.06f + 0.9f * edge;
    Vec base = mint;
    if (hit.material == STEM) base = scale(mint, 0.45f);
    if (hit.material == FLOOR) {
        base = vec(0.008f, 0.011f, 0.018f);
        shine = 0.22f + 0.5f * edge;
    }
    Vec color = scale(base, 0.10f + 0.07f * hit.normal.y + 1.3f * lit);
    if (bounces > 0) {
        Vec mirrored = shade(start, reflect(direction, hit.normal), bounces - 1);
        color = mix(color, mirrored, shine);
    }
    if (hit.material == FLOOR) {
        float away = dot(hit.point, hit.point);
        color = mix(sky(direction), color, expf(-0.05f * away));
    }
    return color;
}

static unsigned char to_byte(float x) {
    x = x / (1.0f + 0.35f * x);
    return (unsigned char)(255.0f * fminf(1.0f, powf(fmaxf(0.0f, x), 1.0f / 2.2f)));
}

void render(Image image, unsigned char *pixels) {
    Vec eye = {0.0f, 0.12f, 3.7f};
    int n = image.samples;
    for (int y = 0; y < image.height; y++)
        for (int x = 0; x < image.width; x++) {
            Vec sum = {0};
            for (int s = 0; s < n * n; s++) {
                float u = x + (s % n + 0.5f) / n - image.width * 0.5f;
                float v = image.height * 0.5f - y - (s / n + 0.5f) / n;
                Vec d = normalize(vec(u / image.height, v / image.height - 0.03f, -1.55f));
                sum = add(sum, shade(eye, d, 2));
            }
            sum = scale(sum, 1.0f / (n * n));
            *pixels++ = to_byte(sum.x);
            *pixels++ = to_byte(sum.y);
            *pixels++ = to_byte(sum.z);
        }
}
