var vQ=["display","flex-direction","flex-wrap","justify-content","align-items","align-content","row-gap","column-gap","grid-template-columns","grid-template-rows","grid-template-areas","grid-auto-flow","grid-auto-columns","grid-auto-rows","justify-items","padding-top","padding-right","padding-bottom","padding-left","margin-top","margin-right","margin-bottom","margin-left","box-sizing","text-align","min-height","background-color","background-image","background-size","background-position","background-repeat","background-origin","background-clip"];function ZQ(J){return!J||J==="transparent"||/rgba?\([^)]*,\s*0\)$/.test(J)||/\/\s*0\)$/.test(J)}function iJ(){if(typeof document>"u")return!1;let J=document.createElement("canvas");return"onpaint"in J&&typeof J.requestPaint==="function"&&typeof J.updateElementGeometry==="function"&&typeof globalThis.WebGL2RenderingContext?.prototype?.texElementSubImage2D==="function"}function $Q(){let J=document,$=J.documentElement,Y=J.body,K=window,M=[],G=getComputedStyle($),V=getComputedStyle(Y),j=G.backgroundColor,R=G.backgroundImage,X=!ZQ(j)||R!=="none";if(!X)j=V.backgroundColor,R=V.backgroundImage;if(ZQ(j)){let _=G.colorScheme||"";j=/dark/.test(_)&&(!/light/.test(_)||matchMedia("(prefers-color-scheme: dark)").matches)?"#121212":"#ffffff"}let q=J.createElement("canvas");q.setAttribute("content","drawable"),q.setAttribute("data-underwater",""),q.style.cssText=`position:fixed;inset:0;width:100%;height:100%;display:block;margin:0;padding:0;border:0;z-index:2147483000;background-color:${j};`;let Q=J.createElement("div");if(Q.setAttribute("drawable",""),Q.setAttribute("data-underwater","stage"),Q.style.cssText=`position:relative;width:100%;height:100%;overflow:hidden;margin:0;padding:0;border:0;background-color:${j};`,R&&R!=="none")Q.style.backgroundImage=R;let W=J.createElement("div");W.setAttribute("data-underwater","scroller"),W.tabIndex=-1,W.style.cssText="position:relative;width:100%;height:100%;overflow:auto;outline:none;margin:0;padding:0;border:0;",W.style.scrollBehavior=G.scrollBehavior,W.style.scrollPaddingTop=G.scrollPaddingTop,W.style.scrollbarGutter=G.scrollbarGutter,W.style.overscrollBehavior=G.overscrollBehaviorY;let z=J.createElement("div");z.setAttribute("data-underwater","body");for(let _ of vQ)z.style.setProperty(_,V.getPropertyValue(_));if(!X)z.style.backgroundColor="transparent",z.style.backgroundImage="none";let Z=Y.scrollHeight<=K.innerHeight+1;if(z.style.minHeight=Z?"100%":`max(100%, ${V.minHeight==="auto"?"0px":V.minHeight})`,Z&&V.height!=="auto")z.style.height="100%";z.style.position="relative";let U=Node.prototype,N=U.appendChild,E=U.insertBefore,D=U.removeChild,v=U.replaceChild,I=(_,n)=>{let P=_;if(typeof P.moveBefore==="function")try{P.moveBefore(n,null);return}catch{}N.call(_,n)},A=!1,c=()=>{};return{canvas:q,stage:Q,scroller:W,attach:()=>{if(A)return;A=!0;let _=J.activeElement;for(let F of Array.from(Y.childNodes))I(z,F);if(N.call(W,z),N.call(Q,W),N.call(q,Q),N.call(Y,q),_&&_!==Y&&J.activeElement!==_)try{_.focus({preventScroll:!0})}catch{}let n=$.getAttribute("style"),P=Y.getAttribute("style");$.style.setProperty("overflow","hidden","important"),Y.style.setProperty("overflow","hidden","important");let{scrollX:g,scrollY:p}=K;K.scrollTo(0,0),W.scrollTo(g,p),c=()=>{if($.style.removeProperty("overflow"),Y.style.removeProperty("overflow"),n==null)$.removeAttribute("style");else $.setAttribute("style",n);if(P==null)Y.removeAttribute("style");else Y.setAttribute("style",P)},M.push(c);let i=Y,ZJ={appendChild(F){if(F===q)return N.call(Y,F);return N.call(z,F)},insertBefore(F,m){if(m&&m.parentNode===z)return E.call(z,F,m);if(!m||m===q)return N.call(z,F);return E.call(Y,F,m)},removeChild(F){if(F.parentNode===z)return D.call(z,F);return D.call(Y,F)},replaceChild(F,m){if(m.parentNode===z)return v.call(z,F,m);return v.call(Y,F,m)},append(...F){z.append(...F)},prepend(...F){z.prepend(...F)}};for(let F in ZJ){let m=Object.prototype.hasOwnProperty.call(i,F),QJ=i[F];i[F]=ZJ[F],M.push(()=>{if(m)i[F]=QJ;else delete i[F]})}let u=new MutationObserver((F)=>{for(let m of F)m.addedNodes.forEach((QJ)=>{if(QJ!==q&&QJ.parentNode===Y)I(z,QJ)})});u.observe(Y,{childList:!0}),M.push(()=>u.disconnect());let b={scrollX:{get:()=>W.scrollLeft},scrollY:{get:()=>W.scrollTop},pageXOffset:{get:()=>W.scrollLeft},pageYOffset:{get:()=>W.scrollTop},scrollTo:{value:(...F)=>W.scrollTo(...F)},scroll:{value:(...F)=>W.scrollTo(...F)},scrollBy:{value:(...F)=>W.scrollBy(...F)}};for(let F in b){let m=Object.getOwnPropertyDescriptor(K,F);try{Object.defineProperty(K,F,{configurable:!0,...b[F]}),M.push(()=>{if(m)Object.defineProperty(K,F,m);else delete K[F]})}catch{}}let T=Object.getOwnPropertyDescriptor(J,"scrollingElement");try{Object.defineProperty(J,"scrollingElement",{configurable:!0,get:()=>W}),M.push(()=>{if(T)Object.defineProperty(J,"scrollingElement",T);else delete J.scrollingElement})}catch{}let f=()=>{J.dispatchEvent(new Event("scroll",{bubbles:!0}))};W.addEventListener("scroll",f,{passive:!0}),M.push(()=>W.removeEventListener("scroll",f))},restore:()=>{if(!A)return;let{scrollLeft:_,scrollTop:n}=W,P=J.activeElement;for(let g=M.length-1;g>=0;g--)try{M[g]()}catch{}for(let g of Array.from(z.childNodes)){let p=Y;if(typeof p.moveBefore==="function")try{p.moveBefore(g,q);continue}catch{}E.call(Y,g,q)}if(q.parentNode)D.call(q.parentNode,q);if(K.scrollTo(_,n),c(),P&&P!==Y&&J.activeElement!==P)try{P.focus({preventScroll:!0})}catch{}}}}var gJ={[0]:{length:[94,134],cruise:[0.35,0.55],maxTurn:1.4,schooling:!1,fleeRadius:150,curious:!0,amp:0.09,coast:[1.2,3.2],burst:[0.5,1.4]},[1]:{length:[24,34],cruise:[2.2,3],maxTurn:3.6,schooling:!0,fleeRadius:200,curious:!1,amp:0.08,coast:[0.25,0.7],burst:[0.4,1]},[2]:{length:[46,62],cruise:[0.8,1.2],maxTurn:2.2,schooling:!1,fleeRadius:160,curious:!1,amp:0.07,coast:[0.6,1.6],burst:[0.4,1]}},k=(J,$)=>J+Math.random()*($-J),wQ=()=>(Math.random()+Math.random()+Math.random()-1.5)/0.75,WJ=Math.PI*2;function YQ(J,$){let Y=($-J)%WJ;if(Y>Math.PI)Y-=WJ;if(Y<-Math.PI)Y+=WJ;return Y}class dJ{fish=[];w;h;schoolZ=0.55;schoolZTarget=0.55;schoolTx=0;schoolTy=0;schoolWpT=0;constructor(J,$,Y){this.w=J,this.h=$,this.populate(Y)}populate(J){if(this.fish=[],J<=0)return;let $=Math.max(1,Math.round(J*0.16)),Y=Math.max(1,Math.round(J*0.12)),K=Math.max(0,J-$-Y);for(let j=0;j<$;j++)this.spawn(0);for(let j=0;j<Y;j++)this.spawn(2);let M=k(0.25,0.75)*this.w,G=k(0.25,0.75)*this.h,V=k(0,WJ);for(let j=0;j<K;j++){let R=this.spawn(1);R.x=M+k(-60,60),R.y=G+k(-40,40),R.a=V+k(-0.25,0.25)}this.schoolTx=M,this.schoolTy=G}spawn(J){let $=gJ[J],Y=k($.length[0],$.length[1]),K={x:k(0.1,0.9)*this.w,y:k(0.1,0.9)*this.h,z:k(0.25,0.8),zTarget:k(0.25,0.8),a:k(0,WJ),v:0,cruise:k($.cruise[0],$.cruise[1])*Y,turn:0,phase:k(0,WJ),L:Y,species:J,seed:Math.random(),flee:0,nextZ:k(3,9),mode:"burst",modeT:k(0,1),thrust:0.5,tx:0,ty:0,wpT:0,wx:NaN,wy:NaN,roll:0,pec:0.3,finPhase:k(0,WJ),pitch:0,startle:0,startleDir:1,bend:0,fancy:J===0&&Math.random()<0.3,nibbleT:k(8,30),nibble:-1,biteT:0};return K.v=K.cruise,this.pickWaypoint(K),this.fish.push(K),K}margin(J){return Math.max(40,Math.min(this.w,this.h)*0.08)+J*0.4}pickWaypoint(J,$){let Y=this.margin(J.L),K=this.w,M=this.h,G=Math.min(K,M);for(let V=0;V<10;V++){let j=J.a+wQ()*(V<6?0.9:2.2),R=k(0.35,0.9)*G+J.L*2,X=J.x+Math.cos(j)*R,q=J.y+Math.sin(j)*R;if(X<Y||q<Y||X>K-Y||q>M-Y)continue;if($&&Math.hypot(X-$.x,q-$.y)<220)continue;J.tx=X,J.ty=q,J.wpT=k(5,12);return}J.tx=k(Y,Math.max(Y+1,K-Y)),J.ty=k(Y,Math.max(Y+1,M-Y)),J.wpT=k(5,12)}resize(J,$){let Y=J/this.w,K=$/this.h;for(let M of this.fish)M.x*=Y,M.y*=K,M.tx*=Y,M.ty*=K,M.wx=NaN;this.schoolTx*=Y,this.schoolTy*=K,this.w=J,this.h=$}update(J,$,Y,K,M,G=[],V){if(J=Math.min(J,0.05),J<=0)return;let j=this.fish,R=this.w,X=this.h;if(Math.random()<J*0.1)this.schoolZTarget=k(0.3,0.75);this.schoolZ+=(this.schoolZTarget-this.schoolZ)*J*0.3,this.schoolWpT-=J;let q=0,Q=0,W=0;for(let z of j)if(z.species===1)q+=z.x,Q+=z.y,W++;if(W){if(q/=W,Q/=W,this.schoolWpT<=0||Math.hypot(this.schoolTx-q,this.schoolTy-Q)<80){let z=this.margin(30);this.schoolTx=k(z,Math.max(z+1,R-z)),this.schoolTy=k(z,Math.max(z+1,X-z)),this.schoolWpT=k(6,14)}}for(let z=0;z<j.length;z++){let Z=j[z],U=gJ[Z.species],N=Z.seed*100;Z.wpT-=J;let E=U.schooling?this.schoolTx:Z.tx,D=U.schooling?this.schoolTy:Z.ty,v=Z.L*0.38*(1+(0.5-Z.z)*0.14)*Math.cos(Z.pitch),I=Z.x+Math.cos(Z.a)*v,A=Z.y+Math.sin(Z.a)*v,c=!1;if(Z.species===0&&V&&Z.flee<0.4){let h=-1,y=560,l=1/0;if(V.pellets.forEach((C,e)=>{if(C.z<0||C.delay>0)return;let t=Math.hypot(C.x-I,C.y-A),a=t+Math.abs(C.z-Z.z)*250;if(t<560&&a<l)l=a,y=t,h=e}),h>=0){let C=V.pellets[h];if(c=!0,Z.nibble=-1,E=C.x,D=C.y,Z.zTarget=Math.max(0.04,Math.min(0.92,C.z)),Z.nextZ=4,Z.mode==="hover")Z.mode="burst";if(y<Z.L*0.9&&Z.mode==="burst")Z.mode="coast",Z.modeT=0.6;if(Z.biteT-=J,y<Z.L*0.12+C.r&&Math.abs(C.z-Z.z)<0.12&&Z.biteT<=0){if(V.suck(h,I,A,Z.z,35*J),Math.hypot(C.x-I,C.y-A)<C.r*0.5+1.5){if(V.eat(h),C.z<0.12)M.push({x:I,y:A,strength:3});Z.biteT=0.3}}}else if(Z.nibble<0&&V.leaves.length){if(Z.nibbleT-=J,Z.nibbleT<=0){let C=0,e=1/0;V.leaves.forEach((t,a)=>{let KJ=Math.hypot(t.x-Z.x,t.y-Z.y);if(KJ<e)e=KJ,C=a}),Z.nibble=e<Math.min(R,X)*0.9?C:-1,Z.nibbleT=k(20,50),Z.wpT=14}}if(!c&&Z.nibble>=0){let C=V.leaves[Z.nibble];if(!C||Z.wpT<=0)Z.nibble=-1,this.pickWaypoint(Z);else{c=!0;let e=Z.x-C.x,t=Z.y-C.y,a=Math.hypot(e,t)||1;if(E=C.x+e/a*C.r*0.75,D=C.y+t/a*C.r*0.75,Z.zTarget=0.05,Z.nextZ=4,Math.hypot(E-I,D-A)<Z.L*0.35&&Z.z<0.25){if(Z.mode!=="hover")Z.mode="hover",Z.modeT=k(2.5,4.5),Z.biteT=k(0.2,0.5);if(Z.biteT-=J,Z.biteT<=0){Z.biteT=k(0.35,0.9),M.push({x:I,y:A,strength:1.6});let O=k(5,10);V.nudge(Z.nibble,I,A,Math.cos(Z.a)*O,Math.sin(Z.a)*O)}if(Z.modeT<0.2)Z.nibble=-1,Z.zTarget=k(0.3,0.7),this.pickWaypoint(Z)}}}}let d=E-Z.x,r=D-Z.y;if(c)d=E-I,r=D-A;let _=Math.hypot(d,r)||1;if(!U.schooling&&!c&&(_<Z.L*1.2||Z.wpT<=0)){if(U.curious&&Z.mode!=="hover"&&Math.random()<0.35&&Z.flee<0.05)Z.mode="hover",Z.modeT=k(2,5);this.pickWaypoint(Z)}let n=0.18*Math.sin($*0.37+N)+0.1*Math.sin($*0.83+N*2.3),P=Math.atan2(r,d)+n,g=Math.cos(P),p=Math.sin(P),i=0,ZJ=0,u=0,b=0,T=0;for(let h=0;h<j.length;h++){if(z===h)continue;let y=j[h],l=y.x-Z.x,C=y.y-Z.y,e=l*l+C*C,t=(Z.L+y.L)*(Z.species===y.species?0.5:0.75);if(e<t*t&&e>0.0001){let a=Math.sqrt(e),KJ=(l*Math.cos(Z.a)+C*Math.sin(Z.a))/a,O=(1-a/t)*(0.8+1.6*Math.max(0,Math.min(1,(KJ+0.5)/0.6)));g-=l/a*O,p-=C/a*O}if(U.schooling&&y.species===Z.species&&e<8100)i+=Math.cos(y.a),ZJ+=Math.sin(y.a),u+=y.x,b+=y.y,T++}if(T>0){let h=Math.hypot(i,ZJ)||1;g+=i/h*1.6,p+=ZJ/h*1.6;let y=u/T-Z.x,l=b/T-Z.y,C=Math.hypot(y,l)||1;g+=y/C*Math.min(1,C/40)*0.8,p+=l/C*Math.min(1,C/40)*0.8}let f=this.margin(Z.L)*0.5;if(Z.x<f)g+=(f-Z.x)/f*2;if(Z.x>R-f)g-=(Z.x-(R-f))/f*2;if(Z.y<f)p+=(f-Z.y)/f*2;if(Z.y>X-f)p-=(Z.y-(X-f))/f*2;let F=0,m=0,QJ=0,L=(h,y,l,C)=>{let e=Z.x-h,t=Z.y-y,a=Math.hypot(e,t);if(a>=l||a<0.001)return;let KJ=1-a/l;m+=e/a*KJ*C,QJ+=t/a*KJ*C,F=Math.max(F,KJ*C)};for(let h of K)L(h.x,h.y,U.fleeRadius*1.5,Math.min(2,h.strength));let w=Z.species===0&&Y.fed<5;if(Y.inside&&!w){let h=Math.min(1.5,Y.speed/1000);L(Y.x,Y.y,U.fleeRadius*(0.8+0.5*h),0.7+h)}if(F>0.02){if(g+=m*6,p+=QJ*6,F>0.25&&Z.flee<0.3&&Z.startle===0)Z.startle=1,Z.startleDir=YQ(Z.a,Math.atan2(QJ,m))>=0?1:-1;if(F>0.25&&Z.flee<0.3&&!U.schooling)this.pickWaypoint(Z,Y.inside?Y:void 0);if(Z.flee=Math.max(Z.flee,Math.min(1.5,F*1.4)),Z.zTarget=Math.min(0.9,Z.zTarget+F*J*1.2),Z.mode!=="burst"&&F>0.15)Z.mode="burst",Z.modeT=k(0.6,1.2)}Z.modeT-=J;let o=0,GJ=0.9,s=Z.flee>0.08;if(Z.mode==="burst"){if(o=s?1:0.75,Z.modeT<=0&&!s)Z.mode="coast",Z.modeT=k(U.coast[0],U.coast[1])}else if(Z.mode==="coast"){if(o=U.schooling?0.25:0.04,GJ=0.6,Z.modeT<=0||Z.v<Z.cruise*0.45)Z.mode="burst",Z.modeT=k(U.burst[0],U.burst[1])}else if(o=0.12,GJ=2.2,Z.modeT<=0)Z.mode="burst",Z.modeT=k(U.burst[0],U.burst[1]);Z.thrust+=(o-Z.thrust)*Math.min(1,J*4);let VJ=Z.cruise*(1.35+Z.flee*2.2),_J=Z.thrust*VJ*2.2;Z.v+=(_J-Z.v*GJ*(Z.mode==="hover"?1:Z.thrust>0.3?2.2:1))*J,Z.v=Math.max(Z.mode==="hover"?3:6,Math.min(VJ,Z.v));let xJ=Math.atan2(p,g),BJ=YQ(Z.a,xJ);if(Math.abs(BJ)>2.3&&Math.abs(Z.turn)>0.05&&Math.sign(BJ)!==Math.sign(Z.turn))BJ-=Math.sign(BJ)*WJ;let kJ=Math.min(1,0.25+Z.v/Z.cruise*0.6+Z.thrust*0.4),jJ=U.maxTurn*kJ*(s?2.4:1)*(Z.mode==="hover"?0.35:1),AJ=Math.max(-jJ,Math.min(jJ,BJ*1.8));if(Z.turn+=(AJ-Z.turn)*Math.min(1,J*(s?10:3)),Z.a+=Z.turn*J,Z.v*=1-Math.min(0.5,Math.abs(Z.turn)*0.12*J),Z.flee=Math.max(0,Z.flee-J*0.7),Z.startle>0){let h=Z.startle;Z.startle=Math.max(0,Z.startle-J*3);let y=(l)=>Math.min(1,(1-l)/0.35);if(Z.a+=Z.startleDir*1.3*(y(Z.startle)-y(h)),Z.turn=Z.startleDir*U.maxTurn*2,h>0.65&&Z.startle<=0.65)Z.v=Z.cruise*(1.35+Z.flee*2.2);if(Z.startle===0)Z.startle=-1.5}else if(Z.startle<0)Z.startle=Math.min(0,Z.startle+J);let bJ=Math.max(-1.1,Math.min(1.1,Z.turn/Math.max(Z.v,0.5*Z.cruise)*Z.L*0.6));Z.bend+=(bJ-Z.bend)*Math.min(1,J*5);let FJ=Math.max(-0.5,Math.min(0.5,-Z.turn*0.22*Math.min(1.3,Z.v/Z.cruise)));Z.roll+=(FJ-Z.roll)*Math.min(1,J*5);let TJ=Math.max(0,Math.min(1,1-Z.v/Z.cruise)),hJ=Z.mode==="hover"?1:s?0:Z.mode==="coast"?0.5+0.5*TJ:0.3+0.3*TJ;Z.pec+=(hJ-Z.pec)*Math.min(1,J*6),Z.finPhase+=J*WJ*(0.4+1.4*Z.pec)*(0.4+6/Math.sqrt(Z.L)),Z.x+=Math.cos(Z.a)*Z.v*J,Z.y+=Math.sin(Z.a)*Z.v*J,Z.x=Math.max(-Z.L,Math.min(R+Z.L,Z.x)),Z.y=Math.max(-Z.L,Math.min(X+Z.L,Z.y));let SJ=(0.5+1.5*Z.thrust)*(0.4+16/Math.sqrt(Z.L))*0.6+Math.abs(Z.turn)*0.25;if(Z.phase+=J*WJ*SJ,Z.nextZ-=J,Z.nextZ<=0)Z.zTarget=k(0.2,0.85),Z.nextZ=k(5,12);let PJ=((U.schooling?this.schoolZ:Z.zTarget)-Z.z)*J*(c?0.9:0.3);Z.z+=PJ,Z.z=Math.max(0.06,Math.min(0.92,Z.z));let fJ=Math.max(-0.35,Math.min(0.35,PJ/Math.max(J,0.001)*2.5));Z.pitch+=(fJ-Z.pitch)*Math.min(1,J*2);let XJ=Z.x+Math.cos(Z.a)*Z.L*0.3,qJ=Z.y+Math.sin(Z.a)*Z.L*0.3;if(Number.isNaN(Z.wx))Z.wx=XJ,Z.wy=qJ;let $J=Math.max(5,Z.L*0.18),LJ=Math.hypot(XJ-Z.wx,qJ-Z.wy);if(LJ>$J*0.5){let h=Math.min(1.2,Z.L/90),y=1-0.8*Z.z;if(LJ<$J*6&&XJ>-$J&&qJ>-$J&&XJ<R+$J&&qJ<X+$J)G.push({x0:Z.wx,y0:Z.wy,x1:XJ,y1:qJ,r:$J,s:-0.022*h*y*(0.5+Z.thrust)*Math.min(LJ/$J,2.5)});Z.wx=XJ,Z.wy=qJ}}}write(J){let $=this.fish.slice().sort((K,M)=>M.z-K.z),Y=0;for(let K of $){let M=gJ[K.species],G=K.bend;if(K.startle>0){let V=1-K.startle,j=V<0.35?V/0.35:K.startle/0.65;G=Math.max(-2,Math.min(2,G*(1-j)+K.startleDir*2*j))}J[Y++]=K.x,J[Y++]=K.y,J[Y++]=K.a,J[Y++]=K.L,J[Y++]=K.phase,J[Y++]=G,J[Y++]=K.z,J[Y++]=K.species,J[Y++]=K.seed,J[Y++]=M.amp*(0.15+0.85*K.thrust)*(1+K.flee*0.3),J[Y++]=K.thrust,J[Y++]=K.fancy?1:0,J[Y++]=K.roll,J[Y++]=K.pec,J[Y++]=K.finPhase,J[Y++]=K.pitch}return $.length}}var GQ=64;var XQ=10,nJ=32;var mQ=Math.sqrt(0.4372186444960827),EJ={zenith:[0.24,0.3,0.4],horizon:[0.55,0.58,0.62],floor:[0.3,0.33,0.35]};function xQ(J,$,Y){let K=$/Y*Math.sqrt(Math.max(0,1-J*J));if(K>=1)return 1;let M=Math.sqrt(1-K*K),G=($*J-Y*M)/($*J+Y*M),V=($*M-Y*J)/($*M+Y*J);return 0.5*(G*G+V*V)}function KQ(J,$,Y){if(J<=mQ){Y[0]=$.floor[0],Y[1]=$.floor[1],Y[2]=$.floor[2];return}let K=Math.sqrt(1-J*J),M=Math.min(1,1.333*K),G=Math.sqrt(1-M*M),V=xQ(J,1.333,1),j=(1-V)*1.333*1.333,R=Math.pow(1-G,1.5);for(let X=0;X<3;X++){let q=$.zenith[X]+($.horizon[X]-$.zenith[X])*R;Y[X]=q*j+$.floor[X]*V}}function qQ(J,$){let Y=J;return Y=(Y<<16|Y>>>16)>>>0,Y=((Y&1431655765)<<1|(Y&2863311530)>>>1)>>>0,Y=((Y&858993459)<<2|(Y&3435973836)>>>2)>>>0,Y=((Y&252645135)<<4|(Y&4042322160)>>>4)>>>0,Y=((Y&16711935)<<8|(Y&4278255360)>>>8)>>>0,[J/$,Y/4294967296]}function MQ(J,$,Y){let K=Y*Y,M=2*Math.PI*J,G=Math.sqrt((1-$)/(1+(K*K-1)*$)),V=Math.sqrt(1-G*G);return[V*Math.cos(M),V*Math.sin(M),G]}function VQ(J=EJ){let $=new Float32Array(2560),Y=[0,0,0],K=192;for(let G=0;G<8;G++){let V=Math.max(0.03,G/7);for(let j=0;j<64;j++){let R=j/63*2-1,X=Math.sqrt(Math.max(0,1-R*R)),q=0,Q=0,W=0,z=0;for(let U=0;U<192;U++){let[N,E]=qQ(U,192),D=MQ(N,E,V),v=2*D[2]*D[0],I=2*D[2]*D[2]-1;if(I<=0)continue;let A=-v*X+I*R;KQ(A,J,Y),q+=Y[0]*I,Q+=Y[1]*I,W+=Y[2]*I,z+=I}let Z=(G*64+j)*4;$[Z]=q/z,$[Z+1]=Q/z,$[Z+2]=W/z,$[Z+3]=1}}let M=48;for(let G=0;G<64;G++){let V=G/63*2-1,j=Math.sqrt(Math.max(0,1-V*V)),R=0,X=0,q=0,Q=0;for(let W=0;W<M;W++){let z=Math.sqrt((W+0.5)/M),Z=Math.sqrt(1-z*z);for(let U=0;U<16;U++){let N=(U+0.5)/16*2*Math.PI,E=Z*Math.cos(N),D=z,v=-E*j+D*V;KQ(v,J,Y),R+=Y[0],X+=Y[1],q+=Y[2],Q++}}for(let W of[8,9]){let z=(W*64+G)*4;$[z]=R/Q,$[z+1]=X/Q,$[z+2]=q/Q,$[z+3]=1}}return $}function jQ(){let J=new Float32Array(4096),$=128;for(let Y=0;Y<32;Y++){let K=Math.max(0.03,(Y+0.5)/32),G=K*K/2;for(let V=0;V<32;V++){let j=(V+0.5)/32,R=Math.sqrt(1-j*j),X=j,q=0,Q=0;for(let z=0;z<128;z++){let[Z,U]=qQ(z,128),N=MQ(Z,U,K),E=R*N[0]+X*N[2],D=2*E*N[2]-X;if(D<=0)continue;let v=D,I=N[2],A=j/(j*(1-G)+G),c=v/(v*(1-G)+G),d=A*c*Math.max(E,0)/(I*j),r=Math.pow(1-Math.max(E,0),5);q+=(1-r)*d,Q+=r*d}let W=(Y*32+V)*4;J[W]=q/128,J[W+1]=Q/128,J[W+2]=0,J[W+3]=1}}return J}var oJ=(J)=>`vec3(${J.map(($)=>$.toFixed(4)).join(", ")})`,bQ=(J,$)=>EJ.zenith[$]+(EJ.horizon[$]-EJ.zenith[$])*Math.pow(1-J,1.5),hQ=[0,1,2].map((J)=>{let $=0,Y=64;for(let K=0;K<Y;K++){let M=(K+0.5)/Y;$+=bQ(M,J)*M*(2/Y)}return $}),zQ=`
vec3 skyAir(float z) {
  return mix(${oJ(EJ.zenith)}, ${oJ(EJ.horizon)}, pow(1.0 - clamp(z, 0.0, 1.0), 1.5));
}
// irradiance / π for a surface facing N: sky above, the pale water below
vec3 skyIrrAir(vec3 N) {
  return mix(vec3(0.16, 0.18, 0.19), ${oJ(hQ)}, clamp(N.z * 0.5 + 0.5, 0.0, 1.0));
}
`,HJ=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,WQ=`#version 300 es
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
}`,RJ=16,OQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uState;
uniform vec2 uView;
uniform int uCount;
uniform vec4 uSeg[${RJ}];  // x0, y0, x1, y1 (px, y up)
uniform vec2 uSegP[${RJ}]; // radius px, strength
void main() {
  vec4 c = texture(uState, vUv);
  vec2 p = vUv * uView;
  for (int i = 0; i < ${RJ}; i++) {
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
}`,UJ=24,BQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSim;
uniform vec2 uSimSize;
uniform vec2 uView;
uniform float uTime;
uniform float uSimScale;
uniform float uWaveAmp;
uniform vec4 uWaves[${UJ}];  // dir.xy, k, steepness
uniform vec2 uWavesW[${UJ}]; // omega, phase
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
  for (int i = 0; i < ${UJ}; i++) {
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
}`,RQ=`#version 300 es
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
}`,UQ=`#version 300 es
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
`,rJ=`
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
flat out float vBlur;
${HQ}
void main() {
  int seg = gl_VertexID / 2;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float id = iB.w;
  float bf = iC.w;
  Sp sp = species(id, bf);
  float z = iB.z;
  // Closer to the surface (and the viewer) reads slightly larger.
  float L = iA.w * (1.0 + (0.5 - z) * 0.14);
  // Depth of field: the eye is focused on the page, so a fish is sharp
  // near the bottom and softens as it rises towards the surface (in body
  // lengths, so the fragment shader can widen every edge by it).
  float blurPx = 2.6 * pow(clamp(1.0 - z / 0.62, 0.0, 1.0), 1.6);
  vBlur = blurPx / L;
  float s = mix(-0.05, sp.tailEnd + 0.04, float(seg) / float(uSeg - 1));
  // (room for the softened edge)
  float E = extent(s, sp, id) + vBlur * 1.2;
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
flat in float vBlur;
out vec4 o;
uniform float uShadow;
uniform vec2 uView;
uniform float uShadowFloor; // px from the surface to the page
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
${rJ}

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
  // out of focus near the surface: every edge widens by the blur
  gPx = max(max(fwidth(s), fwidth(y)) * 0.75, max(vBlur, 1e-5));
  // ... and detail finer than the blur fades out with it
  float defocus = clamp(vBlur * 40.0, 0.0, 1.0);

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
  float lodS = clamp(1.7 - max(max(fwidth(su.x), fwidth(su.y)), vBlur * NS) * 2.6, 0.0, 1.0);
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
  float lodM = clamp(1.4 - max(fwidth(mp.x), vBlur * 240.0) * 2.0, 0.0, 1.0);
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
  float lodC = clamp(1.5 - max(fwidth(cp.x), vBlur * 1040.0) * 1.2, 0.0, 1.0);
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
    // patch edges soften with the blur too
    float pw = 0.012 + vBlur * 2.5;
    if (v < 0.75) {
      // kohaku, from heavy to sparse red
      float cover = v < 0.45 ? 0.44 : 0.51;
      hi = smoothstep(cover - pw, cover + pw, n + bias + jag + 0.05 * sin(s * 20.0));
    } else if (v < 0.83) {
      // tancho: one round red crown on a white body
      hi = 1.0 - smoothstep(0.85, 1.0, length(vec2((s - 0.12) / 0.075, y / (0.62 * sp.W))));
    } else if (v < 0.93) {
      // sanke: kohaku with small sumi markings
      hi = smoothstep(0.465 - pw, 0.465 + pw, n + bias + jag);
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
      col = mix(col, sumi, smoothstep(0.66 - pw * 1.6, 0.66 + pw * 1.6, n2 + jag * 0.5) * smoothstep(0.2, 0.3, s) * 0.95);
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
  // The light at the fish's own depth. The caustic net is focused on the
  // page; higher up, the same rays haven't converged yet and haven't
  // travelled as far from the sun, so the net is shifted back towards the
  // sun and blurred, fading to an even wash near the surface. (Shifted with
  // the same easing as the shadows, so a fish's light and its shadow agree.)
  float hF = (1.0 - vB.z) * uShadowFloor;
  vec2 sunUv = vec2(uSunAir.x, -uSunAir.y);
  float sinA = length(sunUv);
  float sinW = sinA / 1.333;
  float tanW = sinW / sqrt(1.0 - sinW * sinW);
  vec2 cq = vScreen - sunUv / max(sinA, 1e-3) * tanW * hF * 0.3 / uView;
  vec2 rb = vec2(hF * 0.05) / uView;
  vec3 caus = (
    texture(uCaustic, cq).rgb * 0.36 +
    texture(uCaustic, cq + rb * vec2(0.92, 0.38)).rgb * 0.16 +
    texture(uCaustic, cq + rb * vec2(-0.38, 0.92)).rgb * 0.16 +
    texture(uCaustic, cq + rb * vec2(-0.92, -0.38)).rgb * 0.16 +
    texture(uCaustic, cq + rb * vec2(0.38, -0.92)).rgb * 0.16
  ) * uCausticDecode;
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
  // (and out of focus, highlights spread like the edges do)
  float aaR = min(2.0 * nVar, 0.18) + 0.08 * defocus;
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
  float ray = max(pecRay, tail * tailRay) * (1.0 - 0.7 * defocus);
  float along = pecs > tail ? pecAlong : clamp(tx, 0.0, 1.0);
  // rays read slightly darker than the clear membrane between them, so
  // pale fins still show up over a pale page; denser and shaded at the root
  vec3 finAlb = toLin(finCol) * (0.9 - 0.2 * ray) * mix(0.68, 1.0, smoothstep(0.0, 0.35, along));
  vec3 finLin = finAlb / PI * clamp(Lw.z, 0.0, 1.0) * sunE + finAlb * envIrr(V) * 0.85;
  finOp *= mix(1.0, 0.6, smoothstep(0.35, 1.0, along)) * (0.85 + 0.25 * ray);
  // a thin, denser margin along the fin's outer edge
  finOp = min(1.0, finOp + 0.25 * smoothstep(0.85, 1.0, along) * step(tail, pecs));

  // Light through the membrane. A fin is only a few cells thick, so light
  // that enters it, from the sun above and from the sunlit page below,
  // scatters through and leaves from the other side too: the fin glows.
  // The caustic net lies sharp across it, and where a bright line crosses,
  // it lights up past white. Light passes mostly between the rays, and is
  // warmed at the root, where the tissue is thicker and the blood shows.
  vec3 causF = 0.3 + 0.7 * caus;
  vec3 floorL = 0.6 + 0.4 * texture(uCaustic, vScreen).rgb * uCausticDecode;
  float memb = (1.0 - 0.65 * ray) * mix(0.45, 1.0, smoothstep(0.0, 0.45, along));
  vec3 warm = mix(vec3(1.0, 0.55, 0.36), vec3(1.0, 0.92, 0.84), smoothstep(0.05, 0.6, along));
  vec3 finGlow = toLin(finCol) * warm * memb * (causF * clamp(Lw.z, 0.0, 1.0) * 0.17 + floorL * 0.06)
               * vec3(1.0, 0.96, 0.9);

  vec3 c = mix(finLin + finGlow, lit, body);
  float a = max(body, finA * finOp);

  // water between fish and viewer: a fish near the page is tinted like the
  // page, one near the surface barely at all
  float wz = 0.35 + 0.65 * vB.z;
  c = c * mix(vec3(1.0), uTint, wz) + uWater * wz;
  // and down deep, the light scattered by the water between them veils a
  // fish a little: it loses contrast as it nears the page
  float veil = 0.16 * smoothstep(0.3, 0.95, vB.z);
  c = mix(c, vec3(0.82, 0.9, 0.93), veil);

  // Linear and unclipped: the composite tone maps the fish, and whatever is
  // brighter than white blooms.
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
${rJ}
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float pow5(float x) { float x2 = x * x; return x2 * x2 * x; }

// ---- light in air: the sun and a clear sky (a sunlit white page reads ~1)
const vec3 SUN_E = vec3(1.0, 0.97, 0.92) * 0.78;
${zQ}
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
    // (under water they share the fish's layer, which the composite tone maps)
    o = uUnder > 0.5 ? vec4(cc, a) : vec4(pbrNeutral(cc / max(a, 1e-4)) * a, a);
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
}`,DQ=`#version 300 es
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
}`,PQ=`#version 300 es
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
}`,LQ=(J)=>`#version 300 es
precision highp float;
in vec2 vUv;
layout(location = 0) out vec4 o;
// light brighter than white, linear: the bloom is grown from it
layout(location = 1) out vec4 oB;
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
${zQ}
${rJ}

vec3 toLin(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

// The part of c that's brighter than white, with a soft knee, keeping its
// hue (so a yellow fin blooms yellow, not red).
vec3 overbright(vec3 c, float knee) {
  float pk = max(c.r, max(c.g, c.b));
  float x = max(pk - 1.0, 0.0);
  return c * (x * x / (x + knee)) / max(pk, 1e-4);
}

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
  oB = vec4(0.0);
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

  // Fish, seen through the surface from roughly half the depth. They're
  // drawn in linear light without a ceiling: tone map them here, and keep
  // what's brighter than white (wet glints, a caustic crossing a fin) to
  // bloom.
  vec4 fishH = texture(uFish, uv + offG * 0.55);
  vec3 fishC = fishH.a > 1e-4 ? fishH.rgb / fishH.a : vec3(0.0);
  vec4 fish = vec4(pbrNeutral(fishC) * fishH.a, fishH.a);
  vec3 fishHot = overbright(fishC, 0.25) * fishH.a;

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
  oB = vec4((vec3(1.0, 0.97, 0.9) * max(glint - 0.25, 0.0) + fishHot) * (1.0 - pl.a), 1.0);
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
  // Whatever is brighter than white (sun glints, bubble highlights, the
  // hottest caustic lines) spills into the bloom, as it does in an eye or
  // a lens. It has a soft knee, so the gently lit page doesn't haze over.
  vec3 hot = overbright(col, 0.12) + fishHot * (1.0 - F) * (1.0 - pl.a) * vig;
  oB = vec4(hot, 1.0);
  if (uDebug == 4) { o = vec4(toSrgb(hot), 1.0); oB = vec4(0.0); return; }
  // Soft shoulder so glints bloom instead of clipping hard.
  col = col / (1.0 + max(col - 1.0, 0.0) * 0.5);
  o = vec4(toSrgb(col), 1.0);
`}
}`,CQ=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSrc;
uniform vec2 uTexel; // source texel size
void main() {
  // four bilinear taps average the 4x4 source texels under this pixel
  vec3 r = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb
    + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
    + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb
    + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(r * 0.25, 1.0);
}`,_Q=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSrc;
uniform vec2 uStep; // one texel along the blur direction
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int i = -8; i <= 8; i++) {
    float x = float(i);
    float w = exp(-x * x / 8.0) + 0.22 * exp(-x * x / 60.0);
    acc += texture(uSrc, vUv + uStep * x).rgb * w;
    wsum += w;
  }
  o = vec4(acc / wsum, 1.0);
}`,kQ=(J)=>`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomK;
void main() {
  vec4 sc = texelFetch(uScene, ivec2(gl_FragCoord.xy), 0);
  vec3 b = texture(uBloom, vUv).rgb * uBloomK;
  ${J?"o = vec4(sc.rgb + b * 0.6, sc.a);":"o = vec4(pow(pow(sc.rgb, vec3(2.2)) + b, vec3(1.0 / 2.2)), 1.0);"}
}`;var OJ=(J,$)=>J+Math.random()*($-J),mJ=4;class sJ{list=[];emitters=[];w;h;max=400;constructor(J,$,Y){this.w=J,this.h=$,this.setDensity(Y)}setDensity(J){if(this.emitters=[],J<=0)return;this.emitters.push({fx:0.86,fy:0.78,rate:20*J,acc:0}),this.emitters.push({fx:0.1,fy:0.3,rate:8*J,acc:0})}resize(J,$){this.w=J,this.h=$}spawn(J,$,Y,K,M=0,G=0){if(this.list.length>=this.max)return;this.list.push({x:J,y:$,z:Y,r:K,vx:M,vy:G,rise:OJ(0.34,0.46)*(0.85+Math.min(K,4)*0.06),phase:OJ(0,Math.PI*2),wobble:K>2?OJ(0.4,1.2)*K:K*0.25})}burst(J,$,Y){let K=Math.round(14*Y);for(let M=0;M<K;M++){let G=OJ(0,Math.PI*2),V=OJ(10,70)*Y;this.spawn(J+Math.cos(G)*4,$+Math.sin(G)*4,OJ(0.15,0.45),0.8+Math.pow(Math.random(),2.5)*3.4,Math.cos(G)*V,Math.sin(G)*V)}}update(J,$,Y){for(let G of this.emitters){G.acc+=G.rate*J;while(G.acc>=1)G.acc-=1,this.spawn(G.fx*this.w+OJ(-9,9),G.fy*this.h+OJ(-9,9),OJ(0.96,1),0.7+Math.pow(Math.random(),3)*3.3)}let K=this.w/2,M=this.h/2;for(let G=this.list.length-1;G>=0;G--){let V=this.list[G];if(V.z-=V.rise*J,V.phase+=J*(5+V.r*0.6),V.vx*=Math.pow(0.04,J),V.vy*=Math.pow(0.04,J),V.x+=V.vx*J,V.y+=V.vy*J,V.x+=Math.sin($*0.3+V.y*0.01)*4*J,V.z<=0){let j=this.project(V,K,M);Y.push({x:j.x,y:j.y,r:V.r}),this.list.splice(G,1)}}}project(J,$,Y){let K=1+(1-J.z)*0.22,M=Math.cos(J.phase)*J.wobble,G=Math.sin(J.phase*0.7)*J.wobble*0.6;return{x:$+(J.x-$)*K+M,y:Y+(J.y-Y)*K+G}}write(J){let $=this.w/2,Y=this.h/2,K=0,M=0;for(let G of this.list){if(K+4>J.length)break;let V=this.project(G,$,Y),j=G.r*(1+(1-G.z)*0.35),R=Math.min(1,(1-G.z)*12)*(0.55+0.45*(1-G.z));J[K++]=V.x,J[K++]=V.y,J[K++]=j,J[K++]=R,M++}return M}}var YJ=8,AQ=60,IJ=Math.PI*2,lJ=[[0,0]];for(let J=0;J<6;J++)lJ.push([Math.cos(J/6*IJ)*0.7,Math.sin(J/6*IJ)*0.7]);function yQ(J,$){let Y=($-J)%IJ;if(Y>Math.PI)Y-=IJ;if(Y<-Math.PI)Y+=IJ;return Y}class eJ{leaves=[];pellets=[];flows=[];w;h;px=NaN;py=NaN;acc=0;constructor(J,$,Y=1){if(this.w=J,this.h=$,Y>0)this.populate(Y)}add(J,$,Y){let K=Math.random()*IJ,M=Y*Y;this.leaves.push({x:J,y:$,vx:0,vy:0,a:K,w:0,r:Y,m:M,I:0.5*M*Y*Y,seed:Math.random(),hx:J,hy:$,a0:K,slack:Y*0.9,wx:J,wy:$})}populate(J){let $=Math.max(0.7,Math.min(1.2,Math.min(this.w,this.h)/900)),Y=this.w,K=this.h,M=Y-50*$,G=K*0.26;this.add(M,G,46*$),this.add(M-70*$,G+60*$,31*$),this.add(M+4*$,G+104*$,25*$);let V=44*$,j=K*0.8;if(this.add(V,j,40*$),this.add(V+62*$,j+42*$,27*$),J>1.5)this.add(Y*0.5,K-34*$,34*$),this.add(Y*0.5+60*$,K-14*$,23*$)}plinks=[];feed(J,$,Y){for(let K=0;K<Y;K++){if(this.pellets.length>=60)this.pellets.shift();let M=Math.random()*IJ,G=Math.sqrt(Math.random())*28;this.pellets.push({x:J+Math.cos(M)*G,y:$+Math.sin(M)*G,z:-0.25,vx:Math.cos(M)*10,vy:Math.sin(M)*10,vz:0,r:3.2+Math.random()*1.2,a:Math.random()*IJ,seed:Math.random(),delay:Math.random()*0.3,float:0.6+Math.random()*2.2,life:1})}}get food(){return this.pellets}eat(J){this.pellets.splice(J,1)}suck(J,$,Y,K,M){let G=this.pellets[J];if(!G)return;let V=Math.hypot($-G.x,Y-G.y),j=V>0.001?Math.min(1,M/V):1;if(G.x+=($-G.x)*j,G.y+=(Y-G.y)*j,G.z>=0)G.z+=(K-G.z)*Math.min(1,j*0.5)}nudge(J,$,Y,K,M){let G=this.leaves[J];if(!G)return;let V=$-G.x,j=Y-G.y;G.vx+=K,G.vy+=M,G.w+=(V*M-j*K)*G.m/G.I}resize(J,$){let Y=J/this.w,K=$/this.h;for(let M of this.leaves)M.x*=Y,M.y*=K,M.hx*=Y,M.hy*=K,M.wx=M.x,M.wy=M.y;this.w=J,this.h=$}water(J,$,Y,K){let M=2.5+2*Math.sin(Y*0.031+$*0.004),G=-1.2+2*Math.cos(Y*0.027+J*0.0035);M+=1.5*Math.sin($*0.011+Y*0.05),G+=1.5*Math.sin(J*0.012-Y*0.045);for(let V of this.flows){let j=J-V.x,R=$-V.y,X=j*j+R*R,q=Math.exp(-X/(V.r*V.r))*V.life;if(q<0.001)continue;if(V.radial){let Q=Math.sqrt(X)+0.001;M+=j/Q*V.vx*q,G+=R/Q*V.vx*q}else M+=V.vx*q,G+=V.vy*q}K[0]=M,K[1]=G}update(J,$,Y,K,M){if(this.plinks.length=0,!this.leaves.length&&!this.pellets.length)return;if(J=Math.min(J,0.06666666666666667),Y.inside&&!Number.isNaN(this.px)&&J>0){let X=Y.x-this.px,q=Y.y-this.py;if(Math.hypot(X,q)>0.5){let W=0.55/J;this.flows.push({x:Y.x,y:Y.y,vx:X*W,vy:q*W,r:34,life:1,radial:!1})}}this.px=Y.inside?Y.x:NaN,this.py=Y.inside?Y.y:NaN;for(let X of M){if(Math.hypot(X.x1-X.x0,X.y1-X.y0)<0.5||J<=0)continue;let Q=Math.min(1,-X.s*20)/J;this.flows.push({x:X.x1,y:X.y1,vx:(X.x1-X.x0)*Q*0.5,vy:(X.y1-X.y0)*Q*0.5,r:X.r*1.6,life:1,radial:!1})}for(let X of K){let q=Math.min(2,X.strength);this.flows.push({x:X.x,y:X.y,vx:90*q,vy:0,r:150*q,life:1,radial:!0})}for(let X of this.flows)X.life*=Math.pow(X.radial?0.02:0.12,J);if(this.flows=this.flows.filter((X)=>X.life>0.02),this.flows.length>120)this.flows.splice(0,this.flows.length-120);this.acc+=J;let G=0.008333333333333333,V=[0,0],j=1.1;while(this.acc>=G){this.acc-=G;for(let q of this.leaves){let Q=0,W=0,z=0,Z=Math.cos(q.a),U=Math.sin(q.a),N=q.m/j/lJ.length;for(let[I,A]of lJ){let c=(I*Z-A*U)*q.r,d=(I*U+A*Z)*q.r;this.water(q.x+c,q.y+d,$,V);let r=q.vx-q.w*d,_=q.vy+q.w*c,n=N*(V[0]-r),P=N*(V[1]-_);Q+=n,W+=P,z+=c*P-d*n}let E=q.hx-q.x,D=q.hy-q.y,v=Math.hypot(E,D);if(v>q.slack){let I=q.m*1.6*(v-q.slack),A=(q.vx*E+q.vy*D)/v;Q+=E/v*(I-q.m*1.2*Math.min(0,A)),W+=D/v*(I-q.m*1.2*Math.min(0,A))}z+=yQ(q.a,q.a0)*q.I*0.02,q.vx+=Q/q.m*G,q.vy+=W/q.m*G,q.w+=z/q.I*G,q.w=Math.max(-3,Math.min(3,q.w))}let X=this.leaves;for(let q=0;q<X.length;q++)for(let Q=q+1;Q<X.length;Q++){let W=X[q],z=X[Q],Z=z.x-W.x,U=z.y-W.y,N=Math.hypot(Z,U),E=(W.r+z.r)*0.96;if(N>=E||N<0.0001)continue;let D=Z/N,v=U/N,I=1/W.m,A=1/z.m,c=Math.max(0,E-N-0.3)*0.5/(I+A);W.x-=D*c*I,W.y-=v*c*I,z.x+=D*c*A,z.y+=v*c*A;let d=W.r*0.96,r=z.r*0.96,_=W.vx-W.w*v*d,n=W.vy+W.w*D*d,P=z.vx+z.w*v*r,g=z.vy-z.w*D*r,p=P-_,i=g-n,ZJ=p*D+i*v;if(ZJ>=0)continue;let u=-1.15*ZJ/(I+A);W.vx-=D*u*I,W.vy-=v*u*I,z.vx+=D*u*A,z.vy+=v*u*A;let b=-v,T=D,f=p*b+i*T,F=I+A+d*d/W.I+r*r/z.I,m=Math.max(-0.3*u,Math.min(0.3*u,-f/F));W.vx-=b*m*I,W.vy-=T*m*I,z.vx+=b*m*A,z.vy+=T*m*A,W.w-=d*m/W.I,z.w-=r*m/z.I}for(let q of this.leaves)q.x+=q.vx*G,q.y+=q.vy*G,q.a+=q.w*G}let R=this.pellets;for(let X of R){if(X.delay>0){X.delay-=J;continue}if(X.z<0){if(X.z=Math.min(0,X.z+J*1.4),X.x+=X.vx*J,X.y+=X.vy*J,X.z===0)this.plinks.push({x:X.x,y:X.y});continue}this.water(X.x,X.y,$,V);let q=X.z>=1?0:1-0.75*X.z,Q=1-Math.exp(-J/0.7);if(X.vx+=(V[0]*q-X.vx)*Q,X.vy+=(V[1]*q-X.vy)*Q,X.float>0)X.float-=J;else if(X.z<1){X.vz+=(0.055+0.02*X.seed-X.vz)*(1-Math.exp(-J/1.5)),X.z=Math.min(1,X.z+X.vz*J);let W=Math.sin($*(1.6+X.seed)+X.seed*40)*6*X.vz*12;X.x+=Math.cos(X.a)*W*J,X.y+=Math.sin(X.a)*W*J,X.a+=(X.seed-0.5)*J*1.5}else X.life-=J/9;if(X.x+=X.vx*J,X.y+=X.vy*J,X.z<0.02)for(let W of this.leaves){let z=X.x-W.x,Z=X.y-W.y,U=Math.hypot(z,Z),N=W.r*0.97+X.r;if(U<N&&U>0.001){X.x=W.x+z/U*N,X.y=W.y+Z/U*N;let E=(X.vx-W.vx)*(z/U)+(X.vy-W.vy)*(Z/U);if(E<0)X.vx-=z/U*E,X.vy-=Z/U*E}}}for(let X=0;X<R.length;X++){if(R[X].z!==0||R[X].delay>0)continue;for(let q=X+1;q<R.length;q++){if(R[q].z!==0||R[q].delay>0)continue;let Q=R[q].x-R[X].x,W=R[q].y-R[X].y,z=Math.hypot(Q,W),Z=R[X].r+R[q].r;if(z<Z&&z>0.001){let U=(Z-z)*0.5;R[X].x-=Q/z*U,R[X].y-=W/z*U,R[q].x+=Q/z*U,R[q].y+=W/z*U}}}this.pellets=R.filter((X)=>X.life>0&&X.x>-20&&X.y>-20&&X.x<this.w+20&&X.y<this.h+20);for(let X of this.leaves){let q=Math.hypot(X.x-X.wx,X.y-X.wy);if(q>5){if(q<60)M.push({x0:X.wx,y0:X.wy,x1:X.x,y1:X.y,r:X.r*0.7,s:-0.008*Math.min(q/6,2)});X.wx=X.x,X.wy=X.y}}}write(J){let $=0;for(let Y of this.leaves)J[$++]=Y.x,J[$++]=Y.y,J[$++]=Y.r,J[$++]=Y.a,J[$++]=Y.seed,J[$++]=0,J[$++]=0,J[$++]=0;return this.leaves.length}writePellets(J){let $=this.pellets.filter((K)=>K.delay<=0).sort((K,M)=>M.z-K.z),Y=0;for(let K of $)J[Y++]=K.x,J[Y++]=K.y,J[Y++]=K.r,J[Y++]=K.a,J[Y++]=K.seed,J[Y++]=1,J[Y++]=K.z,J[Y++]=Math.min(1,K.life*1.5);return $.length}get count(){return this.leaves.length}}var tJ=new Float32Array([0.993,0.997,1]),JQ=new Float32Array([0.0001,0.0002,0.0005]),yJ=28,DJ=16;function TQ(J,$,Y){let K=J.createShader($);if(J.shaderSource(K,Y),J.compileShader(K),!J.getShaderParameter(K,J.COMPILE_STATUS)){let M=J.getShaderInfoLog(K),G=Y.split(`
`).map((V,j)=>`${j+1}: ${V}`).join(`
`);throw Error(`[underwater] shader compile failed: ${M}
${G}`)}return K}function MJ(J,$,Y){let K=J.createProgram();if(J.attachShader(K,TQ(J,J.VERTEX_SHADER,$)),J.attachShader(K,TQ(J,J.FRAGMENT_SHADER,Y)),J.linkProgram(K),!J.getProgramParameter(K,J.LINK_STATUS))throw Error(`[underwater] link failed: ${J.getProgramInfoLog(K)}`);let M={},G=J.getProgramParameter(K,J.ACTIVE_UNIFORMS);for(let V=0;V<G;V++){let j=J.getActiveUniform(K,V),R=j.name.replace(/\[0\]$/,"");M[R]=J.getUniformLocation(K,j.name)}return{prog:K,u:M}}class QQ{canvas;gl;overlay;params;progs;vao;fishVao;fishBuf;bubbleVao;bubbleBuf;bubble;plant;plantVao;plantBuf;pelletVao;pelletBuf;envTex;dfgTex;gridIndex;gridCount=0;grid=[0,0];sim=[];surface;caustic;fish;shadow;scene;bright;bloom=[];pageTex=null;pageSize=[0,0];causticDecode=1;halfFloat=!0;packedFloat=!1;waves=new Float32Array(UJ*4);wavesW=new Float32Array(UJ*2);drops=[];simAcc=0;cssW=1;cssH=1;dpr=1;cellPx=4;constructor(J,$,Y){this.canvas=J;this.overlay=$,this.params=Y;let K=J.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!K)throw Error("[underwater] WebGL2 is not available");this.gl=K,this.packedFloat=!!K.getExtension("EXT_color_buffer_float"),this.halfFloat=this.packedFloat||!!K.getExtension("EXT_color_buffer_half_float"),K.getExtension("OES_texture_float_linear"),this.init(),this.buildWaves()}init(){let J=this.gl;this.progs={simStep:MJ(J,HJ,WQ),simDrop:MJ(J,HJ,OQ),surface:MJ(J,HJ,BQ),caustics:MJ(J,RQ,UQ),fish:MJ(J,IQ,NQ),bubbles:MJ(J,DQ,PQ),plants:MJ(J,FQ,EQ),composite:MJ(J,HJ,LQ(this.overlay)),bloomDown:MJ(J,HJ,CQ),bloomBlur:MJ(J,HJ,_Q),final:MJ(J,HJ,kQ(this.overlay))},this.vao=J.createVertexArray(),this.envTex=this.dataTex(GQ,XQ,VQ()),this.dfgTex=this.dataTex(nJ,nJ,jQ()),this.fishVao=J.createVertexArray(),this.fishBuf=J.createBuffer(),J.bindVertexArray(this.fishVao),J.bindBuffer(J.ARRAY_BUFFER,this.fishBuf);for(let $=0;$<4;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,DJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.plantVao=J.createVertexArray(),this.plantBuf=J.createBuffer(),J.bindVertexArray(this.plantVao),J.bindBuffer(J.ARRAY_BUFFER,this.plantBuf);for(let $=0;$<2;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,YJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.pelletVao=J.createVertexArray(),this.pelletBuf=J.createBuffer(),J.bindVertexArray(this.pelletVao),J.bindBuffer(J.ARRAY_BUFFER,this.pelletBuf);for(let $=0;$<2;$++)J.enableVertexAttribArray($),J.vertexAttribPointer($,4,J.FLOAT,!1,YJ*4,$*16),J.vertexAttribDivisor($,1);J.bindVertexArray(null),this.bubbleVao=J.createVertexArray(),this.bubbleBuf=J.createBuffer(),J.bindVertexArray(this.bubbleVao),J.bindBuffer(J.ARRAY_BUFFER,this.bubbleBuf),J.enableVertexAttribArray(0),J.vertexAttribPointer(0,4,J.FLOAT,!1,mJ*4,0),J.vertexAttribDivisor(0,1),J.bindVertexArray(null),this.gridIndex=J.createBuffer()}buildWaves(){let $=7,Y=()=>{return $=$*16807%2147483647,$/2147483647},K=2400;for(let M=0;M<UJ;M++){let G=M/(UJ-1),V=38*Math.pow(25,G),j=Math.PI*2/V,R=0.4+(1-G)*0.9,q=M%3!==2?-0.65+(Y()-0.5)*1.7*(0.5+0.5*R):-0.65+M*2.39996+(Y()-0.5)*0.3*R,Q=Math.log(V/240),W=(0.062*Math.exp(-(Q*Q)/0.6050000000000001)+0.007)*(0.8+Y()*0.4);this.waves.set([Math.cos(q),Math.sin(q),j,W],M*4),this.wavesW.set([Math.sqrt(K*j),Y()*Math.PI*2],M*2)}}target(J,$,Y,K=!0,M=!1){let G=this.gl,V=G.createTexture();G.bindTexture(G.TEXTURE_2D,V);let j=Y&&this.halfFloat;if(j&&M&&this.packedFloat)G.texImage2D(G.TEXTURE_2D,0,G.R11F_G11F_B10F,J,$,0,G.RGB,G.HALF_FLOAT,null);else G.texImage2D(G.TEXTURE_2D,0,j?G.RGBA16F:G.RGBA8,J,$,0,G.RGBA,j?G.HALF_FLOAT:G.UNSIGNED_BYTE,null);let R=K?G.LINEAR:G.NEAREST;G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,R),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,R),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE);let X=G.createFramebuffer();return G.bindFramebuffer(G.FRAMEBUFFER,X),G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,V,0),G.clearColor(0,0,0,0),G.clear(G.COLOR_BUFFER_BIT),G.bindFramebuffer(G.FRAMEBUFFER,null),{tex:V,fbo:X,w:J,h:$}}freeTarget(J){if(!J)return;this.gl.deleteTexture(J.tex),this.gl.deleteFramebuffer(J.fbo)}resize(J,$,Y){let K=this.gl;this.cssW=Math.max(1,J),this.cssH=Math.max(1,$),this.dpr=Y,this.canvas.width=Math.max(1,Math.round(J*Y)),this.canvas.height=Math.max(1,Math.round($*Y)),this.cellPx=Math.max(3.5,Math.max(J,$)/520);let M=Math.max(16,Math.round(J/this.cellPx)),G=Math.max(16,Math.round($/this.cellPx));for(let U of this.sim)this.freeTarget(U);this.freeTarget(this.surface),this.freeTarget(this.caustic),this.freeTarget(this.fish),this.freeTarget(this.shadow),this.freeTarget(this.bubble),this.freeTarget(this.plant),this.freeTarget(this.scene),this.freeTarget(this.bright);for(let U of this.bloom)this.freeTarget(U);this.sim=[this.target(M,G,!0),this.target(M,G,!0)],this.surface=this.target(M,G,!0);let V=Math.min(1,1100/Math.max(J,$)),j=Math.round(J*V),R=Math.round($*V);this.caustic=this.target(j,R,!0),this.causticDecode=this.halfFloat?1:4,this.fish=this.target(this.canvas.width,this.canvas.height,!0),this.bubble=this.target(this.canvas.width,this.canvas.height,!1),this.plant=this.target(this.canvas.width,this.canvas.height,!1),this.shadow=this.target(Math.round(J/2),Math.round($/2),!1);let X=this.canvas.width,q=this.canvas.height;this.scene=this.target(X,q,!1),this.bright=this.target(X,q,!0,!0,!0),K.bindFramebuffer(K.FRAMEBUFFER,this.scene.fbo),K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT1,K.TEXTURE_2D,this.bright.tex,0),K.bindFramebuffer(K.FRAMEBUFFER,null);let Q=Math.max(1,Math.ceil(X/4)),W=Math.max(1,Math.ceil(q/4));this.bloom=[this.target(Q,W,!0,!0,!0),this.target(Q,W,!0,!0,!0)],K.bindTexture(K.TEXTURE_2D,this.shadow.tex),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR_MIPMAP_LINEAR),K.generateMipmap(K.TEXTURE_2D);let z=Math.min(560,Math.round(j/2.2)),Z=Math.min(560,Math.round(R/2.2));if(z!==this.grid[0]||Z!==this.grid[1]){this.grid=[z,Z];let U=new Uint32Array(z*Z*6),N=0,E=z+1;for(let D=0;D<Z;D++)for(let v=0;v<z;v++){let I=D*E+v;U[N++]=I,U[N++]=I+1,U[N++]=I+E,U[N++]=I+1,U[N++]=I+E+1,U[N++]=I+E}K.bindVertexArray(this.vao),K.bindBuffer(K.ELEMENT_ARRAY_BUFFER,this.gridIndex),K.bufferData(K.ELEMENT_ARRAY_BUFFER,U,K.STATIC_DRAW),K.bindVertexArray(null),this.gridCount=U.length}}uploadElement(J){let $=this.gl,Y=this.canvas,K;try{K=Y.getElementImageDefaultSize(J)}catch{K={width:this.canvas.width,height:this.canvas.height}}let M=Math.max(1,Math.ceil(K.width)),G=Math.max(1,Math.ceil(K.height));if(!this.pageTex||this.pageSize[0]!==M||this.pageSize[1]!==G){if(this.pageTex)$.deleteTexture(this.pageTex);this.pageTex=$.createTexture(),$.bindTexture($.TEXTURE_2D,this.pageTex),$.texStorage2D($.TEXTURE_2D,1,$.RGBA8,M,G),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MIN_FILTER,$.LINEAR),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MAG_FILTER,$.LINEAR),$.texParameteri($.TEXTURE_2D,$.TEXTURE_WRAP_S,$.CLAMP_TO_EDGE),$.texParameteri($.TEXTURE_2D,$.TEXTURE_WRAP_T,$.CLAMP_TO_EDGE),this.pageSize=[M,G]}$.bindTexture($.TEXTURE_2D,this.pageTex),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,!1),$.texElementSubImage2D($.TEXTURE_2D,0,0,0,J)}get hasPage(){return!!this.pageTex}drop(J,$,Y,K){this.stroke(J,$,J,$,Y,K)}stroke(J,$,Y,K,M,G){if(this.drops.length>=RJ*6*6)return;this.drops.push(J,this.cssH-$,Y,this.cssH-K,M,G)}dataTex(J,$,Y){let K=this.gl,M=K.createTexture();return K.bindTexture(K.TEXTURE_2D,M),K.texImage2D(K.TEXTURE_2D,0,K.RGBA16F,J,$,0,K.RGBA,K.FLOAT,Y),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MAG_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.CLAMP_TO_EDGE),M}bindTex(J,$){let Y=this.gl;Y.activeTexture(Y.TEXTURE0+J),Y.bindTexture(Y.TEXTURE_2D,$)}fullscreen(J){let $=this.gl;$.bindFramebuffer($.FRAMEBUFFER,J?J.fbo:null),$.viewport(0,0,J?J.w:this.canvas.width,J?J.h:this.canvas.height),$.bindVertexArray(this.vao),$.drawArrays($.TRIANGLES,0,3)}render(J,$,Y,K,M,G,V=0,j,R=0,X,q=0){let Q=this.gl,W=this.params,{simStep:z,simDrop:Z,surface:U,caustics:N,fish:E,bubbles:D,composite:v,plants:I}=this.progs,A=!!j&&R>0,c=!!X&&q>0,d=(L,w,o,GJ,s)=>{Q.bindVertexArray(L),Q.bindBuffer(Q.ARRAY_BUFFER,w);for(let VJ=0;VJ<GJ;VJ++)Q.vertexAttribPointer(VJ,4,Q.FLOAT,!1,o*4,(s*o+VJ*4)*4)},r=(L,w=0,o=q)=>{Q.useProgram(I.prog),this.bindTex(6,this.surface.tex),Q.uniform1i(I.u.uSurface,6),this.bindTex(7,this.sim[0].tex),Q.uniform1i(I.u.uSim,7),Q.uniform2f(I.u.uView,P[0],P[1]),Q.uniform1f(I.u.uShadow,L?1:0),Q.uniform1f(I.u.uUnder,1),Q.uniform3fv(I.u.uTint,tJ),Q.uniform3fv(I.u.uWater,JQ),Q.uniform3f(I.u.uSunAir,u[0],-u[1],u[2]),d(this.pelletVao,this.pelletBuf,YJ,2,w),Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,4,o)};Q.disable(Q.BLEND),Q.disable(Q.DEPTH_TEST),Q.disable(Q.CULL_FACE);let _=this.sim[0].w,n=this.sim[0].h,P=[this.cssW,this.cssH];while(this.drops.length){let L=this.drops.splice(0,RJ*6),w=L.length/6,o=new Float32Array(RJ*4),GJ=new Float32Array(RJ*2);for(let s=0;s<w;s++)o.set(L.slice(s*6,s*6+4),s*4),GJ.set(L.slice(s*6+4,s*6+6),s*2);Q.useProgram(Z.prog),this.bindTex(0,this.sim[0].tex),Q.uniform1i(Z.u.uState,0),Q.uniform2f(Z.u.uView,P[0],P[1]),Q.uniform1i(Z.u.uCount,w),Q.uniform4fv(Z.u.uSeg,o),Q.uniform2fv(Z.u.uSegP,GJ),this.fullscreen(this.sim[1]),this.sim.reverse()}Q.useProgram(z.prog),Q.uniform2f(z.u.uTexel,1/_,1/n);let g=Math.max(0.1,Math.min(1,W.rippleSpeed));Q.uniform1f(z.u.uWaveK,2*g*g),Q.uniform1f(z.u.uDamping,1-0.006*g),Q.uniform1i(z.u.uState,0),Q.uniform2f(z.u.uView,P[0],P[1]);let p=new Float32Array(24),i=0;for(let L=0;L<R&&i<8;L++){let w=L*YJ;if(j[w+5]>0.5)continue;p[i*3]=j[w],p[i*3+1]=P[1]-j[w+1],p[i*3+2]=j[w+2],i++}Q.uniform1i(z.u.uPadCount,i),Q.uniform3fv(z.u.uPads,p),this.simAcc=Math.min(this.simAcc+Y*120,4);let ZJ=Math.floor(this.simAcc);this.simAcc-=ZJ;for(let L=0;L<ZJ;L++)this.bindTex(0,this.sim[0].tex),this.fullscreen(this.sim[1]),this.sim.reverse();Q.useProgram(U.prog),this.bindTex(0,this.sim[0].tex),Q.uniform1i(U.u.uSim,0),Q.uniform2f(U.u.uSimSize,_,n),Q.uniform2f(U.u.uView,P[0],P[1]),Q.uniform1f(U.u.uTime,$),Q.uniform1f(U.u.uSimScale,60),Q.uniform1f(U.u.uWaveAmp,W.waves),Q.uniform4fv(U.u.uWaves,this.waves),Q.uniform2fv(U.u.uWavesW,this.wavesW),this.fullscreen(this.surface);let u=this.sun();if(Q.bindBuffer(Q.ARRAY_BUFFER,this.fishBuf),Q.bufferData(Q.ARRAY_BUFFER,K.subarray(0,M*DJ),Q.DYNAMIC_DRAW),Q.useProgram(E.prog),Q.uniform2f(E.u.uView,P[0],P[1]),Q.uniform1i(E.u.uSeg,yJ),Q.uniform1f(E.u.uShadow,1),Q.bindVertexArray(this.fishVao),Q.enable(Q.BLEND),Q.blendFunc(Q.ONE,Q.ONE_MINUS_SRC_ALPHA),Q.bindFramebuffer(Q.FRAMEBUFFER,this.shadow.fbo),Q.viewport(0,0,this.shadow.w,this.shadow.h),Q.clearColor(0,0,0,0),Q.clear(Q.COLOR_BUFFER_BIT),M)Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,yJ*2,M);if(A)Q.useProgram(I.prog),this.bindTex(0,this.surface.tex),Q.uniform1i(I.u.uSurface,0),this.bindTex(1,this.sim[0].tex),Q.uniform1i(I.u.uSim,1),Q.uniform2f(I.u.uView,P[0],P[1]),Q.uniform1f(I.u.uShadow,1),Q.uniform1f(I.u.uUnder,0),Q.uniform3f(I.u.uSunAir,u[0],-u[1],u[2]),Q.bindVertexArray(this.plantVao),Q.bindBuffer(Q.ARRAY_BUFFER,this.plantBuf),Q.bufferData(Q.ARRAY_BUFFER,j.subarray(0,R*YJ),Q.DYNAMIC_DRAW),Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,4,R);if(c)Q.bindBuffer(Q.ARRAY_BUFFER,this.pelletBuf),Q.bufferData(Q.ARRAY_BUFFER,X.subarray(0,q*YJ),Q.DYNAMIC_DRAW),r(!0);Q.bindTexture(Q.TEXTURE_2D,this.shadow.tex),Q.generateMipmap(Q.TEXTURE_2D),Q.bindFramebuffer(Q.FRAMEBUFFER,this.caustic.fbo),Q.viewport(0,0,this.caustic.w,this.caustic.h),Q.clear(Q.COLOR_BUFFER_BIT),Q.useProgram(N.prog),this.bindTex(0,this.surface.tex),this.bindTex(1,this.shadow.tex),Q.uniform1i(N.u.uSurface,0),Q.uniform1i(N.u.uOcc,1),Q.uniform2i(N.u.uGrid,this.grid[0],this.grid[1]),Q.uniform2f(N.u.uView,P[0],P[1]),Q.uniform3fv(N.u.uSun,u),Q.uniform1f(N.u.uDepth,800),Q.uniform1f(N.u.uShadowFloor,140+W.depth*1100),Q.uniform1f(N.u.uOccTexel,this.cssW/this.shadow.w),Q.uniform1f(N.u.uMargin,0.1),Q.uniform1f(N.u.uScale,1/this.causticDecode),Q.blendFunc(Q.ONE,Q.ONE),Q.bindVertexArray(this.vao);let b=[1.329,1.335,1.343];for(let L=0;L<3;L++)Q.colorMask(L===0,L===1,L===2,L===1),Q.uniform1f(N.u.uIor,b[L]),Q.drawElements(Q.TRIANGLES,this.gridCount,Q.UNSIGNED_INT,0);if(Q.colorMask(!0,!0,!0,!0),Q.useProgram(E.prog),this.bindTex(0,this.caustic.tex),this.bindTex(1,this.envTex),this.bindTex(2,this.dfgTex),this.bindTex(3,this.surface.tex),Q.uniform1i(E.u.uCaustic,0),Q.uniform1i(E.u.uEnv,1),Q.uniform1i(E.u.uDFG,2),Q.uniform1i(E.u.uSurface,3),Q.uniform3f(E.u.uSunAir,u[0],-u[1],u[2]),Q.uniform1f(E.u.uCausticDecode,this.causticDecode),Q.uniform3fv(E.u.uTint,tJ),Q.uniform1f(E.u.uDepthM,W.depth),Q.uniform3fv(E.u.uWater,JQ),Q.uniform1f(E.u.uTime,J),Q.uniform1f(E.u.uShadowFloor,140+W.depth*1100),Q.uniform1f(E.u.uShadow,0),Q.bindVertexArray(this.fishVao),Q.blendFunc(Q.ONE,Q.ONE_MINUS_SRC_ALPHA),Q.bindFramebuffer(Q.FRAMEBUFFER,this.fish.fbo),Q.viewport(0,0,this.fish.w,this.fish.h),Q.clear(Q.COLOR_BUFFER_BIT),!c){if(M)Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,yJ*2,M)}else{let L=0,w=0;while(L<M||w<q)if(w>=q||L<M&&K[L*DJ+6]>=X[w*YJ+6]){let o=L;while(L<M&&(w>=q||K[L*DJ+6]>=X[w*YJ+6]))L++;Q.useProgram(E.prog),d(this.fishVao,this.fishBuf,DJ,4,o),Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,yJ*2,L-o)}else{let o=w;while(w<q&&(L>=M||X[w*YJ+6]>K[L*DJ+6]))w++;r(!1,o,w-o)}d(this.fishVao,this.fishBuf,DJ,4,0)}if(Q.bindFramebuffer(Q.FRAMEBUFFER,this.bubble.fbo),Q.viewport(0,0,this.bubble.w,this.bubble.h),Q.clear(Q.COLOR_BUFFER_BIT),G&&V)Q.useProgram(D.prog),Q.uniform2f(D.u.uView,P[0],P[1]),Q.bindVertexArray(this.bubbleVao),Q.bindBuffer(Q.ARRAY_BUFFER,this.bubbleBuf),Q.bufferData(Q.ARRAY_BUFFER,G.subarray(0,V*mJ),Q.DYNAMIC_DRAW),Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,4,V);if(Q.bindFramebuffer(Q.FRAMEBUFFER,this.plant.fbo),Q.viewport(0,0,this.plant.w,this.plant.h),Q.clear(Q.COLOR_BUFFER_BIT),A)Q.useProgram(I.prog),this.bindTex(0,this.surface.tex),Q.uniform1i(I.u.uSurface,0),this.bindTex(1,this.sim[0].tex),Q.uniform1i(I.u.uSim,1),Q.uniform2f(I.u.uView,P[0],P[1]),Q.uniform1f(I.u.uShadow,0),Q.uniform1f(I.u.uUnder,0),Q.uniform3f(I.u.uSunAir,u[0],-u[1],u[2]),Q.bindVertexArray(this.plantVao),Q.drawArraysInstanced(Q.TRIANGLE_STRIP,0,4,R);Q.disable(Q.BLEND),Q.useProgram(v.prog),this.bindTex(0,this.pageTex),this.bindTex(1,this.surface.tex),this.bindTex(2,this.caustic.tex),this.bindTex(3,this.fish.tex),this.bindTex(5,this.bubble.tex),this.bindTex(6,this.plant.tex);let T=v.u;Q.uniform1i(T.uPlants,6),Q.uniform1i(T.uPage,0),Q.uniform1i(T.uSurface,1),Q.uniform1i(T.uCaustic,2),Q.uniform1i(T.uFish,3),Q.uniform1i(T.uBubbles,5),Q.uniform2f(T.uView,P[0],P[1]),Q.uniform2f(T.uCausticTexel,1/this.caustic.w,1/this.caustic.h),Q.uniform1f(T.uTime,$+J*0.15),Q.uniform3fv(T.uSun,u),Q.uniform1f(T.uEyeH,Math.max(P[0],P[1])*1.1),Q.uniform1f(T.uDepthV,110),Q.uniform1f(T.uDepthM,W.depth),Q.uniform3fv(T.uTint,tJ),Q.uniform3fv(T.uWater,JQ),Q.uniform1f(T.uCaustics,W.caustics),Q.uniform1f(T.uCausticDecode,this.causticDecode),Q.uniform1f(T.uRefraction,W.refraction),Q.uniform1f(T.uParticles,W.particles),Q.uniform1f(T.uGlints,W.glints),Q.uniform1f(T.uRipples,W.ripples),Q.uniform1f(T.uDispersion,W.dispersion),Q.uniform1i(T.uDebug,globalThis.__UNDERWATER_DEBUG__|0),Q.bindFramebuffer(Q.FRAMEBUFFER,this.scene.fbo),Q.drawBuffers([Q.COLOR_ATTACHMENT0,Q.COLOR_ATTACHMENT1]),this.fullscreen(this.scene),Q.drawBuffers([Q.COLOR_ATTACHMENT0]);let[f,F]=this.bloom,m=Math.max(0,W.bloom)*0.6;if(m>0){let{bloomDown:L,bloomBlur:w}=this.progs;Q.useProgram(L.prog),this.bindTex(0,this.bright.tex),Q.uniform1i(L.u.uSrc,0),Q.uniform2f(L.u.uTexel,1/this.bright.w,1/this.bright.h),this.fullscreen(f),Q.useProgram(w.prog),Q.uniform1i(w.u.uSrc,0),this.bindTex(0,f.tex),Q.uniform2f(w.u.uStep,1/f.w,0),this.fullscreen(F),this.bindTex(0,F.tex),Q.uniform2f(w.u.uStep,0,1/f.h),this.fullscreen(f)}let QJ=this.progs.final;Q.useProgram(QJ.prog),this.bindTex(0,this.scene.tex),this.bindTex(1,f.tex),Q.uniform1i(QJ.u.uScene,0),Q.uniform1i(QJ.u.uBloom,1),Q.uniform1f(QJ.u.uBloomK,m),this.fullscreen(null),Q.bindVertexArray(null)}sun(){let J=[-0.36,0.44,1],$=Math.hypot(J[0],J[1],J[2]);return new Float32Array([J[0]/$,J[1]/$,J[2]/$])}destroy(){let J=this.gl;for(let $ of this.sim)this.freeTarget($);this.freeTarget(this.surface),this.freeTarget(this.caustic),this.freeTarget(this.fish),this.freeTarget(this.shadow),this.freeTarget(this.bubble),this.freeTarget(this.plant),this.freeTarget(this.scene),this.freeTarget(this.bright);for(let $ of this.bloom)this.freeTarget($);if(this.pageTex)J.deleteTexture(this.pageTex);J.deleteTexture(this.envTex),J.deleteTexture(this.dfgTex);for(let $ of Object.values(this.progs))J.deleteProgram($.prog);J.deleteBuffer(this.fishBuf),J.deleteBuffer(this.bubbleBuf),J.deleteBuffer(this.plantBuf),J.deleteBuffer(this.pelletBuf),J.deleteVertexArray(this.pelletVao),J.deleteBuffer(this.gridIndex),J.getExtension("WEBGL_lose_context")?.loseContext()}}var SQ={depth:0.2,caustics:0.1,waves:0.25,refraction:1,speed:0.08,particles:1,glints:1,rippleSpeed:0.45,ripples:1.5,dispersion:0.35,bloom:1},NJ=null,uJ=null;function KZ(){return iJ()}function GZ(){return!!NJ}function XZ(){NJ?.stop()}function qZ(J={}){if(NJ)return NJ.stop(),null;return uQ(J)}function uQ(J={}){if(typeof window>"u")throw Error("[underwater] start() must run in a browser");NJ?.stop(),uJ?.();let $={...SQ};for(let O of Object.keys(SQ))if(J[O]!==void 0)$[O]=J[O];let Y=J.mode!=="overlay",K=iJ();if(J.mode==="capture"&&!K)throw Error("[underwater] HTML-in-Canvas is not supported in this browser");let M=Y&&K?"capture":"overlay",G=null,V;if(M==="capture")G=$Q(),V=G.canvas;else V=document.createElement("canvas"),V.setAttribute("data-underwater",""),V.setAttribute("aria-hidden","true"),V.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;display:block;",document.documentElement.appendChild(V);let j;try{j=new QQ(V,M==="overlay",$)}catch(O){if(G?.restore(),M==="overlay")V.remove();throw O}let R=J.maxDpr??2,X=J.interactive!==!1,q=V.clientWidth||innerWidth,Q=V.clientHeight||innerHeight;j.resize(q,Q,Math.min(devicePixelRatio||1,R));let W=q*Q/1296000,z=J.fish??Math.round(Math.max(14,Math.min(60,36*W))),Z=new dJ(q,Q,z),U=new Float32Array(Math.max(1,z)*16),N=new sJ(q,Q,J.bubbles??1),E=new Float32Array(400*mJ),D=new eJ(q,Q,J.plants??1),v=new Float32Array(Math.max(1,D.count)*YJ),I=new Float32Array(AQ*YJ),A=[],c=4,d=Math.min(devicePixelRatio||1,R),r=new ResizeObserver(()=>{let{clientWidth:O,clientHeight:H}=V,B=Math.min(devicePixelRatio||1,R);if(!O||!H)return;if(O===q&&H===Q&&B===d)return;if(q=O,Q=H,d=B,j.resize(O,H,B),Z.resize(O,H),N.resize(O,H),D.resize(O,H),kJ=!0,G&&G.canvas.requestPaint?.(),jJ&&(!G||j.hasPage))try{$J()}catch{}});r.observe(V);let _={x:-1e4,y:-1e4,inside:!1,idle:99,speed:0,fed:99},n=[],P={x:0,y:0,t:0},g=(O)=>{let H=performance.now(),B=Math.max(1,H-P.t)/1000,x=Math.hypot(O.clientX-P.x,O.clientY-P.y)/B;if(_.speed=_.speed*0.7+Math.min(x,6000)*0.3,P={x:O.clientX,y:O.clientY,t:H},_.x=O.clientX,_.y=O.clientY,_.inside=!0,_.idle=0,!X)return;let JJ=typeof O.getCoalescedEvents==="function"?O.getCoalescedEvents():[];if(JJ.length)for(let zJ of JJ)p.push(zJ.clientX,zJ.clientY);else p.push(O.clientX,O.clientY)},p=[],i=null,ZJ=13,u=()=>{if(!p.length)return;let O=p.splice(0);if(!i)i={x:O[0],y:O[1]};let H=Math.max(1,Math.ceil(O.length/2/8)),B=i.x,S=i.y;for(let x=0;x<O.length;x+=2*H){let JJ=x+2*H>=O.length,zJ=JJ?O[O.length-2]:O[x],CJ=JJ?O[O.length-1]:O[x+1],wJ=Math.hypot(zJ-B,CJ-S);if(wJ>0.5){let pJ=-0.05*Math.min(wJ/ZJ,2.5);j.stroke(B,S,zJ,CJ,ZJ,pJ),B=zJ,S=CJ}if(JJ)break}i={x:B,y:S}},b=null,T=450,f=(O)=>{if(!X)return;if(o(O.clientX,O.clientY,1),O.button===0)b={id:O.pointerId,x:O.clientX,y:O.clientY,t:performance.now(),next:T}},F=(O)=>{if(b&&O.pointerId===b.id)b=null},m=(O)=>{if(!b||O.pointerId!==b.id)return;if(performance.now()-b.t<T){if(Math.hypot(O.clientX-b.x,O.clientY-b.y)>10)b=null}else b.x=O.clientX,b.y=O.clientY},QJ=(O,H,B)=>{D.feed(O,H,B),_.fed=0},L=[],w=(O,H,B,S,x)=>L.push({at:performance.now()+O,x:H,y:B,r:S,s:x}),o=(O,H,B)=>{j.drop(O,H,24*Math.sqrt(B),-0.2*B),w(140,O,H,10*Math.sqrt(B),0.09*B);for(let S=0;S<4;S++){let x=Math.random()*Math.PI*2,JJ=(30+Math.random()*40)*Math.sqrt(B);w(260+Math.random()*200,O+Math.cos(x)*JJ,H+Math.sin(x)*JJ,5,-0.03*B)}n.push({x:O,y:H,strength:1.4*B}),N.burst(O,H,Math.min(2,B))},GJ=(O)=>{if(!X||O.isComposing)return;if(O.repeat&&Math.random()<0.6)return;let H=O.key;if(H==="Shift"||H==="Control"||H==="Alt"||H==="Meta"||H==="CapsLock")return;let B=fQ()??(_.inside?{x:_.x,y:_.y}:{x:q/2,y:Q/2}),S=B.x+(Math.random()-0.5)*4,x=B.y+(Math.random()-0.5)*4;if(H==="Enter")o(S,x,0.64);else if(H==="Backspace"||H==="Delete")j.drop(S,x,14,0.048);else if(H===" ")j.drop(S,x,18,-0.064);else j.drop(S,x,11,-0.052),w(90,S,x,6,0.024)},s=(O)=>{if(!X)return;let H=O.target;if(!H||!H.getBoundingClientRect||H===document.body)return;let B=H.getBoundingClientRect();if(!B.width||B.width>q*0.9)return;let S=B.left+B.width/2,x=B.top+B.height/2,JJ=Math.min(60,Math.max(14,Math.min(B.width,B.height)*0.6));j.drop(S,x,JJ,-0.07)},VJ=()=>{_.inside=!1,i=null,p.length=0};addEventListener("pointermove",g,{passive:!0,capture:!0}),addEventListener("pointerdown",f,{passive:!0,capture:!0}),addEventListener("pointermove",m,{passive:!0,capture:!0}),addEventListener("pointerup",F,{passive:!0,capture:!0}),addEventListener("pointercancel",F,{passive:!0,capture:!0}),addEventListener("keydown",GJ,{passive:!0,capture:!0}),addEventListener("focusin",s,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",VJ);let _J=G?G.scroller.scrollTop:scrollY,xJ=()=>{let O=G?G.scroller.scrollTop:scrollY,H=O-_J;if(_J=O,!X||Math.abs(H)<2)return;let B=Math.min(1,Math.abs(H)/80);for(let S=0;S<2;S++)j.drop(Math.random()*q,Math.random()*Q,30+Math.random()*40,-0.02*B)},BJ=G?G.scroller:window;BJ.addEventListener("scroll",xJ,{passive:!0});let kJ=!0,jJ=!0,AJ=0,bJ=performance.now(),FJ=0,TJ=0,hJ=0,SJ=[],vJ=[],PJ=0,fJ=()=>{let O=performance.now(),H=Math.min(0.05,(O-bJ)/1000);if(PJ+=H,bJ=O,FJ+=H,TJ+=H*$.speed,_.idle+=H,_.fed+=H,_.speed*=Math.pow(0.02,H),b&&X&&O-b.t>=b.next)QJ(b.x,b.y,b.next===T?5:2),b.next+=380;if(X)u();for(let B=L.length-1;B>=0;B--){let S=L[B];if(S.at<=O)j.drop(S.x,S.y,S.r,S.s),L.splice(B,1)}if(A.length=0,N.update(H,FJ,A),X)for(let B of A)j.drop(B.x,B.y,4+B.r*1.2,-0.004-B.r*0.0015);if(c-=H,c<=0&&Z.fish.length){c=1.5+Math.random()*4;let B=Z.fish[Math.random()*Z.fish.length|0],S=1+(Math.random()*3|0);for(let x=0;x<S;x++)N.spawn(B.x+Math.cos(B.a)*B.L*0.35,B.y+Math.sin(B.a)*B.L*0.35,B.z,1.2+Math.random()*1.8)}if(SJ.length=0,vJ.length=0,Z.update(H,FJ,_,n,SJ,vJ,D),D.update(H,FJ,_,n,vJ),n.length=0,X)for(let B of D.plinks)j.drop(B.x,B.y,5,-0.024),w(80,B.x,B.y,3,0.012);if(X){for(let B of vJ)j.stroke(B.x0,B.y0,B.x1,B.y1,B.r,B.s);for(let B of SJ)if(j.drop(B.x,B.y,4+B.strength*2.5,-0.016*B.strength),w(90,B.x,B.y,3+B.strength*1.5,0.012*B.strength),B.strength>2)N.burst(B.x,B.y,0.3)}},XJ=null,qJ=null,$J=()=>{if(XJ){let x=XJ;XJ=null,requestAnimationFrame(x)}let O=Z.write(U),H=N.write(E),B=D.write(v),S=D.writePellets(I);j.render(FJ,TJ,PJ,U,O,E,H,v,B,I,S),PJ=0},LJ=(O)=>{if(!jJ||!G)return;hJ=performance.now();let H=O.changedElements;if(kJ||!H||H.length>0)try{j.uploadElement(G.stage),kJ=!1}catch{}if(j.hasPage)try{$J()}catch(B){C(B)}};if(G)G.canvas.addEventListener("paint",LJ);let h=()=>{if(!jJ||!G)return;G.attach(),_J=G.scroller.scrollTop;try{G.canvas.updateElementGeometry(G.stage,{canvasTransform:new DOMMatrix})}catch{}G.canvas.requestPaint?.()},y=null,l=(O)=>{let H=document.documentElement;if(O&&G&&!y)y=document.createElement("style"),y.textContent=`@keyframes underwater-fade{from{opacity:1}to{opacity:0}}
html[data-underwater-active] [data-underwater=stage] *{view-transition-name:none!important}
html[data-underwater-active]::view-transition-old(root){animation:underwater-fade .3s ease-out forwards!important;mix-blend-mode:normal!important;z-index:1}
html[data-underwater-active]::view-transition-new(root){animation:none!important;opacity:1!important;mix-blend-mode:normal!important}`,document.head.appendChild(y),H.setAttribute("data-underwater-active","");else if(!O&&y)y.remove(),y=null,H.removeAttribute("data-underwater-active")},C=(O)=>{console.error("[underwater] stopping after an error:",O),KJ(!1)},e=(O)=>{O.preventDefault(),C(Error("WebGL context lost"))};V.addEventListener("webglcontextlost",e);let t=()=>{if(!jJ)return;AJ=requestAnimationFrame(t);try{if(fJ(),G){if(G.canvas.requestPaint(),j.hasPage&&performance.now()-hJ>250)$J()}else $J()}catch(O){C(O)}};AJ=requestAnimationFrame(t);let a={mode:M,set(O){for(let H of Object.keys(O))if(O[H]!==void 0&&H in $)$[H]=O[H]},splash(O,H,B=1){o(O,H,B)},stop(){KJ(!0)}};NJ=a;function KJ(O){if(!jJ)return;if(jJ=!1,cancelAnimationFrame(AJ),r.disconnect(),removeEventListener("pointermove",g,!0),removeEventListener("pointerdown",f,!0),removeEventListener("pointermove",m,!0),removeEventListener("pointerup",F,!0),removeEventListener("pointercancel",F,!0),removeEventListener("keydown",GJ,!0),removeEventListener("focusin",s,!0),document.documentElement.removeEventListener("pointerleave",VJ),BJ.removeEventListener("scroll",xJ),V.removeEventListener("webglcontextlost",e),G)G.canvas.removeEventListener("paint",LJ);if(l(!1),NJ===a)NJ=null;let H=!1,B=()=>{if(H)return;if(H=!0,uJ===B)uJ=null;if(j.destroy(),G)G.restore();else V.remove()},S=document;if(O&&!qJ&&typeof S.startViewTransition==="function"&&!S.activeViewTransition&&document.visibilityState==="visible"){let x=document.documentElement,JJ=document.createElement("style");JJ.textContent=`@keyframes underwater-out{from{opacity:1}to{opacity:0}}
html[data-underwater-leaving]::view-transition-old(root){animation:underwater-out .4s ease-in forwards;mix-blend-mode:normal;z-index:1}
html[data-underwater-leaving]::view-transition-new(root){animation:none;opacity:1;mix-blend-mode:normal}`,document.head.appendChild(JJ),x.setAttribute("data-underwater-leaving",""),uJ=B;try{S.startViewTransition(B).finished.catch(()=>{}).finally(()=>{JJ.remove(),x.removeAttribute("data-underwater-leaving")});return}catch{JJ.remove(),x.removeAttribute("data-underwater-leaving")}}qJ?.skipTransition(),B()}if(G){let O=document;if(typeof O.startViewTransition==="function"&&document.visibilityState==="visible"){let H=document.documentElement,B=document.createElement("style");B.textContent=`@keyframes underwater-hold{from{opacity:1}to{opacity:1}}
@keyframes underwater-out{from{opacity:1}to{opacity:0}}
html[data-underwater-entering]::view-transition-old(root){animation:underwater-hold 3s linear;mix-blend-mode:normal;z-index:1}
html[data-underwater-entering]::view-transition-new(root){animation:none;opacity:1;mix-blend-mode:normal}
html[data-underwater-entering=in]::view-transition-old(root){animation:underwater-out .35s ease-in forwards}`,document.head.appendChild(B),H.setAttribute("data-underwater-entering","");let S=()=>{if(B.remove(),H.removeAttribute("data-underwater-entering"),jJ)l(!0)};try{let x=O.startViewTransition(()=>{try{h()}catch(pJ){C(pJ)}});qJ=x;let JJ=!1,zJ=!1,CJ=!1,wJ=()=>{if(CJ||!JJ||!zJ)return;CJ=!0,H.setAttribute("data-underwater-entering","in"),setTimeout(()=>x.skipTransition(),400)};XJ=()=>{JJ=!0,wJ()},x.ready.then(()=>setTimeout(()=>{zJ=!0,wJ()},150),()=>{}),x.finished.catch(()=>{}).finally(()=>{qJ=null,S()})}catch{h(),S()}}else h(),l(!0)}return a}var cJ=null,cQ=/^(text|search|url|tel|email|password|number|)$/;function fQ(){let J=document.activeElement;while(J&&J.shadowRoot&&J.shadowRoot.activeElement)J=J.shadowRoot.activeElement;if(!J||J===document.body||J===document.documentElement)return null;let $=J.getBoundingClientRect();if(J instanceof HTMLInputElement||J instanceof HTMLTextAreaElement){let K=getComputedStyle(J),M=parseFloat(K.paddingLeft)+parseFloat(K.borderLeftWidth),G=parseFloat(K.paddingTop)+parseFloat(K.borderTopWidth),V=J instanceof HTMLInputElement;if(V&&!cQ.test(J.type))return{x:$.left+$.width/2,y:$.top+$.height/2};cJ??=document.createElement("canvas").getContext("2d");let j=J.value.length;try{j=J.selectionStart??j}catch{}let R=J.value.slice(0,j),X=V?[R]:R.split(`
`),q=X[X.length-1];if(V&&J.type==="password")q="•".repeat(q.length);let Q=q.length*parseFloat(K.fontSize)*0.5;if(cJ)cJ.font=K.font||`${K.fontSize} ${K.fontFamily}`,Q=cJ.measureText(q).width;let W=parseFloat(K.lineHeight)||parseFloat(K.fontSize)*1.25,z=Math.min($.right-4,$.left+M+Q-J.scrollLeft),Z=V?$.top+$.height/2:Math.min($.bottom-4,$.top+G+(X.length-0.5)*W-J.scrollTop);return{x:z,y:Z}}let Y=getSelection();if(Y&&Y.rangeCount&&J.isContentEditable){let K=Y.getRangeAt(0).getBoundingClientRect();if(K.width||K.height)return{x:K.left,y:K.top+K.height/2}}return{x:$.left+$.width/2,y:$.top+$.height/2}}export{qZ as toggle,XZ as stop,uQ as start,GZ as isRunning,KZ as isCaptureSupported,SQ as defaults};
