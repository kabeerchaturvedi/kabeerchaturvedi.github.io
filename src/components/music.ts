import { site } from "@/content";

const VOLUME = 0.6;

// Kept outside React, so the music carries on when the visitor changes language.
let audio: HTMLAudioElement | undefined;
let on = false;
let fading = 0;
const listeners = new Set<() => void>();

function set(next: boolean) {
  on = next;
  for (const listener of listeners) listener();
}

function fade(target: number) {
  window.clearInterval(fading);
  fading = window.setInterval(() => {
    const player = audio!;
    const step = Math.sign(target - player.volume) * 0.02;
    const done = Math.abs(target - player.volume) <= 0.02;
    player.volume = done ? target : player.volume + step;
    if (!done) return;
    window.clearInterval(fading);
    if (!target) player.pause();
  }, 40);
}

function play() {
  audio!.play().then(
    () => fade(on ? VOLUME : 0),
    (error: Error) => {
      // Pausing before the sound has loaded also lands here, and that is not a failure.
      if (error.name === "AbortError") return;
      // Start afresh on the next press, so one failed download does not silence the button for good.
      audio = undefined;
      set(false);
    },
  );
}

// Nobody wants music from a tab they cannot see.
function onVisibility() {
  if (!on) return;
  if (document.hidden) audio!.pause();
  else play();
}

export const music = {
  isOn: () => on,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  toggle() {
    if (!audio) {
      audio = new Audio(site.music);
      audio.loop = true;
      audio.volume = 0;
      document.addEventListener("visibilitychange", onVisibility);
    }
    set(!on);
    if (on) play();
    else fade(0);
  },
};
