import { FLOOR, label,                } from './analysis.js';

export function drawSpectrum(canvas                   , rows             ) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const box = canvas.getBoundingClientRect();
  const width = Math.max(260, box.width), height = Math.max(210, box.height);
  const pixels = [Math.round(width * ratio), Math.round(height * ratio)];
  if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) [canvas.width, canvas.height] = pixels;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.clearRect(0,0,width,height);
  const pad = {left: 40, right: 18, top: 20, bottom: 42};
  const chartW = width - pad.left - pad.right, chartH = height - pad.top - pad.bottom;
  const x = (i        ) => pad.left + (chartW * i / Math.max(1, rows.length - 1));
  const y = (value               ) => pad.top + (0 - Math.max(FLOOR, value ?? FLOOR)) / -FLOOR * chartH;
  ctx.font = `${width < 390 ? 10 : 12}px system-ui`;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let value = 0; value >= FLOOR; value -= 20) {
    const yy = y(value);
    ctx.strokeStyle = 'rgba(158,180,223,.12)'; ctx.beginPath(); ctx.moveTo(pad.left,yy); ctx.lineTo(width-pad.right,yy); ctx.stroke();
    ctx.fillStyle = '#93a2bd'; ctx.fillText(`${value}`,pad.left-8,yy);
  }
  rows.forEach((row, i) => {
    ctx.strokeStyle = 'rgba(158,180,223,.07)'; ctx.beginPath(); ctx.moveTo(x(i),pad.top); ctx.lineTo(x(i),y(FLOOR)); ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#aab8d1'; ctx.fillText(label(row.hz),x(i),height-20);
  });
  if (rows.some(row => row.current !== null)) {
    const stroke = ctx.createLinearGradient(pad.left,0,width-pad.right,0);
    stroke.addColorStop(0,'#37e7f5'); stroke.addColorStop(.55,'#7ea4ff'); stroke.addColorStop(1,'#b08aff');
    const path = new Path2D(); rows.forEach((row,i)=>i===0 ? path.moveTo(x(i),y(row.current)) : path.lineTo(x(i),y(row.current)));
    const area = new Path2D(path); area.lineTo(x(rows.length-1),y(FLOOR)); area.lineTo(x(0),y(FLOOR)); area.closePath();
    const fill = ctx.createLinearGradient(0,pad.top,0,y(FLOOR)); fill.addColorStop(0,'rgba(84,178,250,.27)'); fill.addColorStop(1,'rgba(84,178,250,0)');
    ctx.fillStyle = fill; ctx.fill(area);
    ctx.strokeStyle=stroke; ctx.lineWidth=2.4; ctx.shadowColor='#5ad8ff'; ctx.shadowBlur=9; ctx.stroke(path); ctx.shadowBlur=0;
    rows.forEach((row,i)=>{
      ctx.fillStyle='#a9d7ff'; ctx.beginPath(); ctx.arc(x(i),y(row.current),2.6,0,Math.PI*2);ctx.fill();
      if(row.peak!==null){ctx.fillStyle='#ff586d'; ctx.beginPath();ctx.arc(x(i),y(row.peak),4,0,Math.PI*2);ctx.fill();}
    });
  } else {
    ctx.fillStyle = '#91a4c7'; ctx.textAlign='center'; ctx.font='14px system-ui';ctx.fillText('Play a recording to begin measuring',width/2,height/2);
  }
}
