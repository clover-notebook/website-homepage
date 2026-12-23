#ifndef SCENE_H
#define SCENE_H
#include "vec.h"

typedef enum { SKY, FLOOR, LEAF, STEM } Material;

typedef struct {
    Material material;
    Vec point;
    Vec normal;
} Hit;

/// Distance from a point to the nearest surface.
float scene_distance(Vec p, Material *material);

/// Follows a ray until it touches something.
Hit scene_trace(Vec origin, Vec direction);

#endif
