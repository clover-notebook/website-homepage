#ifndef SCENE_H
#define SCENE_H
#include "vec.h"

typedef enum { NOTHING, GROUND, LEAF, STEM } Material;

typedef struct {
    Material material;
    Vec point;
    Vec normal;
    float mark; // How much of the pale mark on a leaf is here.
} Hit;

/// Distance from a point to the nearest surface, and what that surface is.
float scene_distance(Vec p, Hit *hit);

/// Follows a ray until it touches something.
Hit scene_trace(Vec origin, Vec direction);

#endif
