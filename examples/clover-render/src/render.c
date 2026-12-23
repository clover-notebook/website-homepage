#include "../include/render.h"
#include "../include/scene.h"

static const Vec green = {0.055f, 0.42f, 0.20f};
static const Vec pale = {0.36f, 0.72f, 0.46f};
static const Vec moss = {0.014f, 0.115f, 0.075f};

static float shadow(Vec p, Vec light) {
    float lit = 1.0f, t = 0.03f;
    Hit hit;
    for (int i = 0; i < 40 && t < 2.5f; i++) {
        float d = scene_distance(add(p, scale(light, t)), &hit);
        if (d < 0.001f) return 0.0f;
        lit = fminf(lit, 5.0f * d / t);
        t += fmaxf(d, 0.02f);
    }
    return lit;
}

/// The color a ray sees: soft daylight, without reflections.
static Vec shade(Vec origin, Vec direction) {
    Hit hit = scene_trace(origin, direction);
    if (hit.material == NOTHING) return moss;

    Vec base = moss;
    if (hit.material == LEAF) base = mix(green, pale, 0.55f * hit.mark);
    if (hit.material == STEM) base = mix(green, pale, 0.3f);

    Vec light = normalize(vec(-0.45f, 0.5f, 0.9f));
    Vec start = add(hit.point, scale(hit.normal, 0.006f));
    float sun = fmaxf(0.0f, dot(hit.normal, light)) * shadow(start, light);
    float day = 0.5f + 0.5f * hit.normal.z;
    // What lies deeper in the meadow gets less light.
    float depth = fminf(1.0f, fmaxf(0.35f, 1.0f + 0.9f * hit.point.z));
    return scale(base, (0.42f * day + 0.95f * sun) * depth);
}

static unsigned char to_byte(float x) {
    return (unsigned char)(255.0f * fminf(1.0f, powf(fmaxf(0.0f, x), 1.0f / 2.2f)));
}

void render(Image image, unsigned char *pixels) {
    // Looking down on the meadow, a little from the front.
    Vec eye = {0.0f, -1.35f, 3.35f};
    float c = cosf(0.36f), sn = sinf(0.36f);
    int n = image.samples;
    for (int y = 0; y < image.height; y++)
        for (int x = 0; x < image.width; x++) {
            Vec sum = {0};
            for (int s = 0; s < n * n; s++) {
                float u = x + (s % n + 0.5f) / n - image.width * 0.5f;
                float v = image.height * 0.5f - y - (s / n + 0.5f) / n;
                u /= image.height;
                v /= image.height;
                Vec d = vec(u, c * v + sn * 1.55f, sn * v - c * 1.55f);
                sum = add(sum, shade(eye, normalize(d)));
            }
            sum = scale(sum, 1.0f / (n * n));
            *pixels++ = to_byte(sum.x);
            *pixels++ = to_byte(sum.y);
            *pixels++ = to_byte(sum.z);
        }
}
