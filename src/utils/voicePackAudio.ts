import { VOICE_PACKS, VoicePackId } from '../components/focusDemoTypes';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playSoftChime(packId: VoicePackId) {
  if (packId === 'silent') return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes =
      packId === 'zen-bell'
        ? [528, 792]
        : packId === 'study-partner'
          ? [587.33, 880]
          : packId === 'crisp-chimes'
            ? [659.25, 987.77]
            : [440, 659.25];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = packId === 'zen-bell' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + (packId === 'zen-bell' ? 0.65 : 0.32));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + (packId === 'zen-bell' ? 0.7 : 0.35));
    });
  } catch {
    // Ignore audio context restrictions
  }
}

export function previewVoicePack(
  packId: VoicePackId,
  cueType: 'preview' | 'start' | 'pause' | 'complete' = 'preview',
) {
  if (packId === 'silent') return;

  const pack = VOICE_PACKS.find((v) => v.id === packId) ?? VOICE_PACKS[0];
  playSoftChime(packId);

  if (packId === 'zen-bell') {
    return;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const lineByCue: Record<typeof cueType, string> = {
        preview: pack.sampleLine,
        start:
          packId === 'study-partner'
            ? 'Session started. Stay locked in.'
            : packId === 'crisp-chimes'
              ? 'Focus shield active.'
              : 'Session started. Take a calm breath.',
        pause: 'Session paused. Resume when ready.',
        complete: 'Session complete. Nice work.',
      };
      const utterance = new SpeechSynthesisUtterance(lineByCue[cueType]);
      utterance.pitch = pack.pitch;
      utterance.rate = pack.rate;
      utterance.volume = 0.78;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback chime already played
    }
  }
}
