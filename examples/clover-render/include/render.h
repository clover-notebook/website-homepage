#ifndef RENDER_H
#define RENDER_H
#include "vec.h"

typedef struct {
    int width, height;
    int samples;
} Image;

/// Fills `pixels` with the clover, 3 bytes per pixel.
void render(Image image, unsigned char *pixels);

#endif
