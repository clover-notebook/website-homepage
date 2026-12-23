#include <math.h>
#include "raylib.h"

int main(void) {
    const float degree = 3.14159f / 180;
    InitWindow(640, 360, "Clover");
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground((Color){14, 17, 26, 255});
        for (int i = 0; i < 360; i++) {
            float turn = i * degree + GetTime() / 4;
            float r = 150 * cosf(2 * i * degree);
            DrawCircle(320 + r * cosf(turn), 180 + r * sinf(turn), 7,
                       (Color){10, 226 - i / 3, 162, 255});
        }
        EndDrawing();
    }
    CloseWindow();
}
