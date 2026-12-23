#include "miniaudio.h"
#include "sound.h"

#define RATE 44100

int main(void) {
    static float notes[2 * RATE], room[2 * RATE];
    ma_waveform wave;
    ma_waveform_config tone = ma_waveform_config_init(
        ma_format_f32, 1, RATE, ma_waveform_type_triangle, 0.5, 220);
    ma_waveform_init(&tone, &wave);
    for (int i = 0; i < 4; i++) {
        ma_waveform_set_frequency(&wave, 220 + 55 * i);
        ma_waveform_read_pcm_frames(&wave, notes + i * RATE / 4, RATE / 8, NULL);
    }

    ma_delay echo;
    ma_delay_config config = ma_delay_config_init(1, RATE, RATE / 5, 0.5f);
    ma_delay_init(&config, NULL, &echo);
    ma_delay_process_pcm_frames(&echo, room, notes, 2 * RATE);
    play_sound("Four notes with an echo", room, 2 * RATE, 1, RATE);
}
