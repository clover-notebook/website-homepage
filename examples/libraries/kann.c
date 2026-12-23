#include <math.h>
#include <stdlib.h>
#include "kann.h"
#include "plot.h"

// Learns the shape of a heart from 3000 points.
int main(void) {
    static float *point[3000], *inside[3000];
    for (int i = 0; i < 3000; i++) {
        point[i] = malloc(2 * sizeof(float));
        inside[i] = malloc(sizeof(float));
        float x = point[i][0] = 4 * kann_drand() - 2;
        float y = point[i][1] = 2.8 * kann_drand() - 1.4;
        float a = 1.2f * y - sqrtf(fabsf(x)) + 0.2f;
        inside[i][0] = x * x + a * a < 1;
    }
    kad_node_t *layer = kad_tanh(kann_layer_dense(kann_layer_input(2), 32));
    layer = kad_tanh(kann_layer_dense(layer, 32));
    kann_t *net = kann_new(kann_layer_cost(layer, 1, KANN_C_CEB), 0);
    kann_train_fnn1(net, 0.005f, 32, 150, 150, 0.1f, 3000, point, inside);

    static double answer[28 * 40];
    for (int i = 0; i < 28 * 40; i++) {
        float at[] = {i % 40 / 10.0f - 2, 1.4f - i / 40 / 10.0f};
        answer[i] = *kann_apply1(net, at);
    }
    plot_heatmap("Is it a heart?", answer, 28, 40);
}
