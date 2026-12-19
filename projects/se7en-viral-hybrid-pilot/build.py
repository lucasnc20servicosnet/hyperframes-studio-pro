import json
t=json.load(open('transcript.json'));D=t['duration']
caps=t['captions11Char']
ch=[]
for i,c in enumerate(caps):
    s=c['start']; e=caps[i+1]['start'] if i+1<len(caps) else c['end']
    ch.append((c['text'].upper(),round(s,3),round(max(e-s,0.2),3)))
capdiv="\n".join(f'<div class="clip cap" id="c{i}" data-start="{s}" data-duration="{d}" data-track-index="6">{x}</div>' for i,(x,s,d) in enumerate(ch))
punch=[0.16,2.22,6.1,10.32,14.84,18.9]
html=f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<style>
@font-face{{font-family:Ed;font-weight:700;src:url(assets/fonts/editorial-roman-bold.woff2)}}
@font-face{{font-family:Ed;font-style:italic;src:url(assets/fonts/editorial-italic.woff2)}}
@font-face{{font-family:In;font-weight:700;src:url(assets/fonts/Inter-700.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;background:#111214}}
.fill{{position:absolute;inset:0;width:1080px;height:1920px}}
.zoom{{position:absolute;inset:0;transform-origin:50% 40%}}
video{{width:1080px;height:1920px;object-fit:cover;position:absolute;inset:0}}
.big{{position:absolute;left:0;width:1080px;text-align:center;top:-30px;font:700 400px/1 Ed;color:#F5F5F2;letter-spacing:-8px;opacity:0;text-shadow:0 20px 60px rgba(0,0,0,.45)}}
.big i{{color:#C8A97E;font-style:italic}}
.cut{{position:absolute;inset:0;opacity:0}}
.cap{{position:absolute;left:0;width:1080px;top:1380px;text-align:center;font:700 84px/1 In;color:#fff;text-shadow:0 6px 24px rgba(0,0,0,.7);opacity:0;letter-spacing:1px}}
.tag{{position:absolute;left:60px;top:170px;font:700 34px In;letter-spacing:8px;color:#C8A97E;opacity:0}}
.pay{{position:absolute;left:0;width:1080px;top:70px;text-align:center;font:700 104px/1.05 Ed;color:#F5F5F2;opacity:0;text-shadow:0 12px 40px rgba(0,0,0,.6)}}
.pay i{{color:#C8A97E}}
.vig{{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(0,0,0,.55) 100%)}}
.grade{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(200,169,126,.10),rgba(26,54,53,.18));mix-blend-mode:soft-light}}
.flash{{position:absolute;inset:0;background:#fff;opacity:0}}
.grain{{position:absolute;inset:-100px;width:1280px;height:2120px;opacity:.14;mix-blend-mode:overlay}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{D}" data-width="1080" data-height="1920" data-fps="30">
<div class="zoom" id="zoom">
 <video id="aroll" class="clip" src="assets/video/aroll.mp4" data-start="0" data-duration="{D}" data-media-start="0" data-track-index="0" muted playsinline></video>
 <div class="big clip" id="big" data-start="2.1" data-duration="4.4" data-track-index="1">43<i>%</i></div>
 <div class="cut" id="cutwrap"><video id="cutout" class="clip" src="assets/video/aroll-cutout.webm" data-start="0" data-duration="6.5" data-media-start="0" data-track-index="2" muted playsinline></video></div>
</div>
<div id="grade" class="grade clip" data-start="0" data-duration="{D}" data-track-index="3"></div>
<div class="tag clip" id="tag" data-start="0.3" data-duration="3" data-track-index="4">SE7EN GESTÃO</div>
<div class="pay clip" id="pay" data-start="10.3" data-duration="5.2" data-track-index="5">Será que o <i>valor</i><br>é do paciente<br>ou <i>nosso?</i></div>
{capdiv}
<svg id="grain" class="grain clip" data-start="0" data-duration="{D}" data-track-index="7"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 -.2"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
<div id="vig" class="vig clip" data-start="0" data-duration="{D}" data-track-index="8"></div>
<div class="flash clip" id="flash" data-start="0" data-duration="{D}" data-track-index="9"></div>
<audio id="voiceover" class="clip" src="assets/audio/voiceover.wav" data-start="0" data-duration="{D}" data-track-index="10" data-volume="1"></audio>
<audio id="bgm-bed" class="clip" src="assets/audio/bgm-bed.wav" data-start="0" data-duration="{D}" data-track-index="11" data-volume="0.55" data-fade-out="1"></audio>
<audio id="sfx-bus" class="clip" src="assets/audio/sfx-bus.wav" data-start="0" data-duration="{D}" data-track-index="12" data-volume="0.8"></audio>
</div>
<script src="assets/vendor/gsap/gsap.min.js"></script>
<script>
const tl=gsap.timeline({{paused:true}});
const P={punch};
tl.set("#zoom",{{scale:1}},0);
P.forEach((p,i)=>{{const z=1.10+(i%2)*0.05;tl.fromTo("#zoom",{{scale:1}},{{scale:z,duration:1.6,ease:"power2.out"}},p);
 if(i<P.length-1)tl.to("#zoom",{{scale:1,duration:.35,ease:"power3.inOut"}},P[i+1]-.35);}});
tl.fromTo("#tag",{{opacity:0,x:-20}},{{opacity:1,x:0,duration:.5,ease:"power3.out"}},.3).to("#tag",{{opacity:0,duration:.3}},2.8);
tl.fromTo("#big",{{opacity:0,scale:1.25,y:40}},{{opacity:1,scale:1,y:0,duration:.35,ease:"expo.out"}},2.2).to("#big",{{opacity:0,duration:.2}},6.3);
tl.set("#cutwrap",{{opacity:1}},0);
tl.fromTo("#flash",{{opacity:0}},{{opacity:.55,duration:.04}},2.2).to("#flash",{{opacity:0,duration:.25}},2.24);
tl.fromTo("#flash",{{opacity:0}},{{opacity:.4,duration:.04,immediateRender:false}},10.3).to("#flash",{{opacity:0,duration:.25}},10.34);
tl.fromTo("#flash",{{opacity:0}},{{opacity:.7,duration:.04,immediateRender:false}},18.9).to("#flash",{{opacity:0,duration:.3}},18.94);
tl.fromTo("#pay",{{opacity:0,y:60,filter:"blur(16px)"}},{{opacity:1,y:0,filter:"blur(0px)",duration:.55,ease:"expo.out"}},10.35).to("#pay",{{opacity:0,duration:.25}},15.2);
document.querySelectorAll(".cap").forEach(c=>{{const s=parseFloat(c.dataset.start),d=parseFloat(c.dataset.duration);
 tl.fromTo(c,{{opacity:0,y:14}},{{opacity:1,y:0,duration:.08,ease:"power2.out"}},s).set(c,{{opacity:0}},s+d-.001);}});
tl.to(".grain",{{x:-40,y:30,duration:{D},ease:"none"}},0);
window.__timelines={{main:tl}};
</script></body></html>'''
open('index.html','w').write(html)
