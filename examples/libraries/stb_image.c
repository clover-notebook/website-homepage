#include "stb_image.h"
#include "picture.h"

int main(void) {
    int width, height;
    unsigned char *photo = stbi_load("clover.png", &width, &height, NULL, 3);
    if (!photo) return 1;

    // Turn the right half into a print with only four shades.
    for (int y = 0; y < height; y++)
        for (int x = width / 2; x < width; x++) {
            unsigned char *p = photo + (y * width + x) * 3;
            int light = (p[0] + p[1] + p[2]) / 3;
            p[0] = p[1] = p[2] = light / 32 * 80 > 255 ? 255 : light / 32 * 80;
        }
    show_picture("Clover", photo, width, height, 3);
    stbi_image_free(photo);
}
