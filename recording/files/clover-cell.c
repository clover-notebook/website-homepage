#include <math.h>
#include "plot.h"
int first = 1;
for (int k = first; k < first + 6; k++)
    for (int i = 0; i <= 360; i++) {
        char name[8];
        snprintf(name, 8, "k = %d", k);
        double turn = i * 3.14159265 / 180, r = cos(k * turn);
        plot(name, 2.4 * (k - first) + r * sin(turn), r * cos(turn));
    }
