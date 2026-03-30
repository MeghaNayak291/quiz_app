import { useRef, useCallback, useState } from "react";

/**
 * useSounds — Web Audio API sound engine with mute toggle.
 * Exports: playCorrect, playWrong, playComplete, playTick, muted, toggleMute
 */
export function useSounds() {
  const ctxRef = useRef(null);
  const [muted, setMuted] = useState(false);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const beep = useCallback(
    (frequency = 440, duration = 0.15, type = "sine", gain = 0.4) => {
      if (muted) return;
      try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const vol = ctx.createGain();
        osc.connect(vol);
        vol.connect(ctx.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);
        vol.gain.setValueAtTime(0, ctx.currentTime);
        vol.gain.linearRampToValueAtTime(gain, ctx.currentTime + 0.01);
        vol.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration + 0.05);
      } catch (_) { }
    },
    [getCtx, muted]
  );

  /** ✅ Correct — ascending two-tone chime */
  const playCorrect = useCallback(() => {
    beep(523, 0.12, "sine", 0.35);
    setTimeout(() => beep(784, 0.2, "sine", 0.35), 120);
  }, [beep]);

  /** ❌ Wrong — descending buzz */
  const playWrong = useCallback(() => {
    beep(220, 0.1, "square", 0.25);
    setTimeout(() => beep(180, 0.15, "square", 0.2), 100);
  }, [beep]);

  /** 🎉 Finale — ascending fanfare arpeggio */
  const playComplete = useCallback(() => {
    [523, 659, 784, 1047].forEach((freq, i) =>
      setTimeout(() => beep(freq, 0.25, "sine", 0.35), i * 110)
    );
  }, [beep]);

  /** ⏱ Tick — soft click for countdown urgency */
  const playTick = useCallback(() => {
    beep(880, 0.05, "square", 0.12);
  }, [beep]);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  return { playCorrect, playWrong, playComplete, playTick, muted, toggleMute };
}
