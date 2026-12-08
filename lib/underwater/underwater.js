var AQ=["display","flex-direction","flex-wrap","justify-content","align-items","align-content","row-gap","column-gap","grid-template-columns","grid-template-rows","grid-template-areas","grid-auto-flow","grid-auto-columns","grid-auto-rows","justify-items","padding-top","padding-right","padding-bottom","padding-left","margin-top","margin-right","margin-bottom","margin-left","box-sizing","text-align","min-height","background-color","background-image","background-size","background-position","background-repeat","background-origin","background-clip"];function QQ(J){return!J||J==="transparent"||/rgba?\([^)]*,\s*0\)$/.test(J)||/\/\s*0\)$/.test(J)}function gJ(){if(typeof document>"u")return!1;let J=document.createElement("canvas");return"onpaint"in J&&typeof J.requestPaint==="function"&&typeof J.updateElementGeometry==="function"&&typeof globalThis.WebGL2RenderingContext?.prototype?.texElementSubImage2D==="function"}function ZQ(){let J=document,$=J.documentElement,Y=J.body,K=window,G=[],q=getComputedStyle($),M=getComputedStyle(Y),j=q.backgroundColor,U=q.backgroundImage,X=!QQ(j)||U!=="none";if(!X)j=M.backgroundColor,U=M.backgroundImage;if(QQ(j)){let k=q.colorScheme||"";j=/dark/.test(k)&&(!/light/.test(k)||matchMedia("(prefers-color-scheme: dark)").matches)?"#121212":"#ffffff"}let V=J.createElement("canvas");V.setAttribute("content","drawable"),V.setAttribute("data-underwater",""),V.style.cssText=`position:fixed;inset:0;width:100%;height:100%;display:block;margin:0;padding:0;border:0;z-index:2147483000;background-color:${j};`;let Z=J.createElement("div");if(Z.setAttribute("drawable",""),Z.setAttribute("data-underwater","stage"),Z.style.cssText=`position:relative;width:100%;height:100%;overflow:hidden;margin:0;padding:0;border:0;background-color:${j};`,U&&U!=="none")Z.style.backgroundImage=U;let W=J.createElement("div");W.setAttribute("data-underwater","scroller"),W.tabIndex=-1,W.style.cssText="position:relative;width:100%;height:100%;overflow:auto;outline:none;margin:0;padding:0;border:0;",W.style.scrollBehavior=q.scrollBehavior,W.style.scrollPaddingTop=q.scrollPaddingTop,W.style.scrollbarGutter=q.scrollbarGutter,W.style.overscrollBehavior=q.overscrollBehaviorY;let B=J.createElement("div");B.setAttribute("data-underwater","body");for(let k of AQ)B.style.setProperty(k,M.getPropertyValue(k));if(!X)B.style.backgroundColor="transparent",B.style.backgroundImage="none";let Q=Y.scrollHeight<=K.innerHeight+1;if(B.style.minHeight=Q?"100%":`max(100%, ${M.minHeight==="auto"?"0px":M.minHeight})`,Q&&M.height!=="auto")B.style.height="100%";B.style.position="relative";let I=Node.prototype,F=I.appendChild,L=I.insertBefore,C=I.removeChild,m=I.replaceChild,N=(k,i)=>{let D=k;if(typeof D.moveBefore==="function")try{D.moveBefore(i,null);return}catch{}F.call(k,i)},T=!1,u=()=>{};return{canvas:V,stage:Z,scroller:W,attach:()=>{if(T)return;T=!0;let k=J.activeElement;for(let R of Array.from(Y.childNodes))N(B,R);if(F.call(W,B),F.call(Z,W),F.call(V,Z),F.call(Y,V),k&&k!==Y&&J.activeElement!==k)try{k.focus({preventScroll:!0})}catch{}let i=$.getAttribute("style"),D=Y.getAttribute("style");$.style.setProperty("overflow","hidden","important"),Y.style.setProperty("overflow","hidden","important");let{scrollX:p,scrollY:c}=K;K.scrollTo(0,0),W.scrollTo(p,c),u=()=>{if($.style.removeProperty("overflow"),Y.style.removeProperty("overflow"),i==null)$.removeAttribute("style");else $.setAttribute("style",i);if(D==null)Y.removeAttribute("style");else Y.setAttribute("style",D)},G.push(u);let f=Y,t={appendChild(R){if(R===V)return F.call(Y,R);return F.call(B,R)},insertBefore(R,P){if(P&&P.parentNode===B)return L.call(B,R,P);if(!P||P===V)return F.call(B,R);return L.call(Y,R,P)},removeChild(R){if(R.parentNode===B)return C.call(B,R);return C.call(Y,R)},replaceChild(R,P){if(P.parentNode===B)return m.call(B,R,P);return m.call(Y,R,P)},append(...R){B.append(...R)},prepend(...R){B.prepend(...R)}};for(let R in t){let P=Object.prototype.hasOwnProperty.call(f,R),e=f[R];f[R]=t[R],G.push(()=>{if(P)f[R]=e;else delete f[R]})}let y=new MutationObserver((R)=>{for(let P of R)P.addedNodes.forEach((e)=>{if(e!==V&&e.parentNode===Y)N(B,e)})});y.observe(Y,{childList:!0}),G.push(()=>y.disconnect());let b={scrollX:{get:()=>W.scrollLeft},scrollY:{get:()=>W.scrollTop},pageXOffset:{get:()=>W.scrollLeft},pageYOffset:{get:()=>W.scrollTop},scrollTo:{value:(...R)=>W.scrollTo(...R)},scroll:{value:(...R)=>W.scrollTo(...R)},scrollBy:{value:(...R)=>W.scrollBy(...R)}};for(let R in b){let P=Object.getOwnPropertyDescriptor(K,R);try{Object.defineProperty(K,R,{configurable:!0,...b[R]}),G.push(()=>{if(P)Object.defineProperty(K,R,P);else delete K[R]})}catch{}}let S=Object.getOwnPropertyDescriptor(J,"scrollingElement");try{Object.defineProperty(J,"scrollingElement",{configurable:!0,get:()=>W}),G.push(()=>{if(S)Object.defineProperty(J,"scrollingElement",S);else delete J.scrollingElement})}catch{}let E=()=>{J.dispatchEvent(new Event("scroll",{bubbles:!0}))};W.addEventListener("scroll",E,{passive:!0}),G.push(()=>W.removeEventListener("scroll",E))},restore:()=>{if(!T)return;let{scrollLeft:k,scrollTop:i}=W,D=J.activeElement;for(let p=G.length-1;p>=0;p--)try{G[p]()}catch{}for(let p of Array.from(B.childNodes)){let c=Y;if(typeof c.moveBefore==="function")try{c.moveBefore(p,V);continue}catch{}L.call(Y,p,V)}if(V.parentNode)C.call(V.parentNode,V);if(K.scrollTo(k,i),u(),D&&D!==Y&&J.activeElement!==D)try{D.focus({preventScroll:!0})}catch{}}}}var iJ={[0]:{length:[94,134],cruise:[0.35,0.55],maxTurn:1.4,schooling:!1,fleeRadius:150,curious:!0,amp:0.09,coast:[1.2,3.2],burst:[0.5,1.4]},[1]:{length:[24,34],cruise:[2.2,3],maxTurn:3.6,schooling:!0,fleeRadius:200,curious:!1,amp:0.08,coast:[0.25,0.7],burst:[0.4,1]},[2]:{length:[46,62],cruise:[0.8,1.2],maxTurn:2.2,schooling:!1,fleeRadius:160,curious:!1,amp:0.07,coast:[0.6,1.6],burst:[0.4,1]}},A=(J,$)=>J+Math.random()*($-J),TQ=()=>(Math.random()+Math.random()+Math.random()-1.5)/0.75,qJ=Math.PI*2;function $Q(J,$){let Y=($-J)%qJ;if(Y>Math.PI)Y-=qJ;if(Y<-Math.PI)Y+=qJ;return Y}class dJ{fish=[];w;h;schoolZ=0.55;schoolZTarget=0.55;schoolTx=0;schoolTy=0;schoolWpT=0;constructor(J,$,Y){this.w=J,this.h=$,this.populate(Y)}populate(J){if(this.fish=[],J<=0)return;let $=Math.max(1,Math.round(J*0.16)),Y=Math.max(1,Math.round(J*0.12)),K=Math.max(0,J-$-Y);for(let j=0;j<$;j++)this.spawn(0);for(let j=0;j<Y;j++)this.spawn(2);let G=A(0.25,0.75)*this.w,q=A(0.25,0.75)*this.h,M=A(0,qJ);for(let j=0;j<K;j++){let U=this.spawn(1);U.x=G+A(-60,60),U.y=q+A(-40,40),U.a=M+A(-0.25,0.25)}this.schoolTx=G,this.schoolTy=q}spawn(J){let $=iJ[J],Y=A($.length[0],$.length[1]),K={x:A(0.1,0.9)*this.w,y:A(0.1,0.9)*this.h,z:A(0.25,0.8),zTarget:A(0.25,0.8),a:A(0,qJ),v:0,cruise:A($.cruise[0],$.cruise[1])*Y,turn:0,phase:A(0,qJ),L:Y,species:J,seed:Math.random(),flee:0,nextZ:A(3,9),mode:"burst",modeT:A(0,1),thrust:0.5,tx:0,ty:0,wpT:0,wx:NaN,wy:NaN,roll:0,pec:0.3,finPhase:A(0,qJ),pitch:0,startle:0,startleDir:1,bend:0,fancy:J===0&&Math.random()<0.3,nibbleT:A(8,30),nibble:-1,biteT:0};return K.v=K.cruise,this.pickWaypoint(K),this.fish.push(K),K}margin(J){return Math.max(40,Math.min(this.w,this.h)*0.08)+J*0.4}pickWaypoint(J,$){let Y=this.margin(J.L),K=this.w,G=this.h,q=Math.min(K,G);for(let M=0;M<10;M++){let j=J.a+TQ()*(M<6?0.9:2.2),U=A(0.35,0.9)*q+J.L*2,X=J.x+Math.cos(j)*U,V=J.y+Math.sin(j)*U;if(X<Y||V<Y||X>K-Y||V>G-Y)continue;if($&&Math.hypot(X-$.x,V-$.y)<220)continue;J.tx=X,J.ty=V,J.wpT=A(5,12);return}J.tx=A(Y,Math.max(Y+1,K-Y)),J.ty=A(Y,Math.max(Y+1,G-Y)),J.wpT=A(5,12)}resize(J,$){let Y=J/this.w,K=$/this.h;for(let G of this.fish)G.x*=Y,G.y*=K,G.tx*=Y,G.ty*=K,G.wx=NaN;this.schoolTx*=Y,this.schoolTy*=K,this.w=J,this.h=$}update(J,$,Y,K,G,q=[],M){if(J=Math.min(J,0.05),J<=0)return;let j=this.fish,U=this.w,X=this.h;if(Math.random()<J*0.1)this.schoolZTarget=A(0.3,0.75);this.schoolZ+=(this.schoolZTarget-this.schoolZ)*J*0.3,this.schoolWpT-=J;let V=0,Z=0,W=0;for(let B of j)if(B.species===1)V+=B.x,Z+=B.y,W++;if(W){if(V/=W,Z/=W,this.schoolWpT<=0||Math.hypot(this.schoolTx-V,this.schoolTy-Z)<80){let B=this.margin(30);this.schoolTx=A(B,Math.max(B+1,U-B)),this.schoolTy=A(B,Math.max(B+1,X-B)),this.schoolWpT=A(6,14)}}for(let B=0;B<j.length;B++){let Q=j[B],I=iJ[Q.species],F=Q.seed*100;Q.wpT-=J;let L=I.schooling?this.schoolTx:Q.tx,C=I.schooling?this.schoolTy:Q.ty,m=Q.L*0.38*(1+(0.5-Q.z)*0.14)*Math.cos(Q.pitch),N=Q.x+Math.cos(Q.a)*m,T=Q.y+Math.sin(Q.a)*m,u=!1;if(Q.species===0&&M&&Q.flee<0.4){let x=-1,h=560,o=1/0;if(M.pellets.forEach((_,a)=>{if(_.z<0||_.delay>0)return;let r=Math.hypot(_.x-N,_.y-T),d=r+Math.abs(_.z-Q.z)*250;if(r<560&&d<o)o=d,h=r,x=a}),x>=0){let _=M.pellets[x];if(u=!0,Q.nibble=-1,L=_.x,C=_.y,Q.zTarget=Math.max(0.04,Math.min(0.92,_.z)),Q.nextZ=4,Q.mode==="hover")Q.mode="burst";if(h<Q.L*0.9&&Q.mode==="burst")Q.mode="coast",Q.modeT=0.6;if(Q.biteT-=J,h<Q.L*0.12+_.r&&Math.abs(_.z-Q.z)<0.12&&Q.biteT<=0){if(M.suck(x,N,T,Q.z,35*J),Math.hypot(_.x-N,_.y-T)<_.r*0.5+1.5){if(M.eat(x),_.z<0.12)G.push({x:N,y:T,strength:3});Q.biteT=0.3}}}else if(Q.nibble<0&&M.leaves.length){if(Q.nibbleT-=J,Q.nibbleT<=0){let _=0,a=1/0;M.leaves.forEach((r,d)=>{let $J=Math.hypot(r.x-Q.x,r.y-Q.y);if($J<a)a=$J,_=d}),Q.nibble=a<Math.min(U,X)*0.9?_:-1,Q.nibbleT=A(20,50),Q.wpT=14}}if(!u&&Q.nibble>=0){let _=M.leaves[Q.nibble];if(!_||Q.wpT<=0)Q.nibble=-1,this.pickWaypoint(Q);else{u=!0;let a=Q.x-_.x,r=Q.y-_.y,d=Math.hypot(a,r)||1;if(L=_.x+a/d*_.r*0.75,C=_.y+r/d*_.r*0.75,Q.zTarget=0.05,Q.nextZ=4,Math.hypot(L-N,C-T)<Q.L*0.35&&Q.z<0.25){if(Q.mode!=="hover")Q.mode="hover",Q.modeT=A(2.5,4.5),Q.biteT=A(0.2,0.5);if(Q.biteT-=J,Q.biteT<=0){Q.biteT=A(0.35,0.9),G.push({x:N,y:T,strength:1.6});let z=A(5,10);M.nudge(Q.nibble,N,T,Math.cos(Q.a)*z,Math.sin(Q.a)*z)}if(Q.modeT<0.2)Q.nibble=-1,Q.zTarget=A(0.3,0.7),this.pickWaypoint(Q)}}}}let g=L-Q.x,n=C-Q.y;if(u)g=L-N,n=C-T;let k=Math.hypot(g,n)||1;if(!I.schooling&&!u&&(k<Q.L*1.2||Q.wpT<=0)){if(I.curious&&Q.mode!=="hover"&&Math.random()<0.35&&Q.flee<0.05)Q.mode="hover",Q.modeT=A(2,5);this.pickWaypoint(Q)}let i=0.18*Math.sin($*0.37+F)+0.1*Math.sin($*0.83+F*2.3),D=Math.atan2(n,g)+i,p=Math.cos(D),c=Math.sin(D),f=0,t=0,y=0,b=0,S=0;for(let x=0;x<j.length;x++){if(B===x)continue;let h=j[x],o=h.x-Q.x,_=h.y-Q.y,a=o*o+_*_,r=(Q.L+h.L)*(Q.species===h.species?0.5:0.75);if(a<r*r&&a>0.0001){let d=Math.sqrt(a),$J=(o*Math.cos(Q.a)+_*Math.sin(Q.a))/d,z=(1-d/r)*(0.8+1.6*Math.max(0,Math.min(1,($J+0.5)/0.6)));p-=o/d*z,c-=_/d*z}if(I.schooling&&h.species===Q.species&&a<8100)f+=Math.cos(h.a),t+=Math.sin(h.a),y+=h.x,b+=h.y,S++}if(S>0){let x=Math.hypot(f,t)||1;p+=f/x*1.6,c+=t/x*1.6;let h=y/S-Q.x,o=b/S-Q.y,_=Math.hypot(h,o)||1;p+=h/_*Math.min(1,_/40)*0.8,c+=o/_*Math.min(1,_/40)*0.8}let E=this.margin(Q.L)*0.5;if(Q.x<E)p+=(E-Q.x)/E*2;if(Q.x>U-E)p-=(Q.x-(U-E))/E*2;if(Q.y<E)c+=(E-Q.y)/E*2;if(Q.y>X-E)c-=(Q.y-(X-E))/E*2;let R=0,P=0,e=0,l=(x,h,o,_)=>{let a=Q.x-x,r=Q.y-h,d=Math.hypot(a,r);if(d>=o||d<0.001)return;let $J=1-d/o;P+=a/d*$J*_,e+=r/d*$J*_,R=Math.max(R,$J*_)};for(let x of K)l(x.x,x.y,I.fleeRadius*1.5,Math.min(2,x.strength));let ZJ=Q.species===0&&Y.fed<5;if(Y.inside&&!ZJ){let x=Math.min(1.5,Y.speed/1000);l(Y.x,Y.y,I.fleeRadius*(0.8+0.5*x),0.7+x)}if(R>0.02){if(p+=P*6,c+=e*6,R>0.25&&Q.flee<0.3&&Q.startle===0)Q.startle=1,Q.startleDir=$Q(Q.a,Math.atan2(e,P))>=0?1:-1;if(R>0.25&&Q.flee<0.3&&!I.schooling)this.pickWaypoint(Q,Y.inside?Y:void 0);if(Q.flee=Math.max(Q.flee,Math.min(1.5,R*1.4)),Q.zTarget=Math.min(0.9,Q.zTarget+R*J*1.2),Q.mode!=="burst"&&R>0.15)Q.mode="burst",Q.modeT=A(0.6,1.2)}Q.modeT-=J;let MJ=0,FJ=0.9,jJ=Q.flee>0.08;if(Q.mode==="burst"){if(MJ=jJ?1:0.75,Q.modeT<=0&&!jJ)Q.mode="coast",Q.modeT=A(I.coast[0],I.coast[1])}else if(Q.mode==="coast"){if(MJ=I.schooling?0.25:0.04,FJ=0.6,Q.modeT<=0||Q.v<Q.cruise*0.45)Q.mode="burst",Q.modeT=A(I.burst[0],I.burst[1])}else if(MJ=0.12,FJ=2.2,Q.modeT<=0)Q.mode="burst",Q.modeT=A(I.burst[0],I.burst[1]);Q.thrust+=(MJ-Q.thrust)*Math.min(1,J*4);let PJ=Q.cruise*(1.35+Q.flee*2.2),_J=Q.thrust*PJ*2.2;Q.v+=(_J-Q.v*FJ*(Q.mode==="hover"?1:Q.thrust>0.3?2.2:1))*J,Q.v=Math.max(Q.mode==="hover"?3:6,Math.min(PJ,Q.v));let bJ=Math.atan2(c,p),BJ=$Q(Q.a,bJ);if(Math.abs(BJ)>2.3&&Math.abs(Q.turn)>0.05&&Math.sign(BJ)!==Math.sign(Q.turn))BJ-=Math.sign(BJ)*qJ;let CJ=Math.min(1,0.25+Q.v/Q.cruise*0.6+Q.thrust*0.4),GJ=I.maxTurn*CJ*(jJ?2.4:1)*(Q.mode==="hover"?0.35:1),kJ=Math.max(-GJ,Math.min(GJ,BJ*1.8));if(Q.turn+=(kJ-Q.turn)*Math.min(1,J*(jJ?10:3)),Q.a+=Q.turn*J,Q.v*=1-Math.min(0.5,Math.abs(Q.turn)*0.12*J),Q.flee=Math.max(0,Q.flee-J*0.7),Q.startle>0){let x=Q.startle;Q.startle=Math.max(0,Q.startle-J*3);let h=(o)=>Math.min(1,(1-o)/0.35);if(Q.a+=Q.startleDir*1.3*(h(Q.startle)-h(x)),Q.turn=Q.startleDir*I.maxTurn*2,x>0.65&&Q.startle<=0.65)Q.v=Q.cruise*(1.35+Q.flee*2.2);if(Q.startle===0)Q.startle=-1.5}else if(Q.startle<0)Q.startle=Math.min(0,Q.startle+J);let xJ=Math.max(-1.1,Math.min(1.1,Q.turn/Math.max(Q.v,0.5*Q.cruise)*Q.L*0.6));Q.bend+=(xJ-Q.bend)*Math.min(1,J*5);let HJ=Math.max(-0.5,Math.min(0.5,-Q.turn*0.22*Math.min(1.3,Q.v/Q.cruise)));Q.roll+=(HJ-Q.roll)*Math.min(1,J*5);let AJ=Math.max(0,Math.min(1,1-Q.v/Q.cruise)),hJ=Q.mode==="hover"?1:jJ?0:Q.mode==="coast"?0.5+0.5*AJ:0.3+0.3*AJ;Q.pec+=(hJ-Q.pec)*Math.min(1,J*6),Q.finPhase+=J*qJ*(0.4+1.4*Q.pec)*(0.4+6/Math.sqrt(Q.L)),Q.x+=Math.cos(Q.a)*Q.v*J,Q.y+=Math.sin(Q.a)*Q.v*J,Q.x=Math.max(-Q.L,Math.min(U+Q.L,Q.x)),Q.y=Math.max(-Q.L,Math.min(X+Q.L,Q.y));let TJ=(0.5+1.5*Q.thrust)*(0.4+16/Math.sqrt(Q.L))*0.6+Math.abs(Q.turn)*0.25;if(Q.phase+=J*qJ*TJ,Q.nextZ-=J,Q.nextZ<=0)Q.zTarget=A(0.2,0.85),Q.nextZ=A(5,12);let EJ=((I.schooling?this.schoolZ:Q.zTarget)-Q.z)*J*(u?0.9:0.3);Q.z+=EJ,Q.z=Math.max(0.06,Math.min(0.92,Q.z));let fJ=Math.max(-0.35,Math.min(0.35,EJ/Math.max(J,0.001)*2.5));Q.pitch+=(fJ-Q.pitch)*Math.min(1,J*2);let YJ=Q.x+Math.cos(Q.a)*Q.L*0.3,KJ=Q.y+Math.sin(Q.a)*Q.L*0.3;if(Number.isNaN(Q.wx))Q.wx=YJ,Q.wy=KJ;let JJ=Math.max(5,Q.L*0.18),LJ=Math.hypot(YJ-Q.wx,KJ-Q.wy);if(LJ>JJ*0.5){let x=Math.min(1.2,Q.L/90),h=1-0.8*Q.z;if(LJ<JJ*6&&YJ>-JJ&&KJ>-JJ&&YJ<U+JJ&&KJ<X+JJ)q.push({x0:Q.wx,y0:Q.wy,x1:YJ,y1:KJ,r:JJ,s:-0.022*x*h*(0.5+Q.thrust)*Math.min(LJ/JJ,2.5)});Q.wx=YJ,Q.wy=KJ}}}write(J){let $=this.fish.slice().sort((K,G)=>G.z-K.z),Y=0;for(let K of $){let G=iJ[K.species],q=K.bend;if(K.startle>0){let M=1-K.startle,j=M<0.35?M/0.35:K.startle/0.65;q=Math.max(-2,Math.min(2,q*(1-j)+K.startleDir*2*j))}J[Y++]=K.x,J[Y++]=K.y,J[Y++]=K.a,J[Y++]=K.L,J[Y++]=K.phase,J[Y++]=q,J[Y++]=K.z,J[Y++]=K.species,J[Y++]=K.seed,J[Y++]=G.amp*(0.15+0.85*K.thrust)*(1+K.flee*0.3),J[Y++]=K.thrust,J[Y++]=K.fancy?1:0,J[Y++]=K.roll,J[Y++]=K.pec,J[Y++]=K.finPhase,J[Y++]=K.pitch}return $.length}}var KQ=64;var GQ=10,nJ=32;var SQ=Math.sqrt(0.4372186444960827),IJ={zenith:[0.24,0.3,0.4],horizon:[0.55,0.58,0.62],floor:[0.3,0.33,0.35]};function vQ(J,$,Y){let K=$/Y*Math.sqrt(Math.max(0,1-J*J));if(K>=1)return 1;let G=Math.sqrt(1-K*K),q=($*J-Y*G)/($*J+Y*G),M=($*G-Y*J)/($*G+Y*J);return 0.5*(q*q+M*M)}function YQ(J,$,Y){if(J<=SQ){Y[0]=$.floor[0],Y[1]=$.floor[1],Y[2]=$.floor[2];return}let K=Math.sqrt(1-J*J),G=Math.min(1,1.333*K),q=Math.sqrt(1-G*G),M=vQ(J,1.333,1),j=(1-M)*1.333*1.333,U=Math.pow(1-q,1.5);for(let X=0;X<3;X++){let V=$.zenith[X]+($.horizon[X]-$.zenith[X])*U;Y[X]=V*j+$.floor[X]*M}}function XQ(J,$){let Y=J;return Y=(Y<<16|Y>>>16)>>>0,Y=((Y&1431655765)<<1|(Y&2863311530)>>>1)>>>0,Y=((Y&858993459)<<2|(Y&3435973836)>>>2)>>>0,Y=((Y&252645135)<<4|(Y&4042322160)>>>4)>>>0,Y=((Y&16711935)<<8|(Y&4278255360)>>>8)>>>0,[J/$,Y/4294967296]}function qQ(J,$,Y){let K=Y*Y,G=2*Math.PI*J,q=Math.sqrt((1-$)/(1+(K*K-1)*$)),M=Math.sqrt(1-q*q);return[M*Math.cos(G),M*Math.sin(G),q]}function VQ(J=IJ){let $=new Float32Array(2560),Y=[0,0,0],K=192;for(let q=0;q<8;q++){let M=Math.max(0.03,q/7);for(let j=0;j<64;j++){let U=j/63*2-1,X=Math.sqrt(Math.max(0,1-U*U)),V=0,Z=0,W=0,B=0;for(let I=0;I<192;I++){let[F,L]=XQ(I,192),C=qQ(F,L,M),m=2*C[2]*C[0],N=2*C[2]*C[2]-1;if(N<=0)continue;let T=-m*X+N*U;YQ(T,J,Y),V+=Y[0]*N,Z+=Y[1]*N,W+=Y[2]*N,B+=N}let Q=(q*64+j)*4;$[Q]=V/B,$[Q+1]=Z/B,$[Q+2]=W/B,$[Q+3]=1}}let G=48;for(let q=0;q<64;q++){let M=q/63*2-1,j=Math.sqrt(Math.max(0,1-M*M)),U=0,X=0,V=0,Z=0;for(let W=0;W<G;W++){let B=Math.sqrt((W+0.5)/G),Q=Math.sqrt(1-B*B);for(let I=0;I<16;I++){let F=(I+0.5)/16*2*Math.PI,L=Q*Math.cos(F),C=B,m=-L*j+C*M;YQ(m,J,Y),U+=Y[0],X+=Y[1],V+=Y[2],Z++}}for(let W of[8,9]){let B=(W*64+q)*4;$[B]=U/Z,$[B+1]=X/Z,$[B+2]=V/Z,$[B+3]=1}}return $}function MQ(){let J=new Float32Array(4096),$=128;for(let Y=0;Y<32;Y++){let K=Math.max(0.03,(Y+0.5)/32),q=K*K/2;for(let M=0;M<32;M++){let j=(M+0.5)/32,U=Math.sqrt(1-j*j),X=j,V=0,Z=0;for(let B=0;B<128;B++){let[Q,I]=XQ(B,128),F=qQ(Q,I,K),L=U*F[0]+X*F[2],C=2*L*F[2]-X;if(C<=0)continue;let m=C,N=F[2],T=j/(j*(1-q)+q),u=m/(m*(1-q)+q),g=T*u*Math.max(L,0)/(N*j),n=Math.pow(1-Math.max(L,0),5);V+=(1-n)*g,Z+=n*g}let W=(Y*32+M)*4;J[W]=V/128,J[W+1]=Z/128,J[W+2]=0,J[W+3]=1}}return J}var oJ=(J)=>`vec3(${J.map(($)=>$.toFixed(4)).join(", ")})`,wQ=(J,$)=>IJ.zenith[$]+(IJ.horizon[$]-IJ.zenith[$])*Math.pow(1-J,1.5),mQ=[0,1,2].map((J)=>{let $=0,Y=64;for(let K=0;K<Y;K++){let G=(K+0.5)/Y;$+=wQ(G,J)*G*(2/Y)}return $}),jQ=`
vec3 skyAir(float z) {
  return mix(${oJ(IJ.zenith)}, ${oJ(IJ.horizon)}, pow(1.0 - clamp(z, 0.0, 1.0), 1.5));
}
// irradiance / π for a surface facing N: sky above, the pale water below
vec3 skyIrrAir(vec3 N) {
  return mix(vec3(0.16, 0.18, 0.19), ${oJ(mQ)}, clamp(N.z * 0.5 + 0.5, 0.0, 1.0));
}
`,wJ=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,BQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uDamping;
uniform float uWaveK; // (c*dt/dx)^2 * 4, <= 2 for stability
uniform vec2 uView;
uniform int uPadCount;
uniform vec3 uPads[8];  // floating pads: x, y (px, y up), radius
void main() {
  vec4 c = texture(uState, vUv);
  // A floating pad pins the surface under it: ripples die out beneath it
  // and partly reflect from its edge, so the water around a pad is calmer.
  float pin = 0.0;
  vec2 p = vUv * uView;
  for (int i = 0; i < 8; i++) {
    if (i >= uPadCount) break;
    pin = max(pin, 1.0 - smoothstep(uPads[i].z * 0.7, uPads[i].z * 0.95, length(p - uPads[i].xy)));
  }
  float avg = (
    texture(uState, vUv - vec2(uTexel.x, 0.0)).r +
    texture(uState, vUv + vec2(uTexel.x, 0.0)).r +
    texture(uState, vUv - vec2(0.0, uTexel.y)).r +
    texture(uState, vUv + vec2(0.0, uTexel.y)).r
  ) * 0.25;
  c.g += (avg - c.r) * uWaveK;
  c.g *= uDamping * (1.0 - 0.25 * pin);
  c.r += c.g;
  c.r *= 0.9985 * (1.0 - 0.06 * pin);
  o = c;
}`,WJ=16,WQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uState;
uniform vec2 uView;
uniform int uCount;
uniform vec4 uSeg[${WJ}];  // x0, y0, x1, y1 (px, y up)
uniform vec2 uSegP[${WJ}]; // radius px, strength
void main() {
  vec4 c = texture(uState, vUv);
  vec2 p = vUv * uView;
  for (int i = 0; i < ${WJ}; i++) {
    if (i >= uCount) break;
    vec4 sg = uSeg[i];
    vec2 ab = sg.zw - sg.xy;
    float h = clamp(dot(p - sg.xy, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
    float r = length(p - sg.xy - ab * h) / uSegP[i].x;
    float k = max(0.0, 1.0 - r);
    k = 0.5 - cos(k * 3.14159265) * 0.5;
    c.r += k * uSegP[i].y;
  }
  o = c;
}`,zJ=24,zQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSim;
uniform vec2 uSimSize;
uniform vec2 uView;
uniform float uTime;
uniform float uSimScale;
uniform float uWaveAmp;
uniform vec4 uWaves[${zJ}];  // dir.xy, k, steepness
uniform vec2 uWavesW[${zJ}]; // omega, phase
void main() {
  // A slow current carries the whole wave field along (it follows the
  // wind direction used to build the spectrum).
  vec2 p = vUv * uView - vec2(0.79, -0.61) * 60.0 * uTime;
  // Gentle domain warp breaks up the regularity of the sum of sines.
  vec2 q = p + 18.0 * vec2(
    sin(p.y * 0.0041 + uTime * 0.13),
    sin(p.x * 0.0037 - uTime * 0.11)
  );
  float h = 0.0;
  vec2 g = vec2(0.0);
  for (int i = 0; i < ${zJ}; i++) {
    vec4 w = uWaves[i];
    float th = w.z * dot(w.xy, q) - uWavesW[i].x * uTime + uWavesW[i].y;
    float a = w.w / w.z * uWaveAmp;
    h += a * sin(th);
    g += a * w.z * w.xy * cos(th);
  }
  vec2 tx = 1.0 / uSimSize;
  float c = texture(uSim, vUv).r;
  float l = texture(uSim, vUv - vec2(tx.x, 0.0)).r;
  float r = texture(uSim, vUv + vec2(tx.x, 0.0)).r;
  float d = texture(uSim, vUv - vec2(0.0, tx.y)).r;
  float u = texture(uSim, vUv + vec2(0.0, tx.y)).r;
  vec2 cell = uView / uSimSize;
  vec2 gs = vec2((r - l) / (2.0 * cell.x), (u - d) / (2.0 * cell.y)) * uSimScale;
  // Soft-limit very steep interactive slopes so splashes stay coherent.
  gs = gs / (1.0 + length(gs) * 0.6);
  // RG: total slope (drives caustics), BA: interactive part only.
  o = vec4(g + gs, gs);
}`,OQ=`#version 300 es
precision highp float;
uniform sampler2D uSurface;
uniform ivec2 uGrid;
uniform vec2 uView;
uniform vec3 uSun;     // unit vector towards the sun
uniform float uIor;
uniform float uDepth;  // px
uniform float uMargin;
uniform sampler2D uOcc;      // fish silhouettes: A = coverage, R = depth * A
uniform float uShadowFloor;  // px from the surface to the page, for shadows
uniform float uOccTexel;     // css px per occluder texel
out vec2 vOld;
out vec2 vNew;
out float vOcc;
void main() {
  int gx = gl_VertexID % (uGrid.x + 1);
  int gy = gl_VertexID / (uGrid.x + 1);
  vec2 uv = vec2(float(gx), float(gy)) / vec2(uGrid) * (1.0 + 2.0 * uMargin) - uMargin;
  vec4 S = texture(uSurface, uv);
  // Interactive ripples are steep and local; half weight keeps their
  // caustics as rings of light instead of blown-out hot spots.
  vec2 s = S.xy - S.zw * 0.5;
  vec3 n = normalize(vec3(-s, 1.0));
  vec3 L = -uSun;
  vec3 t = refract(L, n, 1.0 / uIor);
  vec3 t0 = refract(L, vec3(0.0, 0.0, 1.0), 1.0 / uIor);
  vec2 dir = t.xy / -t.z;
  vec2 off = (dir - t0.xy / -t0.z) * uDepth;
  vec2 p = uv * uView;
  vOld = p;
  vNew = p + off;
  // Does a fish block this ray on its way down? Fish live at various
  // depths, so probe three depth planes and weight each hit by how close
  // that fish's depth is to the plane. Higher fish cast softer shadows.
  float occ = 0.0;
  // (plane 0 is the surface itself, for floating leaves)
  for (int k = 0; k < 4; k++) {
    float zk = 0.3 * float(k);
    float h = (1.0 - zk) * uShadowFloor;
    // Shadows land closer under the fish than the true sun slant would put
    // them (easier to read), but still blur with the full height.
    vec2 q = (vNew - dir * h * 0.3) / uView;
    float lod = clamp(log2(1.0 + h * 0.15 / uOccTexel), 0.0, 6.0);
    vec4 o = textureLod(uOcc, q, lod);
    float zf = o.r / max(o.a, 1e-3);
    occ += o.a * clamp(1.0 - abs(zf - zk) / 0.3, 0.0, 1.0);
  }
  vOcc = clamp(occ, 0.0, 1.0);
  gl_Position = vec4(vNew / uView * 2.0 - 1.0, 0.0, 1.0);
}`,RQ=`#version 300 es
precision highp float;
in vec2 vOld;
in vec2 vNew;
in float vOcc;
out vec4 o;
uniform float uScale;
void main() {
  vec2 ox = dFdx(vOld), oy = dFdy(vOld);
  vec2 nx = dFdx(vNew), ny = dFdy(vNew);
  float a0 = abs(ox.x * oy.y - ox.y * oy.x);
  float a1 = abs(nx.x * ny.y - nx.y * ny.x);
  float I = min(a0 / max(a1, 1e-6), 24.0);
  o = vec4(vec3(I), I * (1.0 - vOcc)) * uScale;
}`,aJ=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
`,UQ=`
// Khronos PBR Neutral: leaves base colours alone, rolls off highlights
vec3 pbrNeutral(vec3 color) {
  const float startCompression = 0.8 - 0.04;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
`,HQ=`
// Species shape parameters, in units of body length.
struct Sp {
  float W;        // max body half width
  float tailSpan; // caudal fin half span
  float fork;     // caudal fork depth (0 = straight, <0 rounded)
  float pec;      // pectoral fin length
  float tail0;    // where the caudal fin starts
  float tailEnd;  // where it ends (1 for all but butterfly koi)
};
// bf: butterfly koi, the long-finned variety, whose fins trail like veils
Sp species(float id, float bf) {
  if (id < 0.5) {
    if (bf > 0.5) return Sp(0.13, 0.27, -0.15, 0.27, 0.76, 1.42);
    return Sp(0.135, 0.22, 0.2, 0.165, 0.76, 1.0);         // koi
  }
  if (id < 1.5) return Sp(0.082, 0.13, 0.62, 0.06, 0.79, 1.0);  // sardine
  return Sp(0.215, 0.16, 0.18, 0.08, 0.79, 1.0);                // tang
}
const float BODY_END = 0.86;
float pedW(float id) { return id < 0.5 ? 0.3 : (id < 1.5 ? 0.22 : 0.2); }
float bodyW(float s, Sp sp, float id) {
  if (s < 0.0 || s > BODY_END) return 0.0;
  float hl = id > 1.5 ? 0.34 : 0.3;
  float nose = id > 0.5 && id < 1.5 ? 0.75 : 0.55;
  float x = clamp(s / hl, 0.0, 1.0);
  // koi have a blunt, rounded head; the others a pointier snout
  float front = id < 0.5 ? sqrt(x * (2.0 - x)) * (0.9 + 0.1 * x) : pow(x, nose);
  float t = clamp((s - hl) / (BODY_END - 0.04 - hl), 0.0, 1.0);
  float back = mix(1.0, pedW(id), t * t * (3.0 - 2.0 * t));
  float tip = sqrt(clamp((BODY_END - s) / 0.05, 0.0, 1.0));
  return sp.W * front * back * mix(0.55, 1.0, tip);
}
float extent(float s, Sp sp, float id) {
  float e = bodyW(clamp(s, 0.0, BODY_END), sp, id);
  float pecE = (sp.W + sp.pec) * smoothstep(0.1, 0.18, s) * (1.0 - smoothstep(0.34 + sp.pec, 0.5 + sp.pec, s));
  float tailE = sp.tailSpan * 1.1 * smoothstep(sp.tail0 - 0.1, sp.tail0 + 0.12, s);
  return max(max(e, pecE), tailE) + 0.03;
}
float spineY(float s, float ph, float bend, float amp) {
  float env = 0.12 + 0.88 * s * s;
  float x = 0.38 - s;
  return amp * env * sin(6.2831853 * 0.85 * s - ph) + 0.5 * bend * x * x;
}
`,IQ=`#version 300 es
precision highp float;
layout(location = 0) in vec4 iA; // x, y (px, y down), angle, length
layout(location = 1) in vec4 iB; // phase, bend, z, species
layout(location = 2) in vec4 iC; // seed, amp, thrust, -
layout(location = 3) in vec4 iD; // roll, pectoral spread, fin phase, pitch
uniform vec2 uView;
uniform int uSeg;
uniform float uShadow;
out vec2 vBody;
out vec2 vScreen;
out vec2 vFwd;
flat out vec4 vB;
flat out vec4 vC;
flat out vec4 vD;
${HQ}
void main() {
  int seg = gl_VertexID / 2;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float id = iB.w;
  float bf = iC.w;
  Sp sp = species(id, bf);
  float s = mix(-0.05, sp.tailEnd + 0.04, float(seg) / float(uSeg - 1));
  float E = extent(s, sp, id);
  float ph = iB.x, bend = iB.y, amp = iC.y;
  float y = spineY(s, ph, bend, amp);
  float dyds = (spineY(s + 0.01, ph, bend, amp) - spineY(s - 0.01, ph, bend, amp)) / 0.02;
  vec2 nrm = normalize(vec2(dyds, 1.0));
  vec2 local = vec2(0.38 - s, y) + nrm * side * E;
  // The caudal fin is thin and lags the body wave, so it trails and cups,
  // and its two lobes don't move quite together.
  float tf = clamp((s - sp.tail0) / (sp.tailEnd - sp.tail0), 0.0, 1.0);
  local.y += (amp + 0.012) * 0.8 * tf * tf * sin(6.2831853 * 0.85 * s - ph - 1.5);
  // a veil tail is long and soft: the wave keeps travelling down it, so it
  // ripples and trails behind
  local.y += bf * (amp * 0.8 + 0.018) * tf * tf * sin(6.2831853 * 0.6 * s - ph * 0.8 - 2.2 - tf * 2.5);
  // Pitching up or down foreshortens the body a little.
  local.x *= cos(iD.w);
  vBody = vec2(s, side * E);
  float z = iB.z;
  // Closer to the surface (and the viewer) reads slightly larger.
  float L = iA.w * (1.0 + (0.5 - z) * 0.14);
  vec2 dir = vec2(cos(iA.z), sin(iA.z));
  vec2 perp = vec2(-dir.y, dir.x);
  vec2 world = iA.xy + (dir * local.x + perp * local.y) * L;
  // Local heading of the bent body, for lighting.
  vFwd = normalize(dir - perp * dyds);
  vScreen = vec2(world.x / uView.x, 1.0 - world.y / uView.y);
  vB = iB;
  vC = iC;
  vD = iD;
  gl_Position = vec4(vScreen * 2.0 - 1.0, 0.0, 1.0);
}`,NQ=`#version 300 es
precision highp float;
in vec2 vBody;
in vec2 vScreen;
in vec2 vFwd;
flat in vec4 vB;
flat in vec4 vC;
flat in vec4 vD;
out vec4 o;
uniform float uShadow;
uniform sampler2D uCaustic;
uniform float uCausticDecode;
uniform vec3 uTint;
uniform float uDepthM;
uniform vec3 uWater;
uniform float uTime;
uniform sampler2D uEnv;     // prefiltered underwater environment (see ibl.ts)
uniform sampler2D uDFG;     // split-sum BRDF table
uniform sampler2D uSurface; // water surface slopes
uniform vec3 uSunAir;       // towards the sun, above the water
${HQ}
${aJ}

// Every distance below is in body lengths, so edges are antialiased over a
// fixed pixel width (fwidth of the distance itself blows up wherever a
// profile has a vertical tangent, like the tail root, and leaves streaks).
float gPx = 1e-3;
float aaStep(float d) {
  return 1.0 - smoothstep(-gPx, gPx, d);
}
vec3 toLin(vec3 c) { return pow(c, vec3(2.2)); }

// ---- shading model: Filament's standard model (GGX, height-correlated
// Smith, Schlick, multiscatter energy compensation) with a clear coat, lit
// by an analytic sun and a prefiltered environment (split-sum IBL).
const float PI = 3.14159265;
float sq(float x) { return x * x; }
vec3 envSpec(vec3 R, float rough) {
  float x = (clamp(R.z * 0.5 + 0.5, 0.0, 1.0) * 63.0 + 0.5) / 64.0;
  float y = (clamp(rough, 0.0, 1.0) * 7.0 + 0.5) / 10.0;
  return texture(uEnv, vec2(x, y)).rgb;
}
// irradiance / π: the radiance of a white Lambertian surface facing N
vec3 envIrr(vec3 N) {
  float x = (clamp(N.z * 0.5 + 0.5, 0.0, 1.0) * 63.0 + 0.5) / 64.0;
  return texture(uEnv, vec2(x, 0.95)).rgb;
}
// a2 already includes the specular antialiasing widening
float D_GGX(float NoH, float a2) {
  float f = (NoH * a2 - NoH) * NoH + 1.0;
  return a2 / (PI * f * f);
}
float V_SmithGGXCorrelated(float NoV, float NoL, float a2) {
  float gv = NoL * sqrt(NoV * NoV * (1.0 - a2) + a2);
  float gl = NoV * sqrt(NoL * NoL * (1.0 - a2) + a2);
  return 0.5 / max(gv + gl, 1e-5);
}
float V_Kelemen(float LoH) { return 0.25 / max(LoH * LoH, 1e-3); }
float pow5(float x) { float x2 = x * x; return x2 * x2 * x; }
vec3 F_Schlick(vec3 f0, float c) { return f0 + (1.0 - f0) * pow5(1.0 - c); }
float F_Schlick(float f0, float c) { return f0 + (1.0 - f0) * pow5(1.0 - c); }
// Lagarde's specular occlusion from ambient occlusion
float specAO(float NoV, float ao, float rough) {
  return clamp(pow(NoV + ao, exp2(-16.0 * rough - 1.0)) - 1.0 + ao, 0.0, 1.0);
}
${UQ}

// A fin as a fan from its root: q relative to the root, fd its direction.
// paddle > 0 gives the broad rounded paddle of a koi's pectoral fin.
// Returns (coverage, ray pattern, distance along the fin 0..1).
vec3 finFan(vec2 q, vec2 fd, float len, float wd, float rays, float paddle) {
  float along = dot(q, fd) / len;
  float across = dot(q, vec2(-fd.y, fd.x)) / len;
  float a = clamp(along, 0.0, 1.0);
  float lens = pow(max(sin(3.14159 * a), 0.0), 0.55);
  float pad = sqrt(clamp(a * 2.2, 0.0, 1.0)) * sqrt(max(0.0, 1.0 - pow(max(a - 0.4, 0.0) / 0.6, 2.0)));
  float w = wd * mix(lens, pad, paddle);
  // the trailing edge sweeps back a little behind the rays
  float d = max(abs(across + 0.08 * paddle * a * a) - w, max(-along, along - 1.0)) * len;
  float ang = atan(across, max(along, 0.02));
  // rays fork once on their way out and are jointed along their length
  float ray = mix(pow(abs(cos(ang * rays)), 8.0), pow(abs(cos(ang * rays * 2.0)), 10.0), smoothstep(0.45, 0.65, a));
  ray *= 1.0 - 0.35 * smoothstep(0.7, 0.95, abs(sin(a * a * 40.0 + 0.5)));
  return vec3(aaStep(d), ray, a);
}

void main() {
  float s = vBody.x;
  float y = vBody.y;
  float id = vB.w;
  float seed = vC.x;
  float ph = vB.x;
  float thrust = vC.z;
  float roll = vD.x, spread = vD.y, finPh = vD.z, pitch = vD.w;
  float bf = vC.w;
  Sp sp = species(id, bf);
  bool koi = id < 0.5;
  gPx = max(max(fwidth(s), fwidth(y)) * 0.75, 1e-5);

  // ---- body
  float hw = bodyW(s, sp, id);
  float dBody = s < 0.0 || s > BODY_END ? 1.0 : abs(y) - hw;
  float body = aaStep(dBody) * step(0.0, s);

  // ---- caudal fin, growing out of the peduncle
  float tx = (s - sp.tail0) / (sp.tailEnd - sp.tail0);
  float ty = abs(y) / sp.tailSpan;
  float lead0 = sp.W * pedW(id) / sp.tailSpan * 0.9;
  float lead = mix(lead0, 1.0, pow(clamp(tx, 0.0, 1.0), koi ? 0.7 : 0.5));
  // a slightly ragged trailing edge, where rays outrun the membrane
  float trail = 1.0 - sp.fork * pow(1.0 - ty, 1.6) - 0.025 * vnoise(vec2(y * 70.0, seed * 31.0));
  // veils: a rounded, ragged, flowing edge
  if (bf > 0.5) trail = 1.0 - 0.3 * ty * ty - 0.06 * vnoise(vec2(y * 40.0, seed * 31.0)) - 0.04 * sin(y * 30.0 + seed * 20.0);
  float tipR = 1.0 - smoothstep(0.75, 1.0, ty) * 0.25 * (1.0 - tx);
  float dTail = max(max(ty - lead * tipR, tx - trail), max(-tx, ty - 1.0));
  // (fixed AA width: the lead curve's derivative blows up at the fin root)
  float tail = aaStep(dTail * (sp.tailEnd - sp.tail0) * 0.5);
  float tAng = atan(y, s - sp.tail0 + 0.06);
  float txc = clamp(tx, 0.0, 1.0);
  float tailRay = mix(pow(abs(cos(tAng * 15.0)), 6.0), pow(abs(cos(tAng * 30.0)), 9.0), smoothstep(0.4, 0.7, txc));
  tailRay *= 1.0 - 0.35 * smoothstep(0.7, 0.95, abs(sin(txc * txc * 34.0 + 0.5)));

  // ---- pectoral fins: tucked in a sprint, spread to brake and hover,
  // sculling alternately while hovering, the inner one flared in a turn.
  float pecs = 0.0;
  float pecRay = 0.0;
  float pecAlong = 1.0;
  for (int k = 0; k < 2; k++) {
    float sd = k == 0 ? 1.0 : -1.0;
    float sp1 = clamp(spread + max(0.0, -sd * roll) * 1.2, 0.0, 1.0);
    float s0 = id > 1.5 ? 0.3 : 0.25;
    vec2 root = vec2(s0, sd * bodyW(s0, sp, id) * 0.78);
    float scull = sin(finPh + sd * 1.5708 + seed * 6.0);
    float ang = mix(1.4, 0.6, sp1) + (0.08 + 0.3 * sp1) * scull;
    vec2 fd = vec2(sin(ang), sd * cos(ang));
    float len = sp.pec * mix(0.75, 1.0, sp1) * (1.0 - 0.12 * max(0.0, scull) * sp1);
    if (bf > 0.5) {
      // long pectorals bend back along their length and trail the stroke
      float a0 = clamp(dot(vec2(s, y) - root, fd) / len, 0.0, 1.0);
      float b = (0.35 - 0.2 * sp1 + 0.15 * sin(finPh * 0.6 - a0 * 2.5 + sd)) * a0 * a0;
      fd = vec2(sin(ang + b), sd * cos(ang + b));
    }
    vec3 f = finFan(vec2(s, y) - root, fd, len, koi ? (bf > 0.5 ? 0.36 : 0.42) : 0.34, 6.0, koi ? 1.0 - 0.4 * bf : 0.0);
    if (f.x > pecs) pecAlong = f.z;
    pecs = max(pecs, f.x);
    pecRay = max(pecRay, f.x * f.y);
  }
  // koi have pelvic fins too
  if (koi) {
    for (int k = 0; k < 2; k++) {
      float sd = k == 0 ? 1.0 : -1.0;
      vec2 root = vec2(0.5, sd * bodyW(0.5, sp, id) * 0.8);
      float ang = mix(1.3, 1.0, spread) + 0.12 * sin(finPh * 0.7 + sd);
      vec2 fd = vec2(sin(ang), sd * cos(ang));
      vec3 f = finFan(vec2(s, y) - root, fd, bf > 0.5 ? 0.16 : 0.09, 0.32, 5.0, 0.6);
      if (f.x > pecs) pecAlong = f.z;
      pecs = max(pecs, f.x * 0.9);
      pecRay = max(pecRay, f.x * f.y * 0.9);
    }
  }

  float fins = max(tail, pecs);
  float finA = fins * (1.0 - body);

  if (uShadow > 0.5) {
    float a = max(body, fins * 0.4);
    o = vec4(vB.z * a, 0.0, 0.0, a);
    return;
  }

  // ---- body shape -> normal. Elliptical cross-section (k = height/width),
  // rolled into turns and rocked by the tail beat, tilted at the head and
  // tail where the body tapers, and pitched when changing depth.
  float k = koi ? 0.95 : (id < 1.5 ? 1.5 : 1.25);
  float yn = clamp(y / max(hw, 1e-4), -1.0, 1.0);
  float nz = sqrt(max(0.0, 1.0 - yn * yn));
  float r = roll + 0.07 * (0.3 + thrust) * sin(ph);
  vec2 cs = normalize(vec2(yn, nz / k));
  vec2 csr = vec2(cs.x * cos(r) + cs.y * sin(r), -cs.x * sin(r) + cs.y * cos(r));
  float dhw = (bodyW(s + 0.01, sp, id) - bodyW(s - 0.01, sp, id)) / 0.02;
  float nf = clamp(dhw * k * nz, -2.0, 2.0) + pitch;
  vec2 fw = normalize(vFwd);
  vec2 pw = vec2(-fw.y, fw.x);
  vec3 N = normalize(vec3(fw * nf + pw * csr.x, 0.0) + vec3(0.0, 0.0, csr.y));

  // ---- scales: real overlapping (imbricate) cycloid scales. Rows follow
  // the body round (so they converge towards the tail and foreshorten at
  // the sides); each scale is tucked under the one in front of it, so only
  // its rounded rear part shows, its free edge slightly lifted and casting a
  // thin shadow on the scale behind. None on the head.
  const float NS = 38.0;   // scales along the body
  const float NR = 7.5;    // rows from the spine down each side
  const float SR = 0.82;   // scale radius, in scale spacings
  float lat = asin(clamp(yn, -0.999, 0.999)) / 1.5708;
  vec2 su = vec2(s * NS, lat * NR);
  float lodS = clamp(1.7 - max(fwidth(su.x), fwidth(su.y)) * 2.6, 0.0, 1.0);
  // tangs have minute scales and leathery skin: none of this shows
  float aa = lodS * smoothstep(0.23, 0.29, s) * smoothstep(BODY_END, 0.72, s) * (id > 1.5 ? 0.0 : 1.0);
  vec2 best = vec2(1e9);
  vec2 bq = vec2(0.0);
  float bd = 0.0;
  float j0 = floor(su.y + 0.5);
  for (int dj = -1; dj <= 1; dj++) {
    float j = j0 + float(dj);
    float off = mod(j, 2.0) * 0.5;
    float i0 = floor(su.x - off + 0.5);
    for (int di = -1; di <= 1; di++) {
      vec2 c = vec2(i0 + float(di) + off, j);
      vec2 c2 = c + (hash22(c + 7.0) - 0.5) * vec2(0.16, 0.1);
      vec2 q = (su - c2) * vec2(1.0, 1.12);
      float d = length(q) / SR;
      // the scale nearest the head lies on top
      if (d < 1.0 && c.x < best.x) { best = c; bq = q / SR; bd = d; }
    }
  }
  // how close we are to the free edge of a scale lying over this one
  float eGap = 1.0;
  for (int dj = -1; dj <= 1; dj++) {
    float j = j0 + float(dj);
    float off = mod(j, 2.0) * 0.5;
    float i0 = floor(su.x - off + 0.5);
    for (int di = -1; di <= 1; di++) {
      vec2 c = vec2(i0 + float(di) + off, j);
      vec2 c2 = c + (hash22(c + 7.0) - 0.5) * vec2(0.16, 0.1);
      if (c.x < best.x) eGap = min(eGap, length((su - c2) * vec2(1.0, 1.12)) / SR - 1.0);
    }
  }
  vec2 sh2 = hash22(best + seed * 91.0);
  float scaleOcc = (1.0 - smoothstep(0.0, 0.32, eGap)) * (1.0 - smoothstep(0.0, 0.32, eGap)) * aa;   // shadow under the edge in front
  float scaleEdge = smoothstep(0.84, 0.98, bd) * aa;           // this scale's own free edge
  float rim = smoothstep(0.5, 0.95, bd) * aa;                  // its exposed rear band
  // each scale is a shallow, slightly cupped plate, its rear edge lifted
  // (so it tilts forward), and laid at its own small angle
  vec2 tiltS = (vec2(-0.22, 0.0) + bq * 0.3 + (sh2 - 0.5) * 0.32) * aa;
  // fine skin texture: pits and creases on the head, a faint grain on the
  // mucus everywhere else (as a height gradient, by finite differences)
  vec2 mp = vec2(s, y) * 120.0 + seed * 17.0;
  float m0 = vnoise(mp);
  vec2 micro = vec2(vnoise(mp + vec2(0.35, 0.0)) - m0, vnoise(mp + vec2(0.0, 0.35)) - m0) / 0.35;
  float lodM = clamp(1.4 - fwidth(mp.x) * 2.0, 0.0, 1.0);
  float head = 1.0 - smoothstep(0.22, 0.3, s);
  micro *= lodM * mix(0.05, 0.16, head);
  vec2 bodyTilt = tiltS + micro;
  vec3 tilt3 = vec3(-fw * bodyTilt.x + pw * bodyTilt.y, 0.0);
  // the scale centre in body coordinates, so colour is laid in scale by
  // scale and patch edges step along the scales as on real koi
  float sC = best.x / NS;
  float yC = sin(best.y / NR * 1.5708) * bodyW(clamp(sC, 0.0, BODY_END), sp, id);

  // ---- pattern
  vec2 bp = vec2(s * 6.0, y * 16.0) + seed * 37.0;
  // the same, snapped to the scale under this pixel
  vec2 bpS = mix(bp, vec2(sC * 6.0, yC * 16.0) + seed * 37.0, aa * 0.92);
  // chromatophores: pigment cells too small to see one by one, but they
  // give real skin its fine, slightly uneven grain
  vec2 cp = vec2(s, y) * 520.0 + seed * 23.0;
  float lodC = clamp(1.5 - fwidth(cp.x) * 1.2, 0.0, 1.0);
  float chrom = (vnoise(cp) - 0.5) * lodC;
  vec3 col;
  vec3 finCol;
  // material
  float rough = 0.5;    // skin roughness
  float metal = 0.0;    // guanine-silvered (ogon, sardine flanks)
  float coat = 1.0;     // wet mucus clear coat strength
  float coatRough = 0.15;
  float sparkle = 0.2;  // how much each scale tilts the base layer's normal
  float sss = 0.0;      // light through thin flesh
  float finOp = 0.55;

  if (koi) {
    float v = fract(seed * 7.31);
    vec3 white = vec3(0.96, 0.95, 0.92);
    // hi (red) is deeper on the back and warmer, more orange on the flanks
    vec3 redDeep = mix(vec3(0.84, 0.16, 0.04), vec3(0.9, 0.24, 0.05), fract(seed * 3.71));
    vec3 redWarm = vec3(0.98, 0.45, 0.14);
    vec3 red = mix(redDeep, redWarm, clamp(0.25 * fbm(bp * 1.4 + 5.0) + 0.55 * abs(yn) * abs(yn), 0.0, 1.0));
    // each scale carries its own slightly different load of pigment
    red *= 1.0 + (0.16 * sh2.x - 0.08) * aa;
    red = mix(red, red * vec3(1.0, 0.82, 0.7), 0.2 * sh2.y * aa);
    vec3 sumi = vec3(0.045, 0.04, 0.045);
    // patch edges step along the scales (kiwa), as on real koi
    float n = fbm(bpS * 0.55);
    float jag = 0.0;
    float bias = 0.1 * (1.0 - abs(yn)) - 0.22 * smoothstep(0.68, 0.86, s) - 0.2 * smoothstep(0.08, 0.0, s);
    float hi = 0.0;
    if (v < 0.75) {
      // kohaku, from heavy to sparse red
      float cover = v < 0.45 ? 0.44 : 0.51;
      hi = smoothstep(cover - 0.012, cover + 0.012, n + bias + jag + 0.05 * sin(s * 20.0));
    } else if (v < 0.83) {
      // tancho: one round red crown on a white body
      hi = 1.0 - smoothstep(0.85, 1.0, length(vec2((s - 0.12) / 0.075, y / (0.62 * sp.W))));
    } else if (v < 0.93) {
      // sanke: kohaku with small sumi markings
      hi = smoothstep(0.455, 0.475, n + bias + jag);
    }
    // where red meets white towards the head, the red shows faintly
    // through the overlapping white scales (sashi)
    if (v < 0.75) {
      float cover = v < 0.45 ? 0.44 : 0.51;
      float nP = fbm(bp * 0.55) + bias + 0.05 * sin(s * 20.0);
      float sashi = smoothstep(cover - 0.03, cover, nP) * (1.0 - smoothstep(0.3, 0.9, bd));
      hi = max(hi, sashi * 0.3 * aa);
    }
    col = mix(white, red, hi);
    // reticulation (the "net"): pigment piles up in each scale's exposed
    // rear band, the centre is lighter where the scale is thinnest
    col = mix(col, col * vec3(0.84, 0.7, 0.68), rim * hi * 0.32);
    col = mix(col, col * vec3(1.05, 1.12, 1.12), (1.0 - rim) * hi * 0.12 * aa);
    // white skin is translucent: faint bluish edge where scales overlap
    col = mix(col, col * vec3(0.9, 0.93, 0.97), rim * (1.0 - hi) * 0.18);
    col *= 1.0 + chrom * mix(0.05, 0.22, hi);
    if (v >= 0.83 && v < 0.93) {
      float n2 = fbm(bp * 1.1 + 11.0);
      col = mix(col, sumi, smoothstep(0.64, 0.68, n2 + jag * 0.5) * smoothstep(0.2, 0.3, s) * 0.95);
    } else if (v >= 0.93) {
      // ogon: metallic gold, or platinum
      vec3 metalCol = fract(seed * 13.7) < 0.6 ? vec3(1.0, 0.82, 0.36) : vec3(0.95, 0.95, 0.93);
      metal = 0.35;
      col = metalCol * (0.9 + 0.1 * fbm(bp * 2.0) + 0.1 * sh2.x) * (1.0 - rim * 0.1);
      rough = 0.3;
      sparkle = 0.6;
    }
    // gill cover: a soft crease behind the head with a sheen in front of it
    float g = 0.215 + 0.035 * yn * yn;
    float side = smoothstep(0.15, 0.55, abs(yn));
    col *= 1.0 - 0.16 * exp(-sq((s - g) / 0.006)) * side;
    col *= 1.0 + 0.05 * exp(-sq((s - g + 0.015) / 0.01)) * side;
    // nostrils
    col *= 1.0 - 0.22 * aaStep(length(vec2(s - 0.04, abs(y) - 0.42 * hw)) - 0.005);
    // lateral line: a pore in each scale of one row down each flank
    float ll = step(abs(abs(best.y) - 4.0), 0.1) * step(0.0, bq.x) * aa;
    col *= 1.0 - 0.3 * ll * (1.0 - smoothstep(0.08, 0.16, length(bq - vec2(0.42, 0.0))));
    // sensory pores dotted over the head, and the head's thin skin shows
    // the bone and flesh under it as a slightly uneven, pinker tone
    vec2 hp = vec2(s * 90.0, y * 90.0) + seed * 5.0;
    vec2 hc = fract(hp) - 0.5 + (hash22(floor(hp)) - 0.5) * 0.5;
    float pore = (1.0 - smoothstep(0.06, 0.12, length(hc))) * step(0.72, hash12(floor(hp) + 3.0)) * head * lodM;
    col *= 1.0 - 0.16 * pore;
    if (v < 0.93) col = mix(col, col * vec3(1.0, 0.94, 0.92), head * (0.3 + 0.4 * fbm(vec2(s, y) * 40.0 + seed)) * 0.4);
    sss = 0.55;
    finCol = white;
    finOp = bf > 0.5 ? 0.7 : 0.82;
  } else if (id < 1.5) {
    // Sardine: dark blue-green back, mirror-silver flanks
    vec3 back = vec3(0.05, 0.16, 0.22);
    vec3 silver = vec3(0.84, 0.87, 0.9);
    float flank = smoothstep(0.25, 0.75, abs(yn));
    col = mix(back, silver, flank);
    float spots = smoothstep(0.32, 0.18, length(vec2(fract(s * 14.0) - 0.5, (abs(yn) - 0.5) * 2.5))) * step(0.12, s) * step(s, 0.5);
    col = mix(col, back, spots * 0.6);
    finCol = vec3(0.7, 0.75, 0.78);
    finOp = 0.3;
    rough = 0.25;
    metal = flank * 0.9;
    sparkle = 0.4;
    coat = 0.5;
  } else {
    // Blue tang (Paracanthurus hepatus): royal blue with a black "palette":
    // a band from the eye sweeping back along the upper flank to the tail,
    // curling down round a blue oval behind the pectoral. Yellow tail edged
    // in black, a yellow wedge on the peduncle, black-edged dorsal and anal
    // fins along the outline, and fine velvety skin.
    float ay = abs(yn);
    vec3 blue = mix(vec3(0.06, 0.3, 0.88), vec3(0.1, 0.42, 0.95), smoothstep(0.2, 0.9, ay));
    blue *= 0.92 + 0.12 * fbm(bp * 1.6) + 0.06 * chrom;
    vec3 dark = vec3(0.015, 0.02, 0.06);
    col = blue;
    float wob = 0.04 * sin(s * 9.0 + seed * 6.0);
    // the band: thick on the upper flank, from behind the eye to the tail
    float band = smoothstep(0.03, 0.0, abs(ay - 0.52 - wob - 0.1 * smoothstep(0.55, 0.8, s)) - 0.13)
               * smoothstep(0.1, 0.17, s) * smoothstep(0.86, 0.74, s);
    // ... and its loop down round the blue oval
    float oval = length(vec2((s - 0.46) / 0.15, (ay - 0.83) / 0.13));
    float loopD = smoothstep(0.03, 0.0, abs(oval - 1.0) - 0.32) * step(0.55, ay);
    float mark = max(band, loopD * smoothstep(0.22, 0.3, s) * smoothstep(0.75, 0.65, s));
    // a dark mask through the eye
    mark = max(mark, smoothstep(0.03, 0.0, abs(s - 0.11) - 0.03) * smoothstep(0.45, 0.65, ay));
    col = mix(col, dark, mark * 0.95);
    // fine darker blue pencilling on the head
    col *= 1.0 - 0.15 * smoothstep(0.6, 0.9, sin(s * 160.0 + yn * 20.0)) * (1.0 - smoothstep(0.08, 0.2, s)) * lodM;
    // yellow wedge on the peduncle
    float wedge = step(ay, (s - 0.72) / 0.12 * 0.9) * smoothstep(0.72, 0.76, s);
    col = mix(col, vec3(1.0, 0.8, 0.08), wedge);
    // dorsal and anal fins edge the body: blue, rimmed in black
    col = mix(col, dark, smoothstep(0.86, 0.95, ay) * smoothstep(0.18, 0.28, s) * smoothstep(0.82, 0.7, s) * 0.85);
    // the scalpel: a pale spine in a slot on each side of the peduncle
    col = mix(col, vec3(0.75, 0.85, 0.95), aaStep(length(vec2((s - 0.77) / 0.025, (ay - 0.62) / 0.06)) - 1.0) * 0.8);
    finCol = mix(blue, vec3(0.95, 0.85, 0.3), 0.55);
    if (s > sp.tail0 - 0.02) {
      // yellow tail, black along its upper and lower margins
      finCol = mix(vec3(1.0, 0.82, 0.1), dark, smoothstep(0.7, 0.82, ty) * 0.95);
    }
    finOp = 0.85;
    rough = 0.45;
    coat = 0.6;
    coatRough = 0.25;
    sparkle = 0.1;
    sss = 0.2;
  }

  // ---- dorsal fin: a thin blade on the spine, seen edge-on from above
  // until the body rolls and lays it over to one side.
  float d0 = koi ? 0.34 : (id < 1.5 ? 0.4 : 0.22);
  float d1 = koi ? 0.66 : (id < 1.5 ? 0.56 : 0.74);
  float dh = (koi ? 0.085 : (id < 1.5 ? 0.05 : 0.07)) * smoothstep(d0, d0 + 0.04, s) * smoothstep(d1, d1 - 0.12, s);
  float spineLat = sin(r) * k * hw;
  float tipLat = spineLat + sin(r) * dh - vB.y * 0.015 * (s - d0);
  float dc = 0.5 * (spineLat + tipLat);
  float dw = 0.5 * abs(tipLat - spineLat) + 0.0025 * step(0.001, dh);
  float dorsal = aaStep(abs(y - dc) - dw) * step(d0, s) * step(s, d1);

  // ---- eyes: set low on the sides of the head, glossy
  float es = id > 1.5 ? 0.11 : (koi ? 0.085 : 0.075);
  float er = koi ? 0.016 : (id < 1.5 ? 0.022 : 0.024);
  float ey = bodyW(es, sp, id) * 0.86;
  vec2 pe = vec2(s, abs(y)) - vec2(es, ey);
  float eye = aaStep(length(pe * vec2(1.0, 1.3)) - er);
  col = mix(col, vec3(0.03, 0.025, 0.02), eye * 0.88);

  // ---- light the body. The sun is refracted through the actual wave
  // overhead (so highlights swim with the surface), and the environment is
  // what a fish really sees: Snell's window overhead, the mirrored floor
  // everywhere else, shifted by the same wave.
  vec3 alb = toLin(col);
  vec3 caus = texture(uCaustic, vScreen).rgb * uCausticDecode;
  vec3 causK = mix(vec3(1.0), 0.45 + 0.65 * caus, 0.6);
  vec2 sl = texture(uSurface, vScreen).xy;
  vec3 nS = normalize(vec3(-sl.x, sl.y, 1.0));
  vec3 Lw = -refract(-uSunAir, nS, 1.0 / 1.333);
  vec3 sunE = vec3(1.0, 0.96, 0.9) * 0.75 * PI * causK;
  vec2 winShift = nS.xy * 0.5;
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(V + Lw);
  float LoH = clamp(dot(Lw, H), 0.0, 1.0);
  // specular antialiasing: widen lobes where the normal changes within a pixel
  float nVar = dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N));
  float aaR = min(2.0 * nVar, 0.18);
  float ao = 1.0 - 0.25 * scaleOcc - 0.04 * rim;
  rough = clamp(rough * (0.85 + 0.3 * sh2.y), 0.05, 1.0);
  // the mucus is patchy: wetter and glossier in places
  coatRough = mix(0.09, 0.26, smoothstep(0.3, 0.75, fbm(vec2(s, y) * 30.0 + seed * 3.0)));

  // base layer (per-scale normals: guanine-backed scales glint)
  vec3 Nb = normalize(N + tilt3 * (0.7 + sparkle));
  float NoV = clamp(Nb.z, 1e-4, 1.0);
  float NoL = dot(Nb, Lw);
  float NoLc = clamp(NoL, 0.0, 1.0);
  float NoH = clamp(dot(Nb, H), 0.0, 1.0);
  float a2 = sq(max(rough * rough, 0.002)) + aaR;
  vec3 F0 = mix(vec3(0.02), alb, metal);
  vec3 dif = alb * (1.0 - metal);
  vec2 dfg = texture(uDFG, vec2(NoV, rough)).rg;
  vec3 Ess = F0 * dfg.x + dfg.y;
  vec3 energyComp = 1.0 + F0 * (1.0 / max(dfg.x + dfg.y, 1e-3) - 1.0);
  vec3 Fr = D_GGX(NoH, a2) * V_SmithGGXCorrelated(NoV, NoLc, a2) * F_Schlick(F0, LoH) * energyComp;
  // subsurface: wrapped diffuse, red light reaching furthest round the body
  vec3 w = vec3(0.5, 0.24, 0.12) * sss;
  vec3 wrapNL = clamp((NoL + w) / (1.0 + w), 0.0, 1.0);
  vec3 lit = (dif / PI * wrapNL + Fr * NoLc) * sunE;
  vec3 Rb = normalize(vec3(2.0 * Nb.z * Nb.xy - winShift, 2.0 * Nb.z * Nb.z - 1.0));
  lit += dif * envIrr(Nb) * (1.0 - Ess) * ao;
  lit += envSpec(Rb, rough) * Ess * energyComp * specAO(NoV, ao, rough);

  // the scale edges in front shade this one from the sun as well
  lit *= 1.0 - 0.15 * scaleOcc;

  // clear coat (the wet mucus): a thin film that follows the scales'
  // relief only partly, so its reflection of Snell's window and the sun
  // breaks up into scale-sized glints instead of one plastic streak
  vec3 Nc = normalize(N + tilt3 * 0.55);
  float ca2 = sq(coatRough * coatRough) + aaR;
  float NoVc = clamp(Nc.z, 1e-4, 1.0);
  float Fc = F_Schlick(0.04, LoH) * coat;
  float Fcv = F_Schlick(0.04, NoVc) * coat;
  float NoLcc = clamp(dot(Nc, Lw), 0.0, 1.0);
  vec3 Rc = normalize(vec3(2.0 * Nc.z * Nc.xy - winShift, 2.0 * Nc.z * Nc.z - 1.0));
  lit *= (1.0 - Fc * NoLcc) * (1.0 - Fcv);
  lit += D_GGX(clamp(dot(Nc, H), 0.0, 1.0), ca2) * V_Kelemen(LoH) * Fc * NoLcc * sunE * (1.0 - 0.6 * scaleOcc);
  lit += envSpec(Rc, coatRough) * Fcv * specAO(NoVc, ao, coatRough);
  // dorsal: a darker translucent blade over the back
  lit = mix(lit, lit * 0.8, dorsal * 0.45 * body);

  // ---- fins: thin, translucent, glowing where the sun shines through,
  // denser and slightly shaded at the root, with fine rays.
  float ray = max(pecRay, tail * tailRay);
  float along = pecs > tail ? pecAlong : clamp(tx, 0.0, 1.0);
  // rays read slightly darker than the clear membrane between them, so
  // pale fins still show up over a pale page; denser and shaded at the root
  vec3 finAlb = toLin(finCol) * (0.9 - 0.2 * ray) * mix(0.68, 1.0, smoothstep(0.0, 0.35, along));
  vec3 finLin = finAlb / PI * clamp(Lw.z, 0.0, 1.0) * sunE + finAlb * envIrr(V) * 0.85;
  finOp *= mix(1.0, 0.6, smoothstep(0.35, 1.0, along)) * (0.85 + 0.25 * ray);
  // a thin, denser margin along the fin's outer edge
  finOp = min(1.0, finOp + 0.25 * smoothstep(0.85, 1.0, along) * step(tail, pecs));

  vec3 c = mix(finLin, lit, body);
  float a = max(body, finA * finOp);

  // water between fish and viewer: a fish near the page is tinted like the
  // page, one near the surface barely at all
  float wz = 0.35 + 0.65 * vB.z;
  c = c * mix(vec3(1.0), uTint, wz) + uWater * wz;
  c = pbrNeutral(c);

  o = vec4(c * a, a);
}`,FQ=`#version 300 es
precision highp float;
layout(location = 0) in vec4 iA; // x, y, radius, angle
layout(location = 1) in vec4 iB; // seed, kind (0 pad, 1 pellet), depth, alpha
uniform vec2 uView;
uniform sampler2D uSurface;
uniform sampler2D uSim;     // ripple height field
out vec2 vP;
out vec2 vScreen;
flat out vec4 vA;
flat out vec4 vB;
flat out vec3 vTilt;
vec2 slopeAt(vec2 px) {
  return texture(uSurface, vec2(px.x / uView.x, 1.0 - px.y / uView.y)).xy;
}
void main() {
  vec2 c = vec2(float(gl_VertexID % 2), float(gl_VertexID / 2)) * 2.0 - 1.0;
  vec2 center = iA.xy;
  float r = iA.z;
  // The leaf rides the waves: it tilts with the surface averaged over its
  // whole area (so small ripples don't make it twitch). Its position is
  // left to the physics.
  vec2 sl = slopeAt(center) * 0.4;
  sl += (slopeAt(center + vec2(r * 0.6, 0.0)) + slopeAt(center - vec2(r * 0.6, 0.0))
       + slopeAt(center + vec2(0.0, r * 0.6)) + slopeAt(center - vec2(0.0, r * 0.6))) * 0.15;
  vTilt = normalize(vec3(-sl.x, sl.y, 1.0));
  // ... and bobs as a ripple passes: lifted, it's nearer the eye and reads
  // a touch larger. (The water right under a pad is calmed, so sample its rim.)
  float h = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 o = vec2(cos(float(k) * 1.5708), sin(float(k) * 1.5708)) * r * 1.05;
    vec2 q = center + o;
    h += texture(uSim, vec2(q.x / uView.x, 1.0 - q.y / uView.y)).r * 0.25;
  }
  float z = iB.z;
  r *= 1.0 + clamp(h, -0.2, 0.2) * (iB.y > 0.5 ? 0.6 : 0.35) * (1.0 - smoothstep(0.0, 0.03, abs(z)));
  // a pellet still falling is nearer the eye; a sinking one recedes
  r *= z < 0.0 ? 1.0 - 2.4 * z : 1.0 - 0.42 * z;
  float ca = cos(iA.w), sa = sin(iA.w);
  vec2 local = c * (iB.y > 0.5 ? 1.6 : 1.08);
  vec2 world = center + vec2(ca * local.x - sa * local.y, sa * local.x + ca * local.y) * r;
  vP = local;
  vA = iA;
  vB = iB;
  vScreen = vec2(world.x / uView.x, 1.0 - world.y / uView.y);
  gl_Position = vec4(vScreen * 2.0 - 1.0, 0.0, 1.0);
}`,EQ=`#version 300 es
precision highp float;
in vec2 vP;
in vec2 vScreen;
flat in vec4 vA;
flat in vec4 vB;
flat in vec3 vTilt;
out vec4 o;
uniform float uShadow;
uniform vec3 uSunAir;  // towards the sun (x right, y down, z up)
uniform float uUnder;  // drawn under the water (sinking pellets)
uniform vec3 uTint;
uniform vec3 uWater;
${aJ}
const float PI = 3.14159265;
float gPx = 0.01;
float aaStep(float d) { return 1.0 - smoothstep(-gPx, gPx, d); }
vec3 toLin(vec3 c) { return pow(c, vec3(2.2)); }
${UQ}
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float pow5(float x) { float x2 = x * x; return x2 * x2 * x; }

// ---- light in air: the sun and a clear sky (a sunlit white page reads ~1)
const vec3 SUN_E = vec3(1.0, 0.97, 0.92) * 0.78;
${jQ}
vec3 skyRad(vec3 R) { return skyAir(R.z); }
vec3 skyIrr(vec3 N) { return skyIrrAir(N); }
// Lambert + GGX for the sun, plus a velvet sheen (Charlie / Neubelt): the
// silvery bloom of the lotus's wax-covered micro-papillae.
vec3 shadeLeaf(vec3 alb, vec3 N, float rough, vec3 sheen, float ao) {
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L = uSunAir;
  vec3 H = normalize(L + V);
  float NoL = max(dot(N, L), 0.0);
  float NoV = max(N.z, 1e-3);
  float NoH = max(dot(N, H), 0.0);
  float LoH = max(dot(L, H), 0.0);
  float a2 = rough * rough * rough * rough;
  float d = NoH * NoH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * d * d);
  float Vis = 0.5 / max(NoL * sqrt(NoV * NoV * (1.0 - a2) + a2) + NoV * sqrt(NoL * NoL * (1.0 - a2) + a2), 1e-4);
  float F = 0.04 + 0.96 * pow5(1.0 - LoH);
  float sr = 0.5;
  float sin2 = max(1.0 - NoH * NoH, 0.0);
  float Dc = (2.0 + 1.0 / sr) * pow(sin2, 0.5 / sr) / (2.0 * PI);
  float Vc = 1.0 / (4.0 * (NoL + NoV - NoL * NoV));
  vec3 direct = (alb / PI + vec3(D * Vis * F) + sheen * Dc * Vc) * NoL * SUN_E * PI;
  vec3 amb = alb * skyIrr(N) * ao + sheen * skyRad(N) * 0.25 * (1.0 - NoV * 0.6) * ao;
  return direct + amb;
}

void main() {
  float r = vA.z;
  float seed = vB.x;
  vec2 p = vP;
  float rr = length(p);
  float th = atan(p.y, p.x);
  gPx = max(fwidth(rr), 1e-4) * 0.8;

  if (vB.y > 0.5) {
    // ---- a food pellet, half sunk: a matte, speckled, slightly wet
    // brown sphere in a little bright meniscus
    float z = vB.z;
    float afloat = 1.0 - smoothstep(0.0, 0.03, abs(z));
    float cov = aaStep(rr - 1.0) * vB.w;
    float men = (1.0 - smoothstep(1.0, 1.5, rr)) * (1.0 - cov) * afloat;
    if (cov <= 0.0 && men <= 0.0) discard;
    // occluder: depth * coverage, like the fish
    if (uShadow > 0.5) { float sc = cov * step(0.0, z); o = vec4(max(z, 0.0) * sc, 0.0, 0.0, sc); return; }
    vec2 q = p / max(rr, 1.0);
    vec3 N = normalize(vec3(q, sqrt(max(1.0 - dot(q, q), 0.0)) * 0.9 + 0.1) + vec3(vTilt.xy * 0.5, 0.0));
    vec3 base = mix(vec3(0.55, 0.36, 0.17), vec3(0.66, 0.46, 0.22), fract(seed * 7.3));
    // fishmeal speckle
    vec2 sp = rot(p, seed * 6.0) * 3.0 + seed * 40.0;
    base *= 0.82 + 0.3 * vnoise(sp) - 0.25 * step(0.8, vnoise(sp * 1.7 + 3.0));
    // soaked, it darkens
    base *= mix(1.0, 0.72, smoothstep(0.0, 0.25, z));
    vec3 c = shadeLeaf(toLin(base), N, 0.5, vec3(0.0), 1.0);
    // the waterline: the sunk lower half is darker and wet
    c *= mix(0.8, 1.0, smoothstep(-0.4, 0.4, dot(q, uSunAir.xy)));
    // under water: dimmer, and tinted by the water above it like the fish
    if (uUnder > 0.5 && z > 0.0) {
      float wz = 0.35 + 0.65 * z;
      c = c * 0.85 * mix(vec3(1.0), uTint, wz) + uWater * wz;
    }
    vec3 menCol = skyAir(0.9) * 1.6;
    float menA = men * 0.35;
    vec3 cc = c * cov + menCol * menA * (1.0 - cov);
    float a = cov + menA * (1.0 - cov) * 0.6;
    o = vec4(pbrNeutral(cc / max(a, 1e-4)) * a, a);
    return;
  }

  // ---- outline: round shield, gently wavy margin; some leaves have a
  // small radial split in the edge, as real pads do
  float edge = 0.95 + 0.022 * sin(th * 6.0 + seed * 40.0) + 0.012 * sin(th * 15.0 + seed * 13.0) + 0.008 * sin(th * 31.0 + seed * 5.0);
  float dEdge = rr - edge;
  if (seed > 0.55) {
    float ta = seed * 37.0;
    float dth = abs(atan(sin(th - ta), cos(th - ta)));
    float split = dth * rr - 0.006 - 0.02 * smoothstep(0.62, 0.95, rr);
    dEdge = max(dEdge, -max(split, 0.62 - rr));
  }
  float cov = aaStep(dEdge);
  // meniscus: the water climbing the leaf's edge
  float men = (1.0 - smoothstep(0.0, 0.035, dEdge)) * (1.0 - cov);
  if (cov <= 0.0 && men <= 0.0) discard;
  if (uShadow > 0.5) { o = vec4(0.0, 0.0, 0.0, cov); return; }

  // ---- surface
  vec2 c0 = (vec2(fract(seed * 7.1), fract(seed * 3.3)) - 0.5) * 0.08;
  vec2 q = p - c0;
  float qr = length(q);
  float qth = atan(q.y, q.x);
  // veins radiate from the navel, bowing and forking towards the margin
  float NV = 19.0 + floor(seed * 5.0);
  float vt = (qth + 0.1 * qr * qr + 0.025 * sin(qr * 8.0 + qth * 3.0)) / 6.2831853 * NV + seed * 3.0;
  float fv = fract(vt) - 0.5;
  float dv = abs(fv) / NV * 6.2831853 * qr;
  float fv2 = fract(vt * 2.0 + 0.5) - 0.5;
  float dv2 = abs(fv2) / (NV * 2.0) * 6.2831853 * qr;
  float vw = max(0.007, gPx * 0.9);
  float vein = exp(-dv * dv / (vw * vw)) * smoothstep(0.03, 0.1, qr) * smoothstep(1.0, 0.82, qr / edge);
  float vein2 = exp(-dv2 * dv2 / (vw * vw * 0.6)) * smoothstep(0.42, 0.62, qr) * smoothstep(1.0, 0.86, qr / edge) * 0.6;
  // fine reticulation between the veins
  float net = fbm(vec2(qr * 40.0, vt * 6.0) + seed * 30.0);

  // height: a shallow cup with an upturned, wavy rim, veins slightly raised
  // (as the gradient of h, in leaf radii)
  vec2 dir = q / max(qr, 1e-3);
  vec2 tng = vec2(-dir.y, dir.x);
  float rimT = smoothstep(0.7, 1.0, rr / edge);
  vec2 g = dir * (0.22 * qr + 0.5 * rimT * rimT);
  g += tng * 0.12 * cos(th * 6.0 + seed * 40.0) * rimT;
  g += tng * sign(fv) * vein * 0.07 + tng * sign(fv2) * vein2 * 0.04;
  g += (vec2(fbm(q * 9.0 + seed * 7.0), fbm(q * 9.0 + seed * 11.0)) - 0.5) * 0.08;
  vec3 N = normalize(vec3(-rot(g, vA.w) * 0.9 + vTilt.xy * 1.6, 1.0));

  // colour: blue-green with a glaucous waxy bloom, paler veins and navel,
  // the margin a touch yellower; lotus leaves are matte and fairly light
  vec3 green = mix(vec3(0.24, 0.42, 0.22), vec3(0.34, 0.52, 0.27), smoothstep(0.0, 0.95, qr));
  green *= 0.94 + 0.12 * net;
  float bloom = smoothstep(0.25, 0.75, fbm(q * 3.5 + seed * 9.0));
  green = mix(green, vec3(0.45, 0.58, 0.5), 0.2 + 0.15 * bloom);
  vec3 col = mix(green, vec3(0.56, 0.66, 0.4), max(vein, vein2) * 0.35);
  col = mix(col, vec3(0.62, 0.66, 0.38), rimT * 0.25 * fract(seed * 5.3));
  col = mix(col, vec3(0.74, 0.76, 0.5), 1.0 - smoothstep(0.025, 0.06, qr));
  // the cup's floor is slightly shaded by its own rim
  float ao = mix(0.86, 1.0, smoothstep(0.0, 0.6, qr));
  vec3 leaf = shadeLeaf(toLin(col), N, 0.62, vec3(0.5, 0.58, 0.6) * 0.35, ao);

  // ---- water beads: the lotus effect. Each drop sits on a cushion of air
  // over the wax, so it's nearly a mirror: silver, with the sky in it, a
  // dark ring where it reflects the leaf, and a hard sun highlight.
  vec2 sunL = rot(uSunAir.xy, -vA.w);
  vec2 tiltL = rot(vTilt.xy, -vA.w);
  float beads = 2.0 + floor(fract(seed * 13.7) * 3.0);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= beads) break;
    vec2 hsh = vec2(fract(sin(seed * 91.7 + float(i) * 13.1) * 4375.5), fract(sin(seed * 37.3 + float(i) * 7.9) * 9631.2));
    float br = mix(0.045, 0.085, hsh.x) * (i == 0 ? 1.6 : 1.0);
    // drops roll towards the low middle, and downhill when the leaf tilts
    vec2 bp = mix((hsh - 0.5) * 1.0, c0, i == 0 ? 0.9 : 0.3) + tiltL * 0.6;
    vec2 b = (p - bp) / br;
    float bl = length(b);
    // contact shadow, offset away from the sun, and the light it focuses
    float sh = 1.0 - smoothstep(0.75, 1.2, length(b + sunL * 0.5));
    leaf *= 1.0 - 0.3 * sh * smoothstep(0.9, 1.05, bl);
    leaf += leaf * 0.8 * exp(-dot(b - sunL * 0.9, b - sunL * 0.9) * 10.0) * step(1.0, bl);
    if (bl < 1.0) {
      vec3 nb = vec3(b, sqrt(1.0 - bl * bl));
      vec3 R = reflect(vec3(0.0, 0.0, -1.0), nb);
      float F = 0.35 + 0.65 * pow5(1.0 - nb.z);
      vec3 env = R.z > 0.05 ? skyRad(R) * 1.25 : leaf * 0.5;
      vec3 drop = mix(leaf * 0.85, env, F);
      drop *= 0.75 + 0.25 * smoothstep(1.0, 0.6, bl);
      vec3 Ls = vec3(sunL, uSunAir.z);
      drop += vec3(1.0, 0.98, 0.95) * pow(max(dot(R, Ls), 0.0), 600.0) * 12.0;
      leaf = mix(leaf, drop, 1.0 - smoothstep(0.92, 1.0, bl));
    }
  }

  // meniscus: a thin bright line where the water's curve catches the sky,
  // fading into a faint shadow
  vec3 menCol = vec3(0.9, 0.95, 1.0) * 0.9;
  float menA = men * (0.1 + 0.25 * smoothstep(0.02, 0.0, dEdge));
  vec3 c = leaf * cov + menCol * menA * (1.0 - cov);
  float a = cov + menA * (1.0 - cov) * 0.6;
  o = vec4(pbrNeutral(c / max(a, 1e-4)) * a, a);
}`,LQ=`#version 300 es
precision highp float;
layout(location = 0) in vec4 iB; // x, y (css px, y down), radius, opacity
uniform vec2 uView;
out vec2 vLocal;
flat out float vR;
flat out float vA;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float r = iB.z;
  vec2 p = iB.xy + c * (r + 1.5);
  vLocal = c * (r + 1.5) / r;
  vR = r;
  vA = iB.w;
  vec2 uv = vec2(p.x / uView.x, 1.0 - p.y / uView.y);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`,DQ=`#version 300 es
precision highp float;
in vec2 vLocal;
flat in float vR;
flat in float vA;
out vec4 o;
void main() {
  float d = length(vLocal);
  float aa = 1.0 / vR;
  float cov = 1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.5, d);
  if (cov <= 0.0) discard;
  vec2 n = vLocal / max(d, 1.0);
  // Only the sun's reflections are stored here (additive light); the rim
  // and core are shaded in the composite from the normal.
  float v;
  if (vR < 1.8) {
    v = 0.55 * exp(-d * d * 3.0);
  } else {
    vec2 hp = vLocal - vec2(-0.36, -0.38);
    float hi = exp(-dot(hp, hp) * 40.0) * 1.2;
    vec2 cp = vLocal - vec2(0.3, 0.34);
    float caus = exp(-dot(cp, cp) * 9.0) * 0.18;
    v = clamp(hi + caus, 0.0, 1.0);
  }
  float a = cov * vA;
  o = vec4((n * 0.5 + 0.5) * a, (v * 0.5 + 0.5) * a, a);
}`,PQ=(J)=>`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uPage;
uniform sampler2D uSurface;
uniform sampler2D uCaustic;
uniform sampler2D uFish;
uniform sampler2D uBubbles;
uniform sampler2D uPlants;   // floating plants, premultiplied linear
uniform vec2 uView;
uniform vec2 uCausticTexel;
uniform float uTime;
uniform vec3 uSun;
uniform float uEyeH;
uniform float uDepthV;      // apparent depth for refraction, px
uniform float uDepthM;      // physical depth, m
uniform vec3 uTint;         // water transmittance (linear)
uniform vec3 uWater;        // in-scatter color (linear)
uniform float uCaustics;    // caustic strength
uniform float uCausticDecode;
uniform float uRefraction;
uniform float uParticles;
uniform float uGlints;
uniform float uRipples;
uniform float uDispersion;
uniform int uDebug;
${aJ}
${jQ}

vec3 toLin(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

vec4 page(vec2 uv) {
  ${J?"return vec4(1.0);":"return texture(uPage, vec2(uv.x, 1.0 - uv.y));"}
}

// Marine snow: tiny suspended particles drifting at several depths.
float particles(vec2 p, vec2 refr) {
  float acc = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float cell = 70.0 + fi * 55.0;
    vec2 drift = vec2(7.0 + fi * 3.0, -4.0 - fi * 2.0) * uTime;
    vec2 q = (p + refr * (0.3 + fi * 0.25) + drift) / cell;
    vec2 id = floor(q);
    vec2 f = fract(q);
    vec2 h = hash22(id + fi * 31.7);
    if (hash12(id * 1.7 + fi) > 0.55) continue;
    vec2 c = 0.15 + 0.7 * h + 0.08 * vec2(sin(uTime * (0.4 + h.x) + h.y * 6.28), cos(uTime * (0.3 + h.y) + h.x * 6.28));
    float d = length((f - c) * cell);
    float r = mix(0.5, 1.4, h.y) * (1.0 + fi * 0.35);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + h.x * 2.0) + h.y * 40.0);
    acc += smoothstep(r + 0.8, 0.0, d) * tw * (0.5 - fi * 0.12);
  }
  return acc;
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv * uView;
  vec4 surf = texture(uSurface, uv);
  vec2 simSlope = surf.ba;
  vec2 ambSlope = surf.rg - simSlope;
  // Ambient waves stay gentle for readability; what you stir up is bold.
  vec2 slope = ambSlope * uRefraction + simSlope * uRipples;
  vec3 n = normalize(vec3(-slope, 1.0));

  // Viewer hovers above the middle of the screen.
  vec3 eye = vec3(uView * 0.5, uEyeH);
  vec3 V = normalize(vec3(p, 0.0) - eye);

  // Refraction through the surface; only the perturbation from the flat
  // surface is applied so the page stays aligned with its hit-test boxes.
  vec3 t0 = refract(V, vec3(0.0, 0.0, 1.0), 1.0 / 1.333);
  vec2 base = t0.xy / -t0.z;
  vec3 tg = refract(V, n, 1.0 / 1.333);
  vec2 offG = (tg.xy / -tg.z - base) * uDepthV / uView;
  // Dispersion: shorter wavelengths bend more. Exaggerated (uDispersion) so
  // steep ripples split into rainbow fringes the way a thick lens does.
  float steep = smoothstep(0.02, 0.35, length(slope));
  float disp = uDispersion * (0.15 + 0.85 * steep);
  vec2 offR = offG * (1.0 - disp);
  vec2 offB = offG * (1.0 + disp * 1.3);

  vec2 uvG = uv + offG;
  vec4 pg = page(uvG);
  vec3 col = toLin(vec3(page(uv + offR).r, pg.g, page(uv + offB).b));

  // Light reaching the floor: sky ambient + direct sun focused by the waves.
  vec2 ct = uCausticTexel * 0.75;
  vec4 cs = (
    texture(uCaustic, uvG) * 0.4 +
    texture(uCaustic, uvG + vec2(ct.x, ct.y)) * 0.15 +
    texture(uCaustic, uvG + vec2(-ct.x, ct.y)) * 0.15 +
    texture(uCaustic, uvG + vec2(ct.x, -ct.y)) * 0.15 +
    texture(uCaustic, uvG + vec2(-ct.x, -ct.y)) * 0.15
  ) * uCausticDecode;
  vec3 caus = cs.rgb;
  // Fraction of sunlight the fish blocked here; deeper water scatters
  // more light into the shadows.
  float sh = clamp(1.0 - (cs.a + 0.02) / (cs.g + 0.02), 0.0, 1.0) * exp(-uDepthM * 0.5);
  // Highlights roll off so focal lines read as light, not as white paint.
  caus = caus / (1.0 + caus * 0.18) * 1.18;
  vec3 direct = mix(vec3(1.0), caus, uCaustics) * (1.0 - sh * 0.92);
  vec3 light = 0.5 * (1.0 - sh * 0.4) + 0.5 * direct;

  // The water's fixed light blue tint, plus a little in-scatter.
  vec3 floorMul = light * uTint;
  vec3 floorAdd = uWater;

  // Light shafts. Looking down a column of water, every point on the way
  // down is lit by the sun as focused by the waves, and the light at
  // height z above the floor is the floor's caustic shifted towards the sun
  // by z * tan(refracted sun angle). Summed down the column the net smears
  // into streaks along the sun's direction, with the fish's shadows cut out
  // of them. Only in deeper water, so text stays crisp at the default.
  float shaftK = smoothstep(0.12, 0.7, uDepthM) * (0.5 + 0.5 * clamp(uCaustics * 2.0, 0.0, 1.0));
  if (shaftK > 0.0) {
    float sinA = length(uSun.xy);
    vec2 sunH = uSun.xy / max(sinA, 1e-3);
    float sinW = sinA / 1.333;
    float tanW = sinW / sqrt(max(1.0 - sinW * sinW, 1e-3));
    float colPx = mix(60.0, 700.0, clamp(uDepthM / 1.5, 0.0, 1.0)) * tanW;
    float jit = hash12(p + fract(uTime) * 61.0);
    float acc = 0.0;
    for (int k = 0; k < 12; k++) {
      float t = (float(k) + jit) / 12.0;
      acc += texture(uCaustic, uvG - sunH * colPx * t / uView).a;
    }
    acc *= uCausticDecode / 12.0;
    float shaft = 0.03 * acc + 0.22 * max(acc - 0.9, 0.0);
    floorAdd += vec3(0.82, 0.92, 1.0) * shaft * shaftK;
  }

  // Suspended particles catch the light.
  float pt = particles(p, offG * uView) * uParticles;
  vec3 ptCol = vec3(0.85, 0.95, 1.0) * pt * 0.35 * (0.6 + 0.4 * caus.g);

  // Fish, seen through the surface from roughly half the depth.
  vec4 fish = texture(uFish, uv + offG * 0.55);

  // Water surface: Fresnel reflection of the sky and sun glints.
  vec3 R = reflect(V, n);
  float cosi = clamp(-dot(V, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosi, 5.0);
  vec3 sky = skyAir(R.z);
  // Sun glints: the broad specular lobe of the resolved waves, broken up
  // into brief sparkles by capillary facets too small to simulate.
  float lobe = pow(max(dot(R, uSun), 0.0), 90.0);
  float glint = 0.0;
  vec2 gq = p / 7.0;
  vec2 gi = floor(gq);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = gi + vec2(float(i), float(j));
    vec2 h = hash22(c);
    float rate = 2.0 + h.x * 5.0;
    float flash = pow(max(sin(uTime * rate + h.y * 6.2831), 0.0), 24.0);
    vec2 d = (gq - c - h) * 7.0;
    float r2 = dot(d, d);
    float star = exp(-r2 * 0.9) + 0.25 * exp(-abs(d.x) * 1.6 - d.y * d.y * 3.0) + 0.25 * exp(-abs(d.y) * 1.6 - d.x * d.x * 3.0);
    glint += star * flash * step(0.55, hash12(c * 1.37));
  }
  glint = (glint * lobe * 5.0 + lobe * 0.06) * uGlints;
  vec3 surfAdd = sky * F + vec3(1.0, 0.97, 0.9) * glint;

  float vig = 1.0 - 0.14 * pow(length(uv - 0.5) * 1.25, 2.6);

${J?`
  // Overlay mode: we cannot read the page, so approximate
  // result = page * mul + add with one premultiplied layer over it. The
  // common (grey) part of mul becomes alpha; the per-channel remainder is
  // added as tint, assuming a light page underneath.
  float emb = dot(simSlope * uRipples, normalize(vec2(-0.55, 0.75)));
  vec3 mul = floorMul * vig * (1.0 + clamp(emb, -0.6, 0.6) * 0.55);
  vec3 mulS = pow(max(mul, 0.0), vec3(1.0 / 2.2));
  float m = clamp(min(mulS.r, min(mulS.g, mulS.b)), 0.0, 1.0);
  vec3 addS = (mulS - m) * vec3(0.92) * vec3(1.0, 1.0, 1.0);
  addS = min(addS, vec3(0.6)) + toSrgb(floorAdd + ptCol) * 0.5;
  vec3 fishS = fish.a > 0.0 ? toSrgb(fish.rgb / fish.a) * fish.a : vec3(0.0);
  vec3 rgb = fishS + addS * (1.0 - fish.a);
  float a = 1.0 - m * (1.0 - fish.a);
  vec4 bb = texture(uBubbles, uv + offG * 0.3);
  if (bb.a > 0.003) {
    float v = (bb.b / bb.a) * 2.0 - 1.0;
    rgb = rgb * (1.0 - bb.a * 0.25) + vec3(0.95, 0.98, 1.0) * max(v, 0.0) * bb.a;
    a = a * (1.0 - bb.a * 0.25) + bb.a * 0.15;
  }
  rgb += toSrgb(surfAdd) * 0.6;
  vec4 pl = texture(uPlants, uv);
  vec3 plS = pl.a > 0.0 ? toSrgb(pl.rgb / pl.a) * pl.a : vec3(0.0);
  rgb = plS + rgb * (1.0 - pl.a);
  a = pl.a + a * (1.0 - pl.a);
  o = vec4(rgb, clamp(a, 0.0, 1.0));
