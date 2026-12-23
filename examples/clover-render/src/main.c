#include <picture.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include "../include/render.h"

static double seconds(void) {
    struct timespec now;
    timespec_get(&now, TIME_UTC);
    return now.tv_sec + now.tv_nsec / 1e9;
}

/// Draws a clover under the moon, pixel by pixel.
int main(void) {
    Image image = {.width = 660, .height = 440, .samples = 4};
    unsigned char *pixels = malloc(image.width * image.height * 3);
    if (!pixels) return EXIT_FAILURE;

    double start = seconds();
    render(image, pixels);
    show_picture("Clover", pixels, image.width, image.height, 3);

    int points = image.width * image.height * image.samples * image.samples;
    printf("%d x %d pixels, %d points\n", image.width, image.height, points);
    printf("Rendered in %.1f seconds\n", seconds() - start);
    free(pixels);
    return EXIT_SUCCESS;
}
