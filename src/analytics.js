export const mean = a => a.length ? a.reduce((s,v)=>s+v,0)/a.length : 0;
export function summarize(rows){
 const speeds=rows.map(r=>r.speed), n=rows.length;
 const gears=Object.entries(rows.reduce((a,r)=>(a[r.gear]=(a[r.gear]||0)+1,a),{})).map(([gear,count])=>({gear:Number(gear),count}));
 const sections=Array.from({length:10},(_,i)=>{const s=rows.filter(r=>Math.min(9,Math.max(0,Math.ceil(r.rel_distance*10)-1))===i).map(r=>r.speed);return {number:i+1,count:s.length,avg:mean(s),min:s.length?Math.min(...s):null,max:s.length?Math.max(...s):null}});
 return {max:Math.max(...speeds),min:Math.min(...speeds),avg:mean(speeds),braking:rows.filter(r=>r.brake>0).length/n*100,throttle:rows.filter(r=>r.throttle>0).length/n*100,full:rows.filter(r=>r.throttle>=99).length/n*100,gears,sections};
}
export function nearest(rows,t){let lo=0,hi=rows.length-1;while(lo<hi){const m=(lo+hi)>>1;if(rows[m].time<t)lo=m+1;else hi=m;}return lo>0&&Math.abs(rows[lo-1].time-t)<Math.abs(rows[lo].time-t)?lo-1:lo;}
export function validate(rows){const keys=['time','speed','gear','throttle','brake','distance','rel_distance','x','y'];return Array.isArray(rows)&&rows.length>0&&rows.every((r,i)=>keys.every(k=>Number.isFinite(r[k]))&&(!i||r.time>=rows[i-1].time));}
