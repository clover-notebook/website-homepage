#ifndef RENDER_H
#define RENDER_H

typedef struct {
    int width, height;
    int samples;
} Image;

/// Fills `pixels` with the scene, 3 bytes per pixel.
void render(Image image, unsigned char *pixels);

#endif