`:`
  if (uDebug == 1) { o = vec4(vec3(1.0 - sh), 1.0); return; }
  if (uDebug == 2) { o = vec4(toSrgb(caus * 0.4), 1.0); return; }
  if (uDebug == 3) { o = vec4(texture(uSurface, uv).xy * 4.0 + 0.5, 0.5, 1.0); return; }
  col = col * floorMul + floorAdd + ptCol;
  // Ripples catch the light on one flank and shade the other.
  float emb = dot(simSlope * uRipples, normalize(vec2(-0.55, 0.75)));
  col *= 1.0 + clamp(emb, -0.6, 0.6) * 0.55;
  col = fish.rgb + col * (1.0 - fish.a);

  // Bubbles: tiny diverging air lenses that show a shrunken view of what's
  // behind them, edged with a bright total-internal-reflection rim.
  vec4 bb = texture(uBubbles, uv + offG * 0.3);
  if (bb.a > 0.003) {
    vec2 bn = (bb.rg / bb.a) * 2.0 - 1.0;
    bn.y = -bn.y;
    float bd = clamp(length(bn), 0.0, 1.0);
    // Core: a clear, slightly minified view of the floor.
    vec2 buv = uvG + bn * 2.5 / uView;
    vec3 through = toLin(page(buv).rgb) * floorMul * 1.05 + floorAdd;
    // Rim: total internal reflection mirrors the dim water around the
    // bubble, so the edge reads as a soft darker ring on a bright floor.
    float rim = smoothstep(0.35, 0.98, bd);
    vec3 env = vec3(0.17, 0.23, 0.28);
    vec3 bubble = mix(through, env, rim * 0.75);
    col = mix(col, bubble, bb.a);
    float v = (bb.b / bb.a) * 2.0 - 1.0;
    col += vec3(1.0, 0.99, 0.96) * max(v, 0.0) * bb.a * 1.4;
  }
  col = col * (1.0 - F) + surfAdd;
  // Plants float on top of the water: not refracted, not behind the surface.
  vec4 pl = texture(uPlants, uv);
  col = pl.rgb + col * (1.0 - pl.a);
  col *= vig;
  // Soft shoulder so glints bloom instead of clipping hard.
  col = col / (1.0 + max(col - 1.0, 0.0) * 0.5);
  o = vec4(toSrgb(col), 1.0);
