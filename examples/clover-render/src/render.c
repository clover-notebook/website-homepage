#include "../include/render.h"
#include "../include/scene.h"

static unsigned char to_byte(float x) {
    return (unsigned char)(255.0f * fminf(1.0f, fmaxf(0.0f, x)) + 0.5f);
}

void render(Image image, unsigned char *pixels) {
    int n = image.samples;
    for (int y = 0; y < image.height; y++)
        for (int x = 0; x < image.width; x++) {
            // Several samples in a pixel make smooth edges.
            Color sum = {0};
            for (int s = 0; s < n * n; s++) {
                float across = x + (s % n + 0.5f) / n - image.width * 0.5f;
                float up = image.height * 0.5f - y - (s / n + 0.5f) / n;
                Vec p = {2 * across / image.height, 2 * up / image.height};
                Color c = scene_color(p);
                sum.r += c.r;
                sum.g += c.g;
                sum.b += c.b;
            }
            *pixels++ = to_byte(sum.r / (n * n));
            *pixels++ = to_byte(sum.g / (n * n));
            *pixels++ = to_byte(sum.b / (n * n));
        }
}
