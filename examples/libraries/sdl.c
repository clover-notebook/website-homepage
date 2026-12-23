#include <SDL3/SDL.h>
#include <math.h>

int main(void) {
    SDL_Window *window;
    SDL_Renderer *renderer;
    SDL_Init(SDL_INIT_VIDEO);
    SDL_CreateWindowAndRenderer("Stairs", 640, 360, 0, &window, &renderer);
    for (bool open = true; open;) {
        SDL_Event event;
        while (SDL_PollEvent(&event)) open = event.type != SDL_EVENT_QUIT;

        SDL_SetRenderDrawColor(renderer, 14, 17, 26, 255);
        SDL_RenderClear(renderer);
        for (int i = 0; i < 20; i++) {
            float high = 170 + 130 * sinf(i * 0.4f + SDL_GetTicks() / 600.0f);
            SDL_FRect bar = {10 + i * 31, 360 - high, 27, high};
            SDL_SetRenderDrawColor(renderer, 10, 110 + i * 6, 162, 255);
            SDL_RenderFillRect(renderer, &bar);
        }
        SDL_RenderPresent(renderer);
    }
    SDL_Quit();
}
