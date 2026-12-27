(()=>{const form=document.querySelector('#pitch-calc');if(!form)return;
const zh=form.dataset.lang==='zh',out=form.querySelector('.calc-out');
const T=zh?{d:'起始槽距',n:'F 数',g:'中心到边缘的槽数',v:'该距离下可见的槽宽',m:'减少摩尔纹可考虑',bad:'请输入大于 0 的焦距、直径和波长。',over:'大于 '}:{d:'Starting pitch',n:'f-number',g:'Grooves, centre to edge',v:'Grooves you can see at that distance',m:'Pitches to try against moiré',bad:'Enter a focal length, diameter and wavelength above 0.',over:'wider than '};
const num=n=>{const v=parseFloat(form.elements[n].value);return v>0?v:null};
const fix=(v,d=2)=>v.toLocaleString(zh?'zh-CN':'en',{minimumFractionDigits:0,maximumFractionDigits:d,useGrouping:false});
function run(){const f=num('f'),D=num('D'),w=num('w'),z=num('z'),p=num('p');out.textContent='';
if(!f||!D||!w){const e=document.createElement('p');e.textContent=T.bad;out.append(e);return;}
const d=1.5*Math.sqrt(w*1e-6*f),rows=[[T.d,fix(d)+' mm'],[T.n,'f/'+fix(f/D)],[T.g,'≈ '+Math.round(D/2/d)]];
if(z)rows.push([T.v,T.over+fix(z*2.91e-4)+' mm']);
if(p)rows.push([T.m,[1,2].map(m=>fix((m+.35)*p,3)+' mm').join(' / ')]);
const dl=document.createElement('dl');for(const [k,v] of rows){const b=document.createElement('div'),a=document.createElement('dt'),c=document.createElement('dd');a.textContent=k;c.textContent=v;b.append(a,c);dl.append(b);}out.append(dl);}
form.addEventListener('input',run);form.addEventListener('submit',e=>e.preventDefault());run();})();
