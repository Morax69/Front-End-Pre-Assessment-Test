import React, { useEffect, useRef, useState } from "react";
import {
  buatTrafficLight,
  STATES,
} from "../fsm/fsmMurni";

export default function TrafficLight() {
  // disimpan di useRef agar tidak dibuat ulang di setiap render
  const fsm = useRef(buatTrafficLight());
  const raf = useRef(null);

  // state UI
  const [state, setState] = useState(STATES.RED);
  const [timeLeft, setTimeLeft] = useState(5);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const loop = (time) => {
      //ambil data dari FSM
      const data = fsm.current.tick(time);

      setState(data.currentState);
      setTimeLeft(Math.ceil(data.remaining / 1000));
      setRunning(data.isRunning);

      raf.current = requestAnimationFrame(loop);
    };

    raf.current = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf.current);
  }, []);

  // mulai atau jeda
  const startPause = () => {
    if (running) {
      fsm.current.pause();
    } else {
      fsm.current.start();
    }
  };

  // Reset ke MERAH dan berhenti
  const reset = () => {
    fsm.current.reset();
  };

  const colors = ["red", "yellow", "green"];

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>Front-End Pre-Assessment Test</h2>

      <div
        style={{
          width: 80,
          margin: "0 auto",
          padding: 15,
          background: "#111",
          borderRadius: 12,
        }}
      >
        {colors.map((c) => (
          <div
            key={c}
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              margin: "10px auto",
              background: state === c ? c : "#333",
            }}
          ></div>
        ))}
      </div>

      <h3 style={{ marginTop: 15 }}>
        {running ? `${state.toUpperCase()} – ${timeLeft}s` : "Paused"}
      </h3>

      <div style={{ marginTop: 15 }}>
        <button onClick={startPause}>
          {running ? "Pause" : "Start"}
        </button>

        <button onClick={reset} style={{ marginLeft: 10 }}>
          Reset
        </button>
      </div>

      <p style={{ marginTop: 10, opacity: 0.6 }}>
        Edy Brian Sardo
      </p>
    </div>
  );
}
