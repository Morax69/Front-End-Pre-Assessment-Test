//definisi state dan durasi masing-masing state
export const STATES = {
  RED: "red",
  GREEN: "green",
  YELLOW: "yellow",
};

export const DURATIONS = {
  red: 5000,
  green: 4000,
  yellow: 2000,
};

// transisi FSM berurutan
export const TRANSITIONS = {
  red: STATES.GREEN,
  green: STATES.YELLOW,
  yellow: STATES.RED,
};

export function buatTrafficLight() {
  let currentState = STATES.RED;
  let remaining = DURATIONS[currentState];
  let isRunning = false;
  let lastTime = null;

  const tick = (timestamp) => {
    // Saat pause state & timer membeku
    if (!isRunning) {
      lastTime = null;
      return { currentState, remaining, isRunning };
    }

    //menggunakan delta dan timestamp dari requestAnimationFrame
    //tidak menggunakan setTimeout
    if (!lastTime) lastTime = timestamp;

    const delta = timestamp - lastTime;
    lastTime = timestamp;

    remaining -= delta;

    //jika waktu habis pindah ke state berikutnya
    if (remaining <= 0) {
      currentState = TRANSITIONS[currentState];
      remaining = DURATIONS[currentState];
    }

    return { currentState, remaining, isRunning };
  };

  return {
    // Start menjalankan FSM
    start() {
      isRunning = true;
      lastTime = null;
    },

    // Pause tanpa mereset state
    pause() {
      isRunning = false;
    },

    // Reset kembali ke MERAH dan berhenti
    reset() {
      currentState = STATES.RED;
      remaining = DURATIONS[currentState];
      isRunning = false;
      lastTime = null;
    },

    tick,
  };
}
