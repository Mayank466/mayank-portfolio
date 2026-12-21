import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { playClick } from '../../utils/retroSound';

interface AudioWidgetProps {
  sfxEnabled: boolean;
}

interface TrackDef {
  title: string;
  bpmMs: number;
  chords: number[][];
}

const TRACKS: TrackDef[] = [
  {
    title: 'SYNTH_NIGHTS.MID',
    bpmMs: 2400,
    chords: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G
    ],
  },
  {
    title: 'CODE_&_RAIN.WAV',
    bpmMs: 2800,
    chords: [
      [293.66, 349.23, 440.0, 523.25], // Dm7
      [196.0, 246.94, 293.66, 349.23], // G7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
    ],
  },
  {
    title: 'LATE_NIGHT_LOFI.SYS',
    bpmMs: 2600,
    chords: [
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
    ],
  },
];

const EQ_COLORS = ['#1E8E3E', '#1A4BD6', '#1E8E3E', '#1A4BD6', '#1E8E3E'];

export const AudioWidget: React.FC<AudioWidgetProps> = ({ sfxEnabled }) => {
  const [trackIdx, setTrackIdx] = useState(0);
  // Open/ON by default, synchronized with global sfxEnabled toggle
  const [audioOn, setAudioOn] = useState<boolean>(sfxEnabled);
  const [unlocked, setUnlocked] = useState(false);
  const [isTabActive, setIsTabActive] = useState<boolean>(() =>
    typeof document !== 'undefined' ? !document.hidden && document.hasFocus() : true
  );
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chordStepRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const prevSfxRef = useRef(sfxEnabled);

  const stopSynth = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtxRef.current = new Ctx();
      } catch {
        return null;
      }
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playChord = useCallback(
    (freqs: number[], durationSec: number) => {
      const ctx = ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, now);

      // Gentle ambient volume (~0.022 peak)
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.linearRampToValueAtTime(0.022, now + 0.22);
      master.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      filter.connect(master);
      master.connect(ctx.destination);

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.detune.setValueAtTime((idx - 1.5) * 4, now);
        osc.frequency.setValueAtTime(f, now);
        osc.connect(filter);
        osc.start(now);
        osc.stop(now + durationSec + 0.05);
      });
    },
    [ensureContext]
  );

  // Sync with global SFX toggle: OFF forces audio off; ON resumes audio too
  useEffect(() => {
    if (prevSfxRef.current !== sfxEnabled) {
      setAudioOn(sfxEnabled);
      prevSfxRef.current = sfxEnabled;
    }
  }, [sfxEnabled]);

  // Unlock AudioContext on first user gesture so default-ON ambient synth plays smoothly
  useEffect(() => {
    if (unlocked) return;
    const onGesture = () => {
      const ctx = ensureContext();
      if (ctx) {
        setUnlocked(true);
      }
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
    };
    window.addEventListener('pointerdown', onGesture);
    window.addEventListener('keydown', onGesture);
    return () => {
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
    };
  }, [unlocked, ensureContext]);

  // Pause/suspend audio immediately when user switches tabs or OS windows
  useEffect(() => {
    const syncActivity = () => {
      const active = !document.hidden && document.hasFocus();
      setIsTabActive(active);
      if (!active) {
        stopSynth();
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          audioCtxRef.current.suspend().catch(() => {});
        }
      } else if (unlocked && sfxEnabled && audioOn) {
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume().catch(() => {});
        }
      }
    };

    const onBlur = () => {
      setIsTabActive(false);
      stopSynth();
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', syncActivity);
    window.addEventListener('focus', syncActivity);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', syncActivity);
      window.removeEventListener('focus', syncActivity);
      window.removeEventListener('blur', onBlur);
    };
  }, [stopSynth, unlocked, sfxEnabled, audioOn]);

  const isActuallyPlaying = sfxEnabled && audioOn && isTabActive;

  // Run ambient chord loop while active
  useEffect(() => {
    stopSynth();
    if (!isActuallyPlaying || !unlocked) return;

    const track = TRACKS[trackIdx];
    const fire = () => {
      const chord = track.chords[chordStepRef.current % track.chords.length];
      chordStepRef.current += 1;
      playChord(chord, track.bpmMs / 1000 - 0.12);
    };

    fire();
    timerRef.current = window.setInterval(fire, track.bpmMs);
    return stopSynth;
  }, [isActuallyPlaying, unlocked, trackIdx, playChord, stopSynth]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopSynth]);

  const track = TRACKS[trackIdx];

  const handleTogglePlay = () => {
    playClick();
    if (!sfxEnabled) return;
    ensureContext();
    setUnlocked(true);
    setAudioOn((prev) => !prev);
  };

  const handleStep = (delta: number) => {
    playClick();
    chordStepRef.current = 0;
    setTrackIdx((prev) => (prev + delta + TRACKS.length) % TRACKS.length);
  };

  return (
    <section
      aria-label="Mini Lo-Fi Audio Player"
      className="w-full md:w-[188px] retro-window font-mono select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-2 h-6 border-b-[1.5px] border-line bg-cobalt text-white text-[9.5px]">
        <span className="font-bold tracking-wider">AUDIO.SYS</span>
        <span className="text-[9px] font-bold opacity-90 tabular-nums">
          0{trackIdx + 1}/0{TRACKS.length}
        </span>
      </div>

      {/* Marquee display */}
      <div className="p-2 space-y-1.5 bg-surface">
        <div className="overflow-hidden border border-line bg-[#141413] text-[#38C963] px-1.5 py-0.5 text-[9.5px] font-semibold">
          <div
            className={`whitespace-nowrap ${
              isActuallyPlaying ? 'widget-marquee' : ''
            }`}
          >
            {isActuallyPlaying
              ? `♪ ${track.title}   •   LO-FI   •   ${track.title}`
              : sfxEnabled
                ? `■ ${track.title}`
                : 'MUTED (SFX OFF)'}
          </div>
        </div>

        {/* Equalizer + Transport Controls */}
        <div className="flex items-center justify-between gap-1.5">
          {/* 5-bar animated equalizer */}
          <div
            className="flex items-end gap-[2.5px] h-4 px-0.5"
            aria-hidden="true"
          >
            {EQ_COLORS.map((color, idx) => (
              <span
                key={idx}
                className={`w-[3.5px] border border-[#1A1A1A]/50 transition-all duration-150 ${
                  isActuallyPlaying ? `eq-bar eq-bar-${idx}` : 'h-[3px]'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* Prev / Play-Pause / Next */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="os-bevel w-5 h-5 flex items-center justify-center border border-line bg-surface-alt hover:bg-ink hover:text-surface text-ink"
              title="Previous track"
              aria-label="Previous track"
            >
              <SkipBack className="w-2.5 h-2.5" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={!sfxEnabled}
              className={`os-bevel w-6 h-5 flex items-center justify-center border border-line font-bold ${
                !sfxEnabled
                  ? 'bg-surface-alt text-muted cursor-not-allowed opacity-60'
                  : isActuallyPlaying
                    ? 'bg-vermilion text-white'
                    : 'bg-ink text-surface hover:bg-cobalt'
              }`}
              title={
                !sfxEnabled
                  ? 'Enable [ SFX: ON ] in top bar'
                  : isActuallyPlaying
                    ? 'Pause AUDIO.SYS (keeps UI SFX on)'
                    : 'Play ambient synth'
              }
              aria-label={isActuallyPlaying ? 'Pause audio' : 'Play audio'}
            >
              {isActuallyPlaying ? (
                <Pause className="w-2.5 h-2.5" strokeWidth={2.5} />
              ) : (
                <Play className="w-2.5 h-2.5 ml-0.5" strokeWidth={2.5} />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="os-bevel w-5 h-5 flex items-center justify-center border border-line bg-surface-alt hover:bg-ink hover:text-surface text-ink"
              title="Next track"
              aria-label="Next track"
            >
              <SkipForward className="w-2.5 h-2.5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