`}
}`;var VJ=(J,$)=>J+Math.random()*($-J),mJ=4;class rJ{list=[];emitters=[];w;h;max=400;constructor(J,$,Y){this.w=J,this.h=$,this.setDensity(Y)}setDensity(J){if(this.emitters=[],J<=0)return;this.emitters.push({fx:0.86,fy:0.78,rate:20*J,acc:0}),this.emitters.push({fx:0.1,fy:0.3,rate:8*J,acc:0})}resize(J,$){this.w=J,this.h=$}spawn(J,$,Y,K,G=0,q=0){if(this.list.length>=this.max)return;this.list.push({x:J,y:$,z:Y,r:K,vx:G,vy:q,rise:VJ(0.34,0.46)*(0.85+Math.min(K,4)*0.06),phase:VJ(0,Math.PI*2),wobble:K>2?VJ(0.4,1.2)*K:K*0.25})}burst(J,$,Y){let K=Math.round(14*Y);for(let G=0;G<K;G++){let q=VJ(0,Math.PI*2),M=VJ(10,70)*Y;this.spawn(J+Math.cos(q)*4,$+Math.sin(q)*4,VJ(0.15,0.45),0.8+Math.pow(Math.random(),2.5)*3.4,Math.cos(q)*M,Math.sin(q)*M)}}update(J,$,Y){for(let q of this.emitters){q.acc+=q.rate*J;while(q.acc>=1)q.acc-=1,this.spawn(q.fx*this.w+VJ(-9,9),q.fy*this.h+VJ(-9,9),VJ(0.96,1),0.7+Math.pow(Math.random(),3)*3.3)}let K=this.w/2,G=this.h/2;for(let q=this.list.length-1;q>=0;q--){let M=this.list[q];if(M.z-=M.rise*J,M.phase+=J*(5+M.r*0.6),M.vx*=Math.pow(0.04,J),M.vy*=Math.pow(0.04,J),M.x+=M.vx*J,M.y+=M.vy*J,M.x+=Math.sin($*0.3+M.y*0.01)*4*J,M.z<=0){let j=this.project(M,K,G);Y.push({x:j.x,y:j.y,r:M.r}),this.list.splice(q,1)}}}project(J,$,Y){let K=1+(1-J.z)*0.22,G=Math.cos(J.phase)*J.wobble,q=Math.sin(J.phase*0.7)*J.wobble*0.6;return{x:$+(J.x-$)*K+G,y:Y+(J.y-Y)*K+q}}write(J){let $=this.w/2,Y=this.h/2,K=0,G=0;for(let q of this.list){if(K+4>J.length)break;let M=this.project(q,$,Y),j=q.r*(1+(1-q.z)*0.35),U=Math.min(1,(1-q.z)*12)*(0.55+0.45*(1-q.z));J[K++]=M.x,J[K++]=M.y,J[K++]=j,J[K++]=U,G++}return G}}var QJ=8,_Q=60,OJ=Math.PI*2,sJ=[[0,0]];for(let J=0;J<6;J++)sJ.push([Math.cos(J/6*OJ)*0.7,Math.sin(J/6*OJ)*0.7]);function bQ(J,$){let Y=($-J)%OJ;if(Y>Math.PI)Y-=OJ;if(Y<-Math.PI)Y+=OJ;return Y}class lJ{leaves=[];pellets=[];flows=[];w;h;px=NaN;py=NaN;acc=0;constructor(J,$,Y=1){if(this.w=J,this.h=$,Y>0)this.populate(Y)}add(J,$,Y){let K=Math.random()*OJ,G=Y*Y;this.leaves.push({x:J,y:$,vx:0,vy:0,a:K,w:0,r:Y,m:G,I:0.5*G*Y*Y,seed:Math.random(),hx:J,hy:$,a0:K,slack:Y*0.9,wx:J,wy:$})}populate(J){let $=Math.max(0.7,Math.min(1.2,Math.min(this.w,this.h)/900)),Y=this.w,K=this.h,G=Y-50*$,q=K*0.26;this.add(G,q,46*$),this.add(G-70*$,q+60*$,31*$),this.add(G+4*$,q+104*$,25*$);let M=44*$,j=K*0.8;if(this.add(M,j,40*$),this.add(M+62*$,j+42*$,27*$),J>1.5)this.add(Y*0.5,K-34*$,34*$),this.add(Y*0.5+60*$,K-14*$,23*$)}plinks=[];feed(J,$,Y){for(let K=0;K<Y;K++){if(this.pellets.length>=60)this.pellets.shift();let G=Math.random()*OJ,q=Math.sqrt(Math.random())*28;this.pellets.push({x:J+Math.cos(G)*q,y:$+Math.sin(G)*q,z:-0.25,vx:Math.cos(G)*10,vy:Math.sin(G)*10,vz:0,r:3.2+Math.random()*1.2,a:Math.random()*OJ,seed:Math.random(),delay:Math.random()*0.3,float:0.6+Math.random()*2.2,life:1})}}get food(){return this.pellets}eat(J){this.pellets.splice(J,1)}suck(J,$,Y,K,G){let q=this.pellets[J];if(!q)return;let M=Math.hypot($-q.x,Y-q.y),j=M>0.001?Math.min(1,G/M):1;if(q.x+=($-q.x)*j,q.y+=(Y-q.y)*j,q.z>=0)q.z+=(K-q.z)*Math.min(1,j*0.5)}nudge(J,$,Y,K,G){let q=this.leaves[J];if(!q)return;let M=$-q.x,j=Y-q.y;q.vx+=K,q.vy+=G,q.w+=(M*G-j*K)*q.m/q.I}resize(J,$){let Y=J/this.w,K=$/this.h;for(let G of this.leaves)G.x*=Y,G.y*=K,G.hx*=Y,G.hy*=K,G.wx=G.x,G.wy=G.y;this.w=J,this.h=$}water(J,$,Y,K){let G=2.5+2*Math.sin(Y*0.031+$*0.004),q=-1.2+2*Math.cos(Y*0.027+J*0.0035);G+=1.5*Math.sin($*0.011+Y*0.05),q+=1.5*Math.sin(J*0.012-Y*0.045);for(let M of this.flows){let j=J-M.x,U=$-M.y,X=j*j+U*U,V=Math.exp(-X/(M.r*M.r))*M.life;if(V<0.001)continue;if(M.radial){let Z=Math.sqrt(X)+0.001;G+=j/Z*M.vx*V,q+=U/Z*M.vx*V}else G+=M.vx*V,q+=M.vy*V}K[0]=G,K[1]=q}update(J,$,Y,K,G){if(this.plinks.length=0,!this.leaves.length&&!this.pellets.length)return;if(J=Math.min(J,0.06666666666666667),Y.inside&&!Number.isNaN(this.px)&&J>0){let X=Y.x-this.px,V=Y.y-this.py;if(Math.hypot(X,V)>0.5){let W=0.55/J;this.flows.push({x:Y.x,y:Y.y,vx:X*W,vy:V*W,r:34,life:1,radial:!1})}}this.px=Y.inside?Y.x:NaN,this.py=Y.inside?Y.y:NaN;for(let X of G){if(Math.hypot(X.x1-X.x0,X.y1-X.y0)<0.5||J<=0)continue;let Z=Math.min(1,-X.s*20)/J;this.flows.push({x:X.x1,y:X.y1,vx:(X.x1-X.x0)*Z*0.5,vy:(X.y1-X.y0)*Z*0.5,r:X.r*1.6,life:1,radial:!1})}for(let X of K){let V=Math.min(2,X.strength);this.flows.push({x:X.x,y:X.y,vx:90*V,vy:0,r:150*V,life:1,radial:!0})}for(let X of this.flows)X.life*=Math.pow(X.radial?0.02:0.12,J);if(this.flows=this.flows.filter((X)=>X.life>0.02),this.flows.length>120)this.flows.splice(0,this.flows.length-120);this.acc+=J;let q=0.008333333333333333,M=[0,0],j=1.1;while(this.acc>=q){this.acc-=q;for(let V of this.leaves){let Z=0,W=0,B=0,Q=Math.cos(V.a),I=Math.sin(V.a),F=V.m/j/sJ.length;for(let[N,T]of sJ){let u=(N*Q-T*I)*V.r,g=(N*I+T*Q)*V.r;this.water(V.x+u,V.y+g,$,M);let n=V.vx-V.w*g,k=V.vy+V.w*u,i=F*(M[0]-n),D=F*(M[1]-k);Z+=i,W+=D,B+=u*D-g*i}let L=V.hx-V.x,C=V.hy-V.y,m=Math.hypot(L,C);if(m>V.slack){let N=V.m*1.6*(m-V.slack),T=(V.vx*L+V.vy*C)/m;Z+=L/m*(N-V.m*1.2*Math.min(0,T)),W+=C/m*(N-V.m*1.2*Math.min(0,T))}B+=bQ(V.a,V.a0)*V.I*0.02,V.vx+=Z/V.m*q,V.vy+=W/V.m*q,V.w+=B/V.I*q,V.w=Math.max(-3,Math.min(3,V.w))}let X=this.leaves;for(let V=0;V<X.length;V++)for(let Z=V+1;Z<X.length;Z++){let W=X[V],B=X[Z],Q=B.x-W.x,I=B.y-W.y,F=Math.hypot(Q,I),L=(W.r+B.r)*0.96;if(F>=L||F<0.0001)continue;let C=Q/F,m=I/F,N=1/W.m,T=1/B.m,u=Math.max(0,L-F-0.3)*0.5/(N+T);W.x-=C*u*N,W.y-=m*u*N,B.x+=C*u*T,B.y+=m*u*T;let g=W.r*0.96,n=B.r*0.96,k=W.vx-W.w*m*g,i=W.vy+W.w*C*g,D=B.vx+B.w*m*n,p=B.vy-B.w*C*n,c=D-k,f=p-i,t=c*C+f*m;if(t>=0)continue;let y=-1.15*t/(N+T);W.vx-=C*y*N,W.vy-=m*y*N,B.vx+=C*y*T,B.vy+=m*y*T;let b=-m,S=C,E=c*b+f*S,R=N+T+g*g/W.I+n*n/B.I,P=Math.max(-0.3*y,Math.min(0.3*y,-E/R));W.vx-=b*P*N,W.vy-=S*P*N,B.vx+=b*P*T,B.vy+=S*P*T,W.w-=g*P/W.I,B.w-=n*P/B.I}for(let V of this.leaves)V.x+=V.vx*q,V.y+=V.vy*q,V.a+=V.w*q}let U=this.pellets;for(let X of U){if(X.delay>0){X.delay-=J;continue}if(X.z<0){if(X.z=Math.min(0,X.z+J*1.4),X.x+=X.vx*J,X.y+=X.vy*J,X.z===0)this.plinks.push({x:X.x,y:X.y});continue}this.water(X.x,X.y,$,M);let V=X.z>=1?0:1-0.75*X.z,Z=1-Math.exp(-J/0.7);if(X.vx+=(M[0]*V-X.vx)*Z,X.vy+=(M[1]*V-X.vy)*Z,X.float>0)X.float-=J;else if(X.z<1){X.vz+=(0.055+0.02*X.seed-X.vz)*(1-Math.exp(-J/1.5)),X.z=Math.min(1,X.z+X.vz*J);let W=Math.sin($*(1.6+X.seed)+X.seed*40)*6*X.vz*12;X.x+=Math.cos(X.a)*W*J,X.y+=Math.sin(X.a)*W*J,X.a+=(X.seed-0.5)*J*1.5}else X.life-=J/9;if(X.x+=X.vx*J,X.y+=X.vy*J,X.z<0.02)for(let W of this.leaves){let B=X.x-W.x,Q=X.y-W.y,I=Math.hypot(B,Q),F=W.r*0.97+X.r;if(I<F&&I>0.001){X.x=W.x+B/I*F,X.y=W.y+Q/I*F;let L=(X.vx-W.vx)*(B/I)+(X.vy-W.vy)*(Q/I);if(L<0)X.vx-=B/I*L,X.vy-=Q/I*L}}}for(let X=0;X<U.length;X++){if(U[X].z!==0||U[X].delay>0)continue;for(let V=X+1;V<U.length;V++){if(U[V].z!==0||U[V].delay>0)continue;let Z=U[V].x-U[X].x,W=U[V].y-U[X].y,B=Math.hypot(Z,W),Q=U[X].r+U[V].r;if(B<Q&&B>0.001){let I=(Q-B)*0.5;U[X].x-=Z/B*I,U[X].y-=W/B*I,U[V].x+=Z/B*I,U[V].y+=W/B*I}}}this.pellets=U.filter((X)=>X.life>0&&X.x>-20&&X.y>-20&&X.x<this.w+20&&X.y<this.h+20);for(let X of this.leaves){let V=Math.hypot(X.x-X.wx,X.y-X.wy);if(V>5){if(V<60)G.push({x0:X.wx,y0:X.wy,x1:X.x,y1:X.y,r:X.r*0.7,s:-0.008*Math.min(V/6,2)});X.wx=X.x,X.wy=X.y}}}write(J){let $=0;for(let Y of this.leaves)J[$++]=Y.x,J[$++]=Y.y,J[$++]=Y.r,J[$++]=Y.a,J[$++]=Y.seed,J[$++]=0,J[$++]=0,J[$++]=0;return this.leaves.length}writePellets(J){let $=this.pellets.filter((K)=>K.delay<=0).sort((K,G)=>G.z-K.z),Y=0;for(let K of $)J[Y++]=K.x,J[Y++]=K.y,J[Y++]=K.r,J[Y++]=K.a,J[Y++]=K.seed,J[Y++]=1,J[Y++]=K.z,J[Y++]=Math.min(1,K.life*1.5);return $.length}get count(){return this.leaves.length}}var eJ=new Float32Array([0.993,0.997,1]),tJ=new Float32Array([0.0001,0.0002,0.0005]),yJ=28,NJ=16;function CQ(J,$,Y){let K=J.createShader($);if(J.shaderSource(K,Y),J.compileShader(K),!J.getShaderParameter(K,J.COMPILE_STATUS)){let G=J.getShaderInfoLog(K),q=Y.split(`
`).map((M,j)=>`${j+1}: ${M}`).join(`
`);throw Error(`[underwater] shader compile failed: ${G}
${q}`)}return K}function RJ(J,$,Y){let K=J.createProgram();if(J.attachShader(K,CQ(J,J.VERTEX_SHADER,$)),J.attachShader(K,CQ(J,J.FRAGMENT_SHADER,Y)),J.linkProgram(K),!J.getProgramParameter(K,J.LINK_STATUS))throw Error(`[underwater] link failed: ${J.getProgramInfoLog(K)}`);let G={},q=J.getProgramParameter(K,J.ACTIVE_UNIFORMS);for(let M=0;M<q;M++){let j=J.getActiveUniform(K,M),U=j.name.replace(/\[0\]$/,"");G[U]=J.getUniformLocation(K,j.name)}return{prog:K,u:G}}class JQ{canvas;gl;overlay;params;progs;vao;fishVao;fishBuf;bubbleVao;bubbleBuf;bubble;plant;plantVao;plantBuf;pelletVao;pelletBuf;envTex;dfgTex;gridIndex;gridCount=0;grid=[0,0];sim=[];surface;caustic;fish;shadow;pageTex=null;pageSize=[0,0];causticDecode=1;halfFloat=!0;waves=new Float32Array(zJ*4);wavesW=new Float32Array(zJ*2);drops=[];simAcc=0;cssW=1;cssH=1;dpr=1;cellPx=4;constructor(J,$,Y){this.canvas=J;this.overlay=$,this.params=Y;let K=J.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!K)throw Error("[underwater] WebGL2 is not available");this.gl=K,this.halfFloat=!!K.getExtension("EXT_color_buffer_float")||!!K.getExtension("EXT_color_buffer_half_float"),K.getExtension("OES_texture_float_linear"),this.init(),this.buildWaves()}init(){let J=this.gl;this.progs={simStep:RJ(J,wJ,BQ),simDrop:RJ(J,wJ,WQ),surface:RJ(J,wJ,zQ),caustics:RJ(J,OQ,RQ),fish:RJ(J,IQ,NQ),bubbles:RJ(J,LQ,DQ),plants:RJ(J,FQ,EQ),composite:RJ(J,wJ,PQ(this.overlay))},this.vao=J.createVertexArray(),this.envTex=this.dataTex(KQ,GQ,VQ()),this.dfgTex=this.dataTex(nJ,nJ,MQ()),this.fishVao=J.createVertexArray(),this.fishBuf=J.createBuffer(),J.bindVertexArray(this.fishVao),J.bindBuffer(J.ARRAY_BUFFER,this.fishBuf);for(let $=0;$<4;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,NJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.plantVao=J.createVertexArray(),this.plantBuf=J.createBuffer(),J.bindVertexArray(this.plantVao),J.bindBuffer(J.ARRAY_BUFFER,this.plantBuf);for(let $=0;$<2;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,QJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.pelletVao=J.createVertexArray(),this.pelletBuf=J.createBuffer(),J.bindVertexArray(this.pelletVao),J.bindBuffer(J.ARRAY_BUFFER,this.pelletBuf);for(let $=0;$<2;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,QJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.bubbleVao=J.createVertexArray(),this.bubbleBuf=J.createBuffer(),J.bindVertexArray(this.bubbleVao),J.bindBuffer(J.ARRAY_BUFFER,this.bubbleBuf),J.enableVertexAttribArray(0),J.vertexAttribPointer(0,4,J.FLOAT,!1,mJ*4,0),J.vertexAttribDivisor(0,1),J.bindVertexArray(null),this.gridIndex=J.createBuffer()}buildWaves(){let $=7,Y=()=>{return $=$*16807%2147483647,$/2147483647},K=2400;for(let G=0;G<zJ;G++){let q=G/(zJ-1),M=38*Math.pow(25,q),j=Math.PI*2/M,U=0.4+(1-q)*0.9,V=G%3!==2?-0.65+(Y()-0.5)*1.7*(0.5+0.5*U):-0.65+G*2.39996+(Y()-0.5)*0.3*U,Z=Math.log(M/240),W=(0.062*Math.exp(-(Z*Z)/0.6050000000000001)+0.007)*(0.8+Y()*0.4);this.waves.set([Math.cos(V),Math.sin(V),j,W],G*4),this.wavesW.set([Math.sqrt(K*j),Y()*Math.PI*2],G*2)}}target(J,$,Y,K=!0){let G=this.gl,q=G.createTexture();G.bindTexture(G.TEXTURE_2D,q);let M=Y&&this.halfFloat;G.texImage2D(G.TEXTURE_2D,0,M?G.RGBA16F:G.RGBA8,J,$,0,G.RGBA,M?G.HALF_FLOAT:G.UNSIGNED_BYTE,null);let j=K?G.LINEAR:G.NEAREST;G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,j),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,j),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE);let U=G.createFramebuffer();return G.bindFramebuffer(G.FRAMEBUFFER,U),G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,q,0),G.clearColor(0,0,0,0),G.clear(G.COLOR_BUFFER_BIT),G.bindFramebuffer(G.FRAMEBUFFER,null),{tex:q,fbo:U,w:J,h:$}}freeTarget(J){if(!J)return;this.gl.deleteTexture(J.tex),this.gl.deleteFramebuffer(J.fbo)}resize(J,$,Y){let K=this.gl;this.cssW=Math.max(1,J),this.cssH=Math.max(1,$),this.dpr=Y,this.canvas.width=Math.max(1,Math.round(J*Y)),this.canvas.height=Math.max(1,Math.round($*Y)),this.cellPx=Math.max(3.5,Math.max(J,$)/520);let G=Math.max(16,Math.round(J/this.cellPx)),q=Math.max(16,Math.round($/this.cellPx));for(let Z of this.sim)this.freeTarget(Z);this.freeTarget(this.surface),this.freeTarget(this.caustic),this.freeTarget(this.fish),this.freeTarget(this.shadow),this.freeTarget(this.bubble),this.freeTarget(this.plant),this.sim=[this.target(G,q,!0),this.target(G,q,!0)],this.surface=this.target(G,q,!0);let M=Math.min(1,1100/Math.max(J,$)),j=Math.round(J*M),U=Math.round($*M);this.caustic=this.target(j,U,!0),this.causticDecode=this.halfFloat?1:4,this.fish=this.target(this.canvas.width,this.canvas.height,!0),this.bubble=this.target(this.canvas.width,this.canvas.height,!1),this.plant=this.target(this.canvas.width,this.canvas.height,!1),this.shadow=this.target(Math.round(J/2),Math.round($/2),!1),K.bindTexture(K.TEXTURE_2D,this.shadow.tex),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR_MIPMAP_LINEAR),K.generateMipmap(K.TEXTURE_2D);let X=Math.min(560,Math.round(j/2.2)),V=Math.min(560,Math.round(U/2.2));if(X!==this.grid[0]||V!==this.grid[1]){this.grid=[X,V];let Z=new Uint32Array(X*V*6),W=0,B=X+1;for(let Q=0;Q<V;Q++)for(let I=0;I<X;I++){let F=Q*B+I;Z[W++]=F,Z[W++]=F+1,Z[W++]=F+B,Z[W++]=F+1,Z[W++]=F+B+1,Z[W++]=F+B}K.bindVertexArray(this.vao),K.bindBuffer(K.ELEMENT_ARRAY_BUFFER,this.gridIndex),K.bufferData(K.ELEMENT_ARRAY_BUFFER,Z,K.STATIC_DRAW),K.bindVertexArray(null),this.gridCount=Z.length}}uploadElement(J){let $=this.gl,Y=this.canvas,K;try{K=Y.getElementImageDefaultSize(J)}catch{K={width:this.canvas.width,height:this.canvas.height}}let G=Math.max(1,Math.ceil(K.width)),q=Math.max(1,Math.ceil(K.height));if(!this.pageTex||this.pageSize[0]!==G||this.pageSize[1]!==q){if(this.pageTex)$.deleteTexture(this.pageTex);this.pageTex=$.createTexture(),$.bindTexture($.TEXTURE_2D,this.pageTex),$.texStorage2D($.TEXTURE_2D,1,$.RGBA8,G,q),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MIN_FILTER,$.LINEAR),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MAG_FILTER,$.LINEAR),$.texParameteri($.TEXTURE_2D,$.TEXTURE_WRAP_S,$.CLAMP_TO_EDGE),$.texParameteri($.TEXTURE_2D,$.TEXTURE_WRAP_T,$.CLAMP_TO_EDGE),this.pageSize=[G,q]}$.bindTexture($.TEXTURE_2D,this.pageTex),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,!1),$.texElementSubImage2D($.TEXTURE_2D,0,0,0,J)}get hasPage(){return!!this.pageTex}drop(J,$,Y,K){this.stroke(J,$,J,$,Y,K)}stroke(J,$,Y,K,G,q){if(this.drops.length>=WJ*6*6)return;this.drops.push(J,this.cssH-$,Y,this.cssH-K,G,q)}dataTex(J,$,Y){let K=this.gl,G=K.createTexture();return K.bindTexture(K.TEXTURE_2D,G),K.texImage2D(K.TEXTURE_2D,0,K.RGBA16F,J,$,0,K.RGBA,K.FLOAT,Y),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MAG_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.CLAMP_TO_EDGE),G}bindTex(J,$){let Y=this.gl;Y.activeTexture(Y.TEXTURE0+J),Y.bindTexture(Y.TEXTURE_2D,$)}fullscreen(J){let $=this.gl;$.bindFramebuffer($.FRAMEBUFFER,J?J.fbo:null),$.viewport(0,0,J?J.w:this.canvas.width,J?J.h:this.canvas.height),$.bindVertexArray(this.vao),$.drawArrays($.TRIANGLES,0,3)}render(J,$,Y,K,G,q,M=0,j,U=0,X,V=0){let Z=this.gl,W=this.params,{simStep:B,simDrop:Q,surface:I,caustics:F,fish:L,bubbles:C,composite:m,plants:N}=this.progs,T=!!j&&U>0,u=!!X&&V>0,g=(E,R,P,e,l)=>{Z.bindVertexArray(E),Z.bindBuffer(Z.ARRAY_BUFFER,R);for(let ZJ=0;ZJ<e;ZJ++)Z.vertexAttribPointer(ZJ,4,Z.FLOAT,!1,P*4,(l*P+ZJ*4)*4)},n=(E,R=0,P=V)=>{Z.useProgram(N.prog),this.bindTex(6,this.surface.tex),Z.uniform1i(N.u.uSurface,6),this.bindTex(7,this.sim[0].tex),Z.uniform1i(N.u.uSim,7),Z.uniform2f(N.u.uView,D[0],D[1]),Z.uniform1f(N.u.uShadow,E?1:0),Z.uniform1f(N.u.uUnder,1),Z.uniform3fv(N.u.uTint,eJ),Z.uniform3fv(N.u.uWater,tJ),Z.uniform3f(N.u.uSunAir,y[0],-y[1],y[2]),g(this.pelletVao,this.pelletBuf,QJ,2,R),Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,4,P)};Z.disable(Z.BLEND),Z.disable(Z.DEPTH_TEST),Z.disable(Z.CULL_FACE);let k=this.sim[0].w,i=this.sim[0].h,D=[this.cssW,this.cssH];while(this.drops.length){let E=this.drops.splice(0,WJ*6),R=E.length/6,P=new Float32Array(WJ*4),e=new Float32Array(WJ*2);for(let l=0;l<R;l++)P.set(E.slice(l*6,l*6+4),l*4),e.set(E.slice(l*6+4,l*6+6),l*2);Z.useProgram(Q.prog),this.bindTex(0,this.sim[0].tex),Z.uniform1i(Q.u.uState,0),Z.uniform2f(Q.u.uView,D[0],D[1]),Z.uniform1i(Q.u.uCount,R),Z.uniform4fv(Q.u.uSeg,P),Z.uniform2fv(Q.u.uSegP,e),this.fullscreen(this.sim[1]),this.sim.reverse()}Z.useProgram(B.prog),Z.uniform2f(B.u.uTexel,1/k,1/i);let p=Math.max(0.1,Math.min(1,W.rippleSpeed));Z.uniform1f(B.u.uWaveK,2*p*p),Z.uniform1f(B.u.uDamping,1-0.006*p),Z.uniform1i(B.u.uState,0),Z.uniform2f(B.u.uView,D[0],D[1]);let c=new Float32Array(24),f=0;for(let E=0;E<U&&f<8;E++){let R=E*QJ;if(j[R+5]>0.5)continue;c[f*3]=j[R],c[f*3+1]=D[1]-j[R+1],c[f*3+2]=j[R+2],f++}Z.uniform1i(B.u.uPadCount,f),Z.uniform3fv(B.u.uPads,c),this.simAcc=Math.min(this.simAcc+Y*120,4);let t=Math.floor(this.simAcc);this.simAcc-=t;for(let E=0;E<t;E++)this.bindTex(0,this.sim[0].tex),this.fullscreen(this.sim[1]),this.sim.reverse();Z.useProgram(I.prog),this.bindTex(0,this.sim[0].tex),Z.uniform1i(I.u.uSim,0),Z.uniform2f(I.u.uSimSize,k,i),Z.uniform2f(I.u.uView,D[0],D[1]),Z.uniform1f(I.u.uTime,$),Z.uniform1f(I.u.uSimScale,60),Z.uniform1f(I.u.uWaveAmp,W.waves),Z.uniform4fv(I.u.uWaves,this.waves),Z.uniform2fv(I.u.uWavesW,this.wavesW),this.fullscreen(this.surface);let y=this.sun();if(Z.bindBuffer(Z.ARRAY_BUFFER,this.fishBuf),Z.bufferData(Z.ARRAY_BUFFER,K.subarray(0,G*NJ),Z.DYNAMIC_DRAW),Z.useProgram(L.prog),Z.uniform2f(L.u.uView,D[0],D[1]),Z.uniform1i(L.u.uSeg,yJ),Z.uniform1f(L.u.uShadow,1),Z.bindVertexArray(this.fishVao),Z.enable(Z.BLEND),Z.blendFunc(Z.ONE,Z.ONE_MINUS_SRC_ALPHA),Z.bindFramebuffer(Z.FRAMEBUFFER,this.shadow.fbo),Z.viewport(0,0,this.shadow.w,this.shadow.h),Z.clearColor(0,0,0,0),Z.clear(Z.COLOR_BUFFER_BIT),G)Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,yJ*2,G);if(T)Z.useProgram(N.prog),this.bindTex(0,this.surface.tex),Z.uniform1i(N.u.uSurface,0),this.bindTex(1,this.sim[0].tex),Z.uniform1i(N.u.uSim,1),Z.uniform2f(N.u.uView,D[0],D[1]),Z.uniform1f(N.u.uShadow,1),Z.uniform1f(N.u.uUnder,0),Z.uniform3f(N.u.uSunAir,y[0],-y[1],y[2]),Z.bindVertexArray(this.plantVao),Z.bindBuffer(Z.ARRAY_BUFFER,this.plantBuf),Z.bufferData(Z.ARRAY_BUFFER,j.subarray(0,U*QJ),Z.DYNAMIC_DRAW),Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,4,U);if(u)Z.bindBuffer(Z.ARRAY_BUFFER,this.pelletBuf),Z.bufferData(Z.ARRAY_BUFFER,X.subarray(0,V*QJ),Z.DYNAMIC_DRAW),n(!0);Z.bindTexture(Z.TEXTURE_2D,this.shadow.tex),Z.generateMipmap(Z.TEXTURE_2D),Z.bindFramebuffer(Z.FRAMEBUFFER,this.caustic.fbo),Z.viewport(0,0,this.caustic.w,this.caustic.h),Z.clear(Z.COLOR_BUFFER_BIT),Z.useProgram(F.prog),this.bindTex(0,this.surface.tex),this.bindTex(1,this.shadow.tex),Z.uniform1i(F.u.uSurface,0),Z.uniform1i(F.u.uOcc,1),Z.uniform2i(F.u.uGrid,this.grid[0],this.grid[1]),Z.uniform2f(F.u.uView,D[0],D[1]),Z.uniform3fv(F.u.uSun,y),Z.uniform1f(F.u.uDepth,800),Z.uniform1f(F.u.uShadowFloor,140+W.depth*1100),Z.uniform1f(F.u.uOccTexel,this.cssW/this.shadow.w),Z.uniform1f(F.u.uMargin,0.1),Z.uniform1f(F.u.uScale,1/this.causticDecode),Z.blendFunc(Z.ONE,Z.ONE),Z.bindVertexArray(this.vao);let b=[1.329,1.335,1.343];for(let E=0;E<3;E++)Z.colorMask(E===0,E===1,E===2,E===1),Z.uniform1f(F.u.uIor,b[E]),Z.drawElements(Z.TRIANGLES,this.gridCount,Z.UNSIGNED_INT,0);if(Z.colorMask(!0,!0,!0,!0),Z.useProgram(L.prog),this.bindTex(0,this.caustic.tex),this.bindTex(1,this.envTex),this.bindTex(2,this.dfgTex),this.bindTex(3,this.surface.tex),Z.uniform1i(L.u.uCaustic,0),Z.uniform1i(L.u.uEnv,1),Z.uniform1i(L.u.uDFG,2),Z.uniform1i(L.u.uSurface,3),Z.uniform3f(L.u.uSunAir,y[0],-y[1],y[2]),Z.uniform1f(L.u.uCausticDecode,this.causticDecode),Z.uniform3fv(L.u.uTint,eJ),Z.uniform1f(L.u.uDepthM,W.depth),Z.uniform3fv(L.u.uWater,tJ),Z.uniform1f(L.u.uTime,J),Z.uniform1f(L.u.uShadow,0),Z.bindVertexArray(this.fishVao),Z.blendFunc(Z.ONE,Z.ONE_MINUS_SRC_ALPHA),Z.bindFramebuffer(Z.FRAMEBUFFER,this.fish.fbo),Z.viewport(0,0,this.fish.w,this.fish.h),Z.clear(Z.COLOR_BUFFER_BIT),!u){if(G)Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,yJ*2,G)}else{let E=0,R=0;while(E<G||R<V)if(R>=V||E<G&&K[E*NJ+6]>=X[R*QJ+6]){let P=E;while(E<G&&(R>=V||K[E*NJ+6]>=X[R*QJ+6]))E++;Z.useProgram(L.prog),g(this.fishVao,this.fishBuf,NJ,4,P),Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,yJ*2,E-P)}else{let P=R;while(R<V&&(E>=G||X[R*QJ+6]>K[E*NJ+6]))R++;n(!1,P,R-P)}g(this.fishVao,this.fishBuf,NJ,4,0)}if(Z.bindFramebuffer(Z.FRAMEBUFFER,this.bubble.fbo),Z.viewport(0,0,this.bubble.w,this.bubble.h),Z.clear(Z.COLOR_BUFFER_BIT),q&&M)Z.useProgram(C.prog),Z.uniform2f(C.u.uView,D[0],D[1]),Z.bindVertexArray(this.bubbleVao),Z.bindBuffer(Z.ARRAY_BUFFER,this.bubbleBuf),Z.bufferData(Z.ARRAY_BUFFER,q.subarray(0,M*mJ),Z.DYNAMIC_DRAW),Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,4,M);if(Z.bindFramebuffer(Z.FRAMEBUFFER,this.plant.fbo),Z.viewport(0,0,this.plant.w,this.plant.h),Z.clear(Z.COLOR_BUFFER_BIT),T)Z.useProgram(N.prog),this.bindTex(0,this.surface.tex),Z.uniform1i(N.u.uSurface,0),this.bindTex(1,this.sim[0].tex),Z.uniform1i(N.u.uSim,1),Z.uniform2f(N.u.uView,D[0],D[1]),Z.uniform1f(N.u.uShadow,0),Z.uniform1f(N.u.uUnder,0),Z.uniform3f(N.u.uSunAir,y[0],-y[1],y[2]),Z.bindVertexArray(this.plantVao),Z.drawArraysInstanced(Z.TRIANGLE_STRIP,0,4,U);Z.disable(Z.BLEND),Z.useProgram(m.prog),this.bindTex(0,this.pageTex),this.bindTex(1,this.surface.tex),this.bindTex(2,this.caustic.tex),this.bindTex(3,this.fish.tex),this.bindTex(5,this.bubble.tex),this.bindTex(6,this.plant.tex);let S=m.u;if(Z.uniform1i(S.uPlants,6),Z.uniform1i(S.uPage,0),Z.uniform1i(S.uSurface,1),Z.uniform1i(S.uCaustic,2),Z.uniform1i(S.uFish,3),Z.uniform1i(S.uBubbles,5),Z.uniform2f(S.uView,D[0],D[1]),Z.uniform2f(S.uCausticTexel,1/this.caustic.w,1/this.caustic.h),Z.uniform1f(S.uTime,$+J*0.15),Z.uniform3fv(S.uSun,y),Z.uniform1f(S.uEyeH,Math.max(D[0],D[1])*1.1),Z.uniform1f(S.uDepthV,110),Z.uniform1f(S.uDepthM,W.depth),Z.uniform3fv(S.uTint,eJ),Z.uniform3fv(S.uWater,tJ),Z.uniform1f(S.uCaustics,W.caustics),Z.uniform1f(S.uCausticDecode,this.causticDecode),Z.uniform1f(S.uRefraction,W.refraction),Z.uniform1f(S.uParticles,W.particles),Z.uniform1f(S.uGlints,W.glints),Z.uniform1f(S.uRipples,W.ripples),Z.uniform1f(S.uDispersion,W.dispersion),Z.uniform1i(S.uDebug,globalThis.__UNDERWATER_DEBUG__|0),this.overlay)Z.clearColor(0,0,0,0),Z.bindFramebuffer(Z.FRAMEBUFFER,null),Z.clear(Z.COLOR_BUFFER_BIT);this.fullscreen(null),Z.bindVertexArray(null)}sun(){let J=[-0.36,0.44,1],$=Math.hypot(J[0],J[1],J[2]);return new Float32Array([J[0]/$,J[1]/$,J[2]/$])}destroy(){let J=this.gl;for(let $ of this.sim)this.freeTarget($);if(this.freeTarget(this.surface),this.freeTarget(this.caustic),this.freeTarget(this.fish),this.freeTarget(this.shadow),this.freeTarget(this.bubble),this.freeTarget(this.plant),this.pageTex)J.deleteTexture(this.pageTex);J.deleteTexture(this.envTex),J.deleteTexture(this.dfgTex);for(let $ of Object.values(this.progs))J.deleteProgram($.prog);J.deleteBuffer(this.fishBuf),J.deleteBuffer(this.bubbleBuf),J.deleteBuffer(this.plantBuf),J.deleteBuffer(this.pelletBuf),J.deleteVertexArray(this.pelletVao),J.deleteBuffer(this.gridIndex),J.getExtension("WEBGL_lose_context")?.loseContext()}}var kQ={depth:0.2,caustics:0.1,waves:0.25,refraction:1,speed:0.08,particles:1,glints:1,rippleSpeed:0.45,ripples:1.5,dispersion:0.35},UJ=null,uJ=null;function ZZ(){return gJ()}function $Z(){return!!UJ}function YZ(){UJ?.stop()}function KZ(J={}){if(UJ)return UJ.stop(),null;return xQ(J)}function xQ(J={}){if(typeof window>"u")throw Error("[underwater] start() must run in a browser");UJ?.stop(),uJ?.();let $={...kQ};for(let z of Object.keys(kQ))if(J[z]!==void 0)$[z]=J[z];let Y=J.mode!=="overlay",K=gJ();if(J.mode==="capture"&&!K)throw Error("[underwater] HTML-in-Canvas is not supported in this browser");let G=Y&&K?"capture":"overlay",q=null,M;if(G==="capture")q=ZQ(),M=q.canvas;else M=document.createElement("canvas"),M.setAttribute("data-underwater",""),M.setAttribute("aria-hidden","true"),M.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;display:block;",document.documentElement.appendChild(M);let j;try{j=new JQ(M,G==="overlay",$)}catch(z){if(q?.restore(),G==="overlay")M.remove();throw z}let U=J.maxDpr??2,X=J.interactive!==!1,V=M.clientWidth||innerWidth,Z=M.clientHeight||innerHeight;j.resize(V,Z,Math.min(devicePixelRatio||1,U));let W=V*Z/1296000,B=J.fish??Math.round(Math.max(14,Math.min(60,36*W))),Q=new dJ(V,Z,B),I=new Float32Array(Math.max(1,B)*16),F=new rJ(V,Z,J.bubbles??1),L=new Float32Array(400*mJ),C=new lJ(V,Z,J.plants??1),m=new Float32Array(Math.max(1,C.count)*QJ),N=new Float32Array(_Q*QJ),T=[],u=4,g=Math.min(devicePixelRatio||1,U),n=new ResizeObserver(()=>{let{clientWidth:z,clientHeight:H}=M,O=Math.min(devicePixelRatio||1,U);if(!z||!H)return;if(z===V&&H===Z&&O===g)return;if(V=z,Z=H,g=O,j.resize(z,H,O),Q.resize(z,H),F.resize(z,H),C.resize(z,H),CJ=!0,q&&q.canvas.requestPaint?.(),GJ&&(!q||j.hasPage))try{JJ()}catch{}});n.observe(M);let k={x:-1e4,y:-1e4,inside:!1,idle:99,speed:0,fed:99},i=[],D={x:0,y:0,t:0},p=(z)=>{let H=performance.now(),O=Math.max(1,H-D.t)/1000,w=Math.hypot(z.clientX-D.x,z.clientY-D.y)/O;if(k.speed=k.speed*0.7+Math.min(w,6000)*0.3,D={x:z.clientX,y:z.clientY,t:H},k.x=z.clientX,k.y=z.clientY,k.inside=!0,k.idle=0,!X)return;let s=typeof z.getCoalescedEvents==="function"?z.getCoalescedEvents():[];if(s.length)for(let XJ of s)c.push(XJ.clientX,XJ.clientY);else c.push(z.clientX,z.clientY)},c=[],f=null,t=13,y=()=>{if(!c.length)return;let z=c.splice(0);if(!f)f={x:z[0],y:z[1]};let H=Math.max(1,Math.ceil(z.length/2/8)),O=f.x,v=f.y;for(let w=0;w<z.length;w+=2*H){let s=w+2*H>=z.length,XJ=s?z[z.length-2]:z[w],DJ=s?z[z.length-1]:z[w+1],vJ=Math.hypot(XJ-O,DJ-v);if(vJ>0.5){let pJ=-0.05*Math.min(vJ/t,2.5);j.stroke(O,v,XJ,DJ,t,pJ),O=XJ,v=DJ}if(s)break}f={x:O,y:v}},b=null,S=450,E=(z)=>{if(!X)return;if(MJ(z.clientX,z.clientY,1),z.button===0)b={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now(),next:S}},R=(z)=>{if(b&&z.pointerId===b.id)b=null},P=(z)=>{if(!b||z.pointerId!==b.id)return;if(performance.now()-b.t<S){if(Math.hypot(z.clientX-b.x,z.clientY-b.y)>10)b=null}else b.x=z.clientX,b.y=z.clientY},e=(z,H,O)=>{C.feed(z,H,O),k.fed=0},l=[],ZJ=(z,H,O,v,w)=>l.push({at:performance.now()+z,x:H,y:O,r:v,s:w}),MJ=(z,H,O)=>{j.drop(z,H,24*Math.sqrt(O),-0.2*O),ZJ(140,z,H,10*Math.sqrt(O),0.09*O);for(let v=0;v<4;v++){let w=Math.random()*Math.PI*2,s=(30+Math.random()*40)*Math.sqrt(O);ZJ(260+Math.random()*200,z+Math.cos(w)*s,H+Math.sin(w)*s,5,-0.03*O)}i.push({x:z,y:H,strength:1.4*O}),F.burst(z,H,Math.min(2,O))},FJ=(z)=>{if(!X||z.isComposing)return;if(z.repeat&&Math.random()<0.6)return;let H=z.key;if(H==="Shift"||H==="Control"||H==="Alt"||H==="Meta"||H==="CapsLock")return;let O=yQ()??(k.inside?{x:k.x,y:k.y}:{x:V/2,y:Z/2}),v=O.x+(Math.random()-0.5)*4,w=O.y+(Math.random()-0.5)*4;if(H==="Enter")MJ(v,w,0.64);else if(H==="Backspace"||H==="Delete")j.drop(v,w,14,0.048);else if(H===" ")j.drop(v,w,18,-0.064);else j.drop(v,w,11,-0.052),ZJ(90,v,w,6,0.024)},jJ=(z)=>{if(!X)return;let H=z.target;if(!H||!H.getBoundingClientRect||H===document.body)return;let O=H.getBoundingClientRect();if(!O.width||O.width>V*0.9)return;let v=O.left+O.width/2,w=O.top+O.height/2,s=Math.min(60,Math.max(14,Math.min(O.width,O.height)*0.6));j.drop(v,w,s,-0.07)},PJ=()=>{k.inside=!1,f=null,c.length=0};addEventListener("pointermove",p,{passive:!0,capture:!0}),addEventListener("pointerdown",E,{passive:!0,capture:!0}),addEventListener("pointermove",P,{passive:!0,capture:!0}),addEventListener("pointerup",R,{passive:!0,capture:!0}),addEventListener("pointercancel",R,{passive:!0,capture:!0}),addEventListener("keydown",FJ,{passive:!0,capture:!0}),addEventListener("focusin",jJ,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",PJ);let _J=q?q.scroller.scrollTop:scrollY,bJ=()=>{let z=q?q.scroller.scrollTop:scrollY,H=z-_J;if(_J=z,!X||Math.abs(H)<2)return;let O=Math.min(1,Math.abs(H)/80);for(let v=0;v<2;v++)j.drop(Math.random()*V,Math.random()*Z,30+Math.random()*40,-0.02*O)},BJ=q?q.scroller:window;BJ.addEventListener("scroll",bJ,{passive:!0});let CJ=!0,GJ=!0,kJ=0,xJ=performance.now(),HJ=0,AJ=0,hJ=0,TJ=[],SJ=[],EJ=0,fJ=()=>{let z=performance.now(),H=Math.min(0.05,(z-xJ)/1000);if(EJ+=H,xJ=z,HJ+=H,AJ+=H*$.speed,k.idle+=H,k.fed+=H,k.speed*=Math.pow(0.02,H),b&&X&&z-b.t>=b.next)e(b.x,b.y,b.next===S?5:2),b.next+=380;if(X)y();for(let O=l.length-1;O>=0;O--){let v=l[O];if(v.at<=z)j.drop(v.x,v.y,v.r,v.s),l.splice(O,1)}if(T.length=0,F.update(H,HJ,T),X)for(let O of T)j.drop(O.x,O.y,4+O.r*1.2,-0.004-O.r*0.0015);if(u-=H,u<=0&&Q.fish.length){u=1.5+Math.random()*4;let O=Q.fish[Math.random()*Q.fish.length|0],v=1+(Math.random()*3|0);for(let w=0;w<v;w++)F.spawn(O.x+Math.cos(O.a)*O.L*0.35,O.y+Math.sin(O.a)*O.L*0.35,O.z,1.2+Math.random()*1.8)}if(TJ.length=0,SJ.length=0,Q.update(H,HJ,k,i,TJ,SJ,C),C.update(H,HJ,k,i,SJ),i.length=0,X)for(let O of C.plinks)j.drop(O.x,O.y,5,-0.024),ZJ(80,O.x,O.y,3,0.012);if(X){for(let O of SJ)j.stroke(O.x0,O.y0,O.x1,O.y1,O.r,O.s);for(let O of TJ)if(j.drop(O.x,O.y,4+O.strength*2.5,-0.016*O.strength),ZJ(90,O.x,O.y,3+O.strength*1.5,0.012*O.strength),O.strength>2)F.burst(O.x,O.y,0.3)}},YJ=null,KJ=null,JJ=()=>{if(YJ){let w=YJ;YJ=null,requestAnimationFrame(w)}let z=Q.write(I),H=F.write(L),O=C.write(m),v=C.writePellets(N);j.render(HJ,AJ,EJ,I,z,L,H,m,O,N,v),EJ=0},LJ=(z)=>{if(!GJ||!q)return;hJ=performance.now();let H=z.changedElements;if(CJ||!H||H.length>0)try{j.uploadElement(q.stage),CJ=!1}catch{}if(j.hasPage)try{JJ()}catch(O){_(O)}};if(q)q.canvas.addEventListener("paint",LJ);let x=()=>{if(!GJ||!q)return;q.attach(),_J=q.scroller.scrollTop;try{q.canvas.updateElementGeometry(q.stage,{canvasTransform:new DOMMatrix})}catch{}q.canvas.requestPaint?.()},h=null,o=(z)=>{let H=document.documentElement;if(z&&q&&!h)h=document.createElement("style"),h.textContent=`@keyframes underwater-fade{from{opacity:1}to{opacity:0}}
html[data-underwater-active] [data-underwater=stage] *{view-transition-name:none!important}
html[data-underwater-active]::view-transition-old(root){animation:underwater-fade .3s ease-out forwards!important;mix-blend-mode:normal!important;z-index:1}
html[data-underwater-active]::view-transition-new(root){animation:none!important;opacity:1!important;mix-blend-mode:normal!important}`,document.head.appendChild(h),H.setAttribute("data-underwater-active","");else if(!z&&h)h.remove(),h=null,H.removeAttribute("data-underwater-active")},_=(z)=>{console.error("[underwater] stopping after an error:",z),$J(!1)},a=(z)=>{z.preventDefault(),_(Error("WebGL context lost"))};M.addEventListener("webglcontextlost",a);let r=()=>{if(!GJ)return;kJ=requestAnimationFrame(r);try{if(fJ(),q){if(q.canvas.requestPaint(),j.hasPage&&performance.now()-hJ>250)JJ()}else JJ()}catch(z){_(z)}};kJ=requestAnimationFrame(r);let d={mode:G,set(z){for(let H of Object.keys(z))if(z[H]!==void 0&&H in $)$[H]=z[H]},splash(z,H,O=1){MJ(z,H,O)},stop(){$J(!0)}};UJ=d;function $J(z){if(!GJ)return;if(GJ=!1,cancelAnimationFrame(kJ),n.disconnect(),removeEventListener("pointermove",p,!0),removeEventListener("pointerdown",E,!0),removeEventListener("pointermove",P,!0),removeEventListener("pointerup",R,!0),removeEventListener("pointercancel",R,!0),removeEventListener("keydown",FJ,!0),removeEventListener("focusin",jJ,!0),document.documentElement.removeEventListener("pointerleave",PJ),BJ.removeEventListener("scroll",bJ),M.removeEventListener("webglcontextlost",a),q)q.canvas.removeEventListener("paint",LJ);if(o(!1),UJ===d)UJ=null;let H=!1,O=()=>{if(H)return;if(H=!0,uJ===O)uJ=null;if(j.destroy(),q)q.restore();else M.remove()},v=document;if(z&&!KJ&&typeof v.startViewTransition==="function"&&!v.activeViewTransition&&document.visibilityState==="visible"){let w=document.documentElement,s=document.createElement("style");s.textContent=`@keyframes underwater-out{from{opacity:1}to{opacity:0}}
html[data-underwater-leaving]::view-transition-old(root){animation:underwater-out .4s ease-in forwards;mix-blend-mode:normal;z-index:1}
html[data-underwater-leaving]::view-transition-new(root){animation:none;opacity:1;mix-blend-mode:normal}`,document.head.appendChild(s),w.setAttribute("data-underwater-leaving",""),uJ=O;try{v.startViewTransition(O).finished.catch(()=>{}).finally(()=>{s.remove(),w.removeAttribute("data-underwater-leaving")});return}catch{s.remove(),w.removeAttribute("data-underwater-leaving")}}KJ?.skipTransition(),O()}if(q){let z=document;if(typeof z.startViewTransition==="function"&&document.visibilityState==="visible"){let H=document.documentElement,O=document.createElement("style");O.textContent=`@keyframes underwater-hold{from{opacity:1}to{opacity:1}}
@keyframes underwater-out{from{opacity:1}to{opacity:0}}
html[data-underwater-entering]::view-transition-old(root){animation:underwater-hold 3s linear;mix-blend-mode:normal;z-index:1}
html[data-underwater-entering]::view-transition-new(root){animation:none;opacity:1;mix-blend-mode:normal}
html[data-underwater-entering=in]::view-transition-old(root){animation:underwater-out .35s ease-in forwards}`,document.head.appendChild(O),H.setAttribute("data-underwater-entering","");let v=()=>{if(O.remove(),H.removeAttribute("data-underwater-entering"),GJ)o(!0)};try{let w=z.startViewTransition(()=>{try{x()}catch(pJ){_(pJ)}});KJ=w;let s=!1,XJ=!1,DJ=!1,vJ=()=>{if(DJ||!s||!XJ)return;DJ=!0,H.setAttribute("data-underwater-entering","in"),setTimeout(()=>w.skipTransition(),400)};YJ=()=>{s=!0,vJ()},w.ready.then(()=>setTimeout(()=>{XJ=!0,vJ()},150),()=>{}),w.finished.catch(()=>{}).finally(()=>{KJ=null,v()})}catch{x(),v()}}else x(),o(!0)}return d}var cJ=null,hQ=/^(text|search|url|tel|email|password|number|)$/;function yQ(){let J=document.activeElement;while(J&&J.shadowRoot&&J.shadowRoot.activeElement)J=J.shadowRoot.activeElement;if(!J||J===document.body||J===document.documentElement)return null;let $=J.getBoundingClientRect();if(J instanceof HTMLInputElement||J instanceof HTMLTextAreaElement){let K=getComputedStyle(J),G=parseFloat(K.paddingLeft)+parseFloat(K.borderLeftWidth),q=parseFloat(K.paddingTop)+parseFloat(K.borderTopWidth),M=J instanceof HTMLInputElement;if(M&&!hQ.test(J.type))return{x:$.left+$.width/2,y:$.top+$.height/2};cJ??=document.createElement("canvas").getContext("2d");let j=J.value.length;try{j=J.selectionStart??j}catch{}let U=J.value.slice(0,j),X=M?[U]:U.split(`
`),V=X[X.length-1];if(M&&J.type==="password")V="•".repeat(V.length);let Z=V.length*parseFloat(K.fontSize)*0.5;if(cJ)cJ.font=K.font||`${K.fontSize} ${K.fontFamily}`,Z=cJ.measureText(V).width;let W=parseFloat(K.lineHeight)||parseFloat(K.fontSize)*1.25,B=Math.min($.right-4,$.left+G+Z-J.scrollLeft),Q=M?$.top+$.height/2:Math.min($.bottom-4,$.top+q+(X.length-0.5)*W-J.scrollTop);return{x:B,y:Q}}let Y=getSelection();if(Y&&Y.rangeCount&&J.isContentEditable){let K=Y.getRangeAt(0).getBoundingClientRect();if(K.width||K.height)return{x:K.left,y:K.top+K.height/2}}return{x:$.left+$.width/2,y:$.top+$.height/2}}export{KZ as toggle,YZ as stop,xQ as start,$Z as isRunning,ZZ as isCaptureSupported,kQ as defaults};
