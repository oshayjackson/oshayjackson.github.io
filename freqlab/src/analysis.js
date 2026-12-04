// Centers are familiar to users of 10-band graphic equalizers.
export const BANDS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
export const FLOOR = -100;
export const WINDOW = 4096;
export const SAMPLE_MS = 100;
export const BAND_Q = Math.sqrt(2); // Approximately one octave at -3 dB.

export function label(hz        )         {
  return hz >= 1000 ? `${hz / 1000}k` : String(hz);
}

export function meanPower(samples                                       )         {
  let sum = 0;
  for (const sample of samples) sum += sample * sample;
  return samples.length ? sum / samples.length : 0;
}

// Averaging power before conversion avoids incorrectly averaging decibels.
export function dbfs(power        )         {
  return Math.max(FLOOR, Math.min(0, 10 * Math.log10(Math.max(power, 1e-10))));
}

                            
             
                         
                      
                     
                   
                     
 

export class Session {
  bands          ;
  frames = 0;
  rows              = [];

  constructor(bands           = BANDS) {
    this.bands = [...bands];
    this.reset();
  }
  reset() {
    this.frames = 0;
    this.rows = this.bands.map(hz => ({hz, current: null, peak: null, min: null, powerSum: 0, avg: null}));
  }
  record(powers          )              {
    if (powers.length !== this.bands.length || powers.some(p => !Number.isFinite(p) || p < 0)) throw new Error('Invalid band powers');
    this.frames++;
    this.rows.forEach((row, i) => {
      const level = dbfs(powers[i]);
      row.current = level;
      row.peak = row.peak === null ? level : Math.max(row.peak, level);
      row.min = row.min === null ? level : Math.min(row.min, level);
      row.powerSum += powers[i];
      row.avg = dbfs(row.powerSum / this.frames);
    });
    return this.rows;
  }
}

                 
                         
                                     
 

export class AudioEngine {
  context              ;
  source                             ;
  meters           ;

  constructor(media                  , bands           = BANDS) {
    const AudioContextClass = globalThis.AudioContext || (globalThis                                                                    ).webkitAudioContext;
    if (!AudioContextClass) throw new Error('This browser does not support Web Audio. Try a recent Safari, Chrome or Edge.');
    this.context = new AudioContextClass();
    this.source = this.context.createMediaElementSource(media);
    this.source.connect(this.context.destination); // Keep playback unmodified.
    // Stereo power preserves opposing-phase signals instead of averaging samples.
    const stereo = this.context.createGain();
    stereo.channelCount = 2;
    stereo.channelCountMode = 'explicit';
    stereo.channelInterpretation = 'speakers';
    this.source.connect(stereo);
    const splitter = this.context.createChannelSplitter(2);
    stereo.connect(splitter);
    const silent = this.context.createGain();
    silent.gain.value = 0;
    silent.connect(this.context.destination); // Active meter branches remain inaudible.
    this.meters = bands.map(hz => [0, 1].map(channel => {
      const filter = this.context.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = Math.min(hz, this.context.sampleRate / 2 - 1);
      filter.Q.value = BAND_Q;
      const analyser = this.context.createAnalyser();
      analyser.fftSize = WINDOW;
      analyser.smoothingTimeConstant = 0;
      splitter.connect(filter, channel);
      filter.connect(analyser);
      analyser.connect(silent);
      return { analyser, samples: new Float32Array(WINDOW) };
    }));
  }
  async resume() { await this.context.resume(); }
  readPowers()           {
    return this.meters.map(channels => channels.reduce((total, { analyser, samples }) => {
      analyser.getFloatTimeDomainData(samples);
      return total + meanPower(samples);
    }, 0) / channels.length);
  }
}

// A quiet, deterministic three-tone WAV. No personal media or external assets.
export function demoWav(sampleRate = 48000, seconds = 9) {
  const length = Math.floor(sampleRate * seconds);
  const buffer = new ArrayBuffer(44 + length * 2);
  const bytes = new DataView(buffer);
  const write = (offset        , text        ) => [...text].forEach((char, i) => bytes.setUint8(offset + i, char.charCodeAt(0)));
  write(0,'RIFF'); bytes.setUint32(4, 36 + length * 2, true); write(8,'WAVE'); write(12,'fmt ');
  bytes.setUint32(16, 16, true); bytes.setUint16(20, 1, true); bytes.setUint16(22, 1, true);
  bytes.setUint32(24, sampleRate, true); bytes.setUint32(28, sampleRate * 2, true);
  bytes.setUint16(32, 2, true); bytes.setUint16(34, 16, true); write(36,'data'); bytes.setUint32(40, length * 2, true);
  for(let i = 0; i < length; i++) {
    const t = i / sampleRate, section = Math.min(2, Math.floor(t / (seconds / 3)));
    const hz = [125, 1000, 4000][section], within = t % (seconds / 3);
    const envelope = Math.max(0, Math.min(1, within * 8, (seconds / 3 - within) * 8));
    const value = 0.12 * envelope * Math.sin(2 * Math.PI * hz * t);
    bytes.setInt16(44 + i * 2, Math.round(value * 32767), true);
  }
  return new Blob([buffer], {type:'audio/wav'});
}
