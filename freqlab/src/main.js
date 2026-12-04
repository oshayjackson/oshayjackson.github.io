import { AudioEngine, BANDS, FLOOR, SAMPLE_MS, Session, WINDOW, demoWav, label } from './analysis.js';
import { drawSpectrum } from './chart.js';

const $ =                                      (id        )    => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing interface element: ${id}`);
  return element     ;
};
const media = $                  ('media');
const file = $                  ('file');
const canvas = $                   ('chart');
const session = new Session();
let engine                         ;
let objectUrl                    ;
let timer                    ;
let fileName = '', lastTime = -1, readyAt = 0, loading = false;
const displayLevel = (value               ) => value === null ? '—' : `${value <= FLOOR ? '≤ ' : ''}${value.toFixed(1)}`;
const cells = session.rows.map(row => {
  const tr = document.createElement('tr');
  const heading = document.createElement('th');
  heading.scope = 'row';
  heading.textContent = `${label(row.hz)}${row.hz >= 1000 ? 'Hz' : ' Hz'}`;
  tr.append(heading);
  const values = Array.from({length:4}, () => document.createElement('td'));
  values[1].className = 'peak';
  tr.append(...values); $('bands').append(tr);
  return values;
});
function render() {
  session.rows.forEach((row,i) => {
    [row.current,row.peak,row.min,row.avg].forEach((value,j) => { cells[i][j].textContent = displayLevel(value); });
  });
  $('frames').textContent = session.frames.toLocaleString();
  const top = session.frames ? session.rows.reduce((best,row) => (row.peak ?? FLOOR) > (best.peak ?? FLOOR) ? row : best) : null;
  $('topband').textContent = top && (top.peak ?? FLOOR) > FLOOR ? `${label(top.hz)}${top.hz >= 1000 ? 'Hz' : ' Hz'}` : '—';
  $                   ('export').disabled = session.frames === 0;
  $                   ('reset').disabled = !objectUrl;
  drawSpectrum(canvas,session.rows);
}
function error(message        ) { $('error').textContent = message; $('error').hidden = !message; }
function status(text        ) { $('state').textContent = text; }
function reset() { session.reset(); lastTime = -1; render(); }
function stopMeter() { clearInterval(timer); timer = undefined; }
function startMeter() {
  stopMeter();
  if (!engine) return;
  readyAt = performance.now() + Math.max(SAMPLE_MS, WINDOW/engine.context.sampleRate*1000);
  timer = window.setInterval(() => {
    if (!engine || media.paused || media.ended || media.seeking || media.readyState < 2 || engine.context.state !== 'running' || performance.now() < readyAt) return;
    if (media.currentTime === lastTime) return;
    lastTime = media.currentTime;
    session.record(engine.readPowers()); render();
  }, SAMPLE_MS);
}
async function prepareAudio() {
  if (!engine) engine = new AudioEngine(media, BANDS);
  if (engine.context.state !== 'running') await engine.resume();
}
function loadClip(blob      , name        ) {
  if (!blob || !blob.size) { error('Choose a non-empty audio or video file.'); return; }
  stopMeter(); media.pause(); loading = true; error(''); reset(); status('Loading');
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(blob); fileName = name;
  $('filename').textContent = name; $('filename').title = name;
  $('placeholder').hidden = true; $                   ('play').disabled = true;
  $('file-note').textContent = 'Use Play & analyze to start. Native playback controls let you pause or seek.';
  media.src = objectUrl; media.load();
}
$('browse').addEventListener('click', () => file.click());
$('demo').addEventListener('click', () => loadClip(demoWav(),'Demo · 125 Hz / 1 kHz / 4 kHz'));
file.addEventListener('change',() => { const selected = file.files?.[0]; if(selected) loadClip(selected,selected.name); file.value=''; });
const box = $('media-box');
box.addEventListener('dragover',e=>{e.preventDefault();box.classList.add('dragging')});
box.addEventListener('dragleave',()=>box.classList.remove('dragging'));
box.addEventListener('drop',e=>{e.preventDefault();box.classList.remove('dragging');const selected=e.dataTransfer?.files[0];if(selected)loadClip(selected,selected.name)});
media.addEventListener('loadedmetadata',()=>{loading=false;$                   ('play').disabled=false;status('Ready');render()});
media.addEventListener('error',()=>{if(!objectUrl)return;loading=false;stopMeter();$                   ('play').disabled=true;status('Unsupported');error('This file cannot be played by your browser. Try an MP4, WAV, MP3 or M4A recording.');});
$                   ('play').addEventListener('click', async()=>{
  if (!objectUrl || loading) return;
  if(!media.paused){media.pause();return;}
  try { error(''); await prepareAudio(); await media.play(); } catch(e){error(e instanceof Error ? e.message : 'Playback could not start. Try another file.');}
});
media.addEventListener('playing',()=>{
  prepareAudio().then(()=>{if(media.paused)return;status('Measuring');$                   ('play').textContent='Pause';startMeter();}).catch(e=>{media.pause();error(e.message || 'Audio analyzer unavailable.');});
});
media.addEventListener('pause',()=>{stopMeter();$                   ('play').textContent='Play & analyze';if(!loading&&objectUrl&&!media.ended)status('Paused');});
media.addEventListener('ended',()=>{stopMeter();$                   ('play').textContent='Play again';status('Complete');if(session.frames>0&&session.rows.every(row=>(row.peak ?? FLOOR)<=FLOOR))error('No measurable audio was found. Check whether the recording has an audio track.');});
media.addEventListener('waiting',()=>{if(!media.paused){stopMeter();status('Buffering')}});
media.addEventListener('seeking',()=>{stopMeter();lastTime=-1;if(!media.paused)status('Seeking')});
media.addEventListener('seeked',()=>{if(!media.paused&&engine){status('Measuring');startMeter()}});
$                   ('reset').addEventListener('click',()=>{reset();if(!media.paused&&engine)startMeter();});
$                   ('export').addEventListener('click',()=>{
  const lines=['Frequency (Hz),Current (dBFS),Peak (dBFS),Minimum (dBFS),Average power (dBFS),Sampled windows',...session.rows.map(row=>[row.hz,row.current?.toFixed(2),row.peak?.toFixed(2),row.min?.toFixed(2),row.avg?.toFixed(2),session.frames].join(','))];
  const url=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/csv'}));
  const a=document.createElement('a');a.href=url;a.download=`${fileName.replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,70)||'freqlab'}-stats.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
window.addEventListener('pagehide',()=>{stopMeter();if(objectUrl)URL.revokeObjectURL(objectUrl)});
if(globalThis.ResizeObserver)new ResizeObserver(render).observe(canvas);
else window.addEventListener('resize',render);
render();
