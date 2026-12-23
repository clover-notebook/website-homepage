// Real C for the scenes that show code. It draws the clover of the clips.
export const snippet = `#include <math.h>
#include "scene.h"

float scene_distance(Vec p, Material *material) {
    float leaf = leaves(p), stalk = stem(p);
    *material = leaf < stalk ? LEAF : STEM;
    return fminf(leaf, stalk);
}

Hit scene_trace(Vec origin, Vec direction) {
    float travelled = 0.0f;
    for (int i = 0; i < STEPS; i++) {
        Vec p = add(origin, scale(direction, travelled));
        float distance = scene_distance(p, &hit.material);
        if (distance < 0.0008f) return hit;
        travelled += distance;
    }
}

int main(void) {
    printf("Hello, Clover!\\n");
    return 0;
}`;
export const flat = snippet.replace(/\s+/g, " ") + " ";
