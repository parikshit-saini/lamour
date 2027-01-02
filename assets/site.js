(()=>{var Bv=Object.defineProperty;var kv=(s,t,e)=>t in s?Bv(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var pn=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var zv=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Nt=(s,t,e)=>kv(s,typeof t!="symbol"?t+"":t,e);function Es(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function jm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var ln,Ga,Wd,Ti,Ye,Dn,De,Fd,Hv,Vv,tg,Gv,Wv,mi,ti,Rs,Dc,hs,an,Xd,Sc,eg,Ui,Xv,Yv,Xm,Yd,Hr,Cd,qd,qv,$v,$e,ls,Ud,$d,gn,Ec,ig,ng,Nc,Wa,sg,Xa,Zv,bc,Jv,Zd,er,Bd,rg,rn,Pd,Ym,wc,Jd,Kd,ir,Qd,qi,ei,qe,Vr,Kv,Ac,jd,og,ag,lg,_n,Qv,To,qm,Rc,za,jv,cg,Oc,nr,Br,ty,kd,ey,$m,Eo,Cc,Fc,Uc,hg,cs,ug,dg,iy,Pc,ny,sy,Ao,Zm,ry,Ln,Ha,sr,Za,Ei,oy,zd,fg,ay,Nn,Hd,pg,mg,Vd,gg,_g,ly,cy,hy,xg,uy,dy,Co,vg,fy,Jm,mn,Ba,wo,yg,Mg,Ue,ka,Id,Sg,bg,Km,As,py,tf,Ya,on,Ro,Me,my,gy,_y,xy,vy,yy,kr,Gr,wg,Ld,Dd,ef,qa,Fi,My,nf,Sy,sf,tr,Gd,rf,by,wy,Ty,Va,Ic,Tg,ni,of,Eg,Ey,Ay,Bc,Ag,Ry,af,lf,Cy,Py,Iy,cf,$i,zr,Tc,Ly,Qm,Dy,Nd,$a,Rg,Ny,Lc,Oy,Fy,Od,Bi,Uy,By,ky,zy,Hy,Vy,Gy,Wy,Xy,Yy,qy,$y,Zy,Jy,Ky,Qy,jy,tM,hf=pn(()=>{ln={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ga={duration:.5,overwrite:!1,delay:0},Dn=1e8,De=1/Dn,Fd=Math.PI*2,Hv=Fd/4,Vv=0,tg=Math.sqrt,Gv=Math.cos,Wv=Math.sin,mi=function(t){return typeof t=="string"},ti=function(t){return typeof t=="function"},Rs=function(t){return typeof t=="number"},Dc=function(t){return typeof t>"u"},hs=function(t){return typeof t=="object"},an=function(t){return t!==!1},Xd=function(){return typeof window<"u"},Sc=function(t){return ti(t)||mi(t)},eg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ui=Array.isArray,Xv=/random\([^)]+\)/g,Yv=/,\s*/g,Xm=/(?:-?\.?\d|\.)+/gi,Yd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Hr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Cd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,qd=/[+-]=-?[.\d]+/,qv=/[^,'"\[\]\s]+/gi,$v=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,gn={},Ec={},ng=function(t){return(Ec=To(t,gn))&&Bi},Nc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Wa=function(t,e){return!e&&console.warn(t)},sg=function(t,e){return t&&(gn[t]=e)&&Ec&&(Ec[t]=e)||gn},Xa=function(){return 0},Zv={suppressEvents:!0,isStart:!0,kill:!1},bc={suppressEvents:!0,kill:!1},Jv={suppressEvents:!0},Zd={},er=[],Bd={},rn={},Pd={},Ym=30,wc=[],Jd="",Kd=function(t){var e=t[0],i,n;if(hs(e)||ti(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=wc.length;n--&&!wc[n].targetTest(e););i=wc[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new ef(t[n],i)))||t.splice(n,1);return t},ir=function(t){return t._gsap||Kd(Nn(t))[0]._gsap},Qd=function(t,e,i){return(i=t[e])&&ti(i)?t[e]():Dc(i)&&t.getAttribute&&t.getAttribute(e)||i},qi=function(t,e){return(t=t.split(",")).forEach(e)||t},ei=function(t){return Math.round(t*1e5)/1e5||0},qe=function(t){return Math.round(t*1e7)/1e7||0},Vr=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},Kv=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Ac=function(){var t=er.length,e=er.slice(0),i,n;for(Bd={},er.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},jd=function(t){return!!(t._initted||t._startAt||t.add)},og=function(t,e,i,n){er.length&&!Ti&&Ac(),t.render(e,i,n||!!(Ti&&e<0&&jd(t))),er.length&&!Ti&&Ac()},ag=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(qv).length<2?e:mi(t)?t.trim():t},lg=function(t){return t},_n=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Qv=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},To=function(t,e){for(var i in e)t[i]=e[i];return t},qm=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=hs(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},Rc=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},za=function(t){var e=t.parent||$e,i=t.keyframes?Qv(Ui(t.keyframes)):_n;if(an(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},jv=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},cg=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},Oc=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},nr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Br=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},ty=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},kd=function(t,e,i,n){return t._startAt&&(Ti?t._startAt.revert(bc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},ey=function s(t){return!t||t._ts&&s(t.parent)},$m=function(t){return t._repeat?Eo(t._tTime,t=t.duration()+t._rDelay)*t:0},Eo=function(t,e){var i=Math.floor(t=qe(t/e));return t&&i===t?i-1:i},Cc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Fc=function(t){return t._end=qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||De)||0))},Uc=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=qe(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Fc(t),i._dirty||Br(i,t)),t},hg=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=Cc(t.rawTime(),e),(!e._dur||Za(0,e.totalDuration(),i)-e._tTime>De)&&e.render(i,!0)),Br(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-De}},cs=function(t,e,i,n){return e.parent&&nr(e),e._start=qe((Rs(i)?i:!i&&Pc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==$e?Ln(t,i,e):t._time)+e._delay),e._end=qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),cg(t,e,"_first","_last",t._sort?"_start":0),Pc(e)||(t._recent=e),n||hg(t,e),t._ts<0&&Uc(t,t._tTime),t},ug=function(t,e){return(gn.ScrollTrigger||Nc("scrollTrigger",e))&&gn.ScrollTrigger.create(e,t)},dg=function(t,e,i,n,r){if(rf(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Ti&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&rg!==on.frame)return er.push(t),t._lazy=[r,n],1},iy=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Pc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},ny=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&iy(t)&&!(!t._initted&&Pc(t))||(t._ts<0||t._dp._ts<0)&&!Pc(t))?0:1,a=t._rDelay,l=0,h,u,f;if(a&&t._repeat&&(l=Za(0,t._tDur,e),u=Eo(l,a),t._yoyo&&u&1&&(o=1-o),u!==Eo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Ti||n||t._zTime===De||!e&&t._zTime){if(!t._initted&&dg(t,e,n,i,l))return;for(f=t._zTime,t._zTime=e||(i?De:0),i||(i=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,h=t._pt;h;)h.r(o,h.d),h=h._next;e<0&&kd(t,e,i,!0),t._onUpdate&&!i&&mn(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&mn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&nr(t,1),!i&&!Ti&&(mn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},sy=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},Ao=function(t,e,i,n){var r=t._repeat,o=qe(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:qe(o*(r+1)+t._rDelay*r):o,a>0&&!n&&Uc(t,t._tTime=t._tDur*a),t.parent&&Fc(t),i||Br(t.parent,t),t},Zm=function(t){return t instanceof Fi?Br(t):Ao(t,t._dur)},ry={_start:0,endTime:Xa,totalDuration:Xa},Ln=function s(t,e,i){var n=t.labels,r=t._recent||ry,o=t.duration()>=Dn?r.endTime(!1):t._dur,a,l,h;return mi(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),h=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(h?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),h&&i&&(l=l/100*(Ui(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},Ha=function(t,e,i){var n=Rs(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=an(l.vars.inherit)&&l.parent;o.immediateRender=an(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new ni(e[0],o,e[r+1])},sr=function(t,e){return t||t===0?e(t):e},Za=function(t,e,i){return i<t?t:i>e?e:i},Ei=function(t,e){return!mi(t)||!(e=$v.exec(t))?"":e[1]},oy=function(t,e,i){return sr(i,function(n){return Za(t,e,n)})},zd=[].slice,fg=function(t,e){return t&&hs(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&hs(t[0]))&&!t.nodeType&&t!==ls},ay=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return mi(n)&&!e||fg(n,1)?(r=i).push.apply(r,Nn(n)):i.push(n)})||i},Nn=function(t,e,i){return Ye&&!e&&Ye.selector?Ye.selector(t):mi(t)&&!i&&(Ud||!Ro())?zd.call((e||$d).querySelectorAll(t),0):Ui(t)?ay(t,i):fg(t)?zd.call(t,0):t?[t]:[]},Hd=function(t){return t=Nn(t)[0]||Wa("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Nn(e,i.querySelectorAll?i:i===t?Wa("Invalid scope")||$d.createElement("div"):t)}},pg=function(t){return t.sort(function(){return .5-Math.random()})},mg=function(t){if(ti(t))return t;var e=hs(t)?t:{each:t},i=kr(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,h=e.axis,u=n,f=n;return mi(n)?u=f={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(u=n[0],f=n[1]),function(d,c,p){var x=(p||e).length,m=o[x],g,v,w,y,b,S,_,M,R;if(!m){if(R=e.grid==="auto"?0:(e.grid||[1,Dn])[1],!R){for(_=-Dn;_<(_=p[R++].getBoundingClientRect().left)&&R<x;);R<x&&R--}for(m=o[x]=[],g=l?Math.min(R,x)*u-.5:n%R,v=R===Dn?0:l?x*f/R-.5:n/R|0,_=0,M=Dn,S=0;S<x;S++)w=S%R-g,y=v-(S/R|0),m[S]=b=h?Math.abs(h==="y"?y:w):tg(w*w+y*y),b>_&&(_=b),b<M&&(M=b);n==="random"&&pg(m),m.max=_-M,m.min=M,m.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(R>x?x-1:h?h==="y"?x/R:R:Math.max(R,x/R))||0)*(n==="edges"?-1:1),m.b=x<0?r-x:r,m.u=Ei(e.amount||e.each)||0,i=i&&x<0?yy(i):i}return x=(m[d]-m.min)/m.max||0,qe(m.b+(i?i(x):x)*m.v)+m.u}},Vd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=qe(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(Rs(i)?0:Ei(i))}},gg=function(t,e){var i=Ui(t),n,r;return!i&&hs(t)&&(n=i=t.radius||Dn,t.values?(t=Nn(t.values),(r=!Rs(t[0]))&&(n*=n)):t=Vd(t.increment)),sr(e,i?ti(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),h=Dn,u=0,f=t.length,d,c;f--;)r?(d=t[f].x-a,c=t[f].y-l,d=d*d+c*c):d=Math.abs(t[f]-a),d<h&&(h=d,u=f);return u=!n||h<=n?t[u]:o,r||u===o||Rs(o)?u:u+Ei(o)}:Vd(t))},_g=function(t,e,i,n){return sr(Ui(t)?!e:i===!0?!!(i=0):!n,function(){return Ui(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},ly=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},cy=function(t,e){return function(i){return t(parseFloat(i))+(e||Ei(i))}},hy=function(t,e,i){return vg(t,e,0,1,i)},xg=function(t,e,i){return sr(i,function(n){return t[~~e(n)]})},uy=function s(t,e,i){var n=e-t;return Ui(t)?xg(t,s(0,t.length),e):sr(i,function(r){return(n+(r-t)%n)%n+t})},dy=function s(t,e,i){var n=e-t,r=n*2;return Ui(t)?xg(t,s(0,t.length-1),e):sr(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},Co=function(t){return t.replace(Xv,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(Yv);return _g(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},vg=function(t,e,i,n,r){var o=e-t,a=n-i;return sr(r,function(l){return i+((l-t)/o*a||0)})},fy=function s(t,e,i,n){var r=isNaN(t+e)?0:function(c){return(1-c)*t+c*e};if(!r){var o=mi(t),a={},l,h,u,f,d;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(Ui(t)&&!Ui(e)){for(u=[],f=t.length,d=f-2,h=1;h<f;h++)u.push(s(t[h-1],t[h]));f--,r=function(p){p*=f;var x=Math.min(d,~~p);return u[x](p-x)},i=e}else n||(t=To(Ui(t)?[]:{},t));if(!u){for(l in e)nf.call(a,t,l,"get",e[l]);r=function(p){return lf(p,a)||(o?t.p:t)}}}return sr(i,r)},Jm=function(t,e,i){var n=t.labels,r=Dn,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},mn=function(t,e,i){var n=t.vars,r=n[e],o=Ye,a=t._ctx,l,h,u;if(r)return l=n[e+"Params"],h=n.callbackScope||t,i&&er.length&&Ac(),a&&(Ye=a),u=l?r.apply(h,l):r.call(h),Ye=o,u},Ba=function(t){return nr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ti),t.progress()<1&&mn(t,"onInterrupt"),t},yg=[],Mg=function(t){if(t)if(t=!t.name&&t.default||t,Xd()||t.headless){var e=t.name,i=ti(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:Xa,render:lf,add:nf,kill:Py,modifier:Cy,rawVars:0},o={targetTest:0,get:0,getSetter:Bc,aliases:{},register:0};if(Ro(),t!==n){if(rn[e])return;_n(n,_n(Rc(t,r),o)),To(n.prototype,To(r,Rc(t,o))),rn[n.prop=e]=n,t.targetTest&&(wc.push(n),Zd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}sg(e,n),t.register&&t.register(Bi,n,$i)}else yg.push(t)},Ue=255,ka={aqua:[0,Ue,Ue],lime:[0,Ue,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ue],navy:[0,0,128],white:[Ue,Ue,Ue],olive:[128,128,0],yellow:[Ue,Ue,0],orange:[Ue,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ue,0,0],pink:[Ue,192,203],cyan:[0,Ue,Ue],transparent:[Ue,Ue,Ue,0]},Id=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*Ue+.5|0},Sg=function(t,e,i){var n=t?Rs(t)?[t>>16,t>>8&Ue,t&Ue]:0:ka.black,r,o,a,l,h,u,f,d,c,p;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ka[t])n=ka[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&Ue,n&Ue,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&Ue,t&Ue]}else if(t.substr(0,3)==="hsl"){if(n=p=t.match(Xm),!e)l=+n[0]%360/360,h=+n[1]/100,u=+n[2]/100,o=u<=.5?u*(h+1):u+h-u*h,r=u*2-o,n.length>3&&(n[3]*=1),n[0]=Id(l+1/3,r,o),n[1]=Id(l,r,o),n[2]=Id(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(Yd),i&&n.length<4&&(n[3]=1),n}else n=t.match(Xm)||ka.transparent;n=n.map(Number)}return e&&!p&&(r=n[0]/Ue,o=n[1]/Ue,a=n[2]/Ue,f=Math.max(r,o,a),d=Math.min(r,o,a),u=(f+d)/2,f===d?l=h=0:(c=f-d,h=u>.5?c/(2-f-d):c/(f+d),l=f===r?(o-a)/c+(o<a?6:0):f===o?(a-r)/c+2:(r-o)/c+4,l*=60),n[0]=~~(l+.5),n[1]=~~(h*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},bg=function(t){var e=[],i=[],n=-1;return t.split(As).forEach(function(r){var o=r.match(Hr)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},Km=function(t,e,i){var n="",r=(t+n).match(As),o=e?"hsla(":"rgba(",a=0,l,h,u,f;if(!r)return t;if(r=r.map(function(d){return(d=Sg(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=bg(t),l=i.c,l.join(n)!==u.c.join(n)))for(h=t.replace(As,"1").split(Hr),f=h.length-1;a<f;a++)n+=h[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:i).shift());if(!h)for(h=t.split(As),f=h.length-1;a<f;a++)n+=h[a]+r[a];return n+h[f]},As=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ka)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),py=/hsl[a]?\(/,tf=function(t){var e=t.join(" "),i;if(As.lastIndex=0,As.test(e))return i=py.test(e),t[1]=Km(t[1],i),t[0]=Km(t[0],i,bg(t[1])),!0},on=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,h,u,f,d,c,p=function x(m){var g=s()-n,v=m===!0,w,y,b,S;if((g>t||g<0)&&(i+=g-e),n+=g,b=n-i,w=b-o,(w>0||v)&&(S=++f.frame,d=b-f.time*1e3,f.time=b=b/1e3,o+=w+(w>=r?0:r-w),y=1),v||(l=h(x)),y)for(c=0;c<a.length;c++)a[c](b,d,S,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){ig&&(!Ud&&Xd()&&(ls=Ud=window,$d=ls.document||{},gn.gsap=Bi,(ls.gsapVersions||(ls.gsapVersions=[])).push(Bi.version),ng(Ec||ls.GreenSockGlobals||!ls.gsap&&ls||{}),yg.forEach(Mg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),h=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Ya=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ya=0,h=Xa},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=f.time*1e3+r},add:function(m,g,v){var w=g?function(y,b,S,_){m(y,b,S,_),f.remove(w)}:m;return f.remove(m),a[v?"unshift":"push"](w),Ro(),w},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&c>=g&&c--},_listeners:a},f})(),Ro=function(){return!Ya&&on.wake()},Me={},my=/^[\d.\-M][\d.\-,\s]/,gy=/["']/g,_y=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,h;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,h=l.substr(0,a),e[n]=isNaN(h)?h.replace(gy,"").trim():+h,n=l.substr(a+1).trim();return e},xy=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},vy=function(t){var e=(t+"").split("("),i=Me[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[_y(e[1])]:xy(t).split(",").map(ag)):Me._CE&&my.test(t)?Me._CE("",t):i},yy=function(t){return function(e){return 1-t(1-e)}},kr=function(t,e){return t&&(ti(t)?t:Me[t]||vy(t))||e},Gr=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return qi(t,function(a){Me[a]=gn[a]=r,Me[o=a.toLowerCase()]=i;for(var l in r)Me[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Me[a+"."+l]=r[l]}),r},wg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Ld=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/Fd*(Math.asin(1/n)||0),a=function(u){return u===1?1:n*Math.pow(2,-10*u)*Wv((u-o)*r)+1},l=t==="out"?a:t==="in"?function(h){return 1-a(1-h)}:wg(a);return r=Fd/r,l.config=function(h,u){return s(t,h,u)},l},Dd=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:wg(i);return n.config=function(r){return s(t,r)},n};qi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Gr(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});Me.Linear.easeNone=Me.none=Me.Linear.easeIn;Gr("Elastic",Ld("in"),Ld("out"),Ld());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Gr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Gr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Gr("Circ",function(s){return-(tg(1-s*s)-1)});Gr("Sine",function(s){return s===1?1:-Gv(s*Hv)+1});Gr("Back",Dd("in"),Dd("out"),Dd());Me.SteppedEase=Me.steps=gn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-De;return function(a){return((n*Za(0,o,a)|0)+r)*i}}};Ga.ease=Me["quad.out"];qi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Jd+=s+","+s+"Params,"});ef=function(t,e){this.id=Vv++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Qd,this.set=e?e.getSetter:Bc},qa=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ao(this,+e.duration,1,1),this.data=e.data,Ye&&(this._ctx=Ye,Ye.data.push(this)),Ya||on.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Ao(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(Ro(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Uc(this,i),!r._dp||r.parent||hg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&cs(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===De||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),og(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+$m(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+$m(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Eo(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-De?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Cc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-De?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Za(-Math.abs(this._delay),a,r),n!==!1),Fc(this),ty(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ro(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==De,o;if(r)for(this._tTime-=De,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+De){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=qe(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&cs(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(an(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Cc(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=Jv);var n=Ti;return Ti=i,jd(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ti=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Zm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Zm(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Ln(this,i),an(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,an(n)),this._dur||(this._zTime=-De),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-De:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-De,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-De)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=ti(i)?i:lg,l=function(){var u=n.then;n.then=null,r&&r(),ti(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=u),o(a),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Ba(this)},s})();_n(qa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-De,_prom:0,_ps:!1,_rts:1});Fi=(function(s){jm(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=an(i.sortChildren),$e&&cs(i.parent||$e,Es(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&ug(Es(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return Ha(0,arguments,this),this},e.from=function(n,r,o){return Ha(1,arguments,this),this},e.fromTo=function(n,r,o,a){return Ha(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,za(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new ni(n,r,Ln(this,o),1),this},e.call=function(n,r,o){return cs(this,ni.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,h,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=h,o.onCompleteParams=u,o.parent=this,new ni(n,o,Ln(this,l)),this},e.staggerFrom=function(n,r,o,a,l,h,u){return o.runBackwards=1,za(o).immediateRender=an(o.immediateRender),this.staggerTo(n,r,o,a,l,h,u)},e.staggerFromTo=function(n,r,o,a,l,h,u,f){return a.startAt=o,za(a).immediateRender=an(a.immediateRender),this.staggerTo(n,r,a,l,h,u,f)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,h=this._dur,u=n<=0?0:qe(n),f=this._zTime<0!=n<0&&(this._initted||!h),d,c,p,x,m,g,v,w,y,b,S,_;if(this!==$e&&u>l&&n>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&h&&(u+=this._time-a,n+=this._time-a),d=u,y=this._start,w=this._ts,g=!w,f&&(h||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(S=this._yoyo,m=h+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,o);if(d=qe(u%m),u===l?(x=this._repeat,d=h):(b=qe(u/m),x=~~b,x&&x===b&&(d=h,x--),d>h&&(d=h)),b=Eo(this._tTime,m),!a&&this._tTime&&b!==x&&this._tTime-b*m-this._dur<=0&&(b=x),S&&x&1&&(d=h-d,_=1),x!==b&&!this._lock){var M=S&&b&1,R=M===(S&&x&1);if(x<b&&(M=!M),a=M?0:u%h?h:u,this._lock=1,this.render(a||(_?0:qe(x*m)),r,!h)._lock=0,this._tTime=u,!r&&this.parent&&mn(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,b=x),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,l=this._tDur,R&&(this._lock=2,a=M?h:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=sy(this,qe(a),qe(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&u&&h&&!r&&!b&&(mn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&n>=0)for(c=this._first;c;){if(p=c._next,(c._act||d>=c._start)&&c._ts&&v!==c){if(c.parent!==this)return this.render(n,r,o);if(c.render(c._ts>0?(d-c._start)*c._ts:(c._dirty?c.totalDuration():c._tDur)+(d-c._start)*c._ts,r,o),d!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-De);break}}c=p}else{c=this._last;for(var A=n<0?n:d;c;){if(p=c._prev,(c._act||A<=c._end)&&c._ts&&v!==c){if(c.parent!==this)return this.render(n,r,o);if(c.render(c._ts>0?(A-c._start)*c._ts:(c._dirty?c.totalDuration():c._tDur)+(A-c._start)*c._ts,r,o||Ti&&jd(c)),d!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=A?-De:De);break}}c=p}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-De)._zTime=d>=a?1:-1,this._ts))return this._start=y,Fc(this),this.render(n,r,o);this._onUpdate&&!r&&mn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((n||!h)&&(u===l&&this._ts>0||!u&&this._ts<0)&&nr(this,1),!r&&!(n<0&&!a)&&(u||a||!l)&&(mn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(Rs(r)||(r=Ln(this,r,n)),!(n instanceof qa)){if(Ui(n))return n.forEach(function(a){return o.add(a,r)}),this;if(mi(n))return this.addLabel(n,r);if(ti(n))n=ni.delayedCall(0,n);else return this}return this!==n?cs(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Dn);for(var l=[],h=this._first;h;)h._start>=a&&(h instanceof ni?r&&l.push(h):(o&&l.push(h),n&&l.push.apply(l,h.getChildren(!0,r,o)))),h=h._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return mi(n)?this.removeLabel(n):ti(n)?this.killTweensOf(n):(n.parent===this&&Oc(this,n),n===this._recent&&(this._recent=this._last),Br(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qe(on.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Ln(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=ni.delayedCall(0,r||Xa,o);return a.data="isPause",this._hasPause=1,cs(this,a,Ln(this,n))},e.removePause=function(n){var r=this._first;for(n=Ln(this,n);r;)r._start===n&&r.data==="isPause"&&nr(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)tr!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=Nn(n),l=this._first,h=Rs(r),u;l;)l instanceof ni?Kv(l._targets,a)&&(h?(!tr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=Ln(o,n),l=r,h=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,c,p=ni.to(o,_n({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(h&&"time"in h?h.time:o._time))/o.timeScale())||De,onStart:function(){if(o.pause(),!c){var m=r.duration||Math.abs((a-(h&&"time"in h?h.time:o._time))/o.timeScale());p._dur!==m&&Ao(p,m,0,1).render(p._time,!0,!0),c=1}u&&u.apply(p,f||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,_n({startAt:{time:Ln(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Jm(this,Ln(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Jm(this,Ln(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+De)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,h;for(n=qe(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(h in l)l[h]>=o&&(l[h]+=n);return Br(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),Br(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=Dn,h,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(f=o.parent;a;)h=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=qe(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=h;Ao(o,o===$e&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if($e._ts&&(og($e,Cc(n,$e)),rg=on.frame),on.frame>=Ym){Ym+=ln.autoSleep||120;var r=$e._first;if((!r||!r._ts)&&ln.autoSleep&&on._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||on.sleep()}}},t})(qa);_n(Fi.prototype,{_lock:0,_hasPause:0,_forcing:0});My=function(t,e,i,n,r,o,a){var l=new $i(this._pt,t,e,0,1,af,null,r),h=0,u=0,f,d,c,p,x,m,g,v;for(l.b=i,l.e=n,i+="",n+="",(g=~n.indexOf("random("))&&(n=Co(n)),o&&(v=[i,n],o(v,t,e),i=v[0],n=v[1]),d=i.match(Cd)||[];f=Cd.exec(n);)p=f[0],x=n.substring(h,f.index),c?c=(c+1)%5:x.substr(-5)==="rgba("&&(c=1),p!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:m,c:p.charAt(1)==="="?Vr(m,p)-m:parseFloat(p)-m,m:c&&c<4?Math.round:0},h=Cd.lastIndex);return l.c=h<n.length?n.substring(h,n.length):"",l.fp=a,(qd.test(n)||g)&&(l.e=0),this._pt=l,l},nf=function(t,e,i,n,r,o,a,l,h,u){ti(n)&&(n=n(r||0,t,o));var f=t[e],d=i!=="get"?i:ti(f)?h?t[e.indexOf("set")||!ti(t["get"+e.substr(3)])?e:"get"+e.substr(3)](h):t[e]():f,c=ti(f)?h?Ey:Eg:of,p;if(mi(n)&&(~n.indexOf("random(")&&(n=Co(n)),n.charAt(1)==="="&&(p=Vr(d,n)+(Ei(d)||0),(p||p===0)&&(n=p))),!u||d!==n||Gd)return!isNaN(d*n)&&n!==""?(p=new $i(this._pt,t,e,+d||0,n-(d||0),typeof f=="boolean"?Ry:Ag,0,c),h&&(p.fp=h),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&Nc(e,n),My.call(this,t,e,d,n,c,l||ln.stringFilter,h))},Sy=function(t,e,i,n,r){if(ti(t)&&(t=Va(t,r,e,i,n)),!hs(t)||t.style&&t.nodeType||Ui(t)||eg(t))return mi(t)?Va(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=Va(t[a],r,e,i,n);return o},sf=function(t,e,i,n,r,o){var a,l,h,u;if(rn[t]&&(a=new rn[t]).init(r,a.rawVars?e[t]:Sy(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new $i(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==wo))for(h=i._ptLookup[i._targets.indexOf(r)],u=a._props.length;u--;)h[a._props[u]]=l;return a},rf=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,h=n.onUpdate,u=n.runBackwards,f=n.yoyoEase,d=n.keyframes,c=n.autoRevert,p=t._dur,x=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,w=t._overwrite==="auto"&&!Wd,y=t.timeline,b=n.easeReverse||f,S,_,M,R,A,N,O,L,D,k,z,U,G;if(y&&(!d||!r)&&(r="none"),t._ease=kr(r,Ga.ease),t._rEase=b&&(kr(b)||t._ease),t._from=!y&&!!n.runBackwards,t._from&&(t.ratio=1),!y||d&&!n.stagger){if(L=m[0]?ir(m[0]).harness:0,U=L&&n[L.prop],S=Rc(n,Zd),x&&(x._zTime<0&&x.progress(1),e<0&&u&&a&&!c?x.render(-1,!0):x.revert(u&&p?bc:Zv),x._lazy=0),o){if(nr(t._startAt=ni.set(m,_n({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&an(l),startAt:null,delay:0,onUpdate:h&&function(){return mn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ti||!a&&!c)&&t._startAt.revert(bc),a&&p&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(u&&p&&!x){if(e&&(a=!1),M=_n({overwrite:!1,data:"isFromStart",lazy:a&&!x&&an(l),immediateRender:a,stagger:0,parent:g},S),U&&(M[L.prop]=U),nr(t._startAt=ni.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ti?t._startAt.revert(bc):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,De,De);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&an(l)||l&&!p,_=0;_<m.length;_++){if(A=m[_],O=A._gsap||Kd(m)[_]._gsap,t._ptLookup[_]=k={},Bd[O.id]&&er.length&&Ac(),z=v===m?_:v.indexOf(A),L&&(D=new L).init(A,U||S,t,z,v)!==!1&&(t._pt=R=new $i(t._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(Y){k[Y]=R}),D.priority&&(N=1)),!L||U)for(M in S)rn[M]&&(D=sf(M,S,t,z,A,v))?D.priority&&(N=1):k[M]=R=nf.call(t,A,M,"get",S[M],z,v,0,n.stringFilter);t._op&&t._op[_]&&t.kill(A,t._op[_]),w&&t._pt&&(tr=t,$e.killTweensOf(A,k,t.globalTime(e)),G=!t.parent,tr=0),t._pt&&l&&(Bd[O.id]=1)}N&&cf(t),t._onInit&&t._onInit(t)}t._onUpdate=h,t._initted=(!t._op||t._pt)&&!G,d&&e<=0&&y.render(Dn,!0,!0)},by=function(t,e,i,n,r,o,a,l){var h=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,d,c;if(!h)for(h=t._ptCache[e]=[],d=t._ptLookup,c=t._targets.length;c--;){if(u=d[c][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Gd=1,t.vars[e]="+=0",rf(t,a),Gd=0,l?Wa(e+" not eligible for reset. Try splitting into individual properties"):1;h.push(u)}for(c=h.length;c--;)f=h[c],u=f._pt||f,u.s=(n||n===0)&&!r?n:u.s+(n||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=ei(i)+Ei(f.e)),f.b&&(f.b=u.s+Ei(f.b))},wy=function(t,e){var i=t[0]?ir(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=To({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Ty=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(Ui(e))a=i[t]||(i[t]=[]),e.forEach(function(l,h){return a.push({t:h/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Va=function(t,e,i,n,r){return ti(t)?t.call(e,i,n,r):mi(t)&&~t.indexOf("random(")?Co(t):t},Ic=Jd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Tg={};qi(Ic+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Tg[s]=1});Ic=Ic.split(",");ni=(function(s){jm(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:za(n))||this;var l=a.vars,h=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,c=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,g=n.parent||$e,v=(Ui(i)||eg(i)?Rs(i[0]):"length"in n)?[i]:Nn(i),w,y,b,S,_,M,R,A;if(a._targets=v.length?Kd(v):Wa("GSAP target "+i+" not found. https://gsap.com",!ln.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=c,p||d||Sc(h)||Sc(u)){n=a.vars;var N=n.easeReverse||n.yoyoEase;if(w=a.timeline=new Fi({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),w.kill(),w.parent=w._dp=Es(a),w._start=0,d||Sc(h)||Sc(u)){if(S=v.length,R=d&&mg(d),hs(d))for(_ in d)~Ic.indexOf(_)&&(A||(A={}),A[_]=d[_]);for(y=0;y<S;y++)b=Rc(n,Tg),b.stagger=0,N&&(b.easeReverse=N),A&&To(b,A),M=v[y],b.duration=+Va(h,Es(a),y,M,v),b.delay=(+Va(u,Es(a),y,M,v)||0)-a._delay,!d&&S===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),w.to(M,b,R?R(y,M,v):0),w._ease=Me.none;w.duration()?h=u=0:a.timeline=0}else if(p){za(_n(w.vars.defaults,{ease:"none"})),w._ease=kr(p.ease||n.ease||"none");var O=0,L,D,k;if(Ui(p))p.forEach(function(z){return w.to(v,z,">")}),w.duration();else{b={};for(_ in p)_==="ease"||_==="easeEach"||Ty(_,p[_],b,p.easeEach);for(_ in b)for(L=b[_].sort(function(z,U){return z.t-U.t}),O=0,y=0;y<L.length;y++)D=L[y],k={ease:D.e,duration:(D.t-(y?L[y-1].t:0))/100*h},k[_]=D.v,w.to(v,k,O),O+=k.duration;w.duration()<h&&w.to({},{duration:h-w.duration()})}}h||a.duration(h=w.duration())}else a.timeline=0;return c===!0&&!Wd&&(tr=Es(a),$e.killTweensOf(v),tr=0),cs(g,Es(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(f||!h&&!p&&a._start===qe(g._time)&&an(f)&&ey(Es(a))&&g.data!=="nested")&&(a._tTime=-De,a.render(Math.max(0,-u)||0)),m&&ug(Es(a),m),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,h=this._dur,u=n<0,f=n>l-De&&!u?l:n<De?0:n,d,c,p,x,m,g,v,w;if(!h)ny(this,n,r,o);else if(f!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,w=this.timeline,this._repeat){if(x=h+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+n,r,o);if(d=qe(f%x),f===l?(p=this._repeat,d=h):(m=qe(f/x),p=~~m,p&&p===m?(d=h,p--):d>h&&(d=h)),g=this._yoyo&&p&1,g&&(d=h-d),m=Eo(this._tTime,x),d===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(qe(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(dg(this,u?n:d,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(h!==this._dur)return this.render(n,r,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var b=y?a:h-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/h);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!m&&(mn(this,"onStart"),this._tTime!==f))return this;for(c=this._pt;c;)c.r(v,c.d),c=c._next;w&&w.render(n<0?n:w._dur*w._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(u&&kd(this,n,r,o),mn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&mn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&kd(this,n,!0,!0),(n||!h)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&nr(this,1),!r&&!(u&&!a)&&(f||a||g)&&(mn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){Ya||on.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||rf(this,h),u=this._ease(h/this._dur),by(this,n,r,o,a,u,h,l)?this.resetTo(n,r,o,a,1):(Uc(this,0),this.parent||cg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ba(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ti),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,tr&&tr.vars.overwrite!==!0)._first||Ba(this),this.parent&&o!==this.timeline.totalDuration()&&Ao(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Nn(n):a,h=this._ptLookup,u=this._pt,f,d,c,p,x,m,g;if((!r||r==="all")&&jv(a,l))return r==="all"&&(this._pt=0),Ba(this);for(f=this._op=this._op||[],r!=="all"&&(mi(r)&&(x={},qi(r,function(v){return x[v]=1}),r=x),r=wy(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=h[g],r==="all"?(f[g]=r,p=d,c={}):(c=f[g]=f[g]||{},p=r);for(x in p)m=d&&d[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&Oc(this,m,"_pt"),delete d[x]),c!=="all"&&(c[x]=1)}return this._initted&&!this._pt&&u&&Ba(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return Ha(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return Ha(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return $e.killTweensOf(n,r,o)},t})(qa);_n(ni.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qi("staggerTo,staggerFrom,staggerFromTo",function(s){ni[s]=function(){var t=new Fi,e=zd.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});of=function(t,e,i){return t[e]=i},Eg=function(t,e,i){return t[e](i)},Ey=function(t,e,i,n){return t[e](n.fp,i)},Ay=function(t,e,i){return t.setAttribute(e,i)},Bc=function(t,e){return ti(t[e])?Eg:Dc(t[e])&&t.setAttribute?Ay:of},Ag=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Ry=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},af=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},lf=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Cy=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},Py=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Oc(this,e,"_pt"):e.dep||(i=1),e=n;return!i},Iy=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},cf=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},$i=(function(){function s(e,i,n,r,o,a,l,h,u){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||Ag,this.d=l||this,this.set=h||of,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=Iy,this.m=i,this.mt=r,this.tween=n},s})();qi(Jd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Zd[s]=1});gn.TweenMax=gn.TweenLite=ni;gn.TimelineLite=gn.TimelineMax=Fi;$e=new Fi({sortChildren:!1,defaults:Ga,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ln.stringFilter=tf;zr=[],Tc={},Ly=[],Qm=0,Dy=0,Nd=function(t){return(Tc[t]||Ly).map(function(e){return e()})},$a=function(){var t=Date.now(),e=[];t-Qm>2&&(Nd("matchMediaInit"),zr.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,h;for(a in n)o=ls.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,h=1);h&&(i.revert(),l&&e.push(i))}),Nd("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Qm=t,Nd("matchMedia"))},Rg=(function(){function s(e,i){this.selector=i&&Hd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Dy++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){ti(i)&&(r=n,n=i,i=ti);var o=this,a=function(){var h=Ye,u=o.selector,f;return h&&h!==o&&h.data.push(o),r&&(o.selector=Hd(r)),Ye=o,f=n.apply(o,arguments),ti(f)&&o._r.push(f),Ye=h,o.selector=u,o.isReverted=!1,f};return o.last=a,i===ti?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Ye;Ye=null,i(this),Ye=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof ni&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,h;l--;)h=r.data[l],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=r.data.length;l--;)h=r.data[l],h instanceof Fi?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof ni)&&h.revert&&h.revert(i);r._r.forEach(function(u){return u(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=zr.length;o--;)zr[o].id===this.id&&zr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener($a):a.removeEventListener("change",$a)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),Ny=(function(){function s(e){this.contexts=[],this.scope=e,Ye&&Ye.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){hs(i)||(i={matches:i});var o=new Rg(0,r||this.scope),a=o.conditions={},l,h,u;Ye&&!o.selector&&(o.selector=Ye.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(h in i)h==="all"?u=1:(l=ls.matchMedia(i[h]),l&&(zr.indexOf(o)<0&&zr.push(o),(a[h]=l.matches)&&(u=1),l.addListener?l.addListener($a):l.addEventListener("change",$a),(o._mqs||(o._mqs=[])).push(l)));return u&&n(o,function(f){return o.add(null,f)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Lc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return Mg(n)})},timeline:function(t){return new Fi(t)},getTweensOf:function(t,e){return $e.getTweensOf(t,e)},getProperty:function(t,e,i,n){mi(t)&&(t=Nn(t)[0]);var r=ir(t||{}).get,o=i?lg:ag;return i==="native"&&(i=""),t&&(e?o((rn[e]&&rn[e].get||r)(t,e,i,n)):function(a,l,h){return o((rn[a]&&rn[a].get||r)(t,a,l,h))})},quickSetter:function(t,e,i){if(t=Nn(t),t.length>1){var n=t.map(function(u){return Bi.quickSetter(u,e,i)}),r=n.length;return function(u){for(var f=r;f--;)n[f](u)}}t=t[0]||{};var o=rn[e],a=ir(t),l=a.harness&&(a.harness.aliases||{})[e]||e,h=o?function(u){var f=new o;wo._pt=0,f.init(t,i?u+i:u,wo,0,[t]),f.render(1,f),wo._pt&&lf(1,wo)}:a.set(t,l);return o?h:function(u){return h(t,l,i?u+i:u,a,1)}},quickTo:function(t,e,i){var n,r=Bi.to(t,_n((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,h,u){return r.resetTo(e,l,h,u)};return o.tween=r,o},isTweening:function(t){return $e.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=kr(t.ease,Ga.ease)),qm(Ga,t||{})},config:function(t){return qm(ln,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!rn[a]&&!gn[a]&&Wa(e+" effect requires "+a+" plugin.")}),Pd[e]=function(a,l,h){return i(Nn(a),_n(l||{},r),h)},o&&(Fi.prototype[e]=function(a,l,h){return this.add(Pd[e](a,hs(l)?l:(h=l)&&{},this),h)})},registerEase:function(t,e){Me[t]=kr(e)},parseEase:function(t,e){return arguments.length?kr(t,e):Me},getById:function(t){return $e.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new Fi(t),n,r;for(i.smoothChildTiming=an(t.smoothChildTiming),$e.remove(i),i._dp=0,i._time=i._tTime=$e._time,n=$e._first;n;)r=n._next,(e||!(!n._dur&&n instanceof ni&&n.vars.onComplete===n._targets[0]))&&cs(i,n,n._start-n._delay),n=r;return cs($e,i,0),i},context:function(t,e){return t?new Rg(t,e):Ye},matchMedia:function(t){return new Ny(t)},matchMediaRefresh:function(){return zr.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||$a()},addEventListener:function(t,e){var i=Tc[t]||(Tc[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Tc[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:uy,wrapYoyo:dy,distribute:mg,random:_g,snap:gg,normalize:hy,getUnit:Ei,clamp:oy,splitColor:Sg,toArray:Nn,selector:Hd,mapRange:vg,pipe:ly,unitize:cy,interpolate:fy,shuffle:pg},install:ng,effects:Pd,ticker:on,updateRoot:Fi.updateRoot,plugins:rn,globalTimeline:$e,core:{PropTween:$i,globals:sg,Tween:ni,Timeline:Fi,Animation:qa,getCache:ir,_removeLinkedListItem:Oc,reverting:function(){return Ti},context:function(t){return t&&Ye&&(Ye.data.push(t),t._ctx=Ye),Ye},suppressOverwrites:function(t){return Wd=t}}};qi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Lc[s]=ni[s]});on.add(Fi.updateRoot);wo=Lc.to({},{duration:0});Oy=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},Fy=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=Oy(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},Od=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,h;if(mi(r)&&(l={},qi(r,function(u){return l[u]=1}),r=l),e){l={};for(h in r)l[h]=e(r[h]);r=l}Fy(a,r)}}}},Bi=Lc.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)Ti?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},Od("roundProps",Vd),Od("modifiers"),Od("snap",gg))||Lc;ni.version=Fi.version=Bi.version="3.15.1";ig=1;Xd()&&Ro();Uy=Me.Power0,By=Me.Power1,ky=Me.Power2,zy=Me.Power3,Hy=Me.Power4,Vy=Me.Linear,Gy=Me.Quad,Wy=Me.Cubic,Xy=Me.Quart,Yy=Me.Quint,qy=Me.Strong,$y=Me.Elastic,Zy=Me.Back,Jy=Me.SteppedEase,Ky=Me.Bounce,Qy=Me.Sine,jy=Me.Expo,tM=Me.Circ});var Cg,rr,Io,gf,qr,eM,Pg,_f,iM,Ps,Yr,Lo,Po,Ig,xf,nM,sM,us,df,rM,oM,aM,lM,kg,zg,cM,hM,uM,dM,fM,pM,Ze,cn,mM,Hg,gM,Vg,Gg,ff,xn,Lg,Do,pf,Dg,Ng,Wg,Xg,ar,or,Og,_M,lr,Cs,xM,Fg,vM,yM,kc,Ka,Yg,qg,Ug,vf,mf,Qa,zc,uf,MM,Wr,Ja,Xr,$g,SM,bM,Bg,wM,yf,Zg=pn(()=>{hf();iM=function(){return typeof window<"u"},Ps={},Yr=180/Math.PI,Lo=Math.PI/180,Po=Math.atan2,Ig=1e8,xf=/([A-Z])/g,nM=/(left|right|width|margin|padding|x)/i,sM=/[\s,\(]\S/,us={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},df=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},rM=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},oM=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},aM=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},lM=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},kg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},zg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},cM=function(t,e,i){return t.style[e]=i},hM=function(t,e,i){return t.style.setProperty(e,i)},uM=function(t,e,i){return t._gsap[e]=i},dM=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},fM=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},pM=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},Ze="transform",cn=Ze+"Origin",mM=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in Ps&&r){if(this.tfm=this.tfm||{},t!=="transform")t=us[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=Cs(n,a)}):this.tfm[t]=o.x?o[t]:Cs(n,t),t===cn&&(this.tfm.zOrigin=o.zOrigin);else return us.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(Ze)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(cn,e,"")),t=Ze}(r||e)&&this.props.push(t,e,r[t])},Hg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},gM=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(xf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=_f(),(!r||!r.isStart)&&!i[Ze]&&(Hg(i),n.zOrigin&&i[cn]&&(i[cn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Vg=function(t,e){var i={target:t,props:[],revert:gM,save:mM};return t._gsap||Bi.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},ff=function(t,e){var i=rr.createElementNS?rr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):rr.createElement(t);return i&&i.style?i:rr.createElement(t)},xn=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(xf,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,Do(e)||e,1)||""},Lg="O,Moz,ms,Ms,Webkit".split(","),Do=function(t,e,i){var n=e||qr,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Lg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Lg[o]:"")+t},pf=function(){iM()&&window.document&&(Cg=window,rr=Cg.document,Io=rr.documentElement,qr=ff("div")||{style:{}},eM=ff("div"),Ze=Do(Ze),cn=Ze+"Origin",qr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Gg=!!Do("perspective"),_f=Bi.core.reverting,gf=1)},Dg=function(t){var e=t.ownerSVGElement,i=ff("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Io.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Io.removeChild(i),r},Ng=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},Wg=function(t){var e,i;try{e=t.getBBox()}catch{e=Dg(t),i=1}return e&&(e.width||e.height)||i||(e=Dg(t)),e&&!e.width&&!e.x&&!e.y?{x:+Ng(t,["x","cx","x1"])||0,y:+Ng(t,["y","cy","y1"])||0,width:0,height:0}:e},Xg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Wg(t))},ar=function(t,e){if(e){var i=t.style,n;e in Ps&&e!==cn&&(e=Ze),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(xf,"-$1").toLowerCase())):i.removeAttribute(e)}},or=function(t,e,i,n,r,o){var a=new $i(t._pt,e,i,0,1,o?zg:kg);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},Og={deg:1,rad:1,turn:1},_M={grid:1,flex:1},lr=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=qr.style,l=nM.test(e),h=t.tagName.toLowerCase()==="svg",u=(h?"client":"offset")+(l?"Width":"Height"),f=100,d=n==="px",c=n==="%",p,x,m,g;if(n===o||!r||Og[n]||Og[o])return r;if(o!=="px"&&!d&&(r=s(t,e,i,"px")),g=t.getCTM&&Xg(t),(c||o==="%")&&(Ps[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[u],ei(c?r/p*f:r/100*p);if(a[l?"width":"height"]=f+(d?o:n),x=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!h?t:t.parentNode,g&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===rr||!x.appendChild)&&(x=rr.body),m=x._gsap,m&&c&&m.width&&l&&m.time===on.time&&!m.uncache)return ei(r/m.width*f);if(c&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+n,p=t[u],v?t.style[e]=v:ar(t,e)}else(c||o==="%")&&!_M[xn(x,"display")]&&(a.position=xn(t,"position")),x===t&&(a.position="static"),x.appendChild(qr),p=qr[u],x.removeChild(qr),a.position="absolute";return l&&c&&(m=ir(x),m.time=on.time,m.width=x[u]),ei(d?p*r/f:p&&r?f/p*r:0)},Cs=function(t,e,i,n){var r;return gf||pf(),e in us&&e!=="transform"&&(e=us[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ps[e]&&e!=="transform"?(r=Qa(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:zc(xn(t,cn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=kc[e]&&kc[e](t,e,i)||xn(t,e)||Qd(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?lr(t,e,r,i)+i:r},xM=function(t,e,i,n){if(!i||i==="none"){var r=Do(e,t,1),o=r&&xn(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=xn(t,"borderTopColor"))}var a=new $i(this._pt,t.style,e,0,1,af),l=0,h=0,u,f,d,c,p,x,m,g,v,w,y,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=xn(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(x=t.style[e],t.style[e]=n,n=xn(t,e)||n,x?t.style[e]=x:ar(t,e)),u=[i,n],tf(u),i=u[0],n=u[1],d=i.match(Hr)||[],b=n.match(Hr)||[],b.length){for(;f=Hr.exec(n);)m=f[0],v=n.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(x=d[h++]||"")&&(c=parseFloat(x)||0,y=x.substr((c+"").length),m.charAt(1)==="="&&(m=Vr(c,m)+y),g=parseFloat(m),w=m.substr((g+"").length),l=Hr.lastIndex-w.length,w||(w=w||ln.units[e]||y,l===n.length&&(n+=w,a.e+=w)),y!==w&&(c=lr(t,e,x,w)||0),a._pt={_next:a._pt,p:v||h===1?v:",",s:c,c:g-c,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?zg:kg;return qd.test(n)&&(a.e=0),this._pt=a,a},Fg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vM=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=Fg[i]||i,e[1]=Fg[n]||n,e.join(" ")},yM=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,h;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),h=r.length;--h>-1;)a=r[h],Ps[a]&&(l=1,a=a==="transformOrigin"?cn:Ze),ar(i,a);l&&(ar(i,Ze),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Qa(i,1),o.uncache=1,Hg(n)))}},kc={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new $i(t._pt,e,i,0,0,yM);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},Ka=[1,0,0,1,0,0],Yg={},qg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Ug=function(t){var e=xn(t,Ze);return qg(e)?Ka:e.substr(7).match(Yd).map(ei)},vf=function(t,e){var i=t._gsap||ir(t),n=t.style,r=Ug(t),o,a,l,h;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ka:r):(r===Ka&&!t.offsetParent&&t!==Io&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(h=1,a=t.nextElementSibling,Io.appendChild(t)),r=Ug(t),l?n.display=l:ar(t,"display"),h&&(a?o.insertBefore(t,a):o?o.appendChild(t):Io.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},mf=function(t,e,i,n,r,o){var a=t._gsap,l=r||vf(t,!0),h=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,c=l[0],p=l[1],x=l[2],m=l[3],g=l[4],v=l[5],w=e.split(" "),y=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,_,M,R;i?l!==Ka&&(_=c*m-p*x)&&(M=y*(m/_)+b*(-x/_)+(x*v-m*g)/_,R=y*(-p/_)+b*(c/_)-(c*v-p*g)/_,y=M,b=R):(S=Wg(t),y=S.x+(~w[0].indexOf("%")?y/100*S.width:y),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),n||n!==!1&&a.smooth?(g=y-h,v=b-u,a.xOffset=f+(g*c+v*x)-g,a.yOffset=d+(g*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[cn]="0px 0px",o&&(or(o,a,"xOrigin",h,y),or(o,a,"yOrigin",u,b),or(o,a,"xOffset",f,a.xOffset),or(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+b)},Qa=function(t,e){var i=t._gsap||new ef(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),h=xn(t,cn)||"0",u,f,d,c,p,x,m,g,v,w,y,b,S,_,M,R,A,N,O,L,D,k,z,U,G,Y,P,st,ht,Mt,Z,dt;return u=f=d=x=m=g=v=w=y=0,c=p=1,i.svg=!!(t.getCTM&&Xg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Ze]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ze]!=="none"?l[Ze]:"")),n.scale=n.rotate=n.translate="none"),_=vf(t,i.svg),i.svg&&(i.uncache?(G=t.getBBox(),h=i.xOrigin-G.x+"px "+(i.yOrigin-G.y)+"px",U=""):U=!e&&t.getAttribute("data-svg-origin"),mf(t,U||h,!!U||i.originIsAbsolute,i.smooth!==!1,_)),b=i.xOrigin||0,S=i.yOrigin||0,_!==Ka&&(N=_[0],O=_[1],L=_[2],D=_[3],u=k=_[4],f=z=_[5],_.length===6?(c=Math.sqrt(N*N+O*O),p=Math.sqrt(D*D+L*L),x=N||O?Po(O,N)*Yr:0,v=L||D?Po(L,D)*Yr+x:0,v&&(p*=Math.abs(Math.cos(v*Lo))),i.svg&&(u-=b-(b*N+S*L),f-=S-(b*O+S*D))):(dt=_[6],Mt=_[7],P=_[8],st=_[9],ht=_[10],Z=_[11],u=_[12],f=_[13],d=_[14],M=Po(dt,ht),m=M*Yr,M&&(R=Math.cos(-M),A=Math.sin(-M),U=k*R+P*A,G=z*R+st*A,Y=dt*R+ht*A,P=k*-A+P*R,st=z*-A+st*R,ht=dt*-A+ht*R,Z=Mt*-A+Z*R,k=U,z=G,dt=Y),M=Po(-L,ht),g=M*Yr,M&&(R=Math.cos(-M),A=Math.sin(-M),U=N*R-P*A,G=O*R-st*A,Y=L*R-ht*A,Z=D*A+Z*R,N=U,O=G,L=Y),M=Po(O,N),x=M*Yr,M&&(R=Math.cos(M),A=Math.sin(M),U=N*R+O*A,G=k*R+z*A,O=O*R-N*A,z=z*R-k*A,N=U,k=G),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,g=180-g),c=ei(Math.sqrt(N*N+O*O+L*L)),p=ei(Math.sqrt(z*z+dt*dt)),M=Po(k,z),v=Math.abs(M)>2e-4?M*Yr:0,y=Z?1/(Z<0?-Z:Z):0),i.svg&&(U=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!qg(xn(t,Ze)),U&&t.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(c*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||i.uncache,i.x=u-((i.xPercent=u&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=ei(c),i.scaleY=ei(p),i.rotation=ei(x)+a,i.rotationX=ei(m)+a,i.rotationY=ei(g)+a,i.skewX=v+a,i.skewY=w+a,i.transformPerspective=y+o,(i.zOrigin=parseFloat(h.split(" ")[2])||!e&&i.zOrigin||0)&&(n[cn]=zc(h)),i.xOffset=i.yOffset=0,i.force3D=ln.force3D,i.renderTransform=i.svg?SM:Gg?$g:MM,i.uncache=0,i},zc=function(t){return(t=t.split(" "))[0]+" "+t[1]},uf=function(t,e,i){var n=Ei(e);return ei(parseFloat(e)+parseFloat(lr(t,"x",i+"px",n)))+n},MM=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,$g(t,e)},Wr="0deg",Ja="0px",Xr=") ",$g=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,h=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,c=i.skewY,p=i.scaleX,x=i.scaleY,m=i.transformPerspective,g=i.force3D,v=i.target,w=i.zOrigin,y="",b=g==="auto"&&t&&t!==1||g===!0;if(w&&(f!==Wr||u!==Wr)){var S=parseFloat(u)*Lo,_=Math.sin(S),M=Math.cos(S),R;S=parseFloat(f)*Lo,R=Math.cos(S),o=uf(v,o,_*R*-w),a=uf(v,a,-Math.sin(S)*-w),l=uf(v,l,M*R*-w+w)}m!==Ja&&(y+="perspective("+m+Xr),(n||r)&&(y+="translate("+n+"%, "+r+"%) "),(b||o!==Ja||a!==Ja||l!==Ja)&&(y+=l!==Ja||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Xr),h!==Wr&&(y+="rotate("+h+Xr),u!==Wr&&(y+="rotateY("+u+Xr),f!==Wr&&(y+="rotateX("+f+Xr),(d!==Wr||c!==Wr)&&(y+="skew("+d+", "+c+Xr),(p!==1||x!==1)&&(y+="scale("+p+", "+x+Xr),v.style[Ze]=y||"translate(0, 0)"},SM=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,h=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,c=i.target,p=i.xOrigin,x=i.yOrigin,m=i.xOffset,g=i.yOffset,v=i.forceCSS,w=parseFloat(o),y=parseFloat(a),b,S,_,M,R;l=parseFloat(l),h=parseFloat(h),u=parseFloat(u),u&&(u=parseFloat(u),h+=u,l+=u),l||h?(l*=Lo,h*=Lo,b=Math.cos(l)*f,S=Math.sin(l)*f,_=Math.sin(l-h)*-d,M=Math.cos(l-h)*d,h&&(u*=Lo,R=Math.tan(h-u),R=Math.sqrt(1+R*R),_*=R,M*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),b*=R,S*=R)),b=ei(b),S=ei(S),_=ei(_),M=ei(M)):(b=f,M=d,S=_=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=lr(c,"x",o,"px"),y=lr(c,"y",a,"px")),(p||x||m||g)&&(w=ei(w+p-(p*b+x*_)+m),y=ei(y+x-(p*S+x*M)+g)),(n||r)&&(R=c.getBBox(),w=ei(w+n/100*R.width),y=ei(y+r/100*R.height)),R="matrix("+b+","+S+","+_+","+M+","+w+","+y+")",c.setAttribute("transform",R),v&&(c.style[Ze]=R)},bM=function(t,e,i,n,r){var o=360,a=mi(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Yr:1),h=l-n,u=n+h+"deg",f,d;return a&&(f=r.split("_")[1],f==="short"&&(h%=o,h!==h%(o/2)&&(h+=h<0?o:-o)),f==="cw"&&h<0?h=(h+o*Ig)%o-~~(h/o)*o:f==="ccw"&&h>0&&(h=(h-o*Ig)%o-~~(h/o)*o)),t._pt=d=new $i(t._pt,e,i,n,h,rM),d.e=u,d.u="deg",t._props.push(i),d},Bg=function(t,e){for(var i in e)t[i]=e[i];return t},wM=function(t,e,i){var n=Bg({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,h,u,f,d,c,p;n.svg?(h=i.getAttribute("transform"),i.setAttribute("transform",""),o[Ze]=e,a=Qa(i,1),ar(i,Ze),i.setAttribute("transform",h)):(h=getComputedStyle(i)[Ze],o[Ze]=e,a=Qa(i,1),o[Ze]=h);for(l in Ps)h=n[l],u=a[l],h!==u&&r.indexOf(l)<0&&(c=Ei(h),p=Ei(u),f=c!==p?lr(i,l,h,p):parseFloat(h),d=parseFloat(u),t._pt=new $i(t._pt,a,l,f,d-f,df),t._pt.u=p||0,t._props.push(l));Bg(a,n)};qi("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});kc[t>1?"border"+s:s]=function(a,l,h,u,f){var d,c;if(arguments.length<4)return d=o.map(function(p){return Cs(a,p,h)}),c=d.join(" "),c.split(d[0]).length===5?d[0]:c;d=(u+"").split(" "),c={},o.forEach(function(p,x){return c[p]=d[x]=d[x]||d[(x-1)/2|0]}),a.init(l,c,f)}});yf={name:"css",register:pf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,h,u,f,d,c,p,x,m,g,v,w,y,b,S,_,M,R;gf||pf(),this.styles=this.styles||Vg(t),M=this.styles.props,this.tween=i;for(x in e)if(x!=="autoRound"&&(u=e[x],!(rn[x]&&sf(x,e,i,n,t,r)))){if(c=typeof u,p=kc[x],c==="function"&&(u=u.call(i,n,t,r),c=typeof u),c==="string"&&~u.indexOf("random(")&&(u=Co(u)),p)p(this,t,x,u,i)&&(_=1);else if(x.substr(0,2)==="--")h=(getComputedStyle(t).getPropertyValue(x)+"").trim(),u+="",As.lastIndex=0,As.test(h)||(m=Ei(h),g=Ei(u),g?m!==g&&(h=lr(t,x,h,g)+g):m&&(u+=m)),this.add(a,"setProperty",h,u,n,r,0,0,x),o.push(x),M.push(x,0,a[x]);else if(c!=="undefined"){if(l&&x in l?(h=typeof l[x]=="function"?l[x].call(i,n,t,r):l[x],mi(h)&&~h.indexOf("random(")&&(h=Co(h)),Ei(h+"")||h==="auto"||(h+=ln.units[x]||Ei(Cs(t,x))||""),(h+"").charAt(1)==="="&&(h=Cs(t,x))):h=Cs(t,x),d=parseFloat(h),v=c==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in us&&(x==="autoAlpha"&&(d===1&&Cs(t,"visibility")==="hidden"&&f&&(d=0),M.push("visibility",0,a.visibility),or(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=us[x],~x.indexOf(",")&&(x=x.split(",")[0]))),w=x in Ps,w){if(this.styles.save(x),R=u,c==="string"&&u.substring(0,6)==="var(--"){if(u=xn(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=u,u=xn(t,"perspective"),A?t.style.perspective=A:ar(t,"perspective")}f=parseFloat(u)}if(y||(b=t._gsap,b.renderTransform&&!e.parseTransform||Qa(t,e.parseTransform),S=e.smoothOrigin!==!1&&b.smooth,y=this._pt=new $i(this._pt,a,Ze,0,1,b.renderTransform,b,0,-1),y.dep=1),x==="scale")this._pt=new $i(this._pt,b,"scaleY",b.scaleY,(v?Vr(b.scaleY,v+f):f)-b.scaleY||0,df),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(cn,0,a[cn]),u=vM(u),b.svg?mf(t,u,0,S,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==b.zOrigin&&or(this,b,"zOrigin",b.zOrigin,g),or(this,a,x,zc(h),zc(u)));continue}else if(x==="svgOrigin"){mf(t,u,1,S,0,this);continue}else if(x in Yg){bM(this,b,x,d,v?Vr(d,v+u):u);continue}else if(x==="smoothOrigin"){or(this,b,"smooth",b.smooth,u);continue}else if(x==="force3D"){b[x]=u;continue}else if(x==="transform"){wM(this,u,t);continue}}else x in a||(x=Do(x)||x);if(w||(f||f===0)&&(d||d===0)&&!sM.test(u)&&x in a)m=(h+"").substr((d+"").length),f||(f=0),g=Ei(u)||(x in ln.units?ln.units[x]:m),m!==g&&(d=lr(t,x,h,g)),this._pt=new $i(this._pt,w?b:a,x,d,(v?Vr(d,v+f):f)-d,!w&&(g==="px"||x==="zIndex")&&e.autoRound!==!1?lM:df),this._pt.u=g||0,w&&R!==u?(this._pt.b=h,this._pt.e=R,this._pt.r=aM):m!==g&&g!=="%"&&(this._pt.b=h,this._pt.r=oM);else if(x in a)xM.call(this,t,x,h,v?v+u:u);else if(x in t)this.add(t,x,h||t[x],v?v+u:u,n,r);else if(x!=="parseTransform"){Nc(x,u);continue}w||(x in a?M.push(x,0,a[x]):typeof t[x]=="function"?M.push(x,2,t[x]()):M.push(x,1,h||t[x])),o.push(x)}}_&&cf(this)},render:function(t,e){if(e.tween._time||!_f())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:Cs,aliases:us,getSetter:function(t,e,i){var n=us[e];return n&&n.indexOf(",")<0&&(e=n),e in Ps&&e!==cn&&(t._gsap.x||Cs(t,"x"))?i&&Pg===i?e==="scale"?dM:uM:(Pg=i||{})&&(e==="scale"?fM:pM):t.style&&!Dc(t.style[e])?cM:~e.indexOf("-")?hM:Bc(t,e)},core:{_removeProperty:ar,_getMatrix:vf}};Bi.utils.checkPrefix=Do;Bi.core.getStyleSaver=Vg;(function(s,t,e,i){var n=qi(s+","+t+","+e,function(r){Ps[r]=1});qi(t,function(r){ln.units[r]="deg",Yg[r]=1}),us[n[13]]=s+","+t,qi(i,function(r){var o=r.split(":");us[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ln.units[s]="px"});Bi.registerPlugin(yf)});var $t,UA,Hc=pn(()=>{hf();Zg();$t=Bi.registerPlugin(yf)||Bi,UA=$t.core.Tween});function Jg(s,t){for(var e=0;e<t.length;e++){var i=t[e];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(s,i.key,i)}}function TM(s,t,e){return t&&Jg(s.prototype,t),e&&Jg(s,e),s}var Ai,Wc,EM,hn,cr,hr,Oo,Qg,$r,Fo,jg,Is,$n,t0,e0,i0,No,ae,Zn,tl,Mf,AM,Ds,el,Ji,Zi,Vc,Gc,Sf,Xc,ki,ai,Ki,RM,Ls,Yc,ja,Kg,n0,s0,ii,r0=pn(()=>{e0=function(){return Ai||typeof window<"u"&&(Ai=window.gsap)&&Ai.registerPlugin&&Ai},i0=1,No=[],ae=[],Zn=[],tl=Date.now,Mf=function(t,e){return e},AM=function(){var t=Fo.core,e=t.bridge||{},i=t._scrollers,n=t._proxies;i.push.apply(i,ae),n.push.apply(n,Zn),ae=i,Zn=n,Mf=function(o,a){return e[o](a)}},Ds=function(t,e){return~Zn.indexOf(t)&&Zn[Zn.indexOf(t)+1][e]},el=function(t){return!!~jg.indexOf(t)},Ji=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:n!==!1,capture:!!r})},Zi=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},Vc="scrollLeft",Gc="scrollTop",Sf=function(){return Is&&Is.isPressed||ae.cache++},Xc=function(t,e){var i=function n(r){if(r||r===0){i0&&hn.history.scrollRestoration!=="manual"&&(hn.history.scrollRestoration="manual");var o=Is&&Is.isPressed;r=n.v=Math.round(r)||(Is&&Is.iOS?1:0),t(r),n.cacheID=ae.cache,o&&Mf("ss",r)}else(e||ae.cache!==n.cacheID||Mf("ref"))&&(n.cacheID=ae.cache,n.v=t());return n.v+n.offset};return i.offset=0,t&&i},ki={s:Vc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Xc(function(s){return arguments.length?hn.scrollTo(s,ai.sc()):hn.pageXOffset||cr[Vc]||hr[Vc]||Oo[Vc]||0})},ai={s:Gc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ki,sc:Xc(function(s){return arguments.length?hn.scrollTo(ki.sc(),s):hn.pageYOffset||cr[Gc]||hr[Gc]||Oo[Gc]||0})},Ki=function(t,e){return(e&&e._ctx&&e._ctx.selector||Ai.utils.toArray)(t)[0]||(typeof t=="string"&&Ai.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},RM=function(t,e){for(var i=e.length;i--;)if(e[i]===t||e[i].contains(t))return!0;return!1},Ls=function(t,e){var i=e.s,n=e.sc;el(t)&&(t=cr.scrollingElement||hr);var r=ae.indexOf(t),o=n===ai.sc?1:2;!~r&&(r=ae.push(t)-1),ae[r+o]||Ji(t,"scroll",Sf);var a=ae[r+o],l=a||(ae[r+o]=Xc(Ds(t,i),!0)||(el(t)?n:Xc(function(h){return arguments.length?t[i]=h:t[i]})));return l.target=t,a||(l.smooth=Ai.getProperty(t,"scrollBehavior")==="smooth"),l},Yc=function(t,e,i){var n=t,r=t,o=tl(),a=o,l=e||50,h=Math.max(500,l*3),u=function(p,x){var m=tl();x||m-o>l?(r=n,n=p,a=o,o=m):i?n+=p:n=r+(p-r)/(m-a)*(o-a)},f=function(){r=n=i?0:n,a=o=0},d=function(p){var x=a,m=r,g=tl();return(p||p===0)&&p!==n&&u(p),o===a||g-a>h?0:(n+(i?m:-m))/((i?g:o)-x)*1e3};return{update:u,reset:f,getVelocity:d}},ja=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Kg=function(t){var e=Math.max.apply(Math,t),i=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(i)?e:i},n0=function(){Fo=Ai.core.globals().ScrollTrigger,Fo&&Fo.core&&AM()},s0=function(t){return Ai=t||e0(),!Wc&&Ai&&typeof document<"u"&&document.body&&(hn=window,cr=document,hr=cr.documentElement,Oo=cr.body,jg=[hn,cr,hr,Oo],EM=Ai.utils.clamp,t0=Ai.core.context||function(){},$r="onpointerenter"in Oo?"pointer":"mouse",Qg=ii.isTouch=hn.matchMedia&&hn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,$n=ii.eventTypes=("ontouchstart"in hr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in hr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return i0=0},500),Wc=1),Fo||n0(),Wc};ki.op=ai;ae.cache=0;ii=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(i){Wc||s0(Ai)||console.warn("Please gsap.registerPlugin(Observer)"),Fo||n0();var n=i.tolerance,r=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,h=i.debounce,u=i.preventDefault,f=i.onStop,d=i.onStopDelay,c=i.ignore,p=i.wheelSpeed,x=i.event,m=i.onDragStart,g=i.onDragEnd,v=i.onDrag,w=i.onPress,y=i.onRelease,b=i.onRight,S=i.onLeft,_=i.onUp,M=i.onDown,R=i.onChangeX,A=i.onChangeY,N=i.onChange,O=i.onToggleX,L=i.onToggleY,D=i.onHover,k=i.onHoverEnd,z=i.onMove,U=i.ignoreCheck,G=i.isNormalizer,Y=i.onGestureStart,P=i.onGestureEnd,st=i.onWheel,ht=i.onEnable,Mt=i.onDisable,Z=i.onClick,dt=i.scrollSpeed,ft=i.capture,gt=i.allowClicks,ct=i.lockAxis,At=i.onLockAxis;this.target=a=Ki(a)||hr,this.vars=i,c&&(c=Ai.utils.toArray(c)),n=n||1e-9,r=r||0,p=p||1,dt=dt||1,o=o||"wheel,touch,pointer",h=h!==!1,l||(l=parseFloat(hn.getComputedStyle(Oo).lineHeight)||22);var ne,bt,Gt,Ft,St,Ct,se,it=this,Wt=0,Ie=0,Re=i.passive||!u&&i.passive!==!1,ue=Ls(a,ki),xe=Ls(a,ai),Xe=ue(),W=xe(),be=~o.indexOf("touch")&&!~o.indexOf("pointer")&&$n[0]==="pointerdown",re=el(a),Xt=a.ownerDocument||cr,xt=[0,0,0],we=[0,0,0],Bt=0,qt=function(){return Bt=tl()},C=function(q,V){return(it.event=q)&&c&&RM(q.target,c)||V&&be&&q.pointerType!=="touch"||U&&U(q,V)},T=function(){it._vx.reset(),it._vy.reset(),bt.pause(),f&&f(it)},Q=function(){var q=it.deltaX=Kg(xt),V=it.deltaY=Kg(we),K=Math.abs(q)>=n,ot=Math.abs(V)>=n;N&&(K||ot)&&N(it,q,V,xt,we),K&&(b&&it.deltaX>0&&b(it),S&&it.deltaX<0&&S(it),R&&R(it),O&&it.deltaX<0!=Wt<0&&O(it),Wt=it.deltaX,xt[0]=xt[1]=xt[2]=0),ot&&(M&&it.deltaY>0&&M(it),_&&it.deltaY<0&&_(it),A&&A(it),L&&it.deltaY<0!=Ie<0&&L(it),Ie=it.deltaY,we[0]=we[1]=we[2]=0),(Ft||Gt)&&(z&&z(it),Gt&&(m&&Gt===1&&m(it),v&&v(it),Gt=0),Ft=!1),Ct&&!(Ct=!1)&&At&&At(it),St&&(st(it),St=!1),ne=0},pt=function(q,V,K){xt[K]+=q,we[K]+=V,it._vx.update(q),it._vy.update(V),h?ne||(ne=requestAnimationFrame(Q)):Q()},ut=function(q,V){ct&&!se&&(it.axis=se=Math.abs(q)>Math.abs(V)?"x":"y",Ct=!0),se!=="y"&&(xt[2]+=q,it._vx.update(q,!0)),se!=="x"&&(we[2]+=V,it._vy.update(V,!0)),h?ne||(ne=requestAnimationFrame(Q)):Q()},vt=function(q){if(!C(q,1)){q=ja(q,u);var V=q.clientX,K=q.clientY,ot=V-it.x,J=K-it.y,mt=it.isDragging;it.x=V,it.y=K,(mt||(ot||J)&&(Math.abs(it.startX-V)>=r||Math.abs(it.startY-K)>=r))&&(Gt||(Gt=mt?2:1),mt||(it.isDragging=!0),ut(ot,J))}},yt=it.onPress=function(F){C(F,1)||F&&F.button||(it.axis=se=null,bt.pause(),it.isPressed=!0,F=ja(F),Wt=Ie=0,it.startX=it.x=F.clientX,it.startY=it.y=F.clientY,it._vx.reset(),it._vy.reset(),Ji(G?a:Xt,$n[1],vt,Re,!0),it.deltaX=it.deltaY=0,w&&w(it))},j=it.onRelease=function(F){if(!C(F,1)){Zi(G?a:Xt,$n[1],vt,!0);var q=!isNaN(it.y-it.startY),V=it.isDragging,K=V&&(Math.abs(it.x-it.startX)>3||Math.abs(it.y-it.startY)>3),ot=ja(F);!K&&q&&(it._vx.reset(),it._vy.reset(),u&&gt&&Ai.delayedCall(.08,function(){if(tl()-Bt>300&&!F.defaultPrevented){if(F.target.click)F.target.click();else if(Xt.createEvent){var J=Xt.createEvent("MouseEvents");J.initMouseEvent("click",!0,!0,hn,1,ot.screenX,ot.screenY,ot.clientX,ot.clientY,!1,!1,!1,!1,0,null),F.target.dispatchEvent(J)}}})),it.isDragging=it.isGesturing=it.isPressed=!1,f&&V&&!G&&bt.restart(!0),Gt&&Q(),g&&V&&g(it),y&&y(it,K)}},lt=function(q){return q.touches&&q.touches.length>1&&(it.isGesturing=!0)&&Y(q,it.isDragging)},_t=function(){return(it.isGesturing=!1)||P(it)},wt=function(q){if(!C(q)){var V=ue(),K=xe();pt((V-Xe)*dt,(K-W)*dt,1),Xe=V,W=K,f&&bt.restart(!0)}},B=function(q){if(!C(q)){q=ja(q,u),st&&(St=!0);var V=(q.deltaMode===1?l:q.deltaMode===2?hn.innerHeight:1)*p;pt(q.deltaX*V,q.deltaY*V,0),f&&!G&&bt.restart(!0)}},at=function(q){if(!C(q)){var V=q.clientX,K=q.clientY,ot=V-it.x,J=K-it.y;it.x=V,it.y=K,Ft=!0,f&&bt.restart(!0),(ot||J)&&ut(ot,J)}},et=function(q){it.event=q,D(it)},I=function(q){it.event=q,k(it)},$=function(q){return C(q)||ja(q,u)&&Z(it)};bt=it._dc=Ai.delayedCall(d||.25,T).pause(),it.deltaX=it.deltaY=0,it._vx=Yc(0,50,!0),it._vy=Yc(0,50,!0),it.scrollX=ue,it.scrollY=xe,it.isDragging=it.isGesturing=it.isPressed=!1,t0(this),it.enable=function(F){return it.isEnabled||(Ji(re?Xt:a,"scroll",Sf),o.indexOf("scroll")>=0&&Ji(re?Xt:a,"scroll",wt,Re,ft),o.indexOf("wheel")>=0&&Ji(a,"wheel",B,Re,ft),(o.indexOf("touch")>=0&&Qg||o.indexOf("pointer")>=0)&&(Ji(a,$n[0],yt,Re,ft),Ji(Xt,$n[2],j),Ji(Xt,$n[3],j),gt&&Ji(a,"click",qt,!0,!0),Z&&Ji(a,"click",$),Y&&Ji(Xt,"gesturestart",lt),P&&Ji(Xt,"gestureend",_t),D&&Ji(a,$r+"enter",et),k&&Ji(a,$r+"leave",I),z&&Ji(a,$r+"move",at)),it.isEnabled=!0,it.isDragging=it.isGesturing=it.isPressed=Ft=Gt=!1,it._vx.reset(),it._vy.reset(),Xe=ue(),W=xe(),F&&F.type&&yt(F),ht&&ht(it)),it},it.disable=function(){it.isEnabled&&(No.filter(function(F){return F!==it&&el(F.target)}).length||Zi(re?Xt:a,"scroll",Sf),it.isPressed&&(it._vx.reset(),it._vy.reset(),Zi(G?a:Xt,$n[1],vt,!0)),Zi(re?Xt:a,"scroll",wt,ft),Zi(a,"wheel",B,ft),Zi(a,$n[0],yt,ft),Zi(Xt,$n[2],j),Zi(Xt,$n[3],j),Zi(a,"click",qt,!0),Zi(a,"click",$),Zi(Xt,"gesturestart",lt),Zi(Xt,"gestureend",_t),Zi(a,$r+"enter",et),Zi(a,$r+"leave",I),Zi(a,$r+"move",at),it.isEnabled=it.isPressed=it.isDragging=!1,Mt&&Mt(it))},it.kill=it.revert=function(){it.disable();var F=No.indexOf(it);F>=0&&No.splice(F,1),Is===it&&(Is=0)},No.push(it),G&&el(a)&&(Is=it),it.enable(x)},TM(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();ii.version="3.15.1";ii.create=function(s){return new ii(s)};ii.register=s0;ii.getAll=function(){return No.slice()};ii.getById=function(s){return No.filter(function(t){return t.vars.id===s})[0]};e0()&&Ai.registerPlugin(ii)});var Ut,zo,pe,Le,Mn,Ce,Ff,lh,pl,ll,nl,qc,zi,uh,Cf,ji,o0,a0,Ho,b0,bf,w0,Qi,Pf,T0,E0,ur,If,Uf,Vo,Bf,dr,Lf,wf,$c,Hi,Tf,Un,sl,l0,c0,CM,h0,u0,ds,rl,A0,R0,to,C0,P0,PM,IM,fs,Zc,yn,Vi,ol,Zr,il,Uo,Bo,I0,L0,kf,zf,Kr,Qr,cl,hl,ul,dl,li,On,Wo,Hf,gi,Fn,LM,d0,Ns,ch,D0,DM,Vf,NM,Jc,Si,Mi,Kc,f0,Qc,hh,nh,jc,sh,fe,Df,ml,p0,ko,Ef,al,eo,OM,N0,io,vn,O0,F0,Gf,U0,tn,jr,m0,FM,B0,g0,Jr,Nf,rh,fl,Os,Of,oh,UM,Af,BM,Go,th,kM,ah,_0,zM,x0,k0,eh,v0,jt,y0,Rf,ih,HM,z0,VM,M0,S0,GM,H0=pn(()=>{r0();$c=1,Hi=Date.now,Tf=Hi(),Un=0,sl=0,l0=function(t,e,i){var n=yn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return i["_"+e+"Clamp"]=n,n?t.substr(6,t.length-7):t},c0=function(t,e){return e&&(!yn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},CM=function s(){return sl&&requestAnimationFrame(s)},h0=function(){return uh=1},u0=function(){return uh=0},ds=function(t){return t},rl=function(t){return Math.round(t*1e5)/1e5||0},A0=function(){return typeof window<"u"},R0=function(){return Ut||A0()&&(Ut=window.gsap)&&Ut.registerPlugin&&Ut},to=function(t){return!!~Ff.indexOf(t)},C0=function(t){return(t==="Height"?Bf:pe["inner"+t])||Mn["client"+t]||Ce["client"+t]},P0=function(t){return Ds(t,"getBoundingClientRect")||(to(t)?function(){return ah.width=pe.innerWidth,ah.height=Bf,ah}:function(){return Ns(t)})},PM=function(t,e,i){var n=i.d,r=i.d2,o=i.a;return(o=Ds(t,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(e?C0(r):t["client"+r])||0}},IM=function(t,e){return!e||~Zn.indexOf(t)?P0(t):function(){return ah}},fs=function(t,e){var i=e.s,n=e.d2,r=e.d,o=e.a;return Math.max(0,(i="scroll"+n)&&(o=Ds(t,i))?o()-P0(t)()[r]:to(t)?(Mn[i]||Ce[i])-C0(n):t[i]-t["offset"+n])},Zc=function(t,e){for(var i=0;i<Ho.length;i+=3)(!e||~e.indexOf(Ho[i+1]))&&t(Ho[i],Ho[i+1],Ho[i+2])},yn=function(t){return typeof t=="string"},Vi=function(t){return typeof t=="function"},ol=function(t){return typeof t=="number"},Zr=function(t){return typeof t=="object"},il=function(t,e,i){return t&&t.progress(e?0:1)&&i&&t.pause()},Uo=function(t,e,i){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t,i)}):e(t,i);n&&n.totalTime&&(t.callbackAnimation=n)}},Bo=Math.abs,I0="left",L0="top",kf="right",zf="bottom",Kr="width",Qr="height",cl="Right",hl="Left",ul="Top",dl="Bottom",li="padding",On="margin",Wo="Width",Hf="Height",gi="px",Fn=function(t){return pe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},LM=function(t){var e=Fn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},d0=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Ns=function(t,e){var i=e&&Fn(t)[Cf]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ut.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},ch=function(t,e){var i=e.d2;return t["offset"+i]||t["client"+i]||0},D0=function(t){var e=[],i=t.labels,n=t.duration(),r;for(r in i)e.push(i[r]/n);return e},DM=function(t){return function(e){return Ut.utils.snap(D0(t),e)}},Vf=function(t){var e=Ut.utils.snap(t),i=Array.isArray(t)&&t.slice(0).sort(function(n,r){return n-r});return i?function(n,r,o){o===void 0&&(o=.001);var a;if(!r)return e(n);if(r>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,r,o){o===void 0&&(o=.001);var a=e(n);return!r||Math.abs(a-n)<o||a-n<0==r<0?a:e(r<0?n-t:n+t)}},NM=function(t){return function(e,i){return Vf(D0(t))(e,i.direction)}},Jc=function(t,e,i,n){return i.split(",").forEach(function(r){return t(e,r,n)})},Si=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:!n,capture:!!r})},Mi=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},Kc=function(t,e,i){i=i&&i.wheelHandler,i&&(t(e,"wheel",i),t(e,"touchmove",i))},f0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Qc={toggleActions:"play",anticipatePin:0},hh={top:0,left:0,center:.5,bottom:1,right:1},nh=function(t,e){if(yn(t)){var i=t.indexOf("="),n=~i?+(t.charAt(i-1)+1)*parseFloat(t.substr(i+1)):0;~i&&(t.indexOf("%")>i&&(n*=e/100),t=t.substr(0,i-1)),t=n+(t in hh?hh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},jc=function(t,e,i,n,r,o,a,l){var h=r.startColor,u=r.endColor,f=r.fontSize,d=r.indent,c=r.fontWeight,p=Le.createElement("div"),x=to(i)||Ds(i,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=x?Ce:i.tagName==="IFRAME"?i.contentDocument.body:i,v=t.indexOf("start")!==-1,w=v?h:u,y="border-color:"+w+";font-size:"+f+";color:"+w+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(y+=(n===ai?kf:zf)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=y,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+n.op.d2],sh(p,0,n,v),p},sh=function(t,e,i,n){var r={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];t._isFlipped=n,r[i.a+"Percent"]=n?-100:0,r[i.a]=n?"1px":0,r["border"+o+Wo]=1,r["border"+a+Wo]=0,r[i.p]=e+"px",Ut.set(t,r)},fe=[],Df={},p0=function(){return Hi()-Un>34&&(ml||(ml=requestAnimationFrame(Os)))},ko=function(){(!Qi||!Qi.isPressed||Qi.startX>Ce.clientWidth)&&(ae.cache++,Qi?ml||(ml=requestAnimationFrame(Os)):Os(),Un||io("scrollStart"),Un=Hi())},Ef=function(){E0=pe.innerWidth,T0=pe.innerHeight},al=function(t){ae.cache++,(t===!0||!zi&&!w0&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!Pf||E0!==pe.innerWidth||Math.abs(pe.innerHeight-T0)>pe.innerHeight*.25))&&lh.restart(!0)},eo={},OM=[],N0=function s(){return Mi(jt,"scrollEnd",s)||Jr(!0)},io=function(t){return eo[t]&&eo[t].map(function(e){return e()})||OM},vn=[],O0=function(t){for(var e=0;e<vn.length;e+=5)(!t||vn[e+4]&&vn[e+4].query===t)&&(vn[e].style.cssText=vn[e+1],vn[e].getBBox&&vn[e].setAttribute("transform",vn[e+2]||""),vn[e+3].uncache=1)},F0=function(){ae.cache++,ae.forEach(function(t){return Vi(t)&&(t.rec=t())})},Gf=function(t,e){var i;for(ji=0;ji<fe.length;ji++)i=fe[ji],i&&(!e||i._ctx===e)&&(t?i.kill(1):i.revert(!0,!0));dr=!0,e&&O0(e),e||io("revert")},U0=function(t,e){ae.cache++,(e||!tn)&&ae.forEach(function(i){return Vi(i)&&i.cacheID++&&(i.rec=0)}),yn(t)&&(Uf=t,pe.history.scrollRestoration!==t&&(pe.history.scrollRestoration=t))},jr=0,FM=function(){if(m0!==jr){var t=m0=jr;requestAnimationFrame(function(){return t===jr&&Jr(!0)})}},B0=function(){Ce.appendChild(Vo),Bf=!Qi&&Vo.offsetHeight||pe.innerHeight,Ce.removeChild(Vo)},g0=function(t){return pl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Jr=function(t,e){if(Mn=Le.documentElement,Ce=Le.body,Ff=[pe,Le,Mn,Ce],Un&&!t&&!dr){Si(jt,"scrollEnd",N0);return}B0(),tn=jt.isRefreshing=!0,dr||F0();var i=io("refreshInit");b0&&jt.sort(),e||Gf(),ae.forEach(function(n){Vi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),fe.slice(0).forEach(function(n){return n.refresh()}),dr=!1,fe.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-o),n.refresh()}}),Lf=1,g0(!0),fe.forEach(function(n){var r=fs(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>r,a=n._startClamp&&n.start>=r;(o||a)&&n.setPositions(a?r-1:n.start,o?Math.max(a?r:n.start+1,r):n.end,!0)}),g0(!1),Lf=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),ae.forEach(function(n){Vi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),U0(Uf,1),lh.pause(),jr++,tn=2,Os(2),fe.forEach(function(n){return Vi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),tn=jt.isRefreshing=!1,io("refresh")},Nf=0,rh=1,Os=function(t){if(t===2||!tn&&!dr){jt.isUpdating=!0,fl&&fl.update(0);var e=fe.length,i=Hi(),n=i-Tf>=50,r=e&&fe[0].scroll();if(rh=Nf>r?-1:1,tn||(Nf=r),n&&(Un&&!uh&&i-Un>200&&(Un=0,io("scrollEnd")),nl=Tf,Tf=i),rh<0){for(ji=e;ji-- >0;)fe[ji]&&fe[ji].update(0,n);rh=1}else for(ji=0;ji<e;ji++)fe[ji]&&fe[ji].update(0,n);jt.isUpdating=!1}ml=0},Of=[I0,L0,zf,kf,On+dl,On+cl,On+ul,On+hl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],oh=Of.concat([Kr,Qr,"boxSizing","max"+Wo,"max"+Hf,"position",On,li,li+ul,li+cl,li+dl,li+hl]),UM=function(t,e,i){Go(i);var n=t._gsap;if(n.spacerIsNative)Go(n.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Af=function(t,e,i,n){if(!t._gsap.swappedIn){for(var r=Of.length,o=e.style,a=t.style,l;r--;)l=Of[r],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[zf]=a[kf]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Kr]=ch(t,ki)+gi,o[Qr]=ch(t,ai)+gi,o[li]=a[On]=a[L0]=a[I0]="0",Go(n),a[Kr]=a["max"+Wo]=i[Kr],a[Qr]=a["max"+Hf]=i[Qr],a[li]=i[li],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},BM=/([A-Z])/g,Go=function(t){if(t){var e=t.t.style,i=t.length,n=0,r,o;for((t.t._gsap||Ut.core.getCache(t.t)).uncache=1;n<i;n+=2)o=t[n+1],r=t[n],o?e[r]=o:e[r]&&e.removeProperty(r.replace(BM,"-$1").toLowerCase())}},th=function(t){for(var e=oh.length,i=t.style,n=[],r=0;r<e;r++)n.push(oh[r],i[oh[r]]);return n.t=t,n},kM=function(t,e,i){for(var n=[],r=t.length,o=i?8:0,a;o<r;o+=2)a=t[o],n.push(a,a in e?e[a]:t[o+1]);return n.t=t.t,n},ah={left:0,top:0},_0=function(t,e,i,n,r,o,a,l,h,u,f,d,c,p){Vi(t)&&(t=t(l)),yn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?nh("0"+t.substr(3),i):0));var x=c?c.time():0,m,g,v;if(c&&c.seek(0),isNaN(t)||(t=+t),ol(t))c&&(t=Ut.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,d,t)),a&&sh(a,i,n,!0);else{Vi(e)&&(e=e(l));var w=(t||"0").split(" "),y,b,S,_;v=Ki(e,l)||Ce,y=Ns(v)||{},(!y||!y.left&&!y.top)&&Fn(v).display==="none"&&(_=v.style.display,v.style.display="block",y=Ns(v),_?v.style.display=_:v.style.removeProperty("display")),b=nh(w[0],y[n.d]),S=nh(w[1]||"0",i),t=y[n.p]-h[n.p]-u+b+r-S,a&&sh(a,S,n,i-S<20||a._isStart&&S>20),i-=i-S}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var M=t+i,R=o._isStart;m="scroll"+n.d2,sh(o,M,n,R&&M>20||!R&&(f?Math.max(Ce[m],Mn[m]):o.parentNode[m])<=M+1),f&&(h=Ns(a),f&&(o.style[n.op.p]=h[n.op.p]-n.op.m-o._offset+gi))}return c&&v&&(m=Ns(v),c.seek(d),g=Ns(v),c._caScrollDist=m[n.p]-g[n.p],t=t/c._caScrollDist*d),c&&c.seek(x),c?t:Math.round(t)},zM=/(webkit|moz|length|cssText|inset)/i,x0=function(t,e,i,n){if(t.parentNode!==e){var r=t.style,o,a;if(e===Ce){t._stOrig=r.cssText,a=Fn(t);for(o in a)!+o&&!zM.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=i,r.left=n}else r.cssText=t._stOrig;Ut.core.getCache(t).uncache=1,e.appendChild(t)}},k0=function(t,e,i){var n=e,r=n;return function(o){var a=Math.round(t());return a!==n&&a!==r&&Math.abs(a-n)>3&&Math.abs(a-r)>3&&(o=a,i&&i()),r=n,n=Math.round(o),n}},eh=function(t,e,i){var n={};n[e.p]="+="+i,Ut.set(t,n)},v0=function(t,e){var i=Ls(t,e),n="_scroll"+e.p2,r=function o(a,l,h,u,f){var d=o.tween,c=l.onComplete,p={};h=h||i();var x=k0(i,h,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-h,d&&d.kill(),l[n]=a,l.inherit=!1,l.modifiers=p,p[n]=function(){return x(h+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ae.cache++,o.tween&&Os()},l.onComplete=function(){o.tween=0,c&&c.call(d)},d=o.tween=Ut.to(t,l),d};return t[n]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Si(t,"wheel",i.wheelHandler),jt.isTouch&&Si(t,"touchmove",i.wheelHandler),r},jt=(function(){function s(e,i){zo||s.register(Ut)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),If(this),this.init(e,i)}var t=s.prototype;return t.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!sl){this.update=this.refresh=this.kill=ds;return}i=d0(yn(i)||ol(i)||i.nodeType?{trigger:i}:i,Qc);var r=i,o=r.onUpdate,a=r.toggleClass,l=r.id,h=r.onToggle,u=r.onRefresh,f=r.scrub,d=r.trigger,c=r.pin,p=r.pinSpacing,x=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,v=r.onSnapComplete,w=r.once,y=r.snap,b=r.pinReparent,S=r.pinSpacer,_=r.containerAnimation,M=r.fastScrollEnd,R=r.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?ki:ai,N=!f&&f!==0,O=Ki(i.scroller||pe),L=Ut.core.getCache(O),D=to(O),k=("pinType"in i?i.pinType:Ds(O,"pinType")||D&&"fixed")==="fixed",z=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],U=N&&i.toggleActions.split(" "),G="markers"in i?i.markers:Qc.markers,Y=D?0:parseFloat(Fn(O)["border"+A.p2+Wo])||0,P=this,st=i.onRefreshInit&&function(){return i.onRefreshInit(P)},ht=PM(O,D,A),Mt=IM(O,D),Z=0,dt=0,ft=0,gt=Ls(O,A),ct,At,ne,bt,Gt,Ft,St,Ct,se,it,Wt,Ie,Re,ue,xe,Xe,W,be,re,Xt,xt,we,Bt,qt,C,T,Q,pt,ut,vt,yt,j,lt,_t,wt,B,at,et,I;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=O,P.scroll=_?_.time.bind(_):gt,bt=gt(),dr&&gt.rec==null&&(gt.rec=bt),P.vars=i,n=n||i.animation,"refreshPriority"in i&&(b0=1,i.refreshPriority===-9999&&(fl=P)),L.tweenScroll=L.tweenScroll||{top:v0(O,ai),left:v0(O,ki)},P.tweenTo=ct=L.tweenScroll[A.p],P.scrubDuration=function(K){lt=ol(K)&&K,lt?j?j.duration(K):j=Ut.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:lt,paused:!0,onComplete:function(){return g&&g(P)}}):(j&&j.progress(1).kill(),j=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(f),vt=0,l||(l=n.vars.id)),y&&((!Zr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Ce.style&&Ut.set(D?[Ce,Mn]:O,{scrollBehavior:"auto"}),ae.forEach(function(K){return Vi(K)&&K.target===(D?Le.scrollingElement||Mn:O)&&(K.smooth=!1)}),ne=Vi(y.snapTo)?y.snapTo:y.snapTo==="labels"?DM(n):y.snapTo==="labelsDirectional"?NM(n):y.directional!==!1?function(K,ot){return Vf(y.snapTo)(K,Hi()-dt<500?0:ot.direction)}:Ut.utils.snap(y.snapTo),_t=y.duration||{min:.1,max:2},_t=Zr(_t)?ll(_t.min,_t.max):ll(_t,_t),wt=Ut.delayedCall(y.delay||lt/2||.1,function(){var K=gt(),ot=Hi()-dt<500,J=ct.tween;if((ot||Math.abs(P.getVelocity())<10)&&!J&&!uh&&Z!==K){var mt=(K-Ft)/ue,Lt=n&&!N?n.totalProgress():mt,Pt=ot?0:(Lt-yt)/(Hi()-nl)*1e3||0,ee=Ut.utils.clamp(-mt,1-mt,Bo(Pt/2)*Pt/.185),ge=mt+(y.inertia===!1?0:ee),Te,oe,de=y,_e=de.onStart,Kt=de.onInterrupt,ri=de.onComplete;if(Te=ne(ge,P),ol(Te)||(Te=ge),oe=Math.max(0,Math.round(Ft+Te*ue)),K<=St&&K>=Ft&&oe!==K){if(J&&!J._initted&&J.data<=Bo(oe-K))return;y.inertia===!1&&(ee=Te-mt),ct(oe,{duration:_t(Bo(Math.max(Bo(ge-Lt),Bo(Te-Lt))*.185/Pt/.05||0)),ease:y.ease||"power3",data:Bo(oe-K),onInterrupt:function(){return wt.restart(!0)&&Kt&&Uo(P,Kt)},onComplete:function(){P.update(),Z=gt(),n&&!N&&(j?j.resetTo("totalProgress",Te,n._tTime/n._tDur):n.progress(Te)),vt=yt=n&&!N?n.totalProgress():P.progress,v&&v(P),ri&&Uo(P,ri)}},K,ee*ue,oe-K-ee*ue),_e&&Uo(P,_e,ct.tween)}}else P.isActive&&Z!==K&&wt.restart(!0)}).pause()),l&&(Df[l]=P),d=P.trigger=Ki(d||c!==!0&&c),I=d&&d._gsap&&d._gsap.stRevert,I&&(I=I(P)),c=c===!0?d:Ki(c),yn(a)&&(a={targets:d,className:a}),c&&(p===!1||p===On||(p=!p&&c.parentNode&&c.parentNode.style&&Fn(c.parentNode).display==="flex"?!1:li),P.pin=c,At=Ut.core.getCache(c),At.spacer?xe=At.pinState:(S&&(S=Ki(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),At.spacerIsNative=!!S,S&&(At.spacerState=th(S))),At.spacer=be=S||Le.createElement("div"),be.classList.add("pin-spacer"),l&&be.classList.add("pin-spacer-"+l),At.pinState=xe=th(c)),i.force3D!==!1&&Ut.set(c,{force3D:!0}),P.spacer=be=At.spacer,ut=Fn(c),qt=ut[p+A.os2],Xt=Ut.getProperty(c),xt=Ut.quickSetter(c,A.a,gi),Af(c,be,ut),W=th(c)),G){Ie=Zr(G)?d0(G,f0):f0,it=jc("scroller-start",l,O,A,Ie,0),Wt=jc("scroller-end",l,O,A,Ie,0,it),re=it["offset"+A.op.d2];var $=Ki(Ds(O,"content")||O);Ct=this.markerStart=jc("start",l,$,A,Ie,re,0,_),se=this.markerEnd=jc("end",l,$,A,Ie,re,0,_),_&&(et=Ut.quickSetter([Ct,se],A.a,gi)),!k&&!(Zn.length&&Ds(O,"fixedMarkers")===!0)&&(LM(D?Ce:O),Ut.set([it,Wt],{force3D:!0}),T=Ut.quickSetter(it,A.a,gi),pt=Ut.quickSetter(Wt,A.a,gi))}if(_){var F=_.vars.onUpdate,q=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){P.update(0,0,1),F&&F.apply(_,q||[])})}if(P.previous=function(){return fe[fe.indexOf(P)-1]},P.next=function(){return fe[fe.indexOf(P)+1]},P.revert=function(K,ot){if(!ot)return P.kill(!0);var J=K!==!1||!P.enabled,mt=zi;J!==P.isReverted&&(J&&(B=Math.max(gt(),P.scroll.rec||0),ft=P.progress,at=n&&n.progress()),Ct&&[Ct,se,it,Wt].forEach(function(Lt){return Lt.style.display=J?"none":"block"}),J&&(zi=P,P.update(J)),c&&(!b||!P.isActive)&&(J?UM(c,be,xe):Af(c,be,Fn(c),C)),J||P.update(J),zi=mt,P.isReverted=J)},P.refresh=function(K,ot,J,mt){if(!((zi||!P.enabled)&&!ot)){if(c&&K&&Un){Si(s,"scrollEnd",N0);return}!tn&&st&&st(P),zi=P,ct.tween&&!J&&(ct.tween.kill(),ct.tween=0),j&&j.pause(),x&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(tt){return tt.vars.immediateRender&&tt.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var Lt=ht(),Pt=Mt(),ee=_?_.duration():fs(O,A),ge=ue<=.01||!ue,Te=0,oe=mt||0,de=Zr(J)?J.end:i.end,_e=i.endTrigger||d,Kt=Zr(J)?J.start:i.start||(i.start===0||!d?0:c?"0 0":"0 100%"),ri=P.pinnedContainer=i.pinnedContainer&&Ki(i.pinnedContainer,P),Oe=d&&Math.max(0,fe.indexOf(P))||0,Ke=Oe,oi,di,fn,bo,fi,Qe,In,Ua,yc,Qs,E,H,rt;for(G&&Zr(J)&&(H=Ut.getProperty(it,A.p),rt=Ut.getProperty(Wt,A.p));Ke-- >0;)Qe=fe[Ke],Qe.end||Qe.refresh(0,1)||(zi=P),In=Qe.pin,In&&(In===d||In===c||In===ri)&&!Qe.isReverted&&(Qs||(Qs=[]),Qs.unshift(Qe),Qe.revert(!0,!0)),Qe!==fe[Ke]&&(Oe--,Ke--);for(Vi(Kt)&&(Kt=Kt(P)),Kt=l0(Kt,"start",P),Ft=_0(Kt,d,Lt,A,gt(),Ct,it,P,Pt,Y,k,ee,_,P._startClamp&&"_startClamp")||(c?-.001:0),Vi(de)&&(de=de(P)),yn(de)&&!de.indexOf("+=")&&(~de.indexOf(" ")?de=(yn(Kt)?Kt.split(" ")[0]:"")+de:(Te=nh(de.substr(2),Lt),de=yn(Kt)?Kt:(_?Ut.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Ft):Ft)+Te,_e=d)),de=l0(de,"end",P),St=Math.max(Ft,_0(de||(_e?"100% 0":ee),_e,Lt,A,gt()+Te,se,Wt,P,Pt,Y,k,ee,_,P._endClamp&&"_endClamp"))||-.001,Te=0,Ke=Oe;Ke--;)Qe=fe[Ke]||{},In=Qe.pin,In&&Qe.start-Qe._pinPush<=Ft&&!_&&Qe.end>0&&(oi=Qe.end-(P._startClamp?Math.max(0,Qe.start):Qe.start),(In===d&&Qe.start-Qe._pinPush<Ft||In===ri)&&isNaN(Kt)&&(Te+=oi*(1-Qe.progress)),In===c&&(oe+=oi));if(Ft+=Te,St+=Te,P._startClamp&&(P._startClamp+=Te),P._endClamp&&!tn&&(P._endClamp=St||-.001,St=Math.min(St,fs(O,A))),ue=St-Ft||(Ft-=.01)&&.001,ge&&(ft=Ut.utils.clamp(0,1,Ut.utils.normalize(Ft,St,B))),P._pinPush=oe,Ct&&Te&&(oi={},oi[A.a]="+="+Te,ri&&(oi[A.p]="-="+gt()),Ut.set([Ct,se],oi)),c&&!(Lf&&P.end>=fs(O,A)))oi=Fn(c),bo=A===ai,fn=gt(),we=parseFloat(Xt(A.a))+oe,!ee&&St>1&&(E=(D?Le.scrollingElement||Mn:O).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},D&&Fn(Ce)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),Af(c,be,oi),W=th(c),di=Ns(c,!0),Ua=k&&Ls(O,bo?ki:ai)(),p?(C=[p+A.os2,ue+oe+gi],C.t=be,Ke=p===li?ch(c,A)+ue+oe:0,Ke&&(C.push(A.d,Ke+gi),be.style.flexBasis!=="auto"&&(be.style.flexBasis=Ke+gi)),Go(C),ri&&fe.forEach(function(tt){tt.pin===ri&&tt.vars.pinSpacing!==!1&&(tt._subPinOffset=!0)}),k&&gt(B)):(Ke=ch(c,A),Ke&&be.style.flexBasis!=="auto"&&(be.style.flexBasis=Ke+gi)),k&&(fi={top:di.top+(bo?fn-Ft:Ua)+gi,left:di.left+(bo?Ua:fn-Ft)+gi,boxSizing:"border-box",position:"fixed"},fi[Kr]=fi["max"+Wo]=Math.ceil(di.width)+gi,fi[Qr]=fi["max"+Hf]=Math.ceil(di.height)+gi,fi[On]=fi[On+ul]=fi[On+cl]=fi[On+dl]=fi[On+hl]="0",fi[li]=oi[li],fi[li+ul]=oi[li+ul],fi[li+cl]=oi[li+cl],fi[li+dl]=oi[li+dl],fi[li+hl]=oi[li+hl],Xe=kM(xe,fi,b),tn&&gt(0)),n?(yc=n._initted,bf(1),n.render(n.duration(),!0,!0),Bt=Xt(A.a)-we+ue+oe,Q=Math.abs(ue-Bt)>1,k&&Q&&Xe.splice(Xe.length-2,2),n.render(0,!0,!0),yc||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),bf(0)):Bt=ue,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(d&&gt()&&!_)for(di=d.parentNode;di&&di!==Ce;)di._pinOffset&&(Ft-=di._pinOffset,St-=di._pinOffset),di=di.parentNode;Qs&&Qs.forEach(function(tt){return tt.revert(!1,!0)}),P.start=Ft,P.end=St,bt=Gt=tn?B:gt(),!_&&!tn&&!dr&&(bt<B&&gt(B),P.scroll.rec=0),P.revert(!1,!0),dt=Hi(),wt&&(Z=-1,wt.restart(!0)),zi=0,n&&N&&(n._initted||at)&&n.progress()!==at&&n.progress(at||0,!0).render(n.time(),!0,!0),(ge||ft!==P.progress||_||x||n&&!n._initted)&&(n&&!N&&(n._initted||ft||n.vars.immediateRender!==!1)&&n.totalProgress(_&&Ft<-.001&&!ft?Ut.utils.normalize(Ft,St,0):ft,!0),P.progress=ge||(bt-Ft)/ue===ft?0:ft),c&&p&&(be._pinOffset=Math.round(P.progress*Bt)),j&&j.invalidate(),isNaN(H)||(H-=Ut.getProperty(it,A.p),rt-=Ut.getProperty(Wt,A.p),eh(it,A,H),eh(Ct,A,H-(mt||0)),eh(Wt,A,rt),eh(se,A,rt-(mt||0))),ge&&!tn&&P.update(),u&&!tn&&!Re&&(Re=!0,u(P),Re=!1)}},P.getVelocity=function(){return(gt()-Gt)/(Hi()-nl)*1e3||0},P.endAnimation=function(){il(P.callbackAnimation),n&&(j?j.progress(1):n.paused()?N||il(n,P.direction<0,1):il(n,n.reversed()))},P.labelToScroll=function(K){return n&&n.labels&&(Ft||P.refresh()||Ft)+n.labels[K]/n.duration()*ue||0},P.getTrailing=function(K){var ot=fe.indexOf(P),J=P.direction>0?fe.slice(0,ot).reverse():fe.slice(ot+1);return(yn(K)?J.filter(function(mt){return mt.vars.preventOverlaps===K}):J).filter(function(mt){return P.direction>0?mt.end<=Ft:mt.start>=St})},P.update=function(K,ot,J){if(!(_&&!J&&!K)){var mt=tn===!0?B:P.scroll(),Lt=K?0:(mt-Ft)/ue,Pt=Lt<0?0:Lt>1?1:Lt||0,ee=P.progress,ge,Te,oe,de,_e,Kt,ri,Oe;if(ot&&(Gt=bt,bt=_?gt():mt,y&&(yt=vt,vt=n&&!N?n.totalProgress():Pt)),m&&c&&!zi&&!$c&&Un&&(!Pt&&Ft<mt+(mt-Gt)/(Hi()-nl)*m?Pt=1e-4:Pt===1&&St>mt+(mt-Gt)/(Hi()-nl)*m&&(Pt=.9999)),Pt!==ee&&P.enabled){if(ge=P.isActive=!!Pt&&Pt<1,Te=!!ee&&ee<1,Kt=ge!==Te,_e=Kt||!!Pt!=!!ee,P.direction=Pt>ee?1:-1,P.progress=Pt,_e&&!zi&&(oe=Pt&&!ee?0:Pt===1?1:ee===1?2:3,N&&(de=!Kt&&U[oe+1]!=="none"&&U[oe+1]||U[oe],Oe=n&&(de==="complete"||de==="reset"||de in n))),R&&(Kt||Oe)&&(Oe||f||!n)&&(Vi(R)?R(P):P.getTrailing(R).forEach(function(fn){return fn.endAnimation()})),N||(j&&!zi&&!$c?(j._dp._time-j._start!==j._time&&j.render(j._dp._time-j._start),j.resetTo?j.resetTo("totalProgress",Pt,n._tTime/n._tDur):(j.vars.totalProgress=Pt,j.invalidate().restart())):n&&n.totalProgress(Pt,!!(zi&&(dt||K)))),c){if(K&&p&&(be.style[p+A.os2]=qt),!k)xt(rl(we+Bt*Pt));else if(_e){if(ri=!K&&Pt>ee&&St+1>mt&&mt+1>=fs(O,A),b)if(!K&&(ge||ri)){var Ke=Ns(c,!0),oi=mt-Ft;x0(c,Ce,Ke.top+(A===ai?oi:0)+gi,Ke.left+(A===ai?0:oi)+gi)}else x0(c,be);Go(ge||ri?Xe:W),Q&&Pt<1&&ge||xt(we+(Pt===1&&!ri?Bt:0))}}y&&!ct.tween&&!zi&&!$c&&wt.restart(!0),a&&(Kt||w&&Pt&&(Pt<1||!wf))&&pl(a.targets).forEach(function(fn){return fn.classList[ge||w?"add":"remove"](a.className)}),o&&!N&&!K&&o(P),_e&&!zi?(N&&(Oe&&(de==="complete"?n.pause().totalProgress(1):de==="reset"?n.restart(!0).pause():de==="restart"?n.restart(!0):n[de]()),o&&o(P)),(Kt||!wf)&&(h&&Kt&&Uo(P,h),z[oe]&&Uo(P,z[oe]),w&&(Pt===1?P.kill(!1,1):z[oe]=0),Kt||(oe=Pt===1?1:3,z[oe]&&Uo(P,z[oe]))),M&&!ge&&Math.abs(P.getVelocity())>(ol(M)?M:2500)&&(il(P.callbackAnimation),j?j.progress(1):il(n,de==="reverse"?1:!Pt,1))):N&&o&&!zi&&o(P)}if(pt){var di=_?mt/_.duration()*(_._caScrollDist||0):mt;T(di+(it._isFlipped?1:0)),pt(di)}et&&et(-mt/_.duration()*(_._caScrollDist||0))}},P.enable=function(K,ot){P.enabled||(P.enabled=!0,Si(O,"resize",al),D||Si(O,"scroll",ko),st&&Si(s,"refreshInit",st),K!==!1&&(P.progress=ft=0,bt=Gt=Z=gt()),ot!==!1&&P.refresh())},P.getTween=function(K){return K&&ct?ct.tween:j},P.setPositions=function(K,ot,J,mt){if(_){var Lt=_.scrollTrigger,Pt=_.duration(),ee=Lt.end-Lt.start;K=Lt.start+ee*K/Pt,ot=Lt.start+ee*ot/Pt}P.refresh(!1,!1,{start:c0(K,J&&!!P._startClamp),end:c0(ot,J&&!!P._endClamp)},mt),P.update()},P.adjustPinSpacing=function(K){if(C&&K){var ot=C.indexOf(A.d)+1;C[ot]=parseFloat(C[ot])+K+gi,C[1]=parseFloat(C[1])+K+gi,Go(C)}},P.disable=function(K,ot){if(K!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ot||j&&j.pause(),B=0,At&&(At.uncache=1),st&&Mi(s,"refreshInit",st),wt&&(wt.pause(),ct.tween&&ct.tween.kill()&&(ct.tween=0)),!D)){for(var J=fe.length;J--;)if(fe[J].scroller===O&&fe[J]!==P)return;Mi(O,"resize",al),D||Mi(O,"scroll",ko)}},P.kill=function(K,ot){P.disable(K,ot),j&&!ot&&j.kill(),l&&delete Df[l];var J=fe.indexOf(P);J>=0&&fe.splice(J,1),J===ji&&rh>0&&ji--,J=0,fe.forEach(function(mt){return mt.scroller===P.scroller&&(J=1)}),J||tn||dr||(P.scroll.rec=0),n&&(n.scrollTrigger=null,K&&n.revert({kill:!1}),ot||n.kill()),Ct&&[Ct,se,it,Wt].forEach(function(mt){return mt.parentNode&&mt.parentNode.removeChild(mt)}),fl===P&&(fl=0),c&&(At&&(At.uncache=1),J=0,fe.forEach(function(mt){return mt.pin===c&&J++}),J||(At.spacer=0)),i.onKill&&i.onKill(P)},fe.push(P),P.enable(!1,!1),I&&I(P),n&&n.add&&!ue){var V=P.update;P.update=function(){P.update=V,ae.cache++,Ft||St||P.refresh()},Ut.delayedCall(.01,P.update),ue=.01,Ft=St=0}else P.refresh();c&&FM()},s.register=function(i){return zo||(Ut=i||R0(),A0()&&window.document&&s.enable(),zo=sl),zo},s.defaults=function(i){if(i)for(var n in i)Qc[n]=i[n];return Qc},s.disable=function(i,n){sl=0,fe.forEach(function(o){return o[n?"kill":"disable"](i)}),Mi(pe,"wheel",ko),Mi(Le,"scroll",ko),clearInterval(qc),Mi(Le,"touchcancel",ds),Mi(Ce,"touchstart",ds),Jc(Mi,Le,"pointerdown,touchstart,mousedown",h0),Jc(Mi,Le,"pointerup,touchend,mouseup",u0),lh.kill(),Zc(Mi);for(var r=0;r<ae.length;r+=3)Kc(Mi,ae[r],ae[r+1]),Kc(Mi,ae[r],ae[r+2])},s.enable=function(){if(pe=window,Le=document,Mn=Le.documentElement,Ce=Le.body,Ut){if(pl=Ut.utils.toArray,ll=Ut.utils.clamp,If=Ut.core.context||ds,bf=Ut.core.suppressOverwrites||ds,Uf=pe.history.scrollRestoration||"auto",Nf=pe.pageYOffset||0,Ut.core.globals("ScrollTrigger",s),Ce){sl=1,Vo=document.createElement("div"),Vo.style.height="100vh",Vo.style.position="absolute",B0(),CM(),ii.register(Ut),s.isTouch=ii.isTouch,ur=ii.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Pf=ii.isTouch===1,Si(pe,"wheel",ko),Ff=[pe,Le,Mn,Ce],Ut.matchMedia?(s.matchMedia=function(u){var f=Ut.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Ut.addEventListener("matchMediaInit",function(){F0(),Gf()}),Ut.addEventListener("matchMediaRevert",function(){return O0()}),Ut.addEventListener("matchMedia",function(){Jr(0,1),io("matchMedia")}),Ut.matchMedia().add("(orientation: portrait)",function(){return Ef(),Ef})):console.warn("Requires GSAP 3.11.0 or later"),Ef(),Si(Le,"scroll",ko);var i=Ce.hasAttribute("style"),n=Ce.style,r=n.borderTopStyle,o=Ut.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Ns(Ce),ai.m=Math.round(a.top+ai.sc())||0,ki.m=Math.round(a.left+ki.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),i||(Ce.setAttribute("style",""),Ce.removeAttribute("style")),qc=setInterval(p0,250),Ut.delayedCall(.5,function(){return $c=0}),Si(Le,"touchcancel",ds),Si(Ce,"touchstart",ds),Jc(Si,Le,"pointerdown,touchstart,mousedown",h0),Jc(Si,Le,"pointerup,touchend,mouseup",u0),Cf=Ut.utils.checkPrefix("transform"),oh.push(Cf),zo=Hi(),lh=Ut.delayedCall(.2,Jr).pause(),Ho=[Le,"visibilitychange",function(){var u=pe.innerWidth,f=pe.innerHeight;Le.hidden?(o0=u,a0=f):(o0!==u||a0!==f)&&al()},Le,"DOMContentLoaded",Jr,pe,"load",Jr,pe,"resize",al],Zc(Si),fe.forEach(function(u){return u.enable(0,1)}),l=0;l<ae.length;l+=3)Kc(Mi,ae[l],ae[l+1]),Kc(Mi,ae[l],ae[l+2])}else if(Le){var h=function u(){s.enable(),Le.removeEventListener("DOMContentLoaded",u)};Le.addEventListener("DOMContentLoaded",h)}}},s.config=function(i){"limitCallbacks"in i&&(wf=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(qc)||(qc=n)&&setInterval(p0,n),"ignoreMobileResize"in i&&(Pf=s.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Zc(Mi)||Zc(Si,i.autoRefreshEvents||"none"),w0=(i.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(i,n){var r=Ki(i),o=ae.indexOf(r),a=to(r);~o&&ae.splice(o,a?6:2),n&&(a?Zn.unshift(pe,n,Ce,n,Mn,n):Zn.unshift(r,n))},s.clearMatchMedia=function(i){fe.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},s.isInViewport=function(i,n,r){var o=(yn(i)?Ki(i):i).getBoundingClientRect(),a=o[r?Kr:Qr]*n||0;return r?o.right-a>0&&o.left+a<pe.innerWidth:o.bottom-a>0&&o.top+a<pe.innerHeight},s.positionInViewport=function(i,n,r){yn(i)&&(i=Ki(i));var o=i.getBoundingClientRect(),a=o[r?Kr:Qr],l=n==null?a/2:n in hh?hh[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return r?(o.left+l)/pe.innerWidth:(o.top+l)/pe.innerHeight},s.killAll=function(i){if(fe.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var n=eo.killAll||[];eo={},n.forEach(function(r){return r()})}},s})();jt.version="3.15.1";jt.saveStyles=function(s){return s?pl(s).forEach(function(t){if(t&&t.style){var e=vn.indexOf(t);e>=0&&vn.splice(e,5),vn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ut.core.getCache(t),If())}}):vn};jt.revert=function(s,t){return Gf(!s,t)};jt.create=function(s,t){return new jt(s,t)};jt.refresh=function(s){return s?al(!0):(zo||jt.register())&&Jr(!0)};jt.update=function(s){return++ae.cache&&Os(s===!0?2:0)};jt.clearScrollMemory=U0;jt.maxScroll=function(s,t){return fs(s,t?ki:ai)};jt.getScrollFunc=function(s,t){return Ls(Ki(s),t?ki:ai)};jt.getById=function(s){return Df[s]};jt.getAll=function(){return fe.filter(function(s){return s.vars.id!=="ScrollSmoother"})};jt.isScrolling=function(){return!!Un};jt.snapDirectional=Vf;jt.addEventListener=function(s,t){var e=eo[s]||(eo[s]=[]);~e.indexOf(t)||e.push(t)};jt.removeEventListener=function(s,t){var e=eo[s],i=e&&e.indexOf(t);i>=0&&e.splice(i,1)};jt.batch=function(s,t){var e=[],i={},n=t.interval||.016,r=t.batchMax||1e9,o=function(h,u){var f=[],d=[],c=Ut.delayedCall(n,function(){u(f,d),f=[],d=[]}).pause();return function(p){f.length||c.restart(!0),f.push(p.trigger),d.push(p),r<=f.length&&c.progress(1)}},a;for(a in t)i[a]=a.substr(0,2)==="on"&&Vi(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Vi(r)&&(r=r(),Si(jt,"refresh",function(){return r=t.batchMax()})),pl(s).forEach(function(l){var h={};for(a in i)h[a]=i[a];h.trigger=l,e.push(jt.create(h))}),e};y0=function(t,e,i,n){return e>n?t(n):e<0&&t(0),i>n?(n-e)/(i-e):i<0?e/(e-i):1},Rf=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(ii.isTouch?" pinch-zoom":""):"none",t===Mn&&s(Ce,e)},ih={auto:1,scroll:1},HM=function(t){var e=t.event,i=t.target,n=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Ut.core.getCache(r),a=Hi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Ce&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(ih[(l=Fn(r)).overflowY]||ih[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==i&&!to(r)&&(ih[(l=Fn(r)).overflowY]||ih[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},z0=function(t,e,i,n){return ii.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:n=n&&HM,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&Si(Le,ii.eventTypes[0],S0,!1,!0)},onDisable:function(){return Mi(Le,ii.eventTypes[0],S0,!0)}})},VM=/(input|label|select|textarea)/i,S0=function(t){var e=VM.test(t.target.tagName);(e||M0)&&(t._gsapAllow=!0,M0=e)},GM=function(t){Zr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,i=e.normalizeScrollX,n=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,h=Ki(t.target)||Mn,u=Ut.core.globals().ScrollSmoother,f=u&&u.get(),d=ur&&(t.content&&Ki(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),c=Ls(h,ai),p=Ls(h,ki),x=1,m=(ii.isTouch&&pe.visualViewport?pe.visualViewport.scale*pe.visualViewport.width:pe.outerWidth)/pe.innerWidth,g=0,v=Vi(n)?function(){return n(a)}:function(){return n||2.8},w,y,b=z0(h,t.type,!0,r),S=function(){return y=!1},_=ds,M=ds,R=function(){l=fs(h,ai),M=ll(ur?1:0,l),i&&(_=ll(0,fs(h,ki))),w=jr},A=function(){d._gsap.y=rl(parseFloat(d._gsap.y)+c.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},N=function(){if(y){requestAnimationFrame(S);var G=rl(a.deltaY/2),Y=M(c.v-G);if(d&&Y!==c.v+c.offset){c.offset=Y-c.v;var P=rl((parseFloat(d&&d._gsap.y)||0)-c.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",c.cacheID=ae.cache,Os()}return!0}c.offset&&A(),y=!0},O,L,D,k,z=function(){R(),O.isActive()&&O.vars.scrollY>l&&(c()>l?O.progress(1)&&c(l):O.resetTo("scrollY",l))};return d&&Ut.set(d,{y:"+=0"}),t.ignoreCheck=function(U){return ur&&U.type==="touchmove"&&N(U)||x>1.05&&U.type!=="touchstart"||a.isGesturing||U.touches&&U.touches.length>1},t.onPress=function(){y=!1;var U=x;x=rl((pe.visualViewport&&pe.visualViewport.scale||1)/m),O.pause(),U!==x&&Rf(h,x>1.01?!0:i?!1:"x"),L=p(),D=c(),R(),w=jr},t.onRelease=t.onGestureStart=function(U,G){if(c.offset&&A(),!G)k.restart(!0);else{ae.cache++;var Y=v(),P,st;i&&(P=p(),st=P+Y*.05*-U.velocityX/.227,Y*=y0(p,P,st,fs(h,ki)),O.vars.scrollX=_(st)),P=c(),st=P+Y*.05*-U.velocityY/.227,Y*=y0(c,P,st,fs(h,ai)),O.vars.scrollY=M(st),O.invalidate().duration(Y).play(.01),(ur&&O.vars.scrollY>=l||P>=l-1)&&Ut.to({},{onUpdate:z,duration:Y})}o&&o(U)},t.onWheel=function(){O._ts&&O.pause(),Hi()-g>1e3&&(w=0,g=Hi())},t.onChange=function(U,G,Y,P,st){if(jr!==w&&R(),G&&i&&p(_(P[2]===G?L+(U.startX-U.x):p()+G-P[1])),Y){c.offset&&A();var ht=st[2]===Y,Mt=ht?D+U.startY-U.y:c()+Y-st[1],Z=M(Mt);ht&&Mt!==Z&&(D+=Z-Mt),c(Z)}(Y||G)&&Os()},t.onEnable=function(){Rf(h,i?!1:"x"),jt.addEventListener("refresh",z),Si(pe,"resize",z),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=p.smooth=!1),b.enable()},t.onDisable=function(){Rf(h,!0),Mi(pe,"resize",z),jt.removeEventListener("refresh",z),b.kill()},t.lockAxis=t.lockAxis!==!1,a=new ii(t),a.iOS=ur,ur&&!c()&&c(1),ur&&Ut.ticker.add(ds),k=a._dc,O=Ut.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:k0(c,c(),function(){return O.pause()})},onUpdate:Os,onComplete:k.vars.onComplete}),a};jt.sort=function(s){if(Vi(s))return fe.sort(s);var t=pe.pageYOffset||0;return jt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+pe.innerHeight}),fe.sort(s||function(e,i){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};jt.observe=function(s){return new ii(s)};jt.normalizeScroll=function(s){if(typeof s>"u")return Qi;if(s===!0&&Qi)return Qi.enable();if(s===!1){Qi&&Qi.kill(),Qi=s;return}var t=s instanceof ii?s:GM(s);return Qi&&Qi.target===t.target&&Qi.kill(),to(t.target)&&(Qi=t),t};jt.core={_getVelocityProp:Yc,_inputObserver:z0,_scrollers:ae,_proxies:Zn,bridge:{ss:function(){Un||io("scrollStart"),Un=Hi()},ref:function(){return zi}}};R0()&&Ut.registerPlugin(jt)});function pr(s,t,e,i){if(!s||!s.parentNode||(Fs||G0(s)).documentElement===s)return new fr;var n=WM(s),r=$f(s),o=r?W0:X0,a=JM(s,e),l=o[0].getBoundingClientRect(),h=o[1].getBoundingClientRect(),u=o[2].getBoundingClientRect(),f=a.parentNode,d=!i&&qM(s),c=new fr((h.left-l.left)/100,(h.top-l.top)/100,(u.left-l.left)/100,(u.top-l.top)/100,l.left+(d?0:YM()),l.top+(d?0:XM()));if(f.removeChild(a),n)for(l=n.length;l--;)h=n[l],h.scaleX=h.scaleY=0,h.renderTransform(1,h);return t?c.inverse():c}var Fs,no,qf,ph,gl,dh,fh,_l,Jn,Yf,V0,G0,WM,W0,X0,XM,YM,$f,qM,Wf,$M,ZM,JM,Xf,fr,Y0=pn(()=>{Jn="transform",Yf=Jn+"Origin",G0=function(t){var e=t.ownerDocument||t;for(!(Jn in t.style)&&("msTransform"in t.style)&&(Jn="msTransform",Yf=Jn+"Origin");e.parentNode&&(e=e.parentNode););if(no=window,fh=new fr,e){Fs=e,qf=e.documentElement,ph=e.body,_l=Fs.createElementNS("http://www.w3.org/2000/svg","g"),_l.style.transform="none";var i=e.createElement("div"),n=e.createElement("div"),r=e&&(e.body||e.firstElementChild);r&&r.appendChild&&(r.appendChild(i),i.appendChild(n),i.style.position="static",i.style.transform="translate3d(0,0,1px)",V0=n.offsetParent!==i,r.removeChild(i))}return e},WM=function(t){for(var e,i;t&&t!==ph;)i=t._gsap,i&&i.uncache&&i.get(t,"x"),i&&!i.scaleX&&!i.scaleY&&i.renderTransform&&(i.scaleX=i.scaleY=1e-4,i.renderTransform(1,i),e?e.push(i):e=[i]),t=t.parentNode;return e},W0=[],X0=[],XM=function(){return no.pageYOffset||Fs.scrollTop||qf.scrollTop||ph.scrollTop||0},YM=function(){return no.pageXOffset||Fs.scrollLeft||qf.scrollLeft||ph.scrollLeft||0},$f=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},qM=function s(t){if(no.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return s(t)},Wf=function s(t,e){if(t.parentNode&&(Fs||G0(t))){var i=$f(t),n=i?i.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",r=i?e?"rect":"g":"div",o=e!==2?0:100,a=e===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},h=Fs.createElementNS?Fs.createElementNS(n.replace(/^https/,"http"),r):Fs.createElement(r);return e&&(i?(dh||(dh=s(t)),h.setAttribute("width",.01),h.setAttribute("height",.01),h.setAttribute("transform","translate("+o+","+a+")"),h.setAttribute("fill","transparent"),dh.appendChild(h)):(gl||(gl=s(t),Object.assign(gl.style,l)),Object.assign(h.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),gl.appendChild(h))),h}throw"Need document and parent."},$M=function(t){for(var e=new fr,i=0;i<t.numberOfItems;i++)e.multiply(t.getItem(i).matrix);return e},ZM=function(t){var e=t.getCTM(),i;return e||(i=t.style[Jn],t.style[Jn]="none",t.appendChild(_l),e=_l.getCTM(),t.removeChild(_l),i?t.style[Jn]=i:t.style.removeProperty(Jn.replace(/([A-Z])/g,"-$1").toLowerCase())),e||fh.clone()},JM=function(t,e){var i=$f(t),n=t===i,r=i?W0:X0,o=t.parentNode,a=o&&!i&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,h,u,f,d,c;if(t===no)return t;if(r.length||r.push(Wf(t,1),Wf(t,2),Wf(t,3)),l=i?dh:gl,i)n?(u=ZM(t),f=-u.e/u.a,d=-u.f/u.d,h=fh):t.getBBox?(u=t.getBBox(),h=t.transform?t.transform.baseVal:{},h=h.numberOfItems?h.numberOfItems>1?$M(h):h.getItem(0).matrix:fh,f=h.a*u.x+h.c*u.y,d=h.b*u.x+h.d*u.y):(h=new fr,f=d=0),e&&t.tagName.toLowerCase()==="g"&&(f=d=0),(n||!t.getBoundingClientRect().width?i:o).appendChild(l),l.setAttribute("transform","matrix("+h.a+","+h.b+","+h.c+","+h.d+","+(h.e+f)+","+(h.f+d)+")");else{if(f=d=0,V0)for(h=t.offsetParent,u=t;u&&(u=u.parentNode)&&u!==h&&u.parentNode;)(no.getComputedStyle(u)[Jn]+"").length>4&&(f=u.offsetLeft,d=u.offsetTop,u=0);if(c=no.getComputedStyle(t),c.position!=="absolute"&&c.position!=="fixed")for(h=t.offsetParent;o&&o!==h;)f+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;u=l.style,u.top=t.offsetTop-d+"px",u.left=t.offsetLeft-f+"px",u[Jn]=c[Jn],u[Yf]=c[Yf],u.position=c.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},Xf=function(t,e,i,n,r,o,a){return t.a=e,t.b=i,t.c=n,t.d=r,t.e=o,t.f=a,t},fr=(function(){function s(e,i,n,r,o,a){e===void 0&&(e=1),i===void 0&&(i=0),n===void 0&&(n=0),r===void 0&&(r=1),o===void 0&&(o=0),a===void 0&&(a=0),Xf(this,e,i,n,r,o,a)}var t=s.prototype;return t.inverse=function(){var i=this.a,n=this.b,r=this.c,o=this.d,a=this.e,l=this.f,h=i*o-n*r||1e-10;return Xf(this,o/h,-n/h,-r/h,i/h,(r*l-o*a)/h,-(i*l-n*a)/h)},t.multiply=function(i){var n=this.a,r=this.b,o=this.c,a=this.d,l=this.e,h=this.f,u=i.a,f=i.c,d=i.b,c=i.d,p=i.e,x=i.f;return Xf(this,u*n+d*o,u*r+d*a,f*n+c*o,f*r+c*a,l+p*n+x*o,h+p*r+x*a)},t.clone=function(){return new s(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(i){var n=this.a,r=this.b,o=this.c,a=this.d,l=this.e,h=this.f;return n===i.a&&r===i.b&&o===i.c&&a===i.d&&l===i.e&&h===i.f},t.apply=function(i,n){n===void 0&&(n={});var r=i.x,o=i.y,a=this.a,l=this.b,h=this.c,u=this.d,f=this.e,d=this.f;return n.x=r*a+o*h+f||0,n.y=r*l+o*u+d||0,n},s})()});function q0(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function KM(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Se,Be,bn,Qn,ks,Zf,Bs,tp,vl,_r,s_,ep,wl,rp,yl,Sn,Ml,_h,r_,ip,vh,o_,a_,gr,Sl,Kn,xh,bl,np,en,xl,mh,$0,so,QM,mr,oo,qo,jM,tS,Z0,Xo,Us,l_,eS,J0,c_,iS,K0,Q0,nS,_i,ci,Bn,sS,rS,j0,$o,Zo,t_,e_,Jo,i_,Jf,Kf,Tl,ro,Yo,si,n_,kn,oS,Qf,aS,gh,lS,h_,sp,cS,jf,hS,xr,u_=pn(()=>{Y0();vh=0,o_=function(){return typeof window<"u"},a_=function(){return Se||o_()&&(Se=window.gsap)&&Se.registerPlugin&&Se},gr=function(t){return typeof t=="function"},Sl=function(t){return typeof t=="object"},Kn=function(t){return typeof t>"u"},xh=function(){return!1},bl="transform",np="transformOrigin",en=function(t){return Math.round(t*1e4)/1e4},xl=Array.isArray,mh=function(t,e){var i=bn.createElementNS?bn.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):bn.createElement(t);return i.style?i:bn.createElement(t)},$0=180/Math.PI,so=1e20,QM=new fr,mr=Date.now||function(){return new Date().getTime()},oo=[],qo={},jM=0,tS=/^(?:a|input|textarea|button|select)$/i,Z0=0,Xo={},Us={},l_=function(t,e){var i={},n;for(n in t)i[n]=e?t[n]*e:t[n];return i},eS=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},J0=function s(t,e){for(var i=t.length,n;i--;)e?t[i].style.touchAction=e:t[i].style.removeProperty("touch-action"),n=t[i].children,n&&n.length&&s(n,e)},c_=function(){return oo.forEach(function(t){return t()})},iS=function(t){oo.push(t),oo.length===1&&Se.ticker.add(c_)},K0=function(){return!oo.length&&Se.ticker.remove(c_)},Q0=function(t){for(var e=oo.length;e--;)oo[e]===t&&oo.splice(e,1);Se.to(K0,{overwrite:!0,delay:15,duration:0,onComplete:K0,data:"_draggable"})},nS=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},_i=function(t,e,i,n){if(t.addEventListener){var r=wl[e];n=n||(s_?{passive:!1}:null),t.addEventListener(r||e,i,n),r&&e!==r&&t.addEventListener(e,i,n)}},ci=function(t,e,i,n){if(t.removeEventListener){var r=wl[e];t.removeEventListener(r||e,i,n),r&&e!==r&&t.removeEventListener(e,i,n)}},Bn=function(t){t.preventDefault&&t.preventDefault(),t.preventManipulation&&t.preventManipulation()},sS=function(t,e){for(var i=t.length;i--;)if(t[i].identifier===e)return!0},rS=function s(t){rp=t.touches&&vh<t.touches.length,ci(t.target,"touchend",s)},j0=function(t){rp=t.touches&&vh<t.touches.length,_i(t.target,"touchend",rS)},$o=function(t){return Be.pageYOffset||t.scrollTop||t.documentElement.scrollTop||t.body.scrollTop||0},Zo=function(t){return Be.pageXOffset||t.scrollLeft||t.documentElement.scrollLeft||t.body.scrollLeft||0},t_=function s(t,e){_i(t,"scroll",e),Jo(t.parentNode)||s(t.parentNode,e)},e_=function s(t,e){ci(t,"scroll",e),Jo(t.parentNode)||s(t.parentNode,e)},Jo=function(t){return!t||t===Qn||t.nodeType===9||t===bn.body||t===Be||!t.nodeType||!t.parentNode},i_=function(t,e){var i=e==="x"?"Width":"Height",n="scroll"+i,r="client"+i;return Math.max(0,Jo(t)?Math.max(Qn[n],ks[n])-(Be["inner"+i]||Qn[r]||ks[r]):t[n]-t[r])},Jf=function s(t,e){var i=i_(t,"x"),n=i_(t,"y");Jo(t)?t=Us:s(t.parentNode,e),t._gsMaxScrollX=i,t._gsMaxScrollY=n,e||(t._gsScrollX=t.scrollLeft||0,t._gsScrollY=t.scrollTop||0)},Kf=function(t,e,i){var n=t.style;n&&(Kn(n[e])&&(e=vl(e,t)||e),i==null?n.removeProperty&&n.removeProperty(e.replace(/([A-Z])/g,"-$1").toLowerCase()):n[e]=i)},Tl=function(t){return Be.getComputedStyle(t instanceof Element?t:t.host||(t.parentNode||{}).host||t)},ro={},Yo=function(t){if(t===Be)return ro.left=ro.top=0,ro.width=ro.right=Qn.clientWidth||t.innerWidth||ks.clientWidth||0,ro.height=ro.bottom=(t.innerHeight||0)-20<Qn.clientHeight?Qn.clientHeight:t.innerHeight||ks.clientHeight||0,ro;var e=t.ownerDocument||bn,i=Kn(t.pageX)?!t.nodeType&&!Kn(t.left)&&!Kn(t.top)?t:_r(t)[0].getBoundingClientRect():{left:t.pageX-Zo(e),top:t.pageY-$o(e),right:t.pageX-Zo(e)+1,bottom:t.pageY-$o(e)+1};return Kn(i.right)&&!Kn(i.width)?(i.right=i.left+i.width,i.bottom=i.top+i.height):Kn(i.width)&&(i={width:i.right-i.left,height:i.bottom-i.top,right:i.right,left:i.left,bottom:i.bottom,top:i.top}),i},si=function(t,e,i){var n=t.vars,r=n[i],o=t._listeners[e],a;return gr(r)&&(a=r.apply(n.callbackScope||t,n[i+"Params"]||[t.pointerEvent])),o&&t.dispatchEvent(e)===!1&&(a=!1),a},n_=function(t,e){var i=_r(t)[0],n,r,o;return!i.nodeType&&i!==Be?Kn(t.left)?(r=t.min||t.minX||t.minRotation||0,n=t.min||t.minY||0,{left:r,top:n,width:(t.max||t.maxX||t.maxRotation||0)-r,height:(t.max||t.maxY||0)-n}):(o={x:0,y:0},{left:t.left-o.x,top:t.top-o.y,width:t.width,height:t.height}):oS(i,e)},kn={},oS=function(t,e){e=_r(e)[0];var i=t.getBBox&&t.ownerSVGElement,n=t.ownerDocument||bn,r,o,a,l,h,u,f,d,c,p,x,m,g;if(t===Be)a=$o(n),r=Zo(n),o=r+(n.documentElement.clientWidth||t.innerWidth||n.body.clientWidth||0),l=a+((t.innerHeight||0)-20<n.documentElement.clientHeight?n.documentElement.clientHeight:t.innerHeight||n.body.clientHeight||0);else{if(e===Be||Kn(e))return t.getBoundingClientRect();r=a=0,i?(p=t.getBBox(),x=p.width,m=p.height):(t.viewBox&&(p=t.viewBox.baseVal)&&(r=p.x||0,a=p.y||0,x=p.width,m=p.height),x||(g=Tl(t),p=g.boxSizing==="border-box",x=(parseFloat(g.width)||t.clientWidth||0)+(p?0:parseFloat(g.borderLeftWidth)+parseFloat(g.borderRightWidth)),m=(parseFloat(g.height)||t.clientHeight||0)+(p?0:parseFloat(g.borderTopWidth)+parseFloat(g.borderBottomWidth)))),o=x,l=m}return t===e?{left:r,top:a,width:o-r,height:l-a}:(h=pr(e,!0).multiply(pr(t)),u=h.apply({x:r,y:a}),f=h.apply({x:o,y:a}),d=h.apply({x:o,y:l}),c=h.apply({x:r,y:l}),r=Math.min(u.x,f.x,d.x,c.x),a=Math.min(u.y,f.y,d.y,c.y),{left:r,top:a,width:Math.max(u.x,f.x,d.x,c.x)-r,height:Math.max(u.y,f.y,d.y,c.y)-a})},Qf=function(t,e,i,n,r,o){var a={},l,h,u;if(e)if(r!==1&&e instanceof Array){if(a.end=l=[],u=e.length,Sl(e[0]))for(h=0;h<u;h++)l[h]=l_(e[h],r);else for(h=0;h<u;h++)l[h]=e[h]*r;i+=1.1,n-=1.1}else gr(e)?a.end=function(f){var d=e.call(t,f),c,p;if(r!==1)if(Sl(d)){c={};for(p in d)c[p]=d[p]*r;d=c}else d*=r;return d}:a.end=e;return(i||i===0)&&(a.max=i),(n||n===0)&&(a.min=n),o&&(a.velocity=0),a},aS=function s(t){var e;return!t||!t.getAttribute||t===ks?!1:(e=t.getAttribute("data-clickable"))==="true"||e!=="false"&&(tS.test(t.nodeName+"")||t.getAttribute("contentEditable")==="true")?!0:s(t.parentNode)},gh=function(t,e){for(var i=t.length,n;i--;)n=t[i],n.ondragstart=n.onselectstart=e?null:xh,Se.set(n,{lazy:!0,userSelect:e?"text":"none"})},lS=function s(t){if(Tl(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return s(t)},cS=function(t,e){t=Se.utils.toArray(t)[0],e=e||{};var i=document.createElement("div"),n=i.style,r=t.firstChild,o=0,a=0,l=t.scrollTop,h=t.scrollLeft,u=t.scrollWidth,f=t.scrollHeight,d=0,c=0,p=0,x,m,g,v,w,y;h_&&e.force3D!==!1?(w="translate3d(",y="px,0px)"):bl&&(w="translate(",y="px)"),this.scrollTop=function(b,S){if(!arguments.length)return-this.top();this.top(-b,S)},this.scrollLeft=function(b,S){if(!arguments.length)return-this.left();this.left(-b,S)},this.left=function(b,S){if(!arguments.length)return-(t.scrollLeft+a);var _=t.scrollLeft-h,M=a;if((_>2||_<-2)&&!S){h=t.scrollLeft,Se.killTweensOf(this,{left:1,scrollLeft:1}),this.left(-h),e.onKill&&e.onKill();return}b=-b,b<0?(a=b-.5|0,b=0):b>c?(a=b-c|0,b=c):a=0,(a||M)&&(this._skip||(n[bl]=w+-a+"px,"+-o+y),a+d>=0&&(n.paddingRight=a+d+"px")),t.scrollLeft=b|0,h=t.scrollLeft},this.top=function(b,S){if(!arguments.length)return-(t.scrollTop+o);var _=t.scrollTop-l,M=o;if((_>2||_<-2)&&!S){l=t.scrollTop,Se.killTweensOf(this,{top:1,scrollTop:1}),this.top(-l),e.onKill&&e.onKill();return}b=-b,b<0?(o=b-.5|0,b=0):b>p?(o=b-p|0,b=p):o=0,(o||M)&&(this._skip||(n[bl]=w+-a+"px,"+-o+y)),t.scrollTop=b|0,l=t.scrollTop},this.maxScrollTop=function(){return p},this.maxScrollLeft=function(){return c},this.disable=function(){for(r=i.firstChild;r;)v=r.nextSibling,t.appendChild(r),r=v;t===i.parentNode&&t.removeChild(i)},this.enable=function(){if(r=t.firstChild,r!==i){for(;r;)v=r.nextSibling,i.appendChild(r),r=v;t.appendChild(i),this.calibrate()}},this.calibrate=function(b){var S=t.clientWidth===x,_,M,R;l=t.scrollTop,h=t.scrollLeft,!(S&&t.clientHeight===m&&i.offsetHeight===g&&u===t.scrollWidth&&f===t.scrollHeight&&!b)&&((o||a)&&(M=this.left(),R=this.top(),this.left(-t.scrollLeft),this.top(-t.scrollTop)),_=Tl(t),(!S||b)&&(n.display="block",n.width="auto",n.paddingRight="0px",d=Math.max(0,t.scrollWidth-t.clientWidth),d&&(d+=parseFloat(_.paddingLeft)+(sp?parseFloat(_.paddingRight):0))),n.display="inline-block",n.position="relative",n.overflow="visible",n.verticalAlign="top",n.boxSizing="content-box",n.width="100%",n.paddingRight=d+"px",sp&&(n.paddingBottom=_.paddingBottom),x=t.clientWidth,m=t.clientHeight,u=t.scrollWidth,f=t.scrollHeight,c=t.scrollWidth-x,p=t.scrollHeight-m,g=i.offsetHeight,n.display="block",(M||R)&&(this.left(M),this.top(R)))},this.content=i,this.element=t,this._skip=!1,this.enable()},jf=function(t){if(o_()&&document.body){var e=window&&window.navigator;Be=window,bn=document,Qn=bn.documentElement,ks=bn.body,Zf=mh("div"),_h=!!window.PointerEvent,Bs=mh("div"),Bs.style.cssText="visibility:hidden;height:1px;top:-1px;pointer-events:none;position:relative;clear:both;cursor:grab",Ml=Bs.style.cursor==="grab"?"grab":"move",yl=e&&e.userAgent.toLowerCase().indexOf("android")!==-1,ep="ontouchstart"in Qn&&"orientation"in Be||e&&(e.MaxTouchPoints>0||e.msMaxTouchPoints>0),sp=(function(){var i=mh("div"),n=mh("div"),r=n.style,o=ks,a;return r.display="inline-block",r.position="relative",i.style.cssText="width:90px;height:40px;padding:10px;overflow:auto;visibility:hidden",i.appendChild(n),o.appendChild(i),a=n.offsetHeight+18>i.scrollHeight,o.removeChild(i),a})(),wl=(function(i){for(var n=i.split(","),r=("onpointerdown"in Zf?"pointerdown,pointermove,pointerup,pointercancel":"onmspointerdown"in Zf?"MSPointerDown,MSPointerMove,MSPointerUp,MSPointerCancel":i).split(","),o={},a=4;--a>-1;)o[n[a]]=r[a],o[r[a]]=n[a];try{Qn.addEventListener("test",null,Object.defineProperty({},"passive",{get:function(){s_=1}}))}catch{}return o})("touchstart,touchmove,touchend,touchcancel"),_i(bn,"touchcancel",xh),_i(Be,"touchmove",xh),ks&&ks.addEventListener("touchstart",xh),_i(bn,"contextmenu",function(){for(var i in qo)qo[i].isPressed&&qo[i].endDrag()}),Se=tp=a_()}Se?(Sn=Se.plugins.inertia,r_=Se.core.context||function(){},vl=Se.utils.checkPrefix,bl=vl(bl),np=vl(np),_r=Se.utils.toArray,ip=Se.core.getStyleSaver,h_=!!vl("perspective")):t&&console.warn("Please gsap.registerPlugin(Draggable)")},hS=(function(){function s(e){this._listeners={},this.target=e||this}var t=s.prototype;return t.addEventListener=function(i,n){var r=this._listeners[i]||(this._listeners[i]=[]);~r.indexOf(n)||r.push(n)},t.removeEventListener=function(i,n){var r=this._listeners[i],o=r&&r.indexOf(n);o>=0&&r.splice(o,1)},t.dispatchEvent=function(i){var n=this,r;return(this._listeners[i]||[]).forEach(function(o){return o.call(n,{type:i,target:n.target})===!1&&(r=!1)}),r},s})(),xr=(function(s){KM(t,s);function t(e,i){var n;n=s.call(this)||this,tp||jf(1),e=_r(e)[0],n.styles=ip&&ip(e,"transform,left,top"),Sn||(Sn=Se.plugins.inertia),n.vars=i=l_(i||{}),n.target=e,n.x=n.y=n.rotation=0,n.dragResistance=parseFloat(i.dragResistance)||0,n.edgeResistance=isNaN(i.edgeResistance)?1:parseFloat(i.edgeResistance)||0,n.lockAxis=i.lockAxis,n.autoScroll=i.autoScroll||0,n.lockedAxis=null,n.allowEventDefault=!!i.allowEventDefault,Se.getProperty(e,"x");var r=(i.type||"x,y").toLowerCase(),o=~r.indexOf("x")||~r.indexOf("y"),a=r.indexOf("rotation")!==-1,l=a?"rotation":o?"x":"left",h=o?"y":"top",u=!!(~r.indexOf("x")||~r.indexOf("left")||r==="scroll"),f=!!(~r.indexOf("y")||~r.indexOf("top")||r==="scroll"),d=i.minimumMovement||2,c=q0(n),p=_r(i.trigger||i.handle||e),x={},m=0,g=!1,v=i.autoScrollMarginTop||40,w=i.autoScrollMarginRight||40,y=i.autoScrollMarginBottom||40,b=i.autoScrollMarginLeft||40,S=i.clickableTest||aS,_=0,M=e._gsap||Se.core.getCache(e),R=lS(e),A=function(I,$){return parseFloat(M.get(e,I,$))},N=e.ownerDocument||bn,O,L,D,k,z,U,G,Y,P,st,ht,Mt,Z,dt,ft,gt,ct,At,ne,bt,Gt,Ft,St,Ct,se,it,Wt,Ie,Re,ue,xe,Xe,W,be=function(I){return Bn(I),I.stopImmediatePropagation&&I.stopImmediatePropagation(),!1},re=function et(I){if(c.autoScroll&&c.isDragging&&(g||ct)){var $=e,F=c.autoScroll*15,q,V,K,ot,J,mt,Lt,Pt;for(g=!1,Us.scrollTop=Be.pageYOffset!=null?Be.pageYOffset:N.documentElement.scrollTop!=null?N.documentElement.scrollTop:N.body.scrollTop,Us.scrollLeft=Be.pageXOffset!=null?Be.pageXOffset:N.documentElement.scrollLeft!=null?N.documentElement.scrollLeft:N.body.scrollLeft,ot=c.pointerX-Us.scrollLeft,J=c.pointerY-Us.scrollTop;$&&!V;)V=Jo($.parentNode),q=V?Us:$.parentNode,K=V?{bottom:Math.max(Qn.clientHeight,Be.innerHeight||0),right:Math.max(Qn.clientWidth,Be.innerWidth||0),left:0,top:0}:q.getBoundingClientRect(),mt=Lt=0,f&&(Pt=q._gsMaxScrollY-q.scrollTop,Pt<0?Lt=Pt:J>K.bottom-y&&Pt?(g=!0,Lt=Math.min(Pt,F*(1-Math.max(0,K.bottom-J)/y)|0)):J<K.top+v&&q.scrollTop&&(g=!0,Lt=-Math.min(q.scrollTop,F*(1-Math.max(0,J-K.top)/v)|0)),Lt&&(q.scrollTop+=Lt)),u&&(Pt=q._gsMaxScrollX-q.scrollLeft,Pt<0?mt=Pt:ot>K.right-w&&Pt?(g=!0,mt=Math.min(Pt,F*(1-Math.max(0,K.right-ot)/w)|0)):ot<K.left+b&&q.scrollLeft&&(g=!0,mt=-Math.min(q.scrollLeft,F*(1-Math.max(0,ot-K.left)/b)|0)),mt&&(q.scrollLeft+=mt)),V&&(mt||Lt)&&(Be.scrollTo(q.scrollLeft,q.scrollTop),lt(c.pointerX+mt,c.pointerY+Lt)),$=q}if(ct){var ee=c.x,ge=c.y;a?(c.deltaX=ee-parseFloat(M.rotation),c.rotation=ee,M.rotation=ee+"deg",M.renderTransform(1,M)):L?(f&&(c.deltaY=ge-L.top(),L.top(ge)),u&&(c.deltaX=ee-L.left(),L.left(ee))):o?(f&&(c.deltaY=ge-parseFloat(M.y),M.y=ge+"px"),u&&(c.deltaX=ee-parseFloat(M.x),M.x=ee+"px"),M.renderTransform(1,M)):(f&&(c.deltaY=ge-parseFloat(e.style.top||0),e.style.top=ge+"px"),u&&(c.deltaX=ee-parseFloat(e.style.left||0),e.style.left=ee+"px")),Y&&!I&&!Ie&&(Ie=!0,si(c,"drag","onDrag")===!1&&(u&&(c.x-=c.deltaX),f&&(c.y-=c.deltaY),et(!0)),Ie=!1)}ct=!1},Xt=function(I,$){var F=c.x,q=c.y,V,K;e._gsap||(M=Se.core.getCache(e)),M.uncache&&Se.getProperty(e,"x"),o?(c.x=parseFloat(M.x),c.y=parseFloat(M.y)):a?c.x=c.rotation=en(parseFloat(M.rotation)):L?(c.y=L.top(),c.x=L.left()):(c.y=parseFloat(e.style.top||(K=Tl(e))&&K.top)||0,c.x=parseFloat(e.style.left||(K||{}).left)||0),(ne||bt||Gt)&&!$&&(c.isDragging||c.isThrowing)&&(Gt&&(Xo.x=c.x,Xo.y=c.y,V=Gt(Xo),V.x!==c.x&&(c.x=V.x,ct=!0),V.y!==c.y&&(c.y=V.y,ct=!0)),ne&&(V=ne(c.x),V!==c.x&&(c.x=V,a&&(c.rotation=V),ct=!0)),bt&&(V=bt(c.y),V!==c.y&&(c.y=V),ct=!0)),ct&&re(!0),I||(c.deltaX=c.x-F,c.deltaY=c.y-q,si(c,"throwupdate","onThrowUpdate"))},xt=function(I,$,F,q){return $==null&&($=-so),F==null&&(F=so),gr(I)?function(V){var K=c.isPressed?1-c.edgeResistance:1;return I.call(c,(V>F?F+(V-F)*K:V<$?$+(V-$)*K:V)*q)*q}:xl(I)?function(V){for(var K=I.length,ot=0,J=so,mt,Lt;--K>-1;)mt=I[K],Lt=mt-V,Lt<0&&(Lt=-Lt),Lt<J&&mt>=$&&mt<=F&&(ot=K,J=Lt);return I[ot]}:isNaN(I)?function(V){return V}:function(){return I*q}},we=function(I,$,F,q,V,K,ot){return K=K&&K<so?K*K:so,gr(I)?function(J){var mt=c.isPressed?1-c.edgeResistance:1,Lt=J.x,Pt=J.y,ee,ge,Te;return J.x=Lt=Lt>F?F+(Lt-F)*mt:Lt<$?$+(Lt-$)*mt:Lt,J.y=Pt=Pt>V?V+(Pt-V)*mt:Pt<q?q+(Pt-q)*mt:Pt,ee=I.call(c,J),ee!==J&&(J.x=ee.x,J.y=ee.y),ot!==1&&(J.x*=ot,J.y*=ot),K<so&&(ge=J.x-Lt,Te=J.y-Pt,ge*ge+Te*Te>K&&(J.x=Lt,J.y=Pt)),J}:xl(I)?function(J){for(var mt=I.length,Lt=0,Pt=so,ee,ge,Te,oe;--mt>-1;)Te=I[mt],ee=Te.x-J.x,ge=Te.y-J.y,oe=ee*ee+ge*ge,oe<Pt&&(Lt=mt,Pt=oe);return Pt<=K?I[Lt]:J}:function(J){return J}},Bt=function(){var I,$,F,q;G=!1,L?(L.calibrate(),c.minX=ht=-L.maxScrollLeft(),c.minY=Z=-L.maxScrollTop(),c.maxX=st=c.maxY=Mt=0,G=!0):i.bounds&&(I=n_(i.bounds,e.parentNode),a?(c.minX=ht=I.left,c.maxX=st=I.left+I.width,c.minY=Z=c.maxY=Mt=0):!Kn(i.bounds.maxX)||!Kn(i.bounds.maxY)?(I=i.bounds,c.minX=ht=I.minX,c.minY=Z=I.minY,c.maxX=st=I.maxX,c.maxY=Mt=I.maxY):($=n_(e,e.parentNode),c.minX=ht=Math.round(A(l,"px")+I.left-$.left),c.minY=Z=Math.round(A(h,"px")+I.top-$.top),c.maxX=st=Math.round(ht+(I.width-$.width)),c.maxY=Mt=Math.round(Z+(I.height-$.height))),ht>st&&(c.minX=st,c.maxX=st=ht,ht=c.minX),Z>Mt&&(c.minY=Mt,c.maxY=Mt=Z,Z=c.minY),a&&(c.minRotation=ht,c.maxRotation=st),G=!0),i.liveSnap&&(F=i.liveSnap===!0?i.snap||{}:i.liveSnap,q=xl(F)||gr(F),a?(ne=xt(q?F:F.rotation,ht,st,1),bt=null):F.points?Gt=we(q?F:F.points,ht,st,Z,Mt,F.radius,L?-1:1):(u&&(ne=xt(q?F:F.x||F.left||F.scrollLeft,ht,st,L?-1:1)),f&&(bt=xt(q?F:F.y||F.top||F.scrollTop,Z,Mt,L?-1:1))))},qt=function(){c.isThrowing=!1,si(c,"throwcomplete","onThrowComplete")},C=function(){c.isThrowing=!1},T=function(I,$){var F,q,V,K;I&&Sn?(I===!0&&(F=i.snap||i.liveSnap||{},q=xl(F)||gr(F),I={resistance:(i.throwResistance||i.resistance||1e3)/(a?10:1)},a?I.rotation=Qf(c,q?F:F.rotation,st,ht,1,$):(u&&(I[l]=Qf(c,q?F:F.points||F.x||F.left,st,ht,L?-1:1,$||c.lockedAxis==="x")),f&&(I[h]=Qf(c,q?F:F.points||F.y||F.top,Mt,Z,L?-1:1,$||c.lockedAxis==="y")),(F.points||xl(F)&&Sl(F[0]))&&(I.linkedProps=l+","+h,I.radius=F.radius))),c.isThrowing=!0,K=isNaN(i.overshootTolerance)?i.edgeResistance===1?0:1-c.edgeResistance+.2:i.overshootTolerance,I.duration||(I.duration={max:Math.max(i.minDuration||0,"maxDuration"in i?i.maxDuration:2),min:isNaN(i.minDuration)?K===0||Sl(I)&&I.resistance>1e3?0:.5:i.minDuration,overshoot:K}),c.tween=V=Se.to(L||e,{inertia:I,data:"_draggable",inherit:!1,onComplete:qt,onInterrupt:C,onUpdate:i.fastMode?si:Xt,onUpdateParams:i.fastMode?[c,"onthrowupdate","onThrowUpdate"]:F&&F.radius?[!1,!0]:[]}),i.fastMode||(L&&(L._skip=!0),V.render(1e9,!0,!0),Xt(!0,!0),c.endX=c.x,c.endY=c.y,a&&(c.endRotation=c.x),V.play(0),Xt(!0,!0),L&&(L._skip=!1))):G&&c.applyBounds()},Q=function(I){var $=Ct,F;Ct=pr(e.parentNode,!0),I&&c.isPressed&&!Ct.equals($||new fr)&&(F=$.inverse().apply({x:D,y:k}),Ct.apply(F,F),D=F.x,k=F.y),Ct.equals(QM)&&(Ct=null)},pt=function(){var I=1-c.edgeResistance,$=R?Zo(N):0,F=R?$o(N):0,q,V,K;o&&(M.x=A(l,"px")+"px",M.y=A(h,"px")+"px",M.renderTransform()),Q(!1),kn.x=c.pointerX-$,kn.y=c.pointerY-F,Ct&&Ct.apply(kn,kn),D=kn.x,k=kn.y,ct&&(lt(c.pointerX,c.pointerY),re(!0)),Xe=pr(e),L?(Bt(),U=L.top(),z=L.left()):(ut()?(Xt(!0,!0),Bt()):c.applyBounds(),a?(q=e.ownerSVGElement?[M.xOrigin-e.getBBox().x,M.yOrigin-e.getBBox().y]:(Tl(e)[np]||"0 0").split(" "),gt=c.rotationOrigin=pr(e).apply({x:parseFloat(q[0])||0,y:parseFloat(q[1])||0}),Xt(!0,!0),V=c.pointerX-gt.x-$,K=gt.y-c.pointerY+F,z=c.x,U=c.y=Math.atan2(K,V)*$0):(U=A(h,"px"),z=A(l,"px"))),G&&I&&(z>st?z=st+(z-st)/I:z<ht&&(z=ht-(ht-z)/I),a||(U>Mt?U=Mt+(U-Mt)/I:U<Z&&(U=Z-(Z-U)/I))),c.startX=z=en(z),c.startY=U=en(U)},ut=function(){return c.tween&&c.tween.isActive()},vt=function(){Bs.parentNode&&!ut()&&!c.isDragging&&Bs.parentNode.removeChild(Bs)},yt=function(I,$){var F;if(!O||c.isPressed||!I||(I.type==="mousedown"||I.type==="pointerdown")&&!$&&mr()-_<30&&wl[c.pointerEvent.type]){xe&&I&&O&&Bn(I);return}if(se=ut(),W=!1,c.pointerEvent=I,wl[I.type]?(St=~I.type.indexOf("touch")?I.currentTarget||I.target:N,_i(St,"touchend",_t),_i(St,"touchmove",j),_i(St,"touchcancel",_t),_i(N,"touchstart",j0)):(St=null,_i(N,"mousemove",j)),Wt=null,(!_h||!St)&&(_i(N,"mouseup",_t),I&&I.target&&_i(I.target,"mouseup",_t)),Ft=S.call(c,I.target)&&i.dragClickables===!1&&!$,Ft){_i(I.target,"change",_t),si(c,"pressInit","onPressInit"),si(c,"press","onPress"),gh(p,!0),xe=!1;return}if(it=!St||u===f||c.vars.allowNativeTouchScrolling===!1||c.vars.allowContextMenu&&I&&(I.ctrlKey||I.which>2)?!1:u?"y":"x",xe=!it&&!c.allowEventDefault,xe&&(Bn(I),_i(Be,"touchforcechange",Bn)),I.changedTouches?(I=dt=I.changedTouches[0],ft=I.identifier):I.pointerId?ft=I.pointerId:dt=ft=null,vh++,iS(re),k=c.pointerY=I.pageY,D=c.pointerX=I.pageX,si(c,"pressInit","onPressInit"),(it||c.autoScroll)&&Jf(e.parentNode),e.parentNode&&c.autoScroll&&!L&&!a&&e.parentNode._gsMaxScrollX&&!Bs.parentNode&&!e.getBBox&&(Bs.style.width=e.parentNode.scrollWidth+"px",e.parentNode.appendChild(Bs)),pt(),c.tween&&c.tween.kill(),c.isThrowing=!1,Se.killTweensOf(L||e,x,!0),L&&Se.killTweensOf(e,{scrollTo:1},!0),c.tween=c.lockedAxis=null,(i.zIndexBoost||!a&&!L&&i.zIndexBoost!==!1)&&(e.style.zIndex=t.zIndex++),c.isPressed=!0,Y=!!(i.onDrag||c._listeners.drag),P=!!(i.onMove||c._listeners.move),i.cursor!==!1||i.activeCursor)for(F=p.length;--F>-1;)Se.set(p[F],{cursor:i.activeCursor||i.cursor||(Ml==="grab"?"grabbing":Ml)});si(c,"press","onPress"),Sn&&Sn.track(L||e,o?"x,y":a?"rotation":"top,left")},j=function(I){var $=I,F,q,V,K,ot,J;if(!O||rp||!c.isPressed||!I){xe&&I&&O&&Bn(I);return}if(c.pointerEvent=I,F=I.changedTouches,F){if(I=F[0],I!==dt&&I.identifier!==ft){for(K=F.length;--K>-1&&(I=F[K]).identifier!==ft&&I.target!==e;);if(K<0)return}}else if(I.pointerId&&ft&&I.pointerId!==ft)return;if(St&&it&&!Wt&&(kn.x=I.pageX-(R?Zo(N):0),kn.y=I.pageY-(R?$o(N):0),Ct&&Ct.apply(kn,kn),q=kn.x,V=kn.y,ot=Math.abs(q-D),J=Math.abs(V-k),(ot!==J&&(ot>d||J>d)||yl&&it===Wt)&&(Wt=ot>J&&u?"x":"y",it&&Wt!==it&&_i(Be,"touchforcechange",Bn),c.vars.lockAxisOnTouchScroll!==!1&&u&&f&&(c.lockedAxis=Wt==="x"?"y":"x",gr(c.vars.onLockAxis)&&c.vars.onLockAxis.call(c,$)),yl&&it===Wt))){_t($);return}!c.allowEventDefault&&(!it||Wt&&it!==Wt)&&$.cancelable!==!1?(Bn($),xe=!0):xe&&(xe=!1),c.autoScroll&&(g=!0),lt(I.pageX,I.pageY,P)},lt=function(I,$,F){var q=1-c.dragResistance,V=1-c.edgeResistance,K=c.pointerX,ot=c.pointerY,J=U,mt=c.x,Lt=c.y,Pt=c.endX,ee=c.endY,ge=c.endRotation,Te=ct,oe,de,_e,Kt,ri,Oe;c.pointerX=I,c.pointerY=$,R&&(I-=Zo(N),$-=$o(N)),a?(Kt=en(Math.atan2(gt.y-$,I-gt.x)*$0),ri=c.y-Kt,ri>180?(U-=360,c.y=Kt):ri<-180&&(U+=360,c.y=Kt),Ct&&(Oe=I*Ct.a+$*Ct.c+Ct.e,$=I*Ct.b+$*Ct.d+Ct.f,I=Oe),c.x!==z||Math.max(Math.abs(D-I),Math.abs(k-$))>d?(c.y=Kt,_e=en(z+(U-Kt)*q)):_e=z):(Ct&&(Oe=I*Ct.a+$*Ct.c+Ct.e,$=I*Ct.b+$*Ct.d+Ct.f,I=Oe),de=$-k,oe=I-D,de<d&&de>-d&&(de=0),oe<d&&oe>-d&&(oe=0),(c.lockAxis||c.lockedAxis)&&(oe||de)&&(Oe=c.lockedAxis,Oe||(c.lockedAxis=Oe=u&&Math.abs(oe)>Math.abs(de)?"y":f?"x":null,Oe&&gr(c.vars.onLockAxis)&&c.vars.onLockAxis.call(c,c.pointerEvent)),Oe==="y"?de=0:Oe==="x"&&(oe=0)),_e=en(z+oe*q),Kt=en(U+de*q)),(ne||bt||Gt)&&(c.x!==_e||c.y!==Kt&&!a)&&(Gt&&(Xo.x=_e,Xo.y=Kt,Oe=Gt(Xo),_e=en(Oe.x),Kt=en(Oe.y)),ne&&(_e=en(ne(_e))),bt&&(Kt=en(bt(Kt)))),G&&(_e>st?_e=st+Math.round((_e-st)*V):_e<ht&&(_e=ht+Math.round((_e-ht)*V)),a||(Kt>Mt?Kt=Math.round(Mt+(Kt-Mt)*V):Kt<Z&&(Kt=Math.round(Z+(Kt-Z)*V)))),(c.x!==_e||c.y!==Kt&&!a)&&(a?(c.endRotation=c.x=c.endX=en(_e),ct=!0):(f&&(c.y=c.endY=Kt,ct=!0),u&&(c.x=c.endX=_e,ct=!0)),!F||si(c,"move","onMove")!==!1?!c.isDragging&&c.isPressed&&(c.isDragging=W=!0,si(c,"dragstart","onDragStart")):(c.pointerX=K,c.pointerY=ot,U=J,c.x=mt,c.y=Lt,c.endX=Pt,c.endY=ee,c.endRotation=ge,ct=Te))},_t=function et(I,$){if(!O||!c.isPressed||I&&ft!=null&&!$&&(I.pointerId&&I.pointerId!==ft&&I.target!==e||I.changedTouches&&!sS(I.changedTouches,ft))){xe&&I&&O&&Bn(I);return}c.isPressed=!1;var F=I,q=c.isDragging,V=c.vars.allowContextMenu&&I&&(I.ctrlKey||I.which>2),K=Se.delayedCall(.001,vt),ot,J,mt,Lt,Pt;if(St?(ci(St,"touchend",et),ci(St,"touchmove",j),ci(St,"touchcancel",et),ci(N,"touchstart",j0)):ci(N,"mousemove",j),ci(Be,"touchforcechange",Bn),(!_h||!St)&&(ci(N,"mouseup",et),I&&I.target&&ci(I.target,"mouseup",et)),ct=!1,q&&(m=Z0=mr(),c.isDragging=!1),Q0(re),Ft&&!V){I&&(ci(I.target,"change",et),c.pointerEvent=F),gh(p,!1),si(c,"release","onRelease"),si(c,"click","onClick"),Ft=!1;return}for(J=p.length;--J>-1;)Kf(p[J],"cursor",i.cursor||(i.cursor!==!1?Ml:null));if(vh--,I){if(ot=I.changedTouches,ot&&(I=ot[0],I!==dt&&I.identifier!==ft)){for(J=ot.length;--J>-1&&(I=ot[J]).identifier!==ft&&I.target!==e;);if(J<0&&!$)return}c.pointerEvent=F,c.pointerX=I.pageX,c.pointerY=I.pageY}return V&&F?(Bn(F),xe=!0,si(c,"release","onRelease")):F&&!q?(xe=!1,se&&(i.snap||i.bounds)&&T(i.inertia||i.throwProps),si(c,"release","onRelease"),(!yl||F.type!=="touchmove")&&F.type.indexOf("cancel")===-1&&(si(c,"click","onClick"),mr()-_<300&&si(c,"doubleclick","onDoubleClick"),Lt=F.target||e,_=mr(),Pt=function(){_!==Re&&c.enabled()&&!c.isPressed&&!F.defaultPrevented&&(Lt.click?Lt.click():N.createEvent&&(mt=N.createEvent("MouseEvents"),mt.initMouseEvent("click",!0,!0,Be,1,c.pointerEvent.screenX,c.pointerEvent.screenY,c.pointerX,c.pointerY,!1,!1,!1,!1,0,null),Lt.dispatchEvent(mt)))},!yl&&!F.defaultPrevented&&Se.delayedCall(.05,Pt))):(T(i.inertia||i.throwProps),!c.allowEventDefault&&F&&(i.dragClickables!==!1||!S.call(c,F.target))&&q&&(!it||Wt&&it===Wt)&&F.cancelable!==!1?(xe=!0,Bn(F)):xe=!1,si(c,"release","onRelease")),ut()&&K.duration(c.tween.duration()),q&&si(c,"dragend","onDragEnd"),!0},wt=function(I){if(I&&c.isDragging&&!L){var $=I.target||e.parentNode,F=$.scrollLeft-$._gsScrollX,q=$.scrollTop-$._gsScrollY;(F||q)&&(Ct?(D-=F*Ct.a+q*Ct.c,k-=q*Ct.d+F*Ct.b):(D-=F,k-=q),$._gsScrollX+=F,$._gsScrollY+=q,lt(c.pointerX,c.pointerY))}},B=function(I){var $=mr(),F=$-_<100,q=$-m<50,V=F&&Re===_,K=c.pointerEvent&&c.pointerEvent.defaultPrevented,ot=F&&ue===_,J=I.isTrusted||I.isTrusted==null&&F&&V;if((V||q&&c.vars.suppressClickOnDrag!==!1)&&I.stopImmediatePropagation&&I.stopImmediatePropagation(),F&&!(c.pointerEvent&&c.pointerEvent.defaultPrevented)&&(!V||J&&!ot)){J&&V&&(ue=_),Re=_;return}(c.isPressed||q||F)&&(!J||!I.detail||!F||K)&&Bn(I),!F&&!q&&!W&&(I&&I.target&&(c.pointerEvent=I),si(c,"click","onClick"))},at=function(I){return Ct?{x:I.x*Ct.a+I.y*Ct.c+Ct.e,y:I.x*Ct.b+I.y*Ct.d+Ct.f}:{x:I.x,y:I.y}};return At=t.get(e),At&&At.kill(),n.startDrag=function(et,I){var $,F,q,V;yt(et||c.pointerEvent,!0),I&&!c.hitTest(et||c.pointerEvent)&&($=Yo(et||c.pointerEvent),F=Yo(e),q=at({x:$.left+$.width/2,y:$.top+$.height/2}),V=at({x:F.left+F.width/2,y:F.top+F.height/2}),D-=q.x-V.x,k-=q.y-V.y),c.isDragging||(c.isDragging=W=!0,si(c,"dragstart","onDragStart"))},n.drag=j,n.endDrag=function(et){return _t(et||c.pointerEvent,!0)},n.timeSinceDrag=function(){return c.isDragging?0:(mr()-m)/1e3},n.timeSinceClick=function(){return(mr()-_)/1e3},n.hitTest=function(et,I){return t.hitTest(c.target,et,I)},n.getDirection=function(et,I){var $=et==="velocity"&&Sn?et:Sl(et)&&!a?"element":"start",F,q,V,K,ot,J;return $==="element"&&(ot=Yo(c.target),J=Yo(et)),F=$==="start"?c.x-z:$==="velocity"?Sn.getVelocity(e,l):ot.left+ot.width/2-(J.left+J.width/2),a?F<0?"counter-clockwise":"clockwise":(I=I||2,q=$==="start"?c.y-U:$==="velocity"?Sn.getVelocity(e,h):ot.top+ot.height/2-(J.top+J.height/2),V=Math.abs(F/q),K=V<1/I?"":F<0?"left":"right",V<I&&(K!==""&&(K+="-"),K+=q<0?"up":"down"),K)},n.applyBounds=function(et,I){var $,F,q,V,K,ot;if(et&&i.bounds!==et)return i.bounds=et,c.update(!0,I);if(Xt(!0),Bt(),G&&!ut()){if($=c.x,F=c.y,$>st?$=st:$<ht&&($=ht),F>Mt?F=Mt:F<Z&&(F=Z),(c.x!==$||c.y!==F)&&(q=!0,c.x=c.endX=$,a?c.endRotation=$:c.y=c.endY=F,ct=!0,re(!0),c.autoScroll&&!c.isDragging))for(Jf(e.parentNode),V=e,Us.scrollTop=Be.pageYOffset!=null?Be.pageYOffset:N.documentElement.scrollTop!=null?N.documentElement.scrollTop:N.body.scrollTop,Us.scrollLeft=Be.pageXOffset!=null?Be.pageXOffset:N.documentElement.scrollLeft!=null?N.documentElement.scrollLeft:N.body.scrollLeft;V&&!ot;)ot=Jo(V.parentNode),K=ot?Us:V.parentNode,f&&K.scrollTop>K._gsMaxScrollY&&(K.scrollTop=K._gsMaxScrollY),u&&K.scrollLeft>K._gsMaxScrollX&&(K.scrollLeft=K._gsMaxScrollX),V=K;c.isThrowing&&(q||c.endX>st||c.endX<ht||c.endY>Mt||c.endY<Z)&&T(i.inertia||i.throwProps,q)}return c},n.update=function(et,I,$){if(I&&c.isPressed){if(a)c.x=c.y=en(parseFloat(M.rotation));else{var F=pr(e),q=Xe.apply({x:c.x-z,y:c.y-U}),V=pr(e.parentNode,!0);V.apply({x:F.e-q.x,y:F.f-q.y},q),c.x=en(c.x-(q.x-V.e)),c.y=en(c.y-(q.y-V.f))}re(!0),pt()}var K=c.x,ot=c.y;return Q(!I),et?c.applyBounds():(ct&&$&&re(!0),Xt(!0)),I&&(lt(c.pointerX,c.pointerY),ct&&re(!0)),c.isPressed&&!I&&(u&&Math.abs(K-c.x)>.01||f&&Math.abs(ot-c.y)>.01&&!a)&&pt(),c.autoScroll&&(Jf(e.parentNode,c.isDragging),g=c.isDragging,re(!0),e_(e,wt),t_(e,wt)),c},n.enable=function(et){var I={lazy:!0},$,F,q;if(i.cursor!==!1&&(I.cursor=i.cursor||Ml),Se.utils.checkPrefix("touchCallout")&&(I.touchCallout="none"),et!=="soft"){for(J0(p,u===f?"none":i.allowNativeTouchScrolling&&e.scrollHeight===e.clientHeight==(e.scrollWidth===e.clientHeight)||i.allowEventDefault?"manipulation":u?"pan-y":"pan-x"),F=p.length;--F>-1;)q=p[F],_h||_i(q,"mousedown",yt),_i(q,"touchstart",yt),_i(q,"click",B,!0),Se.set(q,I),q.getBBox&&q.ownerSVGElement&&u!==f&&Se.set(q.ownerSVGElement,{touchAction:i.allowNativeTouchScrolling||i.allowEventDefault?"manipulation":u?"pan-y":"pan-x"}),i.allowContextMenu||_i(q,"contextmenu",be);gh(p,!1)}return t_(e,wt),O=!0,Sn&&et!=="soft"&&Sn.track(L||e,o?"x,y":a?"rotation":"top,left"),e._gsDragID=$=e._gsDragID||"d"+jM++,qo[$]=c,L&&(L.enable(),L.element._gsDragID=$),(i.bounds||a)&&pt(),i.bounds&&c.applyBounds(),c},n.disable=function(et){for(var I=c.isDragging,$=p.length,F;--$>-1;)Kf(p[$],"cursor",null);if(et!=="soft"){for(J0(p,null),$=p.length;--$>-1;)F=p[$],Kf(F,"touchCallout",null),ci(F,"mousedown",yt),ci(F,"touchstart",yt),ci(F,"click",B,!0),ci(F,"contextmenu",be);gh(p,!0),St&&(ci(St,"touchcancel",_t),ci(St,"touchend",_t),ci(St,"touchmove",j)),ci(N,"mouseup",_t),ci(N,"mousemove",j)}return e_(e,wt),O=!1,Sn&&et!=="soft"&&(Sn.untrack(L||e,o?"x,y":a?"rotation":"top,left"),c.tween&&c.tween.kill()),L&&L.disable(),Q0(re),c.isDragging=c.isPressed=Ft=!1,I&&si(c,"dragend","onDragEnd"),c},n.enabled=function(et,I){return arguments.length?et?c.enable(I):c.disable(I):O},n.kill=function(){return c.isThrowing=!1,c.tween&&c.tween.kill(),c.disable(),Se.set(p,{clearProps:"userSelect"}),delete qo[e._gsDragID],c},n.revert=function(){this.kill(),this.styles&&this.styles.revert()},~r.indexOf("scroll")&&(L=n.scrollProxy=new cS(e,eS({onKill:function(){c.isPressed&&_t(null)}},i)),e.style.overflowY=f&&!ep?"auto":"hidden",e.style.overflowX=u&&!ep?"auto":"hidden",e=L.content),a?x.rotation=1:(u&&(x[l]=1),f&&(x[h]=1)),M.force3D="force3D"in i?i.force3D:!0,r_(q0(n)),n.enable(),n}return t.register=function(i){Se=i,jf()},t.create=function(i,n){return tp||jf(!0),_r(i).map(function(r){return new t(r,n)})},t.get=function(i){return qo[(_r(i)[0]||{})._gsDragID]},t.timeSinceDrag=function(){return(mr()-Z0)/1e3},t.hitTest=function(i,n,r){if(i===n)return!1;var o=Yo(i),a=Yo(n),l=o.top,h=o.left,u=o.right,f=o.bottom,d=o.width,c=o.height,p=a.left>u||a.right<h||a.top>f||a.bottom<l,x,m,g;return p||!r?!p:(g=(r+"").indexOf("%")!==-1,r=parseFloat(r)||0,x={left:Math.max(h,a.left),top:Math.max(l,a.top)},x.width=Math.min(u,a.right)-x.left,x.height=Math.min(f,a.bottom)-x.top,x.width<0||x.height<0?!1:g?(r*=.01,m=x.width*x.height,m>=d*c*r||m>=a.width*a.height*r):x.width>r&&x.height>r)},t})(hS);nS(xr.prototype,{pointerX:0,pointerY:0,startX:0,startY:0,deltaX:0,deltaY:0,isDragging:!1,isPressed:!1});xr.zIndex=1e3;xr.version="3.15.1";a_()&&Se.registerPlugin(xr)});function __(s,t,e){return Math.max(s,Math.min(t,e))}function uS(s,t,e){return(1-e)*s+e*t}function dS(s,t,e,i){return uS(s,t,1-Math.exp(-e*i))}function f_(s,t){return(s%t+t)%t}function mS(s,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,i)},t)}}function vS(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&xS.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function yS({key:s,shiftKey:t},e,i,n){if(t&&s!==" ")return;let r=e*_S;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:p_};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:p_,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}function m_(s,t){return s===1?MS:s===2?t:1}var d_,fS,pS,gS,x_,p_,_S,xS,MS,vr,SS,g_,El,v_,M_=pn(()=>{d_="1.3.32";fS=.05,pS=class{constructor(){Nt(this,"isRunning",!1);Nt(this,"value",0);Nt(this,"from",0);Nt(this,"to",0);Nt(this,"currentTime",0);Nt(this,"lerp");Nt(this,"duration");Nt(this,"easing");Nt(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=__(0,this.currentTime/this.duration,1);t=e>=1;let i=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=dS(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<fS&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};gS=class{constructor(s,t,{autoResize:e=!0,debounce:i=250}={}){Nt(this,"wrapper");Nt(this,"content");Nt(this,"width",0);Nt(this,"height",0);Nt(this,"scrollHeight",0);Nt(this,"scrollWidth",0);Nt(this,"debouncedResize");Nt(this,"wrapperResizeObserver");Nt(this,"contentResizeObserver");Nt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Nt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Nt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=mS(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},x_=class{constructor(){Nt(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let i=0,n=e.length;i<n;i++)e[i]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},p_=40,_S=.875,xS=new Set(["button","checkbox","image","reset","submit"]);MS=100/6,vr={passive:!1};SS=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Nt(this,"element");Nt(this,"options");Nt(this,"touchStart",{x:0,y:0});Nt(this,"lastDelta",{x:0,y:0});Nt(this,"window",{width:0,height:0});Nt(this,"emitter",new x_);Nt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Nt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,i=-(t-this.touchStart.x)*this.options.touchMultiplier,n=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});Nt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Nt(this,"onWheel",s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:i}=s,n=m_(t,this.window.width),r=m_(t,this.window.height);e*=n,i*=r,e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:s})});Nt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vr),this.element.addEventListener("touchstart",this.onTouchStart,vr),this.element.addEventListener("touchmove",this.onTouchMove,vr),this.element.addEventListener("touchend",this.onTouchEnd,vr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vr),this.element.removeEventListener("touchstart",this.onTouchStart,vr),this.element.removeEventListener("touchmove",this.onTouchMove,vr),this.element.removeEventListener("touchend",this.onTouchEnd,vr)}},g_=s=>Math.min(1,1.001-2**(-10*s)),El=new WeakMap,v_=class y_{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:h,lerp:u=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:c=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:x=1,autoResize:m=!0,prevent:g,virtualScroll:v,overscroll:w=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:S=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:R=M,stopInertiaOnNavigate:A=!1,respectReducedMotion:N=!0,smoothKeyboard:O=!1}={}){Nt(this,"_isScrolling",!1);Nt(this,"_isStopped",!1);Nt(this,"_isLocked",!1);Nt(this,"_isManuallyLocked",!1);Nt(this,"_preventNextNativeScrollEvent",!1);Nt(this,"_resetVelocityTimeout",null);Nt(this,"_rafId",null);Nt(this,"_isDraggingSelection",!1);Nt(this,"_pressedNode",null);Nt(this,"nestedInstances",new Set);Nt(this,"_nestedSweepFrame",0);Nt(this,"_adopter",null);Nt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Nt(this,"isTouching");Nt(this,"isIos");Nt(this,"time",0);Nt(this,"userData",{});Nt(this,"lastVelocity",0);Nt(this,"velocity",0);Nt(this,"direction",0);Nt(this,"options");Nt(this,"targetScroll");Nt(this,"animatedScroll");Nt(this,"animate",new pS);Nt(this,"emitter",new x_);Nt(this,"dimensions");Nt(this,"virtualScroll");Nt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Nt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Nt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Nt(this,"onClick",t=>{let e=t.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=e.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Nt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Nt(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Nt(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Nt(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(vS(e[0],t.key))return;let i=this._pressedNode?.deref();if(e[0]===document.body&&i?.isConnected){e=[];for(let r=i;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let n=yS(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?f_(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:t},e)});Nt(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:i,deltaY:n,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let h=i===0&&n===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&h&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,f=this.options.allowNestedScroll==="smooth";if(h||u&&!f)return;let d=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let c=e.slice(0,e.indexOf(this.rootElement)),p=this.options.prevent,x=S=>typeof p=="function"&&p?.(S)||S.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||o&&S.hasAttribute?.("data-lenis-prevent-touch")||a&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),m=c.find(S=>S instanceof HTMLElement&&(x(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:i,deltaY:n})));if(m){f&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!c.slice(c.indexOf(m)).some(S=>S instanceof HTMLElement&&x(S))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(u)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let w=n;this.options.gestureOrientation==="both"?w=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(w=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:n)>0||this.animatedScroll===this.limit&&(this._adopter?w:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let y=o&&this.options.syncTouch,b=o&&r.type==="touchend";b&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Nt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Nt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=e,i.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=d_,window.lenis||(window.lenis={}),window.lenis.version=d_,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof h!="function"?h=g_:typeof h=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:h,lerp:u,infinite:f,gestureOrientation:c,orientation:d,touchMultiplier:p,wheelMultiplier:x,autoResize:m,prevent:g,virtualScroll:v,overscroll:w,autoRaf:y,anchors:b,autoToggle:S,allowNestedScroll:_,naiveDimensions:R,stopInertiaOnNavigate:A,respectReducedMotion:N,smoothKeyboard:O},this.dimensions=new gS(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new SS(i,{touchMultiplier:p,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),El.set(this.rootElement,this)}static get(t){return El.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),El.get(this.rootElement)===this&&El.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let i=t.targetTouches[0]??t.changedTouches[0];if(!i)return!1;let n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,h=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||h}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:h,onComplete:u,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let c=t,p=e;if(typeof c=="string"&&["top","left","start","#"].includes(c))c=0;else if(typeof c=="string"&&["bottom","right","end"].includes(c))c=this.limit;else{let x=null;if(typeof c=="string"?(x=c.startsWith("#")?document.getElementById(c.slice(1)):document.querySelector(c),x||(c==="#top"?c=0:console.warn("Lenis: Target not found",c))):c instanceof Element&&(x=c),x){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=x.getBoundingClientRect(),g=getComputedStyle(x),v=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);c=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof c=="number"){if(c+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=c-this.animatedScroll;x>this.limit/2?c-=this.limit:x<-this.limit/2&&(c+=this.limit)}}else c=__(0,c,this.limit);if(c===this.targetScroll){h?.(this),u?.(this);return}if(this.userData=d??{},i){this.animatedScroll=this.targetScroll=c,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=c),typeof a=="number"&&typeof l!="function"?l=g_:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,c,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",h?.(this)},onUpdate:(x,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),m||this.emit(),m&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(El.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let i=getComputedStyle(t),n=["auto","overlay","scroll"].includes(i.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&t.scrollHeight>t.clientHeight,o=n&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new y_({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:i}){let n=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,h,u,f,d,c,p,x;if(n-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),u=["auto"].includes(_.overscrollBehaviorX),f=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,c=t.scrollHeight,p=t.clientWidth,x=t.clientHeight,l=d>p,h=c>x,r.isScrollableX=l,r.isScrollableY=h,r.scrollWidth=d,r.scrollHeight=c,r.clientWidth=p,r.clientHeight=x,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,h=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,c=r.scrollHeight,p=r.clientWidth,x=r.clientHeight,u=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(o&&l||a&&h))return!1;let m=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical",g,v,w,y,b,S;if(m==="horizontal")g=Math.round(t.scrollLeft),v=d-p,w=e,y=o,b=l,S=u;else if(m==="vertical")g=Math.round(t.scrollTop),v=c-x,w=i,y=a,b=h,S=f;else return!1;return!S&&(g>=v||g<=0)?!0:(w>0?g<v:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?f_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}}});function bS(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function TS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nx(){let s=pa("canvas");return s.style.display="block",s}function hm(...s){let t="THREE."+s.shift();ma?ma("log",t,...s):console.log(t,...s)}function Ox(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=Ox(s);let t="THREE."+s.shift();if(ma)ma("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=Ox(s);let t="THREE."+s.shift();if(ma)ma("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Vn(...s){let t=s.join(" ");t in S_||(S_[t]=!0,Zt(...s))}function Fx(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ca(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gi[s&255]+Gi[s>>8&255]+Gi[s>>16&255]+Gi[s>>24&255]+"-"+Gi[t&255]+Gi[t>>8&255]+"-"+Gi[t>>16&15|64]+Gi[t>>24&255]+"-"+Gi[e&63|128]+Gi[e>>8&255]+"-"+Gi[e>>16&255]+Gi[e>>24&255]+Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function um(s,t){return(s%t+t)%t}function ES(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function AS(s,t,e){return s!==t?(e-s)/(t-s):0}function Ll(s,t,e){return(1-e)*s+e*t}function RS(s,t,e,i){return Ll(s,t,1-Math.exp(-e*i))}function CS(s,t=1){return t-Math.abs(um(s,t*2)-t)}function PS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function IS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function LS(s,t){return s+Math.floor(Math.random()*(t-s+1))}function DS(s,t){return s+Math.random()*(t-s)}function NS(s){return s*(.5-Math.random())}function OS(s){s!==void 0&&(b_=s);let t=b_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function FS(s){return s*Il}function US(s){return s*ga}function BS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function kS(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function fc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function zS(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),c=r((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":s.set(a*u,l*f,l*d,a*h);break;case"YZY":s.set(l*d,a*u,l*f,a*h);break;case"ZXZ":s.set(l*f,l*d,a*u,a*h);break;case"XZX":s.set(a*u,l*p,l*c,a*h);break;case"YXY":s.set(l*c,a*u,l*p,a*h);break;case"ZYZ":s.set(l*p,l*c,a*u,a*h);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function dm(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bx(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dm(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function kx(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dm(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function HS(){let s={enabled:!0,workingColorSpace:Fl,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(n.r=Xs(n.r),n.g=Xs(n.g),n.b=Xs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(n.r=ua(n.r),n.g=ua(n.g),n.b=ua(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pn?Ul:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Fl]:{primaries:t,whitePoint:i,transfer:Ul,toXYZ:T_,fromXYZ:E_,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:T_,fromXYZ:E_,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}function Xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ua(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function lp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ou.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}function fp(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Mp(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){co.fromArray(s,r);let a=n.x*Math.abs(co.x)+n.y*Math.abs(co.y)+n.z*Math.abs(co.z),l=t.dot(co),h=e.dot(co),u=i.dot(co);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}function sb(s,t,e,i,n,r,o,a){let l;if(t.side===Ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Lr,a),l===null)return null;Bh.copy(a),Bh.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Bh);return h<e.near||h>e.far?null:{distance:h,point:Bh.clone(),object:s}}function kh(s,t,e,i,n,r,o,a,l,h){s.getVertexAttribute("position",a,Ih),s.getVertexAttribute("position",l,Lh),s.getVertexAttribute("position",h,Dh);let u=sb(s,t,e,i,Ih,Lh,Dh,z_);if(u){let f=new X;zl.getBarycoord(z_,Ih,Lh,Dh,f),n&&(s.getVertexAttribute("uv",a,Nh),s.getVertexAttribute("uv",l,Oh),s.getVertexAttribute("uv",h,Fh),u.uv=new Ht().addScaledVector(Nh,f.x).addScaledVector(Oh,f.y).addScaledVector(Fh,f.z)),r&&(s.getVertexAttribute("uv1",a,Nh),s.getVertexAttribute("uv1",l,Oh),s.getVertexAttribute("uv1",h,Fh),u.uv1=new Ht().addScaledVector(Nh,f.x).addScaledVector(Oh,f.y).addScaledVector(Fh,f.z)),o&&(s.getVertexAttribute("normal",a,U_),s.getVertexAttribute("normal",l,B_),s.getVertexAttribute("normal",h,k_),u.normal=new X().addScaledVector(U_,f.x).addScaledVector(B_,f.y).addScaledVector(k_,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new X,materialIndex:0};zl.getNormal(Ih,Lh,Dh,d.normal),u.face=d,u.barycoord=f}return u}function G_(s,t,e,i,n,r,o){let a=Op.distanceSqToPoint(s);if(a<e){let l=new X;Op.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function pm(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){n(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,c=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,c*=u,n(o,a,d,c)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function Y_(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function ob(s,t){let e=1-s;return e*e*t}function ab(s,t){return 2*(1-s)*s*t}function lb(s,t){return s*s*t}function Dl(s,t,e,i){return ob(s,t)+ab(s,e)+lb(s,i)}function cb(s,t){let e=1-s;return e*e*e*t}function hb(s,t){let e=1-s;return 3*e*e*s*t}function ub(s,t){return 3*(1-s)*s*s*t}function db(s,t){return s*s*s*t}function Nl(s,t,e,i,n){return cb(s,t)+hb(s,e)+ub(s,i)+db(s,n)}function Mo(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(q_(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(q_(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Xi(s){let t={};for(let e=0;e<s.length;e++){let i=Mo(s[e]);for(let n in i)t[n]=i[n]}return t}function q_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function pb(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mm(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}function aa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Gh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vx(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function _b(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function xb(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Vx(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=_b(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function $_(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Z_(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function J_(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function xm(s,t,e,i){let n=Ab(i);switch(e){case nm:return s*t;case rm:return s*t/n.components*n.byteLength;case Uu:return s*t/n.components*n.byteLength;case Or:return s*t*2/n.components*n.byteLength;case Bu:return s*t*2/n.components*n.byteLength;case sm:return s*t*3/n.components*n.byteLength;case os:return s*t*4/n.components*n.byteLength;case ku:return s*t*4/n.components*n.byteLength;case ac:case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cc:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hu:case Gu:return Math.max(s,16)*Math.max(t,8)/4;case zu:case Vu:return Math.max(s,8)*Math.max(t,8)/2;case Wu:case Xu:case qu:case $u:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yu:case uc:case Zu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ju:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case td:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ed:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case id:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nd:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sd:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case rd:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case od:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ad:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ld:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cd:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hd:case ud:case dd:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fd:case pd:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dc:case md:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ab(s){switch(s){case un:case jp:return{byteLength:1,components:1};case Ra:case tm:case rs:return{byteLength:2,components:1};case Ou:case Fu:return{byteLength:2,components:4};case ss:case Nu:case Xn:return{byteLength:4,components:1};case em:case im:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var ex,kp,ix,nc,nx,Ea,Lr,Ii,wi,_o,Aa,Dr,zp,Hp,sx,xo,rx,ox,ax,lx,cx,hx,ux,dx,Vp,Gp,fx,px,mx,gx,_x,xx,vx,yx,Mx,Jh,Kh,Qh,da,jh,tu,eu,iu,Wp,Sx,bx,ys,Xp,Yp,qp,sc,$p,Zp,Jp,Kp,Ks,Nr,rc,oc,nu,gs,su,Je,Du,Qp,Ci,wx,vo,un,jp,tm,Ra,Nu,ss,Xn,rs,Ou,Fu,yo,em,im,nm,sm,os,_s,Ms,rm,Uu,Or,Bu,ku,ac,lc,cc,hc,zu,Hu,Vu,Gu,Wu,Xu,Yu,qu,$u,uc,Zu,Ju,Ku,Qu,ju,td,ed,id,nd,sd,rd,od,ad,ld,cd,hd,ud,dd,fd,pd,dc,md,Ol,ru,qh,Ip,Lp,Dp,Np,Tx,gd,Ex,Pn,En,Fl,Ul,Pe,$h,Ax,Rx,Cx,Px,om,Ix,Lx,am,lm,Dx,cm,Hn,fa,wS,S_,ma,Ux,xs,Gi,b_,Il,ga,fm,vm,Ht,vs,ym,X,op,w_,Mm,ie,ap,T_,E_,ye,Ko,ou,VS,_a,GS,cp,nn,Sm,Ve,au,Rn,Bl,lu,Lu,He,Qo,jn,WS,XS,yr,yh,wn,A_,R_,Ys,kl,YS,C_,jo,zs,Mh,Al,qS,$S,P_,I_,L_,D_,ZS,ta,hp,up,dp,sn,An,JS,xa,zx,ts,ao,te,Wi,qs,es,Hs,pp,Vs,ea,ia,N_,mp,gp,_p,xp,vp,yp,zl,wr,Gs,is,Sh,na,sa,ra,Mr,Sr,lo,Rl,bh,wh,co,KS,hi,Th,QS,bi,Hl,Vl,Ne,jS,Cl,Sp,fo,tb,zn,bp,oa,Tn,Pl,ps,Eh,Ah,ui,wp,eb,ib,ns,nb,$s,Ws,Tp,Rh,Ch,Gl,Gn,O_,ho,Ph,F_,Ih,Lh,Dh,U_,B_,k_,Nh,Oh,Fh,Ep,Uh,z_,Bh,ke,Tr,uo,rb,zh,Er,H_,cu,va,V_,Op,Hh,Vh,po,Wl,Zs,Xl,Yl,ya,ql,Wn,$l,hu,W_,X_,Ap,Rp,Cp,Ar,uu,du,fu,pu,mu,Zl,gu,fb,Rr,Ma,Js,Jl,Hx,mb,gb,Pi,_u,Sa,ba,xu,vu,Cr,yu,Mu,Su,bu,Cn,Pr,wu,Tu,Eu,Kl,Ir,Au,Zh,Ru,Gx,wa,la,Cu,mo,Ql,jl,Pp,K_,Q_,Pu,Wh,Xh,ms,go,br,j_,tx,Ri,tc,Fp,ec,ca,ha,Ta,Iu,gm,vb,_m,yb,Mb,Sb,bb,wb,Tb,Eb,Yh,Up,We,KA,ic,bm,Bp,wm=pn(()=>{ex=0,kp=1,ix=2,nc=1,nx=2,Ea=3,Lr=0,Ii=1,wi=2,_o=0,Aa=1,Dr=2,zp=3,Hp=4,sx=5,xo=100,rx=101,ox=102,ax=103,lx=104,cx=200,hx=201,ux=202,dx=203,Vp=204,Gp=205,fx=206,px=207,mx=208,gx=209,_x=210,xx=211,vx=212,yx=213,Mx=214,Jh=0,Kh=1,Qh=2,da=3,jh=4,tu=5,eu=6,iu=7,Wp=0,Sx=1,bx=2,ys=0,Xp=1,Yp=2,qp=3,sc=4,$p=5,Zp=6,Jp=7,Kp=300,Ks=301,Nr=302,rc=303,oc=304,nu=1e3,gs=1001,su=1002,Je=1003,Du=1004,Qp=1005,Ci=1006,wx=1007,vo=1008,un=1009,jp=1010,tm=1011,Ra=1012,Nu=1013,ss=1014,Xn=1015,rs=1016,Ou=1017,Fu=1018,yo=1020,em=35902,im=35899,nm=1021,sm=1022,os=1023,_s=1026,Ms=1027,rm=1028,Uu=1029,Or=1030,Bu=1031,ku=1033,ac=33776,lc=33777,cc=33778,hc=33779,zu=35840,Hu=35841,Vu=35842,Gu=35843,Wu=36196,Xu=37492,Yu=37496,qu=37488,$u=37489,uc=37490,Zu=37491,Ju=37808,Ku=37809,Qu=37810,ju=37811,td=37812,ed=37813,id=37814,nd=37815,sd=37816,rd=37817,od=37818,ad=37819,ld=37820,cd=37821,hd=36492,ud=36494,dd=36495,fd=36283,pd=36284,dc=36285,md=36286,Ol=2300,ru=2301,qh=2302,Ip=2303,Lp=2400,Dp=2401,Np=2402,Tx=3200,gd=0,Ex=1,Pn="",En="srgb",Fl="srgb-linear",Ul="linear",Pe="srgb",$h=7680,Ax=519,Rx=512,Cx=513,Px=514,om=515,Ix=516,Lx=517,am=518,lm=519,Dx=35044,cm="300 es",Hn=2e3,fa=2001;wS={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wS.Float16Array=Float16Array);S_={},ma=null;Ux={[Jh]:Jh,[Qh]:eu,[jh]:jh,[da]:tu,[Kh]:Kh,[eu]:Qh,[iu]:iu,[tu]:da},xs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],b_=1234567,Il=Math.PI/180,ga=180/Math.PI;fm={DEG2RAD:Il,RAD2DEG:ga,generateUUID:Ca,clamp:le,euclideanModulo:um,mapLinear:ES,inverseLerp:AS,lerp:Ll,damp:RS,pingpong:CS,smoothstep:PS,smootherstep:IS,randInt:LS,randFloat:DS,randFloatSpread:NS,seededRandom:OS,degToRad:FS,radToDeg:US,isPowerOfTwo:BS,ceilPowerOfTwo:kS,floorPowerOfTwo:fc,setQuaternionFromProperEuler:zS,normalize:kx,denormalize:Bx},vm=class vm{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;Ht=vm,vs=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],h=i[n+1],u=i[n+2],f=i[n+3],d=r[o+0],c=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==d||h!==c||u!==p){let m=l*d+h*c+u*p+f*x;m<0&&(d=-d,c=-c,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,a=Math.sin(a*v)/w,l=l*g+d*a,h=h*g+c*a,u=u*g+p*a,f=f*g+x*a}else{l=l*g+d*a,h=h*g+c*a,u=u*g+p*a,f=f*g+x*a;let v=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=v,h*=v,u*=v,f*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o],d=r[o+1],c=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*c-h*d,t[e+1]=l*p+u*d+h*f-a*c,t[e+2]=h*p+u*c+a*d-l*f,t[e+3]=u*p-a*f-l*d-h*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(n/2),f=a(r/2),d=l(i/2),c=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*f+h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f-d*c*p;break;case"YXZ":this._x=d*u*f+h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f+d*c*p;break;case"ZXY":this._x=d*u*f-h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f-d*c*p;break;case"ZYX":this._x=d*u*f-h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f+d*c*p;break;case"YZX":this._x=d*u*f+h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f-d*c*p;break;case"XZY":this._x=d*u*f-h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f+d*c*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(u-l)*c,this._y=(r-h)*c,this._z=(o-n)*c}else if(i>a&&i>f){let c=2*Math.sqrt(1+i-a-f);this._w=(u-l)/c,this._x=.25*c,this._y=(n+o)/c,this._z=(r+h)/c}else if(a>f){let c=2*Math.sqrt(1+a-i-f);this._w=(r-h)/c,this._x=(n+o)/c,this._y=.25*c,this._z=(l+u)/c}else{let c=2*Math.sqrt(1+f-i-a);this._w=(o-n)/c,this._x=(r+h)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+n*h-r*l,this._y=n*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-n*a,this._w=o*u-i*a-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ym=class ym{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(w_.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(w_.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*n-a*i),u=2*(a*e-r*n),f=2*(r*i-o*e);return this.x=e+l*h+o*f-a*u,this.y=i+l*u+a*h-r*f,this.z=n+l*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return op.copy(this).projectOnVector(t),this.sub(op)}reflect(t){return this.sub(op.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;X=ym,op=new X,w_=new vs,Mm=class Mm{constructor(t,e,i,n,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h)}set(t,e,i,n,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=n,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],f=i[7],d=i[2],c=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],w=n[4],y=n[7],b=n[2],S=n[5],_=n[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*w+l*S,r[6]=o*g+a*y+l*_,r[1]=h*x+u*v+f*b,r[4]=h*m+u*w+f*S,r[7]=h*g+u*y+f*_,r[2]=d*x+c*v+p*b,r[5]=d*m+c*w+p*S,r[8]=d*g+c*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*l+n*r*h-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*l-u*r,c=h*r-o*l,p=e*f+i*d+n*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*h-u*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(u*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=c*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-n*h,n*l,-n*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ap.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ap.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ap.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;ie=Mm,ap=new ie,T_=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E_=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye=HS();ou=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ko===void 0&&(Ko=pa("canvas")),Ko.width=t.width,Ko.height=t.height;let n=Ko.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ko}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xs(e[i]/255)*255):e[i]=Xs(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},VS=0,_a=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=Ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(lp(n[o].image)):r.push(lp(n[o]))}else r=lp(n);i.url=r}return e||(t.images[this.uuid]=i),i}};GS=0,cp=new X,nn=class s extends xs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=gs,n=gs,r=Ci,o=vo,a=os,l=un,h=s.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Ca(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cp).x}get height(){return this.source.getSize(cp).y}get depth(){return this.source.getSize(cp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nu:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case su:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nu:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case su:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Kp;nn.DEFAULT_ANISOTROPY=1;Sm=class Sm{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],u=l[4],f=l[8],d=l[1],c=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+c+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,y=(c+1)/2,b=(g+1)/2,S=(u+d)/4,_=(f+x)/4,M=(p+m)/4;return w>y&&w>b?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=S/i,r=_/i):y>b?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=M/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=_/r,n=M/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((h+c+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sm.prototype.isVector4=!0;Ve=Sm,au=class extends xs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new nn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new _a(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends au{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Bl=class extends nn{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},lu=class extends nn{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Lu=class Lu{constructor(t,e,i,n,r,o,a,l,h,u,f,d,c,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h,u,f,d,c,p,x,m)}set(t,e,i,n,r,o,a,l,h,u,f,d,c,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=u,g[10]=f,g[14]=d,g[3]=c,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Qo.setFromMatrixColumn(t,0).length(),r=1/Qo.setFromMatrixColumn(t,1).length(),o=1/Qo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,c=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=c+p*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=p+c*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,c=l*f,p=h*u,x=h*f;e[0]=d+x*a,e[4]=p*a-c,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=c*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,c=l*f,p=h*u,x=h*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+c*a,e[1]=c+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,c=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=p*h-c,e[8]=d*h+x,e[1]=l*f,e[5]=x*h+d,e[9]=c*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,c=o*h,p=a*l,x=a*h;e[0]=l*u,e[4]=x-d*f,e[8]=p*f+c,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=c*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,c=o*h,p=a*l,x=a*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=d*f+x,e[5]=o*u,e[9]=c*f-p,e[2]=p*f-c,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(WS,t,XS)}lookAt(t,e,i){let n=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),yr.crossVectors(i,wn),yr.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),yr.crossVectors(i,wn)),yr.normalize(),yh.crossVectors(wn,yr),n[0]=yr.x,n[4]=yh.x,n[8]=wn.x,n[1]=yr.y,n[5]=yh.y,n[9]=wn.y,n[2]=yr.z,n[6]=yh.z,n[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],f=i[5],d=i[9],c=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],w=i[7],y=i[11],b=i[15],S=n[0],_=n[4],M=n[8],R=n[12],A=n[1],N=n[5],O=n[9],L=n[13],D=n[2],k=n[6],z=n[10],U=n[14],G=n[3],Y=n[7],P=n[11],st=n[15];return r[0]=o*S+a*A+l*D+h*G,r[4]=o*_+a*N+l*k+h*Y,r[8]=o*M+a*O+l*z+h*P,r[12]=o*R+a*L+l*U+h*st,r[1]=u*S+f*A+d*D+c*G,r[5]=u*_+f*N+d*k+c*Y,r[9]=u*M+f*O+d*z+c*P,r[13]=u*R+f*L+d*U+c*st,r[2]=p*S+x*A+m*D+g*G,r[6]=p*_+x*N+m*k+g*Y,r[10]=p*M+x*O+m*z+g*P,r[14]=p*R+x*L+m*U+g*st,r[3]=v*S+w*A+y*D+b*G,r[7]=v*_+w*N+y*k+b*Y,r[11]=v*M+w*O+y*z+b*P,r[15]=v*R+w*L+y*U+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],f=t[6],d=t[10],c=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*c-h*d,w=a*c-h*f,y=a*d-l*f,b=o*c-h*u,S=o*d-l*u,_=o*f-a*u;return e*(x*v-m*w+g*y)-i*(p*v-m*b+g*S)+n*(p*w-x*b+g*_)-r*(p*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-i*(r*u-a*l)+n*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],f=t[9],d=t[10],c=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-i*o,w=e*l-n*o,y=e*h-r*o,b=i*l-n*a,S=i*h-r*a,_=n*h-r*l,M=u*x-f*p,R=u*m-d*p,A=u*g-c*p,N=f*m-d*x,O=f*g-c*x,L=d*g-c*m,D=v*L-w*O+y*N+b*A-S*R+_*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(a*L-l*O+h*N)*k,t[1]=(n*O-i*L-r*N)*k,t[2]=(x*_-m*S+g*b)*k,t[3]=(d*S-f*_-c*b)*k,t[4]=(l*A-o*L-h*R)*k,t[5]=(e*L-n*A+r*R)*k,t[6]=(m*y-p*_-g*w)*k,t[7]=(u*_-d*y+c*w)*k,t[8]=(o*O-a*A+h*M)*k,t[9]=(i*A-e*O-r*M)*k,t[10]=(p*S-x*y+g*v)*k,t[11]=(f*y-u*S-c*v)*k,t[12]=(a*R-o*N-l*M)*k,t[13]=(e*N-i*R+n*M)*k,t[14]=(x*w-p*b-m*v)*k,t[15]=(u*b-f*w+d*v)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-n*l,h*l+n*a,0,h*a+n*l,u*a+i,u*l-n*o,0,h*l-n*a,u*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,f=a+a,d=r*h,c=r*u,p=r*f,x=o*u,m=o*f,g=a*f,v=l*h,w=l*u,y=l*f,b=i.x,S=i.y,_=i.z;return n[0]=(1-(x+g))*b,n[1]=(c+y)*b,n[2]=(p-w)*b,n[3]=0,n[4]=(c-y)*S,n[5]=(1-(d+g))*S,n[6]=(m+v)*S,n[7]=0,n[8]=(p+w)*_,n[9]=(m-v)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Qo.set(n[0],n[1],n[2]).length(),a=Qo.set(n[4],n[5],n[6]).length(),l=Qo.set(n[8],n[9],n[10]).length();r<0&&(o=-o),jn.copy(this);let h=1/o,u=1/a,f=1/l;return jn.elements[0]*=h,jn.elements[1]*=h,jn.elements[2]*=h,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Hn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-n),d=(e+t)/(e-t),c=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Hn,l=!1){let h=this.elements,u=2/(e-t),f=2/(i-n),d=-(e+t)/(e-t),c=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Hn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fa)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Lu.prototype.isMatrix4=!0;He=Lu,Qo=new X,jn=new He,WS=new X(0,0,0),XS=new X(1,1,1),yr=new X,yh=new X,wn=new X,A_=new He,R_=new vs,Ys=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],h=n[5],u=n[9],f=n[2],d=n[6],c=n[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,c),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,c),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return A_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A_,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return R_.setFromEuler(this),this.setFromQuaternion(R_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";kl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},YS=0,C_=new X,jo=new vs,zs=new He,Mh=new X,Al=new X,qS=new X,$S=new vs,P_=new X(1,0,0),I_=new X(0,1,0),L_=new X(0,0,1),D_={type:"added"},ZS={type:"removed"},ta={type:"childadded",child:null},hp={type:"childremoved",child:null},up=!0,dp=!0,sn=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YS++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new Ys,i=new vs,n=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new He},normalMatrix:{value:new ie}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=up,this.matrixWorldAutoUpdate=dp,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(P_,t)}rotateY(t){return this.rotateOnAxis(I_,t)}rotateZ(t){return this.rotateOnAxis(L_,t)}translateOnAxis(t,e){return C_.copy(t).applyQuaternion(this.quaternion),this.position.add(C_.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(P_,t)}translateY(t){return this.translateOnAxis(I_,t)}translateZ(t){return this.translateOnAxis(L_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mh.copy(t):Mh.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(Al,Mh,this.up):zs.lookAt(Mh,Al,this.up),this.quaternion.setFromRotationMatrix(zs),n&&(zs.extractRotation(n.matrixWorld),jo.setFromRotationMatrix(zs),this.quaternion.premultiply(jo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D_),ta.child=t,this.dispatchEvent(ta),ta.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ZS),hp.child=t,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D_),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,t,qS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,$S,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),c=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),c.length>0&&(i.animations=c),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dp=t}};sn.DEFAULT_UP=new X(0,1,0);An=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},JS={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),c=.02,p=.005;h.inputState.pinching&&d>c+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=c-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JS)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ao={h:0,s:0,l:0};te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=um(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fp(o,r,t+1/3),this.g=fp(o,r,t),this.b=fp(o,r,t-1/3)}return ye.colorSpaceToWorking(this,n),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=zx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return ye.workingToColorSpace(Wi.copy(this),t),Math.round(le(Wi.r*255,0,255))*65536+Math.round(le(Wi.g*255,0,255))*256+Math.round(le(Wi.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Wi.copy(this),e);let i=Wi.r,n=Wi.g,r=Wi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Wi.copy(this),e),t.r=Wi.r,t.g=Wi.g,t.b=Wi.b,t}getStyle(t=En){ye.workingToColorSpace(Wi.copy(this),t);let e=Wi.r,i=Wi.g,n=Wi.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(ao),ts.s===0&&(ts.h=ao.h),ao.s===0&&(ao.h=ts.h);let i=Ll(ts.h,ao.h,e),n=Ll(ts.s,ao.s,e),r=Ll(ts.l,ao.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new te;te.NAMES=zx;qs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ys,this.environmentIntensity=1,this.environmentRotation=new Ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new X,Hs=new X,pp=new X,Vs=new X,ea=new X,ia=new X,N_=new X,mp=new X,gp=new X,_p=new X,xp=new Ve,vp=new Ve,yp=new Ve,zl=class s{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),es.subVectors(t,e),n.cross(es);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){es.subVectors(n,e),Hs.subVectors(i,e),pp.subVectors(t,e);let o=es.dot(es),a=es.dot(Hs),l=es.dot(pp),h=Hs.dot(Hs),u=Hs.dot(pp),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,c=(h*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-c-p,p,c)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(o,Vs.y),l.addScaledVector(a,Vs.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return xp.setScalar(0),vp.setScalar(0),yp.setScalar(0),xp.fromBufferAttribute(t,e),vp.fromBufferAttribute(t,i),yp.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(xp,r.x),o.addScaledVector(vp,r.y),o.addScaledVector(yp,r.z),o}static isFrontFacing(t,e,i,n){return es.subVectors(i,e),Hs.subVectors(t,e),es.cross(Hs).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),es.cross(Hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;ea.subVectors(n,i),ia.subVectors(r,i),mp.subVectors(t,i);let l=ea.dot(mp),h=ia.dot(mp);if(l<=0&&h<=0)return e.copy(i);gp.subVectors(t,n);let u=ea.dot(gp),f=ia.dot(gp);if(u>=0&&f<=u)return e.copy(n);let d=l*f-u*h;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(ea,o);_p.subVectors(t,r);let c=ea.dot(_p),p=ia.dot(_p);if(p>=0&&c<=p)return e.copy(r);let x=c*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(ia,a);let m=u*p-c*f;if(m<=0&&f-u>=0&&c-p>=0)return N_.subVectors(r,n),a=(f-u)/(f-u+(c-p)),e.copy(n).addScaledVector(N_,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(ea,o).addScaledVector(ia,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wr=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sh.copy(i.boundingBox)),Sh.applyMatrix4(t.matrixWorld),this.union(Sh)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rl),bh.subVectors(this.max,Rl),na.subVectors(t.a,Rl),sa.subVectors(t.b,Rl),ra.subVectors(t.c,Rl),!Mp(KS,na,sa,ra,bh)))return!1;Mr.subVectors(sa,na),Sr.subVectors(ra,sa),lo.subVectors(na,ra);let e=[0,-Mr.z,Mr.y,0,-Sr.z,Sr.y,0,-lo.z,lo.y,Mr.z,0,-Mr.x,Sr.z,0,-Sr.x,lo.z,0,-lo.x,-Mr.y,Mr.x,0,-Sr.y,Sr.x,0,-lo.y,lo.x,0];return Mp(e,na,sa,ra,bh)?(wh.crossVectors(Mr,Sr),e=[wh.x,wh.y,wh.z],Mp(e,na,sa,ra,bh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new X,new X,new X,new X,new X,new X,new X,new X],is=new X,Sh=new wr,na=new X,sa=new X,ra=new X,Mr=new X,Sr=new X,lo=new X,Rl=new X,bh=new X,wh=new X,co=new X,KS=[1,0,0,0,1,0,0,0,1];hi=new X,Th=new Ht,QS=0,bi=class extends xs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dx,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?dm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Th.fromBufferAttribute(this,e),Th.applyMatrix3(t),this.setXY(e,Th.x,Th.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix3(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kx(t,this.array)}},Hl=class extends bi{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Vl=class extends bi{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ne=class extends bi{constructor(t,e,i){super(new Float32Array(t),e,i)}},jS=new wr,Cl=new X,Sp=new X,fo=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jS.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cl.subVectors(t,this.center);let e=Cl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Cl,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cl.copy(t.center).add(Sp)),this.expandByPoint(Cl.copy(t.center).sub(Sp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tb=0,zn=new He,bp=new sn,oa=new X,Tn=new wr,Pl=new wr,ps=new X,Eh=new X,Ah=new X,ui=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bS(t)?Vl:Hl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return bp.lookAt(t),bp.updateMatrix(),this.applyMatrix4(bp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Eh.addVectors(this.boundingBox.min,Tn.min),Ah.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Eh),this.boundingBox.expandByPoint(Ah)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pl.setFromBufferAttribute(a),this.morphTargetsRelative?(Eh.addVectors(Tn.min,Pl.min),Ah.addVectors(Tn.max,Pl.max),Tn.expandByPoint(Eh),Tn.expandByPoint(Ah)):(Tn.expandByPoint(Pl.min),Tn.expandByPoint(Pl.max))}Tn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ps.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ps));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)ps.fromBufferAttribute(a,h),l&&(oa.fromBufferAttribute(t,h),ps.add(oa)),n=Math.max(n,i.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new X,l[R]=new X;let u=new X,f=new X,d=new X,c=new Ht,p=new Ht,x=new Ht,m=new X,g=new X;function v(R,A,N){h[R]=h[A]=h[N]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,N),c.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),f.sub(u),d.sub(u),p.sub(c),x.sub(c);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),a[R].add(m),a[A].add(m),a[N].add(m),l[R].add(g),l[A].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,A=w.length;R<A;++R){let N=w[R],O=N.start,L=N.count;for(let D=O,k=Math.min(t.count,O+L);D<k;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new X,b=new X,S=new X,_=new X;function M(R){S.fromBufferAttribute(n,R),_.copy(S);let A=a[R];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),b.crossVectors(_,A);let O=b.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,A=i.count;R<A;++R)h[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new bi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,c=i.count;d<c;d++)i.setXYZ(d,0,0,0);let n=new X,r=new X,o=new X,a=new X,l=new X,h=new X,u=new X,f=new X;if(t)for(let d=0,c=t.count;d<c;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(n,r),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(u),l.add(u),h.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,c=e.count;d<c;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(n,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ps.fromBufferAttribute(t,e),ps.normalize(),t.setXYZ(e,ps.x,ps.y,ps.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(l.length*u),c=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?c=l[x]*a.data.stride+a.offset:c=l[x]*u;for(let g=0;g<u;g++)d[p++]=h[c++]}return new bi(d,u,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],c=t(d,i);l.push(c)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,d=h.length;f<d;f++){let c=h[f];u.push(c.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let u=n[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,c=f.length;d<c;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wp=new X,eb=new X,ib=new ie,ns=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wp.subVectors(i,e).cross(eb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(wp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ib.getNormalMatrix(t),n=this.coplanarPoint(wp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nb=0,$s=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Aa,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vp,this.blendDst=Gp,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ax,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$h,this.stencilZFail=$h,this.stencilZPass=$h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ns().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ws=new X,Tp=new X,Rh=new X,Ch=new X,Gl=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ws.copy(this.origin).addScaledVector(this.direction,e),Ws.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tp.copy(t).add(e).multiplyScalar(.5),Rh.copy(e).sub(t).normalize(),Ch.copy(this.origin).sub(Tp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rh),a=Ch.dot(this.direction),l=-Ch.dot(Rh),h=Ch.lengthSq(),u=Math.abs(1-o*o),f,d,c,p;if(u>0)if(f=o*l-a,d=o*a-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,c=f*(f+o*d+2*a)+d*(o*f+d+2*l)+h}else d=r,f=Math.max(0,-(o*d+a)),c=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(o*d+a)),c=-f*f+d*(d+2*l)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),c=-f*f+d*(d+2*l)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),c=d*(d+2*l)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),c=-f*f+d*(d+2*l)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),c=-f*f+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Tp).addScaledVector(Rh,d),c}intersectSphere(t,e){if(t.radius<0)return null;Ws.subVectors(t.center,this.origin);let i=Ws.dot(this.direction),n=Ws.dot(Ws)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ws)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,c=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,v=i.y-o.y,w=i.z-o.z,y=Math.abs(l),b=Math.abs(h),S=Math.abs(u),_,M,R,A,N,O,L,D,k,z,U,G;if(y>=b&&y>=S?(R=l,O=f,k=p,G=g,l>=0?(_=h,M=u,A=d,N=c,L=x,D=m,z=v,U=w):(_=u,M=h,A=c,N=d,L=m,D=x,z=w,U=v)):b>=S?(R=h,O=d,k=x,G=v,h>=0?(_=u,M=l,A=c,N=f,L=m,D=p,z=w,U=g):(_=l,M=u,A=f,N=c,L=p,D=m,z=g,U=w)):(R=u,O=c,k=m,G=w,u>=0?(_=l,M=h,A=f,N=d,L=p,D=x,z=g,U=v):(_=h,M=l,A=d,N=f,L=x,D=p,z=v,U=g)),R===0)return null;let Y=_/R,P=M/R,st=1/R,ht=A-Y*O,Mt=N-P*O,Z=L-Y*k,dt=D-P*k,ft=z-Y*G,gt=U-P*G,ct=ft*dt-gt*Z,At=ht*gt-Mt*ft,ne=Z*Mt-dt*ht;if(n){if(ct<0||At<0||ne<0)return null}else if((ct<0||At<0||ne<0)&&(ct>0||At>0||ne>0))return null;let bt=ct+At+ne;if(bt===0)return null;let Gt=st*(ct*O+At*k+ne*G);return(bt>0?Gt<0:Gt>0)?null:this.at(Gt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},O_=new He,ho=new Gl,Ph=new fo,F_=new X,Ih=new X,Lh=new X,Dh=new X,U_=new X,B_=new X,k_=new X,Nh=new Ht,Oh=new Ht,Fh=new Ht,Ep=new Ve,Uh=new Ve,z_=new X,Bh=new X,ke=class extends sn{constructor(t=new ui,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Uh.setScalar(0);for(let h=0,u=o.length;h<u;h++){let f=l[h];f!==0&&(Ep.fromBufferAttribute(o[h],e),a?Uh.addScaledVector(Ep,f):Uh.addScaledVector(Ep.sub(i),f))}i.add(Uh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ph.copy(i.boundingSphere),Ph.applyMatrix4(r),ho.copy(t.ray).recast(t.near),!(Ph.containsPoint(ho.origin)===!1&&(ho.intersectSphere(Ph,F_)===null||ho.origin.distanceToSquared(F_)>(t.far-t.near)**2))&&(O_.copy(r).invert(),ho.copy(t.ray).applyMatrix4(O_),!(i.boundingBox!==null&&ho.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ho)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,c.start),w=Math.min(a.count,Math.min(m.start+m.count,c.start+c.count));for(let y=v,b=w;y<b;y+=3){let S=a.getX(y),_=a.getX(y+1),M=a.getX(y+2);n=kh(this,g,t,i,h,u,f,S,_,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,c.start),x=Math.min(a.count,c.start+c.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);n=kh(this,o,t,i,h,u,f,v,w,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,c.start),w=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let y=v,b=w;y<b;y+=3){let S=y,_=y+1,M=y+2;n=kh(this,g,t,i,h,u,f,S,_,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,c.start),x=Math.min(l.count,c.start+c.count);for(let m=p,g=x;m<g;m+=3){let v=m,w=m+1,y=m+2;n=kh(this,o,t,i,h,u,f,v,w,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Tr=class extends nn{constructor(t=null,e=1,i=1,n,r,o,a,l,h=Je,u=Je,f,d){super(null,o,a,l,h,u,n,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uo=new fo,rb=new Ht(.5,.5),zh=new X,Er=class{constructor(t=new ns,e=new ns,i=new ns,n=new ns,r=new ns,o=new ns){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],f=r[5],d=r[6],c=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],w=r[13],y=r[14],b=r[15];if(n[0].setComponents(h-o,c-u,g-p,b-v).normalize(),n[1].setComponents(h+o,c+u,g+p,b+v).normalize(),n[2].setComponents(h+a,c+f,g+x,b+w).normalize(),n[3].setComponents(h-a,c-f,g-x,b-w).normalize(),i)n[4].setComponents(l,d,m,y).normalize(),n[5].setComponents(h-l,c-d,g-m,b-y).normalize();else if(n[4].setComponents(h-l,c-d,g-m,b-y).normalize(),e===Hn)n[5].setComponents(h+l,c+d,g+m,b+y).normalize();else if(e===fa)n[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),uo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),uo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(uo)}intersectsSprite(t){uo.center.set(0,0,0);let e=rb.distanceTo(t.center);return uo.radius=.7071067811865476+e,uo.applyMatrix4(t.matrixWorld),this.intersectsSphere(uo)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(zh.x=n.normal.x>0?t.max.x:t.min.x,zh.y=n.normal.y>0?t.max.y:t.min.y,zh.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(zh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},H_=new He,cu=class s{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];H_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Er),i[n].setFromProjectionMatrix(H_,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Er),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},va=class extends $s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},V_=new He,Op=new Gl,Hh=new fo,Vh=new X,po=class extends sn{constructor(t=new ui,e=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hh.copy(i.boundingSphere),Hh.applyMatrix4(n),Hh.radius+=r,t.ray.intersectsSphere(Hh)===!1)return;V_.copy(n).invert(),Op.copy(t.ray).applyMatrix4(V_);let a=r/n.getMaxScaleOnAxis(),l=a*a,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),c=Math.min(h.count,o.start+o.count);for(let p=d,x=c;p<x;p++){let m=h.getX(p);Vh.fromBufferAttribute(f,m),G_(Vh,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),c=Math.min(f.count,o.start+o.count);for(let p=d,x=c;p<x;p++)Vh.fromBufferAttribute(f,p),G_(Vh,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Wl=class extends nn{constructor(t=[],e=Ks,i,n,r,o,a,l,h,u){super(t,e,i,n,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zs=class extends nn{constructor(t,e,i=ss,n,r,o,a=Je,l=Je,h,u=_s,f=1){if(u!==_s&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,n,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xl=class extends Zs{constructor(t,e=ss,i=Ks,n,r,o=Je,a=Je,l,h=_s){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,n,r,o,a,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yl=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ya=class s extends ui{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],f=[],d=0,c=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function p(x,m,g,v,w,y,b,S,_,M,R){let A=y/_,N=b/M,O=y/2,L=b/2,D=S/2,k=_+1,z=M+1,U=0,G=0,Y=new X;for(let P=0;P<z;P++){let st=P*N-L;for(let ht=0;ht<k;ht++){let Mt=ht*A-O;Y[x]=Mt*v,Y[m]=st*w,Y[g]=D,h.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(ht/_),f.push(1-P/M),U+=1}}for(let P=0;P<M;P++)for(let st=0;st<_;st++){let ht=d+st+k*P,Mt=d+st+k*(P+1),Z=d+(st+1)+k*(P+1),dt=d+(st+1)+k*P;l.push(ht,Mt,dt),l.push(Mt,Z,dt),G+=6}a.addGroup(c,G,R),c+=G,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ql=class s extends ui{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let u=[],f=[],d=[],c=[],p=0,x=[],m=i/2,g=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(c,2));function v(){let y=new X,b=new X,S=0,_=(e-t)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,N=A*(e-t)+t;for(let O=0;O<=n;O++){let L=O/n,D=L*l+a,k=Math.sin(D),z=Math.cos(D);b.x=N*k,b.y=-A*i+m,b.z=N*z,f.push(b.x,b.y,b.z),y.set(k,_,z).normalize(),d.push(y.x,y.y,y.z),c.push(L,1-A),R.push(p++)}x.push(R)}for(let M=0;M<n;M++)for(let R=0;R<r;R++){let A=x[R][M],N=x[R+1][M],O=x[R+1][M+1],L=x[R][M+1];(t>0||R!==0)&&(u.push(A,N,L),S+=3),(e>0||R!==r-1)&&(u.push(N,O,L),S+=3)}h.addGroup(g,S,0),g+=S}function w(y){let b=p,S=new Ht,_=new X,M=0,R=y===!0?t:e,A=y===!0?1:-1;for(let O=1;O<=n;O++)f.push(0,m*A,0),d.push(0,A,0),c.push(.5,.5),p++;let N=p;for(let O=0;O<=n;O++){let D=O/n*l+a,k=Math.cos(D),z=Math.sin(D);_.x=R*z,_.y=m*A,_.z=R*k,f.push(_.x,_.y,_.z),d.push(0,A,0),S.x=k*.5+.5,S.y=z*.5*A+.5,c.push(S.x,S.y),p++}for(let O=0;O<n;O++){let L=b+O,D=N+O;y===!0?u.push(D,D+1,L):u.push(D+1,D,L),M+=3}h.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),h=i[n]-o,h<0)a=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let u=i[n],d=i[n+1]-u,c=(o-u)/d;return(n+c)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,n=[],r=[],o=[],a=new X,l=new He;for(let c=0;c<=t;c++){let p=c/t;n[c]=this.getTangentAt(p,new X)}r[0]=new X,o[0]=new X;let h=Number.MAX_VALUE,u=Math.abs(n[0].x),f=Math.abs(n[0].y),d=Math.abs(n[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let c=1;c<=t;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(n[c-1],n[c]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(n[c-1].dot(n[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(a,p))}o[c].crossVectors(n[c],r[c])}if(e===!0){let c=Math.acos(le(r[0].dot(r[t]),-1,1));c/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(c=-c);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],c*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$l=class extends Wn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,c=h-this.aY;l=d*u-c*f+this.aX,h=d*f+c*u+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hu=class extends $l{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};W_=new X,X_=new X,Ap=new pm,Rp=new pm,Cp=new pm,Ar=class extends Wn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new X){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,u;this.closed||a>0?h=n[(a-1)%r]:(X_.subVectors(n[0],n[1]).add(n[0]),h=X_);let f=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?u=n[(a+2)%r]:(W_.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=W_),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),c),x=Math.pow(f.distanceToSquared(d),c),m=Math.pow(d.distanceToSquared(u),c);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ap.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,x,m),Rp.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,x,m),Cp.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Ap.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),Rp.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),Cp.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set(Ap.calc(l),Rp.calc(l),Cp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new X().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};uu=class extends Wn{constructor(t=new Ht,e=new Ht,i=new Ht,n=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Ht){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nl(t,n.x,r.x,o.x,a.x),Nl(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},du=class extends Wn{constructor(t=new X,e=new X,i=new X,n=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new X){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nl(t,n.x,r.x,o.x,a.x),Nl(t,n.y,r.y,o.y,a.y),Nl(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fu=class extends Wn{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pu=class extends Wn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mu=class extends Wn{constructor(t=new Ht,e=new Ht,i=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ht){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Dl(t,n.x,r.x,o.x),Dl(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends Wn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Dl(t,n.x,r.x,o.x),Dl(t,n.y,r.y,o.y),Dl(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gu=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],h=n[o],u=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(Y_(a,l.x,h.x,u.x,f.x),Y_(a,l.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Ht().fromArray(n))}return this}},fb=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:Ar,CubicBezierCurve:uu,CubicBezierCurve3:du,EllipseCurve:$l,LineCurve:fu,LineCurve3:pu,QuadraticBezierCurve:mu,QuadraticBezierCurve3:Zl,SplineCurve:gu}),Rr=class s extends ui{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),h=a+1,u=l+1,f=t/a,d=e/l,c=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*d-o;for(let w=0;w<h;w++){let y=w*f-r;p.push(y,-v,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let w=v+h*g,y=v+h*(g+1),b=v+1+h*(g+1),S=v+1+h*g;c.push(w,y,S),c.push(y,b,S)}this.setIndex(c),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ma=class s extends ui{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],h=[],u=[],f=t,d=(e-t)/n,c=new X,p=new Ht;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;c.x=f*Math.cos(g),c.y=f*Math.sin(g),l.push(c.x,c.y,c.z),h.push(0,0,1),p.x=(c.x/e+1)/2,p.y=(c.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,w=v,y=v+i+1,b=v+i+2,S=v+1;a.push(w,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Js=class s extends ui{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,u=[],f=new X,d=new X,c=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],w=g/i,y=o+w*a,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=n+R*r;f.x=-S*Math.cos(A),f.y=b,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-w),v.push(h++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let w=u[g][v+1],y=u[g][v],b=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&c.push(w,y,S),(g!==i-1||l<Math.PI)&&c.push(y,b,S)}this.setIndex(c),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Jl=class s extends ui{constructor(t=new Zl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,h=new Ht,u=new X,f=[],d=[],c=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(c,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),v(),g()}function m(w){u=t.getPointAt(w/e,u);let y=o.normals[w],b=o.binormals[w];for(let S=0;S<=n;S++){let _=S/n*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+M*b.x,l.y=R*y.y+M*b.y,l.z=R*y.z+M*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let y=1;y<=n;y++){let b=(n+1)*(w-1)+(y-1),S=(n+1)*w+(y-1),_=(n+1)*w+y,M=(n+1)*(w-1)+y;p.push(b,S,M),p.push(S,_,M)}}function v(){for(let w=0;w<=e;w++)for(let y=0;y<=n;y++)h.x=w/e,h.y=y/n,c.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new fb[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Hx={clone:Mo,merge:Xi},mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mb,this.fragmentShader=gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=pb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new He().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_u=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sa=class extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ba=class extends Sa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},xu=class extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vu=class extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Cr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yu=class extends Cr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lp,endingEnd:Lp}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dp:r=t,a=2*e-i;break;case Np:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dp:o=t,l=2*i-e;break;case Np:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,c=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-c)*m+(1.5+c)*x+.5*p,y=c*m-c*x;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+v*o[h+b]+w*o[l+b]+y*o[f+b];return r}},Mu=class extends Cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(i-e)/(n-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[l+d]*u;return r}},Su=class extends Cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},bu=class extends Cr{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[l+m]*p;return r}let d=a*2,c=t-1;for(let p=0;p!==a;++p){let x=o[h+p],m=o[l+p],g=c*d+p*2,v=f[g],w=f[g+1],y=t*d+p*2,b=u[y],S=u[y+1],_=xb(i,e,v,b,n);r[p]=Vx(_,x,w,S,m)}return r}};Cn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Gh(t.settings)&&(i.settings={inTangents:aa(t.settings.inTangents,Array),outTangents:aa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ol:e=this.InterpolantFactoryMethodDiscrete;break;case ru:e=this.InterpolantFactoryMethodLinear;break;case qh:e=this.InterpolantFactoryMethodSmooth;break;case Ip:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ol;case this.InterpolantFactoryMethodLinear:return ru;case this.InterpolantFactoryMethodSmooth:return qh;case this.InterpolantFactoryMethodBezier:return Ip}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Gh(this.settings)&&($_(this.settings.inTangents,t),$_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Gh(this.settings)&&(Z_(this.settings.inTangents,t),Z_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&TS(n))for(let a=0,l=n.length;a!==l;++a){let h=n[a];if(isNaN(h)){Jt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(n)l=!0;else{let f=a*i,d=f-i,c=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[c+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let c=0;c!==i;++c)e[d+c]=e[f+c]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Gh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ru;Pr=class extends Cn{constructor(t,e,i){super(t,e,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Ol;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;wu=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}};wu.prototype.ValueTypeName="color";Tu=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}};Tu.prototype.ValueTypeName="number";Eu=class extends Cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),h=t*a;for(let u=h+a;h!==u;h+=4)vs.slerpFlat(r,0,o,h-a,o,h,l);return r}},Kl=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Eu(this.times,this.values,this.getValueSize(),t)}};Kl.prototype.ValueTypeName="quaternion";Kl.prototype.InterpolantFactoryMethodSmooth=void 0;Ir=class extends Cn{constructor(t,e,i){super(t,e,i)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ol;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;Au=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}};Au.prototype.ValueTypeName="vector";Zh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(J_(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!J_(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};Ru=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&n.onStart!==void 0&&n.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let c=h[f],p=h[f+1];if(c.global&&(c.lastIndex=0),c.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gx=new Ru,wa=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";la=new WeakMap,Cu=class extends wa{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Zh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=la.get(o);f===void 0&&(f=[],la.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=pa("img");function l(){u(),e&&e(this);let f=la.get(this)||[];for(let d=0;d<f.length;d++){let c=f[d];c.onLoad&&c.onLoad(this)}la.delete(this),r.manager.itemEnd(t)}function h(f){u(),n&&n(f),Zh.remove(`image:${t}`);let d=la.get(this)||[];for(let c=0;c<d.length;c++){let p=d[c];p.onError&&p.onError(f)}la.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zh.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},mo=class extends wa{constructor(t){super(t)}load(t,e,i,n){let r=new nn,o=new Cu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Ql=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jl=class extends Ql{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pp=new He,K_=new X,Q_=new X,Pu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;K_.setFromMatrixPosition(t.matrixWorld),e.position.copy(K_),Q_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Q_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Pp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===fa||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Pp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wh=new X,Xh=new vs,ms=new X,go=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wh,Xh,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wh,Xh,ms.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Wh,Xh,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wh,Xh,ms.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},br=new X,j_=new Ht,tx=new Ht,Ri=class extends go{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(br.x,br.y).multiplyScalar(-t/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-t/br.z)}getViewSize(t,e){return this.getViewBounds(t,j_,tx),e.subVectors(tx,j_)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tc=class extends go{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fp=class extends Pu{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ec=class extends Ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Fp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ca=-90,ha=1,Ta=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ri(ca,ha,t,e);n.layers=this.layers,this.add(n);let r=new Ri(ca,ha,t,e);r.layers=this.layers,this.add(r);let o=new Ri(ca,ha,t,e);o.layers=this.layers,this.add(o);let a=new Ri(ca,ha,t,e);a.layers=this.layers,this.add(a);let l=new Ri(ca,ha,t,e);l.layers=this.layers,this.add(l);let h=new Ri(ca,ha,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,c),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Iu=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gm="\\[\\]\\.:\\/",vb=new RegExp("["+gm+"]","g"),_m="[^"+gm+"]",yb="[^"+gm.replace("\\.","")+"]",Mb=/((?:WC+[\/:])*)/.source.replace("WC",_m),Sb=/(WCOD+)?/.source.replace("WCOD",yb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),wb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),Tb=new RegExp("^"+Mb+Sb+bb+wb+"$"),Eb=["material","materials","bones","map"],Yh=["__proto__","constructor","prototype"],Up=class{constructor(t,e,i){let n=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vb,"")}static parseTrackName(t){let e=Tb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Eb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yh.includes(i)||Yh.includes(e.objectIndex)||Yh.includes(n)||Yh.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[n];if(o===void 0){let h=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Up;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];KA=new Float32Array(1),ic=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Zt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},bm=class bm{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};bm.prototype.isMatrix2=!0;Bp=bm;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function uv(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cb(s){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,d=u.byteLength,c=s.createBuffer();s.bindBuffer(h,c),s.bufferData(h,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,u){let f=h.array,d=h.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,f);else{d.sort(n);let c=0;for(let p=1;p<d.length;p++){let x=d[c],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++c,d[c]=m)}d.length=c+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:o,update:a}}function yd(s,t,e){return new gc(s,{minFilter:vo,generateMipmaps:t,type:rs,colorSpace:Fl,depthBuffer:e})}function Da(s,t,e){return new Pi({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Ii,blending:_o,depthTest:!1,depthWrite:!1})}function Wx(s){return Da(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xx(s){return Da(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function u1(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function f1(s,t,e,i,n,r){let o=new te(0),a=n===!0?0:1,l,h,u=null,f=0,d=null,c=new WeakMap,p=null;function x(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ks||_===Nr||_===rc||_===oc)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,_=c.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},c.set(b,_));let M=b.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Am(s)),_.renderTarget=p.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(b){let S=!1,_=x(b);_===null?w(o,a):_&&_.isColor&&(w(_,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(b,S){let _=x(S);_&&_.isCubeTexture?(h===void 0&&(h=new ke(new ya(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Mo(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(dv),h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new Rr(2,2),new Pi({name:"BackgroundMaterial",uniforms:Mo(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,S){b.getRGB(_d,mm(s)),e.buffers.color.setClear(_d.r,_d.g,_d.b,S,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:g,addToRenderList:v,dispose:y}}function p1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(N,O,L,D,k){let z=!1,U=f(N,D,L,O);r!==U&&(r=U,h(r.object)),z=c(N,D,L,k),z&&p(N,D,L,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(N,O,L,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function f(N,O,L,D){let k=D.wireframe===!0,z=i[O.id];z===void 0&&(z={},i[O.id]=z);let U=N.isInstancedMesh===!0?N.id:0,G=z[U];G===void 0&&(G={},z[U]=G);let Y=G[L.id];Y===void 0&&(Y={},G[L.id]=Y);let P=Y[k];return P===void 0&&(P=d(l()),Y[k]=P),P}function d(N){let O=[],L=[],D=[];for(let k=0;k<e;k++)O[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:D,object:N,attributes:{},index:null}}function c(N,O,L,D){let k=r.attributes,z=O.attributes,U=0,G=L.getAttributes();for(let Y in G)if(G[Y].location>=0){let st=k[Y],ht=z[Y];if(ht===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function p(N,O,L,D){let k={},z=O.attributes,U=0,G=L.getAttributes();for(let Y in G)if(G[Y].location>=0){let st=z[Y];st===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));let ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),k[Y]=ht,U++}r.attributes=k,r.attributesNum=U,r.index=D}function x(){let N=r.newAttributes;for(let O=0,L=N.length;O<L;O++)N[O]=0}function m(N){g(N,0)}function g(N,O){let L=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;L[N]=1,D[N]===0&&(s.enableVertexAttribArray(N),D[N]=1),k[N]!==O&&(s.vertexAttribDivisor(N,O),k[N]=O)}function v(){let N=r.newAttributes,O=r.enabledAttributes;for(let L=0,D=O.length;L<D;L++)O[L]!==N[L]&&(s.disableVertexAttribArray(L),O[L]=0)}function w(N,O,L,D,k,z,U){U===!0?s.vertexAttribIPointer(N,O,L,k,z):s.vertexAttribPointer(N,O,L,D,k,z)}function y(N,O,L,D){x();let k=D.attributes,z=L.getAttributes(),U=O.defaultAttributeValues;for(let G in z){let Y=z[G];if(Y.location>=0){let P=k[G];if(P===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){let st=P.normalized,ht=P.itemSize,Mt=t.get(P);if(Mt===void 0)continue;let Z=Mt.buffer,dt=Mt.type,ft=Mt.bytesPerElement,gt=dt===s.INT||dt===s.UNSIGNED_INT||P.gpuType===Nu;if(P.isInterleavedBufferAttribute){let ct=P.data,At=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ne=P.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)g(Y.location+bt,ct.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let bt=0;bt<Y.locationSize;bt++)m(Y.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let bt=0;bt<Y.locationSize;bt++)w(Y.location+bt,ht/Y.locationSize,dt,st,At*ft,(ne+ht/Y.locationSize*bt)*ft,gt)}else{if(P.isInstancedBufferAttribute){for(let ct=0;ct<Y.locationSize;ct++)g(Y.location+ct,P.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ct=0;ct<Y.locationSize;ct++)m(Y.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ct=0;ct<Y.locationSize;ct++)w(Y.location+ct,ht/Y.locationSize,dt,st,ht*ft,ht/Y.locationSize*ct*ft,gt)}}else if(U!==void 0){let st=U[G];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(Y.location,st);break;case 3:s.vertexAttrib3fv(Y.location,st);break;case 4:s.vertexAttrib4fv(Y.location,st);break;default:s.vertexAttrib1fv(Y.location,st)}}}}v()}function b(){R();for(let N in i){let O=i[N];for(let L in O){let D=O[L];for(let k in D){let z=D[k];for(let U in z)u(z[U].object),delete z[U];delete D[k]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let L in O){let D=O[L];for(let k in D){let z=D[k];for(let U in z)u(z[U].object),delete z[U];delete D[k]}}delete i[N.id]}function _(N){for(let O in i){let L=i[O];for(let D in L){let k=L[D];if(k[N.id]===void 0)continue;let z=k[N.id];for(let U in z)u(z[U].object),delete z[U];delete k[N.id]}}}function M(N){for(let O in i){let L=i[O],D=N.isInstancedMesh===!0?N.id:0,k=L[D];if(k!==void 0){for(let z in k){let U=k[z];for(let G in U)u(U[G].object),delete U[G];delete k[z]}delete L[D],Object.keys(L).length===0&&delete i[O]}}}function R(){A(),o=!0,r!==n&&(r=n,h(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function m1(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let c=0;c<u;c++)d+=h[c];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function g1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==os&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==un&&_!==Xn&&!M&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Zt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:c,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:S}}function _1(s){let t=this,e=null,i=0,n=!1,r=!1,o=new ns,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let c=f.length!==0||d||i!==0||n;return n=d,i=f.length,c},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,c){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!n||p===null||p.length===0||r&&!m)r?u(null):h();else{let v=r?0:i,w=v*4,y=g.clippingState||null;l.value=y,y=u(p,d,w,c);for(let b=0;b!==w;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,c,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=c+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=c;w!==x;++w,y+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function b1(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w1(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T1(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function E1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,c=!1){return d==null?null:c?o(d):r(d)}function r(d){if(d&&d.isTexture){let c=d.mapping;if(c===rc||c===oc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new gc(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let c=d.mapping,p=c===rc||c===oc,x=c===Ks||c===Nr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ia(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ia(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,c){return c===rc?d.mapping=Ks:c===oc&&(d.mapping=Nr),d}function l(d){let c=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&c++;return c===p}function h(d){let c=d.target;c.removeEventListener("dispose",h);let p=t.get(c);p!==void 0&&(t.delete(c),p.dispose())}function u(d){let c=d.target;c.removeEventListener("dispose",u);let p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function A1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Vn("WebGLRenderer: "+i+" extension not supported."),n}}}function R1(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?Vl:Hl,y=new w(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,R=0;M<v;M+=3){let A=_[M+0],N=_[M+1],O=_[M+2];b[R++]=A,b[R++]=N,b[R++]=N,b[R++]=O,b[R++]=O,b[R++]=A}}else{g=m.version;for(let _=0,M=0;_<v;_+=3){let R=_+0,A=_+1,N=_+2;b[M++]=R,b[M++]=A,b[M++]=A,b[M++]=N,b[M++]=N,b[M++]=R}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function c(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:h,update:u,getWireframeAttribute:d,dispose:c}}function C1(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,c){c!==0&&(s.drawElementsInstanced(i,d,r,f*o,c),e.update(d,i,c))}function u(f,d,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,c);let x=0;for(let m=0;m<c;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function P1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function I1(s,t,e){let i=new WeakMap,n=new Ve;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let R=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let c=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;c===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*f),_=new Bl(S,y,b,f);_.type=Xn,_.needsUpdate=!0;let M=w*4;for(let A=0;A<f;A++){let N=m[A],O=g[A],L=v[A],D=y*b*4*A;for(let k=0;k<N.count;k++){let z=k*M;c===!0&&(n.fromBufferAttribute(N,k),S[D+z+0]=n.x,S[D+z+1]=n.y,S[D+z+2]=n.z,S[D+z+3]=0),p===!0&&(n.fromBufferAttribute(O,k),S[D+z+4]=n.x,S[D+z+5]=n.y,S[D+z+6]=n.z,S[D+z+7]=0),x===!0&&(n.fromBufferAttribute(L,k),S[D+z+8]=n.x,S[D+z+9]=n.y,S[D+z+10]=n.z,S[D+z+11]=L.itemSize===4?n.w:1)}}d={count:f,texture:_,size:new Ht(y,b)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let c=0;for(let x=0;x<h.length;x++)c+=h[x];let p=a.morphTargetsRelative?1:1-c;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function L1(s,t,e,i,n){let r=new WeakMap;function o(h){let u=n.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let c=h.skeleton;r.get(c)!==u&&(c.update(),r.set(c,u))}return d}function a(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function N1(s,t,e,i,n,r){let o=new Rn(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,u=new ui;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let f=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ke(u,f),c=new tc(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,w=[],y=!1,b=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<w.length;M++){let R=w[M];R.setSize&&R.setSize(S,_)}},this.setEffects=function(S){w=S,y=w.length>0&&w[0].isRenderPass===!0;let _=o.width,M=o.height;w.length>0&&a===null&&(a=new Rn(_,M,{type:rs,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(_,M,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&h===null&&(h=new Zs(_,M),r===!0&&(h.format=Ms,h.type=yo)),o.dispose(),o.depthTexture=R?h:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let N=w[A];N.setSize&&N.setSize(_,M),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(S,_){if(m||S.toneMapping===ys&&w.length===0)return!1;if(v=_,_!==null){let M=_.width,R=_.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ys,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),M=(_-b)/1e3;b=_;let R=o,A=a;for(let N=0;N<w.length;N++){let O=w[N];O.enabled!==!1&&(O.render(S,A,R,M),O.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},ye.getTransfer(p)===Pe&&(f.defines.SRGB_TRANSFER="");let N=D1[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(d,c),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}function Na(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=$x[n];if(r===void 0&&(r=new Float32Array(n),$x[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function xi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function vi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Md(s,t){let e=Zx[t];e===void 0&&(e=new Int32Array(t),Zx[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function O1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2fv(this.addr,t),vi(e,t)}}function U1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xi(e,t))return;s.uniform3fv(this.addr,t),vi(e,t)}}function B1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4fv(this.addr,t),vi(e,t)}}function k1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),vi(e,t)}else{if(xi(e,i))return;Qx.set(i),s.uniformMatrix2fv(this.addr,!1,Qx),vi(e,i)}}function z1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),vi(e,t)}else{if(xi(e,i))return;Kx.set(i),s.uniformMatrix3fv(this.addr,!1,Kx),vi(e,i)}}function H1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),vi(e,t)}else{if(xi(e,i))return;Jx.set(i),s.uniformMatrix4fv(this.addr,!1,Jx),vi(e,i)}}function V1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function G1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2iv(this.addr,t),vi(e,t)}}function W1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xi(e,t))return;s.uniform3iv(this.addr,t),vi(e,t)}}function X1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4iv(this.addr,t),vi(e,t)}}function Y1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2uiv(this.addr,t),vi(e,t)}}function $1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xi(e,t))return;s.uniform3uiv(this.addr,t),vi(e,t)}}function Z1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4uiv(this.addr,t),vi(e,t)}}function Sd(s){return s.version===0&&(s.compareFunction=lm,s.needsUpdate=!0),s}function J1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Sd(gv):r=mv,e.setTexture2D(t||r,n)}function K1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||vv,n)}function Q1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Sd(_v):r=yv,e.setTextureCube(t||r,n)}function j1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||xv,n)}function tE(s){switch(s){case 5126:return O1;case 35664:return F1;case 35665:return U1;case 35666:return B1;case 35674:return k1;case 35675:return z1;case 35676:return H1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return Y1;case 36294:return q1;case 36295:return $1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}function eE(s,t){s.uniform1fv(this.addr,t)}function iE(s,t){let e=Na(t,this.size,2);s.uniform2fv(this.addr,e)}function nE(s,t){let e=Na(t,this.size,3);s.uniform3fv(this.addr,e)}function sE(s,t){let e=Na(t,this.size,4);s.uniform4fv(this.addr,e)}function rE(s,t){let e=Na(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function oE(s,t){let e=Na(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function aE(s,t){let e=Na(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lE(s,t){s.uniform1iv(this.addr,t)}function cE(s,t){s.uniform2iv(this.addr,t)}function hE(s,t){s.uniform3iv(this.addr,t)}function uE(s,t){s.uniform4iv(this.addr,t)}function dE(s,t){s.uniform1uiv(this.addr,t)}function fE(s,t){s.uniform2uiv(this.addr,t)}function pE(s,t){s.uniform3uiv(this.addr,t)}function mE(s,t){s.uniform4uiv(this.addr,t)}function gE(s,t,e){let i=this.cache,n=t.length,r=Md(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),vi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Sd(gv):o=mv;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function _E(s,t,e){let i=this.cache,n=t.length,r=Md(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),vi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||vv,r[o])}function xE(s,t,e){let i=this.cache,n=t.length,r=Md(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),vi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Sd(_v):o=yv;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function vE(s,t,e){let i=this.cache,n=t.length,r=Md(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),vi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||xv,r[o])}function yE(s){switch(s){case 5126:return eE;case 35664:return iE;case 35665:return nE;case 35666:return sE;case 35674:return rE;case 35675:return oE;case 35676:return aE;case 5124:case 35670:return lE;case 35667:case 35671:return cE;case 35668:case 35672:return hE;case 35669:case 35673:return uE;case 5125:return dE;case 36294:return fE;case 36295:return pE;case 36296:return mE;case 35678:case 36198:case 36298:case 36306:case 35682:return gE;case 35679:case 36299:case 36307:return _E;case 35680:case 36300:case 36308:case 36293:return xE;case 36289:case 36303:case 36311:case 36292:return vE}}function jx(s,t){s.seq.push(t),s.map[t.id]=t}function ME(s,t,e){let i=s.name,n=i.length;for(Tm.lastIndex=0;;){let r=Tm.exec(i),o=Tm.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===n){jx(e,h===void 0?new Rm(a,s,t):new Cm(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Pm(a),jx(e,f)),e=f}}}function tv(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function wE(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function TE(s){ye._getMatrix(ev,ye.workingColorSpace,s);let t=`mat3( ${ev.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case Ul:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function iv(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wE(s.getShaderSource(t),a)}else return r}function EE(s,t){let e=TE(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function RE(s,t){let e=AE[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function CE(){ye.getLuminanceCoefficients(xd);let s=xd.x.toFixed(4),t=xd.y.toFixed(4),e=xd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function IE(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function LE(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function mc(s){return s!==""}function nv(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sv(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Im(s){return s.replace(DE,NE)}function NE(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Im(e)}function rv(s){return s.replace(OE,FE)}function FE(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ov(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function BE(s){return UE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function zE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function VE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":HE[s.combine]||"ENVMAP_BLENDING_NONE"}function GE(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=BE(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zE(e),f=VE(e),d=PE(e),c=IE(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(mc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(mc).join(`
`),m.length>0&&(m+=`
`)):(x=[ov(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),m=[ov(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?ce.tonemapping_pars_fragment:"",e.toneMapping!==ys?RE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,EE("linearToOutputTexel",e.outputColorSpace),CE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mc).join(`
`)),o=Im(o),o=nv(o,e),o=sv(o,e),a=Im(a),a=nv(a,e),a=sv(a,e),o=rv(o),a=rv(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,w=g+m+a,y=tv(n,n.VERTEX_SHADER,v),b=tv(n,n.FRAGMENT_SHADER,w);n.attachShader(p,y),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(y)||"",L=n.getShaderInfoLog(b)||"",D=N.trim(),k=O.trim(),z=L.trim(),U=!0,G=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,b);else{let Y=iv(n,y,"vertex"),P=iv(n,b,"fragment");Jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Y+`
`+P)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(G=!1);G&&(A.diagnostics={runnable:U,programLog:D,vertexShader:{log:k,prefix:x},fragmentShader:{log:z,prefix:m}})}n.deleteShader(y),n.deleteShader(b),_=new Pa(n,p),M=LE(n,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,SE)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bE++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}function XE(s){return s===Or||s===uc||s===dc}function YE(s,t,e,i,n,r){let o=new kl,a=new Lm,l=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,A,N,O){let L=A.fog,D=N.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||k,z),G=d[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=P!==void 0?P.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let Mt,Z,dt,ft;if(G){let J=bs[G];Mt=J.vertexShader,Z=J.fragmentShader}else{Mt=_.vertexShader,Z=_.fragmentShader;let J=a.getVertexShaderStage(_),mt=a.getFragmentShaderStage(_);a.update(_,J,mt),dt=J.id,ft=mt.id}let gt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),At=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,bt=!!_.map,Gt=!!_.matcap,Ft=!!U,St=Ft&&U.isPMREMTexture===!0,Ct=!!_.aoMap,se=!!_.lightMap,it=!!_.bumpMap&&_.wireframe===!1,Wt=!!_.normalMap,Ie=!!_.displacementMap,Re=!!_.emissiveMap,ue=!!_.metalnessMap,xe=!!_.roughnessMap,Xe=_.anisotropy>0,W=_.clearcoat>0,be=_.diffuseRoughness>0,re=_.dispersion>0,Xt=_.retroreflectivity>0,xt=_.iridescence>0,we=_.sheen>0,Bt=_.transmission>0,qt=Xe&&!!_.anisotropyMap,C=W&&!!_.clearcoatMap,T=W&&!!_.clearcoatNormalMap,Q=W&&!!_.clearcoatRoughnessMap,pt=be&&!!_.diffuseRoughnessMap,ut=xt&&!!_.iridescenceMap,vt=xt&&!!_.iridescenceThicknessMap,yt=we&&!!_.sheenColorMap,j=we&&!!_.sheenRoughnessMap,lt=!!_.specularMap,_t=!!_.specularColorMap,wt=!!_.specularIntensityMap,B=Bt&&!!_.transmissionMap,at=Bt&&!!_.thicknessMap,et=!!_.gradientMap,I=!!_.alphaMap,$=_.alphaTest>0,F=!!_.alphaHash,q=!!_.extensions,V=ys;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(V=s.toneMapping);let K=St?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ot={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Mt,fragmentShader:Z,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:At,instancingColor:At&&N.instanceColor!==null,instancingMorph:At&&N.morphTexture!==null,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:bt,matcap:Gt,envMap:Ft,envMapMode:Ft&&U.mapping,envMapPMREM:St,envMapMaxLod:St?K.length-1:null,envMapSize:St?K[0].width:null,aoMap:Ct,lightMap:se,bumpMap:it,normalMap:Wt,displacementMap:Ie,emissiveMap:Re,normalMapObjectSpace:Wt&&_.normalMapType===Ex,normalMapTangentSpace:Wt&&_.normalMapType===gd,packedNormalMap:Wt&&_.normalMapType===gd&&XE(_.normalMap.format),metalnessMap:ue,roughnessMap:xe,anisotropy:Xe,anisotropyMap:qt,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:be,diffuseRoughnessMap:pt,dispersion:re,retroreflection:Xt,iridescence:xt,iridescenceMap:ut,iridescenceThicknessMap:vt,sheen:we,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:lt,specularColorMap:_t,specularIntensityMap:wt,transmission:Bt,transmissionMap:B,thicknessMap:at,gradientMap:et,opaque:_.transparent===!1&&_.blending===Aa&&_.alphaToCoverage===!1,alphaMap:I,alphaTest:$,alphaHash:F,combine:_.combine,mapUv:bt&&c(_.map.channel),aoMapUv:Ct&&c(_.aoMap.channel),lightMapUv:se&&c(_.lightMap.channel),bumpMapUv:it&&c(_.bumpMap.channel),normalMapUv:Wt&&c(_.normalMap.channel),displacementMapUv:Ie&&c(_.displacementMap.channel),emissiveMapUv:Re&&c(_.emissiveMap.channel),metalnessMapUv:ue&&c(_.metalnessMap.channel),roughnessMapUv:xe&&c(_.roughnessMap.channel),anisotropyMapUv:qt&&c(_.anisotropyMap.channel),clearcoatMapUv:C&&c(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&c(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&c(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&c(_.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&c(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&c(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&c(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&c(_.sheenRoughnessMap.channel),specularMapUv:lt&&c(_.specularMap.channel),specularColorMapUv:_t&&c(_.specularColorMap.channel),specularIntensityMapUv:wt&&c(_.specularIntensityMap.channel),transmissionMapUv:B&&c(_.transmissionMap.channel),thicknessMapUv:at&&c(_.thicknessMap.channel),alphaMapUv:I&&c(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Wt||Xe),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(bt||I),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:V,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Pe,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wi,flipSided:_.side===Ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:q&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(q&&_.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=d[_.type],R;if(M){let A=bs[M];R=Hx.clone(A.uniforms)}else R=_.uniforms;return R}function w(_,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new GE(s,M,_,n),h.push(R),u.set(M,R)),R}function y(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:h,dispose:S}}function qE(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function $E(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function av(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lv(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let c=0;return d.isInstancedMesh&&(c+=2),d.isSkinnedMesh&&(c+=1),c}function a(d,c,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:c,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=c,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,c,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let w=a(d,c,p,x,m,g);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function h(d,c,p,x,m,g){let v=a(d,c,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function u(d,c){e.length>1&&e.sort(d||$E),i.length>1&&i.sort(c||av),n.length>1&&n.sort(c||av)}function f(){for(let d=t,c=s.length;d<c;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:f,sort:u}}function ZE(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new lv,s.set(i,[o])):n>=r.length?(o=new lv,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function JE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new te};break;case"SpotLight":e={position:new X,direction:new X,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function KE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function jE(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tA(s){let t=new JE,e=KE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new X,r=new He,o=new He;function a(h){let u=0,f=0,d=0,c=0,p=0,x=0,m=0,g=0,v=0,w=0,y=0,b=0,S=0,_=0,M=0,R=0;h.sort(jE);for(let N=0,O=h.length;N<O;N++){let L=h[N],D=L.color,k=L.intensity,z=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Or?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=D.r*k,f+=D.g*k,d+=D.b*k;else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,P=e.get(L);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=P,i.sunShadowMap[p]=U;let st=Y.getViewportCount();for(let ht=0;ht<st;ht++)i.sunShadowMatrix[x+ht]=Y.getMatrix(ht),i.sunShadowCascade[x+ht]=Y._cascadeData[ht];x+=st,p++}i.sun[c]=G,c++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,P=e.get(L);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,i.directionalShadow[m]=P,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=G,m++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(D).multiplyScalar(k),G.distance=z,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[v]=G;let Y=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Y.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=Y.matrix,L.castShadow){let P=e.get(L);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=U,_++}v++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(D).multiplyScalar(k),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=G,w++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let Y=L.shadow,P=e.get(L);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,P.shadowCameraNear=Y.camera.near,P.shadowCameraFar=Y.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=G,g++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(k),G.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[y]=G,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==c||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(i.sun.length=c,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,A.sunLength=c,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=M,i.version=QE++)}function l(h,u){let f=0,d=0,c=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,w=h.length;v<w;v++){let y=h[v];if(y.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=i.point[c];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),c++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function cv(s){let t=new tA(s),e=[],i=[],n=[];function r(f){u.camera=f,e.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),n.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function eA(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new cv(s),t.set(n,[a])):r>=o.length?(a=new cv(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function oA(s,t,e){let i=new Er,n=new Ht,r=new Ht,o=new Ve,a=new xu,l=new vu,h={},u=e.maxTextureSize,f={[Lr]:Ii,[Ii]:Lr,[wi]:wi},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:iA,fragmentShader:nA}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let p=new ui;p.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let g=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===nx&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nc);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),O=s.state;O.setBlending(_o),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=S.length;D<k;D++){let z=S[D],U=z.shadow;if(U===void 0){Zt("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let G=U.getFrameExtents();n.multiply(G),r.copy(U.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/G.x),n.x=r.x*G.x,U.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/G.y),n.y=r.y*G.y,U.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Y,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ea){if(z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Rn(n.x,n.y,{format:Or,type:rs,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Zs(n.x,n.y,Xn),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=_s,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je}else z.isPointLight?(U.map=new gc(n.x),U.map.depthTexture=new Xl(n.x,ss)):(U.map=new Rn(n.x,n.y),U.map.depthTexture=new Zs(n.x,n.y,ss)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=_s,this.type===nc?(U.map.depthTexture.compareFunction=Y?am:om,U.map.depthTexture.minFilter=Ci,U.map.depthTexture.magFilter=Ci):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let P=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,M);let st=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ht=0;ht<P;ht++){let Mt=U.getCamera(ht);if(z.isPointLight){let Z=U.camera,dt=U.matrix,ft=z.distance||Z.far;ft!==Z.far&&(Z.far=ft,Z.updateProjectionMatrix()),pc.setFromMatrixPosition(z.matrixWorld),Z.position.copy(pc),Em.copy(Z.position),Em.add(sA[ht]),Z.up.copy(rA[ht]),Z.lookAt(Em),Z.updateMatrixWorld(),dt.makeTranslation(-pc.x,-pc.y,-pc.z),hv.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(hv,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(U.map),s.clear());let Z=U.getViewport(ht);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}i=U.getFrustum(ht),y(_,M,Mt,z,st,this.type)}U.isPointLightShadow!==!0&&this.type===Ea&&v(U,M),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,N)};function v(S,_){let M=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,c.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(n.x,n.y,{format:Or,type:rs}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,M,d,x,null),c.uniforms.shadow_pass.value=S.mapPass.texture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,M,c,x,null)}function w(S,_,M,R){let A=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=M.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,L=_.uuid,D=h[O];D===void 0&&(D={},h[O]=D);let k=D[L];k===void 0&&(k=A.clone(),D[L]=k,_.addEventListener("dispose",b)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Ea?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=s.properties.get(A);O.light=M}return A}function y(S,_,M,R,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ea)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=t.update(S),k=S.material;if(Array.isArray(k)){let z=D.groups;for(let U=0,G=z.length;U<G;U++){let Y=z[U],P=k[Y.materialIndex];if(P&&P.visible){let st=w(S,P,R,N);S.onBeforeShadow(s,S,_,M,D,st,Y),s.renderBufferDirect(M,null,D,st,S,Y),S.onAfterShadow(s,S,_,M,D,st,Y)}}}else if(k.visible){let z=w(S,k,R,N);S.onBeforeShadow(s,S,_,M,D,z,null),s.renderBufferDirect(M,null,D,z,S,null),S.onAfterShadow(s,S,_,M,D,z,null)}}let L=S.children;for(let D=0,k=L.length;D<k;D++)y(L[D],_,M,R,A,N)}function b(S){S.target.removeEventListener("dispose",b);for(let M in h){let R=h[M],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function aA(s,t){function e(){let B=!1,at=new Ve,et=null,I=new Ve(0,0,0,0);return{setMask:function($){et!==$&&!B&&(s.colorMask($,$,$,$),et=$)},setLocked:function($){B=$},setClear:function($,F,q,V,K){K===!0&&($*=V,F*=V,q*=V),at.set($,F,q,V),I.equals(at)===!1&&(s.clearColor($,F,q,V),I.copy(at))},reset:function(){B=!1,et=null,I.set(-1,0,0,0)}}}function i(){let B=!1,at=!1,et=null,I=null,$=null;return{setReversed:function(F){if(at!==F){let q=t.get("EXT_clip_control");F?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),at=F;let V=$;$=null,this.setClear(V)}},getReversed:function(){return at},setTest:function(F){F?ct(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(F){et!==F&&!B&&(s.depthMask(F),et=F)},setFunc:function(F){if(at&&(F=Ux[F]),I!==F){switch(F){case Jh:s.depthFunc(s.NEVER);break;case Kh:s.depthFunc(s.ALWAYS);break;case Qh:s.depthFunc(s.LESS);break;case da:s.depthFunc(s.LEQUAL);break;case jh:s.depthFunc(s.EQUAL);break;case tu:s.depthFunc(s.GEQUAL);break;case eu:s.depthFunc(s.GREATER);break;case iu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}I=F}},setLocked:function(F){B=F},setClear:function(F){$!==F&&($=F,at&&(F=1-F),s.clearDepth(F))},reset:function(){B=!1,et=null,I=null,$=null,at=!1}}}function n(){let B=!1,at=null,et=null,I=null,$=null,F=null,q=null,V=null,K=null;return{setTest:function(ot){B||(ot?ct(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ot){at!==ot&&!B&&(s.stencilMask(ot),at=ot)},setFunc:function(ot,J,mt){(et!==ot||I!==J||$!==mt)&&(s.stencilFunc(ot,J,mt),et=ot,I=J,$=mt)},setOp:function(ot,J,mt){(F!==ot||q!==J||V!==mt)&&(s.stencilOp(ot,J,mt),F=ot,q=J,V=mt)},setLocked:function(ot){B=ot},setClear:function(ot){K!==ot&&(s.clearStencil(ot),K=ot)},reset:function(){B=!1,at=null,et=null,I=null,$=null,F=null,q=null,V=null,K=null}}}let r=new e,o=new i,a=new n,l={},h=new WeakMap,u={},f={},d={},c=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,y=null,b=null,S=null,_=null,M=new te(0,0,0),R=0,A=!1,N=null,O=null,L=null,D=null,k=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=G>=2);let P=null,st={},ht=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),Z=new Ve().fromArray(ht),dt=new Ve().fromArray(Mt);function ft(B,at,et,I){let $=new Uint8Array(4),F=s.createTexture();s.bindTexture(B,F),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let q=0;q<et;q++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,I,0,s.RGBA,s.UNSIGNED_BYTE,$):s.texImage2D(at+q,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,$);return F}let gt={};gt[s.TEXTURE_2D]=ft(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(da),Wt(!1),Ie(kp),ct(s.CULL_FACE),se(_o);function ct(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function At(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function ne(B,at){return B===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===at&&d[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),d[s.DRAW_FRAMEBUFFER]=at,d[s.READ_FRAMEBUFFER]=at,!0):d[B]===at?!1:(s.bindFramebuffer(B,at),d[B]=at,!0)}function bt(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),d[B]||null}function Gt(B,at){let et=p,I=!1;if(B){et=c.get(at),et===void 0&&(et=[],c.set(at,et));let $=B.textures;if(et.length!==$.length||et[0]!==s.COLOR_ATTACHMENT0){for(let F=0,q=$.length;F<q;F++)et[F]=s.COLOR_ATTACHMENT0+F;et.length=$.length,I=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,I=!0);I&&s.drawBuffers(et)}function Ft(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let St={[xo]:s.FUNC_ADD,[rx]:s.FUNC_SUBTRACT,[ox]:s.FUNC_REVERSE_SUBTRACT};St[ax]=s.MIN,St[lx]=s.MAX;let Ct={[cx]:s.ZERO,[hx]:s.ONE,[ux]:s.SRC_COLOR,[Vp]:s.SRC_ALPHA,[_x]:s.SRC_ALPHA_SATURATE,[mx]:s.DST_COLOR,[fx]:s.DST_ALPHA,[dx]:s.ONE_MINUS_SRC_COLOR,[Gp]:s.ONE_MINUS_SRC_ALPHA,[gx]:s.ONE_MINUS_DST_COLOR,[px]:s.ONE_MINUS_DST_ALPHA,[xx]:s.CONSTANT_COLOR,[vx]:s.ONE_MINUS_CONSTANT_COLOR,[yx]:s.CONSTANT_ALPHA,[Mx]:s.ONE_MINUS_CONSTANT_ALPHA};function se(B,at,et,I,$,F,q,V,K,ot){if(B===_o){m===!0&&(At(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),B!==sx){if(B!==g||ot!==A){if((v!==xo||b!==xo)&&(s.blendEquation(s.FUNC_ADD),v=xo,b=xo),ot)switch(B){case Aa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFunc(s.ONE,s.ONE);break;case zp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case Aa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zp:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hp:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}w=null,y=null,S=null,_=null,M.set(0,0,0),R=0,g=B,A=ot}return}$=$||at,F=F||et,q=q||I,(at!==v||$!==b)&&(s.blendEquationSeparate(St[at],St[$]),v=at,b=$),(et!==w||I!==y||F!==S||q!==_)&&(s.blendFuncSeparate(Ct[et],Ct[I],Ct[F],Ct[q]),w=et,y=I,S=F,_=q),(V.equals(M)===!1||K!==R)&&(s.blendColor(V.r,V.g,V.b,K),M.copy(V),R=K),g=B,A=!1}function it(B,at){B.side===wi?At(s.CULL_FACE):ct(s.CULL_FACE);let et=B.side===Ii;at&&(et=!et),Wt(et),B.blending===Aa&&B.transparent===!1?se(_o):se(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let I=B.stencilWrite;a.setTest(I),I&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ue(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){N!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),N=B)}function Ie(B){B!==ex?(ct(s.CULL_FACE),B!==O&&(B===kp?s.cullFace(s.BACK):B===ix?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),O=B}function Re(B){B!==L&&(U&&s.lineWidth(B),L=B)}function ue(B,at,et){B?(ct(s.POLYGON_OFFSET_FILL),(D!==at||k!==et)&&(D=at,k=et,o.getReversed()&&(at=-at,et=-et),s.polygonOffset(at,et))):At(s.POLYGON_OFFSET_FILL)}function xe(B){B?ct(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function Xe(B){B===void 0&&(B=s.TEXTURE0+z-1),P!==B&&(s.activeTexture(B),P=B)}function W(B,at,et){et===void 0&&(P===null?et=s.TEXTURE0+z-1:et=P);let I=st[et];I===void 0&&(I={type:void 0,texture:void 0},st[et]=I),(I.type!==B||I.texture!==at)&&(P!==et&&(s.activeTexture(et),P=et),s.bindTexture(B,at||gt[B]),I.type=B,I.texture=at)}function be(){let B=st[P];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Xt(){try{s.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function xt(){try{s.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function we(){try{s.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function qt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function C(){try{s.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function T(){try{s.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Q(){try{s.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function pt(){try{s.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ut(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function vt(B,at){f[B]!==at&&(s.pixelStorei(B,at),f[B]=at)}function yt(B){Z.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function j(B){dt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),dt.copy(B))}function lt(B,at){let et=h.get(at);et===void 0&&(et=new WeakMap,h.set(at,et));let I=et.get(B);I===void 0&&(I=s.getUniformBlockIndex(at,B.name),s.uniformBlockBinding(at,I,I),et.set(B,I))}function _t(B,at,et){let $=h.get(at).get(B);l[$]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,$,et),l[$]=et)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,st={},d={},l={},c=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,y=null,b=null,S=null,_=null,M=new te(0,0,0),R=0,A=!1,N=null,O=null,L=null,D=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:At,bindFramebuffer:ne,getBoundFramebuffer:bt,drawBuffers:Gt,useProgram:Ft,setBlending:se,setMaterial:it,setFlipSided:Wt,setCullFace:Ie,setLineWidth:Re,setPolygonOffset:ue,setScissorTest:xe,activeTexture:Xe,bindTexture:W,unbindTexture:be,compressedTexImage2D:re,compressedTexImage3D:Xt,texImage2D:Q,texImage3D:pt,pixelStorei:vt,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:T,texSubImage2D:xt,texSubImage3D:we,compressedTexSubImage2D:Bt,compressedTexSubImage3D:qt,scissor:yt,viewport:j,reset:wt}}function lA(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,u=new WeakMap,f=new Set,d,c=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):pa("canvas")}function v(C,T,Q){let pt=1,ut=qt(C);if((ut.width>Q||ut.height>Q)&&(pt=Q/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let vt=Math.floor(pt*ut.width),yt=Math.floor(pt*ut.height);d===void 0&&(d=g(vt,yt));let j=T?g(vt,yt):d;return j.width=vt,j.height=yt,j.getContext("2d").drawImage(C,0,0,vt,yt),Zt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+vt+"x"+yt+")."),j}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function w(C){return C.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,Q,pt,ut,vt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let yt;pt&&(yt=t.get("EXT_texture_norm16"),yt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===s.RED&&(Q===s.FLOAT&&(j=s.R32F),Q===s.HALF_FLOAT&&(j=s.R16F),Q===s.UNSIGNED_BYTE&&(j=s.R8),Q===s.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),Q===s.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(j=s.R8UI),Q===s.UNSIGNED_SHORT&&(j=s.R16UI),Q===s.UNSIGNED_INT&&(j=s.R32UI),Q===s.BYTE&&(j=s.R8I),Q===s.SHORT&&(j=s.R16I),Q===s.INT&&(j=s.R32I)),T===s.RG&&(Q===s.FLOAT&&(j=s.RG32F),Q===s.HALF_FLOAT&&(j=s.RG16F),Q===s.UNSIGNED_BYTE&&(j=s.RG8),Q===s.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),Q===s.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(j=s.RG8UI),Q===s.UNSIGNED_SHORT&&(j=s.RG16UI),Q===s.UNSIGNED_INT&&(j=s.RG32UI),Q===s.BYTE&&(j=s.RG8I),Q===s.SHORT&&(j=s.RG16I),Q===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(j=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(j=s.RGB16UI),Q===s.UNSIGNED_INT&&(j=s.RGB32UI),Q===s.BYTE&&(j=s.RGB8I),Q===s.SHORT&&(j=s.RGB16I),Q===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),Q===s.UNSIGNED_INT&&(j=s.RGBA32UI),Q===s.BYTE&&(j=s.RGBA8I),Q===s.SHORT&&(j=s.RGBA16I),Q===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(Q===s.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),Q===s.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let lt=vt?Ul:ye.getTransfer(ut);Q===s.FLOAT&&(j=s.RGBA32F),Q===s.HALF_FLOAT&&(j=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(j=lt===Pe?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),Q===s.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,T){let Q;return C?T===null||T===ss||T===yo?Q=s.DEPTH24_STENCIL8:T===Xn?Q=s.DEPTH32F_STENCIL8:T===Ra&&(Q=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ss||T===yo?Q=s.DEPTH_COMPONENT24:T===Xn?Q=s.DEPTH_COMPONENT32F:T===Ra&&(Q=s.DEPTH_COMPONENT16),Q}function M(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==Ci?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(C){L(C.target)}function O(C){D(C.target)}function L(C){C.removeEventListener("dispose",N),A(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",O),A(C),G(C)}function k(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):L(T))}p.clear(),f.clear()}function z(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Q=C.source,pt=c.get(Q);if(pt){let ut=pt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&U(C),Object.keys(pt).length===0&&c.delete(Q)}i.remove(C)}function U(C){let T=i.get(C);s.deleteTexture(T.__webglTexture);let Q=C.source,pt=c.get(Q);delete pt[T.__cacheKey],o.memory.textures--}function G(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=C.depthTexture;if(Q&&Q.renderTarget===C&&L(Q),C.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let vt=0;vt<T.__webglFramebuffer[ut].length;vt++)s.deleteFramebuffer(T.__webglFramebuffer[ut][vt]);else s.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[ut]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pt=C.textures;for(let ut=0,vt=pt.length;ut<vt;ut++){let yt=i.get(pt[ut]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(pt[ut])}i.remove(C)}let Y=0;function P(){Y=0}function st(){return Y}function ht(C){Y=C}function Mt(){let C=Y;return C>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function dt(C,T){let Q=i.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Q.__version!==C.version){let pt=C.image;if(pt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(Q,C,T);return}}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+T)}function ft(C,T){let Q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){se(Q,C,T);return}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+T)}function gt(C,T){let Q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){se(Q,C,T);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+T)}function ct(C,T){let Q=i.get(C);if(C.version>0&&Q.__version!==C.version){it(Q,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+T)}let At={[nu]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[su]:s.MIRRORED_REPEAT},ne={[Je]:s.NEAREST,[Du]:s.NEAREST_MIPMAP_NEAREST,[Qp]:s.NEAREST_MIPMAP_LINEAR,[Ci]:s.LINEAR,[wx]:s.LINEAR_MIPMAP_NEAREST,[vo]:s.LINEAR_MIPMAP_LINEAR},bt={[Rx]:s.NEVER,[lm]:s.ALWAYS,[Cx]:s.LESS,[om]:s.LEQUAL,[Px]:s.EQUAL,[am]:s.GEQUAL,[Ix]:s.GREATER,[Lx]:s.NOTEQUAL};function Gt(C,T){let Q=T.magFilter,pt=T.minFilter;if(T.type===Xn&&T.format!==_s&&T.format!==Ms&&t.has("OES_texture_float_linear")===!1&&((Q!==Je||pt!==Je&&pt!==Du)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Je,pt=pt!==Je&&pt!==Ci&&T.mipmaps.length>0?Du:Je),s.texParameteri(C,s.TEXTURE_WRAP_S,At[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,At[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,At[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ne[Q]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ne[pt]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==Qp&&T.minFilter!==vo||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ft(C,T){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),R(T));let pt=T.source,ut=c.get(pt);ut===void 0&&(ut={},c.set(pt,ut));let vt=Z(T);if(vt!==C.__cacheKey){ut[vt]===void 0&&(ut[vt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[vt].usedTimes++;let yt=ut[C.__cacheKey];yt!==void 0&&(ut[C.__cacheKey].usedTimes--,yt.usedTimes===0&&U(T)),C.__cacheKey=vt,C.__webglTexture=ut[vt].texture}return Q}function St(C,T,Q){return Math.floor(Math.floor(C/Q)/T)}function Ct(C,T,Q,pt){let vt=C.updateRanges;if(vt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Q,pt,T.data);else{vt.sort((wt,B)=>wt.start-B.start);let yt=0;for(let wt=1;wt<vt.length;wt++){let B=vt[yt],at=vt[wt],et=B.start+B.count,I=St(at.start,T.width,4),$=St(B.start,T.width,4);at.start<=et+1&&I===$&&St(at.start+at.count-1,T.width,4)===I?B.count=Math.max(B.count,at.start+at.count-B.start):(++yt,vt[yt]=at)}vt.length=yt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let wt=0,B=vt.length;wt<B;wt++){let at=vt[wt],et=Math.floor(at.start/4),I=Math.ceil(at.count/4),$=et%T.width,F=Math.floor(et/T.width),q=I,V=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,$,F,q,V,Q,pt,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function se(C,T,Q){let pt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=s.TEXTURE_3D);let ut=Ft(C,T),vt=T.source;e.bindTexture(pt,C.__webglTexture,s.TEXTURE0+Q);let yt=i.get(vt);if(vt.version!==yt.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let V=ye.getPrimaries(ye.workingColorSpace),K=T.colorSpace===Pn?null:ye.getPrimaries(T.colorSpace),ot=T.colorSpace===Pn||V===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=v(T.image,!1,n.maxTextureSize);lt=Bt(T,lt);let _t=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),B=S(T.internalFormat,_t,wt,T.normalized,T.colorSpace,T.isVideoTexture);Gt(pt,T);let at,et=T.mipmaps,I=T.isVideoTexture!==!0,$=yt.__version===void 0||ut===!0,F=vt.dataReady,q=M(T,lt);if(T.isDepthTexture)B=_(T.format===Ms,T.type),$&&(I?e.texStorage2D(s.TEXTURE_2D,1,B,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,B,lt.width,lt.height,0,_t,wt,null));else if(T.isDataTexture)if(et.length>0){I&&$&&e.texStorage2D(s.TEXTURE_2D,q,B,et[0].width,et[0].height);for(let V=0,K=et.length;V<K;V++)at=et[V],I?F&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,at.width,at.height,_t,wt,at.data):e.texImage2D(s.TEXTURE_2D,V,B,at.width,at.height,0,_t,wt,at.data);T.generateMipmaps=!1}else I?($&&e.texStorage2D(s.TEXTURE_2D,q,B,lt.width,lt.height),F&&Ct(T,lt,_t,wt)):e.texImage2D(s.TEXTURE_2D,0,B,lt.width,lt.height,0,_t,wt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){I&&$&&e.texStorage3D(s.TEXTURE_2D_ARRAY,q,B,et[0].width,et[0].height,lt.depth);for(let V=0,K=et.length;V<K;V++)if(at=et[V],T.format!==os)if(_t!==null)if(I){if(F)if(T.layerUpdates.size>0){let ot=xm(at.width,at.height,T.format,T.type);for(let J of T.layerUpdates){let mt=at.data.subarray(J*ot/at.data.BYTES_PER_ELEMENT,(J+1)*ot/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,J,at.width,at.height,1,_t,mt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,at.width,at.height,lt.depth,_t,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,B,at.width,at.height,lt.depth,0,at.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,at.width,at.height,lt.depth,_t,wt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,B,at.width,at.height,lt.depth,0,_t,wt,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{I&&$&&e.texStorage2D(s.TEXTURE_2D,q,B,et[0].width,et[0].height);for(let V=0,K=et.length;V<K;V++)at=et[V],T.format!==os?_t!==null?I?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,at.width,at.height,_t,at.data):e.compressedTexImage2D(s.TEXTURE_2D,V,B,at.width,at.height,0,at.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?F&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,at.width,at.height,_t,wt,at.data):e.texImage2D(s.TEXTURE_2D,V,B,at.width,at.height,0,_t,wt,at.data)}else if(T.isDataArrayTexture)if(I){if($&&e.texStorage3D(s.TEXTURE_2D_ARRAY,q,B,lt.width,lt.height,lt.depth),F)if(T.layerUpdates.size>0){let V=xm(lt.width,lt.height,T.format,T.type);for(let K of T.layerUpdates){let ot=lt.data.subarray(K*V/lt.data.BYTES_PER_ELEMENT,(K+1)*V/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,lt.width,lt.height,1,_t,wt,ot)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,wt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,B,lt.width,lt.height,lt.depth,0,_t,wt,lt.data);else if(T.isData3DTexture)I?($&&e.texStorage3D(s.TEXTURE_3D,q,B,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,wt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,B,lt.width,lt.height,lt.depth,0,_t,wt,lt.data);else if(T.isFramebufferTexture){if($)if(I)e.texStorage2D(s.TEXTURE_2D,q,B,lt.width,lt.height);else{let V=lt.width,K=lt.height;for(let ot=0;ot<q;ot++)e.texImage2D(s.TEXTURE_2D,ot,B,V,K,0,_t,wt,null),V>>=1,K>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let V=s.canvas;if(V.getAttribute("content")!=="drawable"&&V.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==V){V.appendChild(lt),f.add(T),V.onpaint=mt=>{let Lt=mt.changedElements;for(let Pt of f)Lt.includes(Pt.image)&&(Pt.needsUpdate=!0)},V.requestPaint();return}let K;try{K=V.getElementImageDefaultSize(lt)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;V.requestPaint();return}let ot=Math.ceil(K.width),J=Math.ceil(K.height);if(ot===0||J===0)return;($||C.__width!==ot||C.__height!==J)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ot,J,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=ot,C.__height=J),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,lt,{width:ot,height:J}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(I&&$){let V=qt(et[0]);e.texStorage2D(s.TEXTURE_2D,q,B,V.width,V.height)}for(let V=0,K=et.length;V<K;V++)at=et[V],I?F&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,_t,wt,at):e.texImage2D(s.TEXTURE_2D,V,B,_t,wt,at);T.generateMipmaps=!1}else if(I){if($){let V=qt(lt);e.texStorage2D(s.TEXTURE_2D,q,B,V.width,V.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,wt,lt)}else e.texImage2D(s.TEXTURE_2D,0,B,_t,wt,lt);w(T)&&T.mipmapsAutoUpdate===!0&&y(pt),yt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function it(C,T,Q){if(T.image.length!==6)return;let pt=Ft(C,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Q);let vt=i.get(ut);if(ut.version!==vt.__version||pt===!0){e.activeTexture(s.TEXTURE0+Q);let yt=ye.getPrimaries(ye.workingColorSpace),j=T.colorSpace===Pn?null:ye.getPrimaries(T.colorSpace),lt=T.colorSpace===Pn||yt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,B=[];for(let J=0;J<6;J++)!_t&&!wt?B[J]=v(T.image[J],!0,n.maxCubemapSize):B[J]=wt?T.image[J].image:T.image[J],B[J]=Bt(T,B[J]);let at=B[0],et=r.convert(T.format,T.colorSpace),I=r.convert(T.type),$=S(T.internalFormat,et,I,T.normalized,T.colorSpace),F=T.isVideoTexture!==!0,q=vt.__version===void 0||pt===!0,V=ut.dataReady,K=M(T,at);Gt(s.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if($=_(T.format===Ms,T.type),q)if(F)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,$,at.width,at.height);else for(let J=0;J<6;J++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$,at.width,at.height,0,et,I,null)}else if(_t){F&&q&&e.texStorage2D(s.TEXTURE_CUBE_MAP,K,$,at.width,at.height);for(let J=0;J<6;J++){ot=B[J].mipmaps;for(let mt=0;mt<ot.length;mt++){let Lt=ot[mt];T.format!==os?et!==null?F?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,Lt.width,Lt.height,et,Lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,$,Lt.width,Lt.height,0,Lt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,Lt.width,Lt.height,et,I,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,$,Lt.width,Lt.height,0,et,I,Lt.data)}}}else{if(ot=T.mipmaps,F&&q){ot.length>0&&K++;let J=qt(B[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,K,$,J.width,J.height)}for(let J=0;J<6;J++)if(wt){F?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,B[J].width,B[J].height,et,I,B[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$,B[J].width,B[J].height,0,et,I,B[J].data);for(let mt=0;mt<ot.length;mt++){let Pt=ot[mt].image[J].image;F?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Pt.width,Pt.height,et,I,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,$,Pt.width,Pt.height,0,et,I,Pt.data)}}else{F?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,et,I,B[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$,et,I,B[J]);for(let mt=0;mt<ot.length;mt++){let Lt=ot[mt];F?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,et,I,Lt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,$,et,I,Lt.image[J])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),vt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Wt(C,T,Q,pt,ut,vt){let yt=r.convert(Q.format,Q.colorSpace),j=r.convert(Q.type),lt=S(Q.internalFormat,yt,j,Q.normalized,Q.colorSpace),_t=i.get(T),wt=i.get(Q);if(wt.__renderTarget=T,!_t.__hasExternalTextures){let B=Math.max(1,T.width>>vt),at=Math.max(1,T.height>>vt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,vt,lt,B,at,T.depth,0,yt,j,null):e.texImage2D(ut,vt,lt,B,at,0,yt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ut,wt.__webglTexture,0,Xt(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ut,wt.__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(C,T,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let pt=T.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,vt=_(T.stencilBuffer,ut),yt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(T),vt,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(T),vt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,vt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,C)}else{let pt=T.textures;for(let ut=0;ut<pt.length;ut++){let vt=pt[ut],yt=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),lt=S(vt.internalFormat,yt,j,vt.normalized,vt.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(T),lt,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(T),lt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,lt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(C,T,Q){let pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(T.depthTexture);ut.__renderTarget=T;let vt=pt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),pt?ct(T.depthTexture,0):dt(T.depthTexture,0);let yt=ut.__webglTexture,j=Xt(T),lt=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,_t=T.depthTexture.format===Ms?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===_s)xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,lt,yt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,_t,lt,yt,0);else if(T.depthTexture.format===Ms)xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,lt,yt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,_t,lt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){let T=i.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=pt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let pt=0;pt<6;pt++)Re(T.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?Re(T.__webglFramebuffer[0],C,0):Re(T.__webglFramebuffer,C,0);else if(Q){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=s.createRenderbuffer(),Ie(T.__webglDepthbuffer[pt],C,!1);else{let ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,vt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ie(T.__webglDepthbuffer,C,!1);else{let ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,vt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(C,T,Q){let pt=i.get(C);T!==void 0&&Wt(pt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&ue(C)}function Xe(C){let T=C.texture,Q=i.get(C),pt=i.get(T);C.addEventListener("dispose",O),R(C);let ut=C.textures,vt=C.isWebGLCubeRenderTarget===!0,yt=ut.length>1;if(yt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=T.version,o.memory.textures++),vt){Q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Q.__webglFramebuffer[j]=[];for(let lt=0;lt<T.mipmaps.length;lt++)Q.__webglFramebuffer[j][lt]=s.createFramebuffer()}else Q.__webglFramebuffer[j]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Q.__webglFramebuffer[j]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(yt)for(let j=0,lt=ut.length;j<lt;j++){let _t=i.get(ut[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let j=0;j<ut.length;j++){let lt=ut[j];Q.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[j]);let _t=r.convert(lt.format,lt.colorSpace),wt=r.convert(lt.type),B=S(lt.internalFormat,_t,wt,lt.normalized,lt.colorSpace,C.isXRRenderTarget===!0),at=Xt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,B,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,Q.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Wt(Q.__webglFramebuffer[j][lt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt);else Wt(Q.__webglFramebuffer[j],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,lt=ut.length;j<lt;j++){let _t=ut[j],wt=i.get(_t),B=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(B,wt.__webglTexture),Gt(B,_t),Wt(Q.__webglFramebuffer,C,_t,s.COLOR_ATTACHMENT0+j,B,0),w(_t)&&y(B)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,pt.__webglTexture),Gt(j,T),T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Wt(Q.__webglFramebuffer[lt],C,T,s.COLOR_ATTACHMENT0,j,lt);else Wt(Q.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,j,0);w(T)?y(j):T.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function W(C){let T=C.textures;for(let Q=0,pt=T.length;Q<pt;Q++){let ut=T[Q];if(w(ut)&&ut.mipmapsAutoUpdate===!0){let vt=b(C),yt=i.get(ut).__webglTexture;e.bindTexture(vt,yt),y(vt),e.unbindTexture()}}}let be=[];function re(C){if(C.samples>0){if(xt(C)===!1){let T=C.textures,Q=C.width,pt=C.height,ut=s.COLOR_BUFFER_BIT,vt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(C),j=T.length>1;if(j)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let wt=i.get(T[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,Q,pt,0,0,Q,pt,ut,s.NEAREST),l===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&be.push(vt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let wt=i.get(T[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Xt(C){return Math.min(n.maxSamples,C.samples)}function xt(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Bt(C,T){let Q=C.colorSpace,pt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==Fl&&Q!==Pn&&(ye.getTransfer(Q)===Pe?(pt!==os||ut!==un)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Q)),T}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Mt,this.resetTextureUnits=P,this.getTextureUnits=st,this.setTextureUnits=ht,this.setTexture2D=dt,this.setTexture2DArray=ft,this.setTexture3D=gt,this.setTextureCube=ct,this.rebindTextures=xe,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=xt,this.dispose=k}function cA(s,t){function e(i,n=Pn){let r,o=ye.getTransfer(n);if(i===un)return s.UNSIGNED_BYTE;if(i===Ou)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Fu)return s.UNSIGNED_SHORT_5_5_5_1;if(i===em)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===im)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jp)return s.BYTE;if(i===tm)return s.SHORT;if(i===Ra)return s.UNSIGNED_SHORT;if(i===Nu)return s.INT;if(i===ss)return s.UNSIGNED_INT;if(i===Xn)return s.FLOAT;if(i===rs)return s.HALF_FLOAT;if(i===nm)return s.ALPHA;if(i===sm)return s.RGB;if(i===os)return s.RGBA;if(i===_s)return s.DEPTH_COMPONENT;if(i===Ms)return s.DEPTH_STENCIL;if(i===rm)return s.RED;if(i===Uu)return s.RED_INTEGER;if(i===Or)return s.RG;if(i===Bu)return s.RG_INTEGER;if(i===ku)return s.RGBA_INTEGER;if(i===ac||i===lc||i===cc||i===hc)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===Hu||i===Vu||i===Gu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wu||i===Xu||i===Yu||i===qu||i===$u||i===uc||i===Zu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wu||i===Xu)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qu)return r.COMPRESSED_R11_EAC;if(i===$u)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uc)return r.COMPRESSED_RG11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ju||i===Ku||i===Qu||i===ju||i===td||i===ed||i===id||i===nd||i===sd||i===rd||i===od||i===ad||i===ld||i===cd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ju)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ku)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ju)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===td)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ed)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===id)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nd)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sd)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rd)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===od)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cd)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hd||i===ud||i===dd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hd)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ud)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===pd||i===dc||i===md)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function fA(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,mm(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&c(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ii&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ii&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(dA.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function c(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ii&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pA(s,t,e,i){let n={},r={};function o(v,w){let y=w.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,w){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let b=w.program;i.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function l(v){let w=s.createBuffer(),y=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function h(v){let w=n[v.id],y=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,_=y.length;S<_;S++){let M=y[S];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)u(M[R],S,R,b);else u(M,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,w,y,b){if(d(v,w,y,b)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],N=x(A,!0);f(A,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function f(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function d(v,w,y,b){let S=v.value,_=w+"_"+y;if(Array.isArray(S)){b[_]===void 0&&(b[_]=[]);let M=b[_],R=!1;for(let A=0;A<S.length;A++)c(S[A],M,A)===!0&&(R=!0);return R}return c(S,b,_)}function c(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let b=w[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,b=16;for(let _=0,M=w.length;_<M;_++){let R=Array.isArray(w[_])?w[_]:[w[_]];for(let A=0,N=R.length;A<N;A++){let O=R[A],L=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(w[_])||Array.isArray(O.value),k=y;for(let U=0,G=L.length;U<G;U++){let Y=L[U],P=x(Y,D),st=y%b,ht=st%P.boundary,Mt=st+ht;y+=ht,Mt!==0&&b-Mt<P.storage&&(y+=b-Mt),U===0&&(k=y),y+=P.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((y-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:g}}function gA(){return Ss===null&&(Ss=new Tr(mA,16,16,Or,rs),Ss.name="DFG_LUT",Ss.minFilter=Ci,Ss.magFilter=Ci,Ss.wrapS=gs,Ss.wrapT=gs,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var Pb,Ib,Lb,Db,Nb,Ob,Fb,Ub,Bb,kb,zb,Hb,Vb,Gb,Wb,Xb,Yb,qb,$b,Zb,Jb,Kb,Qb,jb,tw,ew,iw,nw,sw,rw,ow,aw,lw,cw,hw,uw,dw,fw,pw,mw,gw,_w,xw,vw,yw,Mw,Sw,bw,ww,Tw,Ew,Aw,Rw,Cw,Pw,Iw,Lw,Dw,Nw,Ow,Fw,Uw,Bw,kw,zw,Hw,Vw,Gw,Ww,Xw,Yw,qw,$w,Zw,Jw,Kw,Qw,jw,tT,eT,iT,nT,sT,rT,oT,aT,lT,cT,hT,uT,dT,fT,pT,mT,gT,_T,xT,vT,yT,MT,ST,bT,wT,TT,ET,AT,RT,CT,PT,IT,LT,DT,NT,OT,FT,UT,BT,kT,zT,HT,VT,GT,WT,XT,YT,qT,$T,ZT,JT,KT,QT,jT,t1,e1,i1,n1,s1,r1,o1,a1,l1,ce,gc,vd,c1,Yx,h1,Am,It,bs,_d,d1,dv,qx,x1,v1,fv,pv,y1,M1,S1,Ia,D1,mv,gv,_v,xv,vv,yv,$x,Zx,Jx,Kx,Qx,Rm,Cm,Pm,Tm,Pa,SE,bE,ev,AE,xd,DE,OE,UE,kE,HE,WE,Lm,Dm,QE,iA,nA,sA,rA,hv,pc,Em,hA,uA,Nm,Om,dA,Mv,mA,Ss,La,bd=pn(()=>{wm();wm();Pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ib=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rw="gl_FragColor = linearToOutputTexel( gl_FragColor );",ow=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Mw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ww=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ew=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Aw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Lw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ow=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ww=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$w=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ST=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ET=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,RT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,FT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,BT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,WT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$T=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,JT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,KT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,t1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:Pb,alphahash_pars_fragment:Ib,alphamap_fragment:Lb,alphamap_pars_fragment:Db,alphatest_fragment:Nb,alphatest_pars_fragment:Ob,aomap_fragment:Fb,aomap_pars_fragment:Ub,batching_pars_vertex:Bb,batching_vertex:kb,begin_vertex:zb,beginnormal_vertex:Hb,bsdfs:Vb,iridescence_fragment:Gb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:Xb,clipping_planes_pars_fragment:Yb,clipping_planes_pars_vertex:qb,clipping_planes_vertex:$b,color_fragment:Zb,color_pars_fragment:Jb,color_pars_vertex:Kb,color_vertex:Qb,common:jb,defaultnormal_vertex:tw,displacementmap_pars_vertex:ew,displacementmap_vertex:iw,emissivemap_fragment:nw,emissivemap_pars_fragment:sw,colorspace_fragment:rw,colorspace_pars_fragment:ow,envmap_fragment:aw,envmap_common_pars_fragment:lw,envmap_pars_fragment:cw,envmap_pars_vertex:hw,envmap_physical_pars_fragment:Mw,envmap_vertex:uw,fog_vertex:dw,fog_pars_vertex:fw,fog_fragment:pw,fog_pars_fragment:mw,gradientmap_pars_fragment:gw,lightmap_pars_fragment:_w,lights_lambert_fragment:xw,lights_lambert_pars_fragment:vw,lights_pars_begin:yw,lights_toon_fragment:Sw,lights_toon_pars_fragment:bw,lights_phong_fragment:ww,lights_phong_pars_fragment:Tw,lights_physical_fragment:Ew,lights_physical_pars_fragment:Aw,lights_fragment_begin:Rw,lights_fragment_maps:Cw,lights_fragment_end:Pw,lightprobes_pars_fragment:Iw,logdepthbuf_fragment:Lw,logdepthbuf_pars_fragment:Dw,logdepthbuf_pars_vertex:Nw,logdepthbuf_vertex:Ow,map_fragment:Fw,map_pars_fragment:Uw,map_particle_fragment:Bw,map_particle_pars_fragment:kw,metalnessmap_fragment:zw,metalnessmap_pars_fragment:Hw,morphinstance_vertex:Vw,morphcolor_vertex:Gw,morphnormal_vertex:Ww,morphtarget_pars_vertex:Xw,morphtarget_vertex:Yw,normal_fragment_begin:qw,normal_fragment_maps:$w,normal_pars_fragment:Zw,normal_pars_vertex:Jw,normal_vertex:Kw,normalmap_pars_fragment:Qw,clearcoat_normal_fragment_begin:jw,clearcoat_normal_fragment_maps:tT,clearcoat_pars_fragment:eT,iridescence_pars_fragment:iT,opaque_fragment:nT,packing:sT,premultiplied_alpha_fragment:rT,project_vertex:oT,dithering_fragment:aT,dithering_pars_fragment:lT,roughnessmap_fragment:cT,roughnessmap_pars_fragment:hT,shadowmap_pars_fragment:uT,shadowmap_pars_vertex:dT,shadowmap_vertex:fT,shadowmask_pars_fragment:pT,skinbase_vertex:mT,skinning_pars_vertex:gT,skinning_vertex:_T,skinnormal_vertex:xT,specularmap_fragment:vT,specularmap_pars_fragment:yT,tonemapping_fragment:MT,tonemapping_pars_fragment:ST,transmission_fragment:bT,transmission_pars_fragment:wT,uv_pars_fragment:TT,uv_pars_vertex:ET,uv_vertex:AT,worldpos_vertex:RT,background_vert:CT,background_frag:PT,backgroundCube_vert:IT,backgroundCube_frag:LT,cube_vert:DT,cube_frag:NT,depth_vert:OT,depth_frag:FT,distance_vert:UT,distance_frag:BT,equirect_vert:kT,equirect_frag:zT,linedashed_vert:HT,linedashed_frag:VT,meshbasic_vert:GT,meshbasic_frag:WT,meshlambert_vert:XT,meshlambert_frag:YT,meshmatcap_vert:qT,meshmatcap_frag:$T,meshnormal_vert:ZT,meshnormal_frag:JT,meshphong_vert:KT,meshphong_frag:QT,meshphysical_vert:jT,meshphysical_frag:t1,meshtoon_vert:e1,meshtoon_frag:i1,points_vert:n1,points_frag:s1,shadow_vert:r1,shadow_frag:o1,sprite_vert:a1,sprite_frag:l1},gc=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Wl(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ya(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ii,blending:_o});r.uniforms.tEquirect.value=e;let o=new ke(n,r),a=e.minFilter;return e.minFilter===vo&&(e.minFilter=Ci),new Ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},vd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new ke(new ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ks||t.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};c1=256,Yx=256,h1=512,Am=class{constructor(t){this._cubeMapGenerator=new vd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(fc(6/r),16),c1),a=Math.min(2*o,Yx),l=2/a,h=2/o,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=yd(o,!1,!1),i.texture.minFilter=Ci);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Ks||t.mapping===Nr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fc(n),Yx),h1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bs={basic:{uniforms:Xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Xi([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Xi([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Xi([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Xi([It.points,It.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Xi([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Xi([It.common,It.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Xi([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Xi([It.sprite,It.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Xi([It.common,It.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Xi([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};bs.physical={uniforms:Xi([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};_d={r:0,b:0,g:0},d1=new He,dv=new ie;dv.set(-1,0,0,0,1,0,0,0,1);qx=256,x1=3,v1=20,fv=256,pv=16,y1=3,M1=new X,S1=new te,Ia=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=M1}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,c=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(S1));let m=new Ta(i,n,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=c,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qx,fc(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===Nr?this._setSize(t.image.length===0?qx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yd(t,!1,!1),i=Math.log2(t)-x1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=w1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pv);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-y1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(fv*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};D1={[Xp]:"LINEAR_TONE_MAPPING",[Yp]:"REINHARD_TONE_MAPPING",[qp]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[Zp]:"AGX_TONE_MAPPING",[Jp]:"NEUTRAL_TONE_MAPPING",[$p]:"CUSTOM_TONE_MAPPING"};mv=new nn,gv=new Zs(1,1),_v=new Xl(1),xv=new Bl,vv=new lu,yv=new Wl,$x=[],Zx=[],Jx=new Float32Array(16),Kx=new Float32Array(9),Qx=new Float32Array(4);Rm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tE(e.type)}},Cm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yE(e.type)}},Pm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Tm=/(\w+)(\])?(\[|\.)?/g;Pa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ME(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};SE=37297,bE=0;ev=new ie;AE={[Xp]:"Linear",[Yp]:"Reinhard",[qp]:"Cineon",[sc]:"ACESFilmic",[Zp]:"AgX",[Jp]:"Neutral",[$p]:"Custom"};xd=new X;DE=/^[ \t]*#include +<([\w\d./]+)>/gm;OE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;UE={[nc]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};kE={[Nr]:"ENVMAP_MODE_REFRACTION"};HE={[Wp]:"ENVMAP_BLENDING_MULTIPLY",[Sx]:"ENVMAP_BLENDING_MIX",[bx]:"ENVMAP_BLENDING_ADD"};WE=0,Lm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dm(t),e.set(t,i)),i}},Dm=class{constructor(t){this.id=WE++,this.code=t,this.usedTimes=0}};QE=0;iA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sA=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],rA=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],hv=new He,pc=new X,Em=new X;hA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pi({vertexShader:hA,fragmentShader:uA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Om=class extends xs{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,f=null,d=null,c=null,p=null,x=typeof XRWebGLBinding<"u",m=new Nm,g={},v=e.getContextAttributes(),w=null,y=null,b=[],S=[],_=new Ht,M=null,R=null,A=new Ri;A.viewport=new Ve;let N=new Ri;N.viewport=new Ve;let O=[A,N],L=new Iu,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=b[Z];return dt===void 0&&(dt=new xa,b[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=b[Z];return dt===void 0&&(dt=new xa,b[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=b[Z];return dt===void 0&&(dt=new xa,b[Z]=dt),dt.getHandSpace()};function z(Z){let dt=S.indexOf(Z.inputSource);if(dt===-1)return;let ft=b[dt];ft!==void 0&&(ft.update(Z.inputSource,Z.frame,h||o),ft.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",G);for(let Z=0;Z<b.length;Z++){let dt=S[Z];dt!==null&&(S[Z]=null,b[Z].disconnect(dt))}D=null,k=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),c=null,d=null,f=null,n=null,y=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",U),n.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,gt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?Ms:_s,gt=v.stencil?yo:ss);let At={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(At),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Rn(d.textureWidth,d.textureHeight,{format:os,type:un,depthTexture:new Zs(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Rn(c.framebufferWidth,c.framebufferHeight,{format:os,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(a),Mt.setContext(n),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Z){for(let dt=0;dt<Z.removed.length;dt++){let ft=Z.removed[dt],gt=S.indexOf(ft);gt>=0&&(S[gt]=null,b[gt].disconnect(ft))}for(let dt=0;dt<Z.added.length;dt++){let ft=Z.added[dt],gt=S.indexOf(ft);if(gt===-1){for(let At=0;At<b.length;At++)if(At>=S.length){S.push(ft),gt=At;break}else if(S[At]===null){S[At]=ft,gt=At;break}if(gt===-1)break}let ct=b[gt];ct&&ct.connect(ft)}}function Y(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let dt=Z.near,ft=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),L.near=N.near=A.near=dt,L.far=N.far=A.far=ft,(D!==L.near||k!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,k=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let gt=Z.parent,ct=L.cameras;Y(L,gt);for(let At=0;At<ct.length;At++)Y(ct[At],gt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),P(Z,L,gt)};function P(Z,dt,ft){ft===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(ft.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let st=null;function ht(Z,dt){if(u=dt.getViewerPose(h||o),p=dt,u!==null){let ft=u.views;c!==null&&(t.setRenderTargetFramebuffer(y,c.framebuffer),t.setRenderTarget(y));let gt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,gt=!0);for(let bt=0;bt<ft.length;bt++){let Gt=ft[bt],Ft=null;if(c!==null)Ft=c.getViewport(Gt);else{let Ct=f.getViewSubImage(d,Gt);Ft=Ct.viewport,bt===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let St=O[bt];St===void 0&&(St=new Ri,St.layers.enable(bt),St.viewport=new Ve,O[bt]=St),St.matrix.fromArray(Gt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Gt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),bt===0&&(L.matrix.copy(St.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),gt===!0&&L.cameras.push(St)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let bt=f.getDepthInformation(ft[0]);bt&&bt.isValid&&bt.texture&&m.init(bt,n.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let bt=0;bt<ft.length;bt++){let Gt=ft[bt].camera;if(Gt){let Ft=g[Gt];Ft||(Ft=new Yl,g[Gt]=Ft);let St=f.getCameraImage(Gt);Ft.sourceTexture=St}}}}for(let ft=0;ft<b.length;ft++){let gt=S[ft],ct=b[ft];gt!==null&&ct!==void 0&&ct.update(gt,dt,h||o)}st&&st(Z,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Mt=new uv;Mt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},dA=new He,Mv=new ie;Mv.set(-1,0,0,0,1,0,0,0,1);mA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;La=class{constructor(t={}){let{canvas:e=Nx(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:c=un}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=c,m=new Set([ku,Bu,Uu]),g=new Set([un,ss,Ra,yo,Ou,Fu]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,O=null,L=null,D=null,k=null;this._outputColorSpace=En;let z=0,U=0,G=null,Y=-1,P=null,st=new Ve,ht=new Ve,Mt=null,Z=new te(0),dt=0,ft=e.width,gt=e.height,ct=1,At=null,ne=null,bt=new Ve(0,0,ft,gt),Gt=new Ve(0,0,ft,gt),Ft=!1,St=new Er,Ct=new cu,se=!1,it=!1,Wt=new He,Ie=new X,Re=new Ve,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Xe(){return G===null?ct:1}let W=i;function be(E,H){return e.getContext(E,H)}let re,Xt,xt,we,Bt,qt,C,T,Q,pt,ut,vt,yt,j,lt,_t,wt,B,at,et,I,$,F;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",J,!1),W===null){let H="webgl2";if(W=be(H,E),W===null)throw be(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}q()}catch(E){throw e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",J,!1),Jt("WebGLRenderer: "+E.message),E}function q(){re=new A1(W),re.init(),I=new cA(W,re),Xt=new g1(W,re,t,I),xt=new aA(W,re),Xt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),L=W.createFramebuffer(),D=W.createFramebuffer(),k=W.createFramebuffer(),we=new P1(W),Bt=new qE,qt=new lA(W,re,xt,Bt,Xt,I,we),C=new E1(A),T=new Cb(W),$=new p1(W,T),Q=new R1(W,T,we,$),pt=new L1(W,Q,T,$,we),B=new I1(W,Xt,qt),lt=new _1(Bt),ut=new YE(A,C,re,Xt,$,lt),vt=new fA(A,Bt),yt=new ZE,j=new eA(re),wt=new f1(A,C,xt,pt,p,l),_t=new oA(A,pt,Xt),F=new pA(W,we,Xt,xt),at=new m1(W,re,we),et=new C1(W,re,we),we.programs=ut.programs,A.capabilities=Xt,A.extensions=re,A.properties=Bt,A.renderLists=yt,A.shadowMap=_t,A.state=xt,A.info=we}x!==un&&(R=new N1(x,e.width,e.height,a,n,r));let V=new Om(A,W);this.xr=V,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E===void 0||E===ct||(ct=E,this.setSize(ft,gt,!1))},this.getSize=function(E){return E.set(ft,gt)},this.setSize=function(E,H,rt=!0){if(V.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=E,gt=H,e.width=Math.floor(E*ct),e.height=Math.floor(H*ct),rt===!0&&(e.style.width=E+"px",e.style.height=H+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(ft*ct,gt*ct).floor()},this.setDrawingBufferSize=function(E,H,rt){ft=E,gt=H,ct=rt,e.width=Math.floor(E*rt),e.height=Math.floor(H*rt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(x===un){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(bt)},this.setViewport=function(E,H,rt,tt){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,H,rt,tt),xt.viewport(st.copy(bt).multiplyScalar(Xe()).round())},this.getScissor=function(E){return E.copy(Gt)},this.setScissor=function(E,H,rt,tt){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,H,rt,tt),xt.scissor(ht.copy(Gt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){xt.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,rt=!0){let tt=0;if(E){let nt=!1;if(G!==null){let Tt=G.texture.format;nt=m.has(Tt)}if(nt){let Tt=G.texture.type,kt=g.has(Tt),Et=wt.getClearColor(),Dt=wt.getClearAlpha(),Yt=Et.r,Qt=Et.g,ve=Et.b;kt?(v[0]=Yt,v[1]=Qt,v[2]=ve,v[3]=Dt,W.clearBufferuiv(W.COLOR,0,v)):(w[0]=Yt,w[1]=Qt,w[2]=ve,w[3]=Dt,W.clearBufferiv(W.COLOR,0,w))}else tt|=W.COLOR_BUFFER_BIT}H&&(tt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&W.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",J,!1),R!==null&&R.dispose(),wt.dispose(),yt.dispose(),j.dispose(),qt.dispose(),Bt.dispose(),C.dispose(),pt.dispose(),Q.dispose(),$.dispose(),F.dispose(),ut.dispose(),V.dispose(),V.removeEventListener("sessionstart",oe),V.removeEventListener("sessionend",de),_e.stop()};function K(E){E.preventDefault(),hm("WebGLRenderer: Context Lost."),N=!0}function ot(){hm("WebGLRenderer: Context Restored."),N=!1;let E=we.autoReset,H=_t.enabled,rt=_t.autoUpdate,tt=_t.needsUpdate,nt=_t.type;q(),we.autoReset=E,_t.enabled=H,_t.autoUpdate=rt,_t.needsUpdate=tt,_t.type=nt}function J(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let H=E.target;H.removeEventListener("dispose",mt),Lt(H)}function Lt(E){Pt(E),Bt.remove(E)}function Pt(E){let H=Bt.get(E).programs;H!==void 0&&(H.forEach(function(rt){ut.releaseProgram(rt)}),(E.isShaderMaterial||E.isNodeMaterial)&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,rt,tt,nt,Tt){H===null&&(H=ue);let kt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Et=In(E,H,rt,tt,nt);xt.setMaterial(tt,kt);let Dt=rt.index,Yt=1;if(tt.wireframe===!0){if(Dt=Q.getWireframeAttribute(rt),Dt===void 0)return;Yt=2}let Qt=rt.drawRange,ve=rt.attributes.position,Vt=Qt.start*Yt,me=(Qt.start+Qt.count)*Yt;Tt!==null&&(Vt=Math.max(Vt,Tt.start*Yt),me=Math.min(me,(Tt.start+Tt.count)*Yt)),Dt!==null?(Vt=Math.max(Vt,0),me=Math.min(me,Dt.count)):ve!=null&&(Vt=Math.max(Vt,0),me=Math.min(me,ve.count));let je=me-Vt;if(je<0||je===1/0)return;$.setup(nt,tt,Et,rt,Dt);let ze,Fe=at;if(Dt!==null&&(ze=T.get(Dt),Fe=et,Fe.setIndex(ze)),nt.isMesh)tt.wireframe===!0?(xt.setLineWidth(tt.wireframeLinewidth*Xe()),Fe.setMode(W.LINES)):Fe.setMode(W.TRIANGLES);else if(nt.isLine){let Ni=tt.linewidth;Ni===void 0&&(Ni=1),xt.setLineWidth(Ni*Xe()),nt.isLineSegments?Fe.setMode(W.LINES):nt.isLineLoop?Fe.setMode(W.LINE_LOOP):Fe.setMode(W.LINE_STRIP)}else nt.isPoints?Fe.setMode(W.POINTS):nt.isSprite&&Fe.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Fe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Ni=nt._multiDrawStarts,zt=nt._multiDrawCounts,Yi=nt._multiDrawCount,Ae=Dt?T.get(Dt).bytesPerElement:1,Fr=Bt.get(tt).currentProgram.getUniforms();for(let Oi=0;Oi<Yi;Oi++)Fr.setValue(W,"_gl_DrawID",Oi),Fe.render(Ni[Oi]/Ae,zt[Oi])}else if(nt.isInstancedMesh)Fe.renderInstances(Vt,je,nt.count);else if(rt.isInstancedBufferGeometry){let Ni=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,zt=Math.min(rt.instanceCount,Ni);Fe.renderInstances(Vt,je,zt)}else Fe.render(Vt,je)};function ee(E,H,rt,tt){O!==null&&E.isNodeMaterial&&O.setObject(tt,E),se===!0&&lt.setState(E,rt,!1),E.transparent===!0&&E.side===wi&&E.forceSinglePass===!1?(E.side=Ii,E.needsUpdate=!0,fn(E,H,tt),E.side=Lr,E.needsUpdate=!0,fn(E,H,tt),E.side=wi):fn(E,H,tt)}this.compile=function(E,H,rt=null){rt===null&&(rt=E),O!==null&&O.renderStart(E,H,rt),S=j.get(rt),S.init(H),M.push(S),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),E!==rt&&E.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),it=this.localClippingEnabled,se=lt.init(this.clippingPlanes,it),se===!0&&lt.setGlobalState(this.clippingPlanes,H),O!==null&&_t.render(S.state.shadowsArray,rt,H);let tt=new Set;return E.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Tt=nt.material;if(Tt)if(Array.isArray(Tt))for(let kt=0;kt<Tt.length;kt++){let Et=Tt[kt];ee(Et,rt,H,nt),tt.add(Et)}else ee(Tt,rt,H,nt),tt.add(Tt)}),S=M.pop(),O!==null&&O.renderEnd(),tt},this.compileAsync=function(E,H,rt=null){let tt=this.compile(E,H,rt);return new Promise(nt=>{function Tt(){if(tt.forEach(function(kt){let Dt=Bt.get(kt).currentProgram;(Dt===void 0||Dt.isReady())&&tt.delete(kt)}),tt.size===0){nt(E);return}setTimeout(Tt,10)}re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ge=null;function Te(E){ge&&ge(E)}function oe(){_e.stop()}function de(){_e.start()}let _e=new uv;_e.setAnimationLoop(Te),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(E){ge=E,V.setAnimationLoop(E),E===null?_e.stop():_e.start()},V.addEventListener("sessionstart",oe),V.addEventListener("sessionend",de),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(E,H);let rt=V.enabled===!0&&V.isPresenting===!0,tt=R!==null&&(G===null||rt)&&R.begin(A,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(H),H=V.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,H,G),S=j.get(E,M.length),S.init(H),S.state.textureUnits=qt.getTextureUnits(),M.push(S),Wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ct.setFromArrayCamera(H):St.setFromProjectionMatrix(Wt,Hn,H.reversedDepth),it=this.localClippingEnabled,se=lt.init(this.clippingPlanes,it),b=yt.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let kt=A.xr.getDepthSensingMesh();kt!==null&&Kt(kt,H,-1/0,A.sortObjects)}Kt(E,H,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(At,ne),xe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,xe&&wt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),se===!0&&lt.beginShadows();let nt=S.state.shadowsArray;if(_t.render(nt,E,H),se===!0&&lt.endShadows(),(tt&&R.hasRenderPass())===!1){let kt=b.opaque,Et=b.transmissive;if(S.setupLights(),H.isArrayCamera){let Dt=H.cameras;if(Et.length>0)for(let Yt=0,Qt=Dt.length;Yt<Qt;Yt++){let ve=Dt[Yt];Oe(kt,Et,E,ve)}xe&&wt.render(E);for(let Yt=0,Qt=Dt.length;Yt<Qt;Yt++){let ve=Dt[Yt];ri(b,E,ve,ve.viewport)}}else Et.length>0&&Oe(kt,Et,E,H),xe&&wt.render(E),ri(b,E,H)}G!==null&&U===0&&(qt.updateMultisampleRenderTarget(G),qt.updateRenderTargetMipmap(G)),tt&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,H),$.resetDefaultState(),Y=-1,P=null,M.pop(),M.length>0?(S=M[M.length-1],qt.setTextureUnits(S.state.textureUnits),se===!0&&lt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,O!==null&&O.renderEnd()};function Kt(E,H,rt,tt){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let kt=H.isArrayCamera?Ct:St;if(!E.frustumCulled||E.intersectsFrustum(kt)){tt&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Wt);let Et=pt.update(E),Dt=E.material;Dt.visible&&b.push(E,Et,Dt,rt,Re.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let kt=H.isArrayCamera?Ct:St;if(!E.frustumCulled||E.intersectsFrustum(kt)){let Et=pt.update(E),Dt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Re.copy(Et.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(Wt)),Array.isArray(Dt)){let Yt=Et.groups;for(let Qt=0,ve=Yt.length;Qt<ve;Qt++){let Vt=Yt[Qt],me=Dt[Vt.materialIndex];me&&me.visible&&b.push(E,Et,me,rt,Re.z,Vt,H)}}else Dt.visible&&b.push(E,Et,Dt,rt,Re.z,null,H)}}}let Tt=E.children;for(let kt=0,Et=Tt.length;kt<Et;kt++)Kt(Tt[kt],H,rt,tt)}function ri(E,H,rt,tt){let{opaque:nt,transmissive:Tt,transparent:kt}=E;S.setupLightsView(rt),se===!0&&lt.setGlobalState(A.clippingPlanes,rt),tt&&xt.viewport(st.copy(tt)),nt.length>0&&Ke(nt,H,rt),Tt.length>0&&Ke(Tt,H,rt),kt.length>0&&Ke(kt,H,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Oe(E,H,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let Vt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new Rn(1,1,{generateMipmaps:!0,type:Vt?rs:un,minFilter:vo,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[tt.id],kt=tt.viewport||st;Tt.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Dt=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(Z),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),xe&&wt.render(rt);let Qt=A.toneMapping;A.toneMapping=ys;let ve=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),se===!0&&lt.setGlobalState(A.clippingPlanes,tt),Ke(E,rt,tt),qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let me=0,je=H.length;me<je;me++){let ze=H[me],{object:Fe,geometry:Ni,material:zt,group:Yi}=ze;if(zt.side===wi&&Fe.layers.test(tt.layers)){let Ae=zt.side;zt.side=Ii,zt.needsUpdate=!0,oi(Fe,rt,tt,Ni,zt,Yi),zt.side=Ae,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Dt,Yt),A.setClearColor(Z,dt),ve!==void 0&&(tt.viewport=ve),A.toneMapping=Qt}function Ke(E,H,rt){let tt=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,Tt=E.length;nt<Tt;nt++){let kt=E[nt],{object:Et,geometry:Dt,group:Yt}=kt,Qt=kt.material;Qt.allowOverride===!0&&tt!==null&&(Qt=tt),Et.layers.test(rt.layers)&&oi(Et,H,rt,Dt,Qt,Yt)}}function oi(E,H,rt,tt,nt,Tt){O!==null&&nt.isNodeMaterial&&O.setObject(E,nt),E.onBeforeRender(A,H,rt,tt,nt,Tt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),nt.onBeforeRender(A,H,rt,tt,E,Tt),nt.transparent===!0&&nt.side===wi&&nt.forceSinglePass===!1?(nt.side=Ii,nt.needsUpdate=!0,A.renderBufferDirect(rt,H,tt,nt,E,Tt),nt.side=Lr,nt.needsUpdate=!0,A.renderBufferDirect(rt,H,tt,nt,E,Tt),nt.side=wi):A.renderBufferDirect(rt,H,tt,nt,E,Tt),E.onAfterRender(A,H,rt,tt,nt,Tt)}function di(E){let H=0;for(let rt of E)rt.texture!==null&&H++;return H}function fn(E,H,rt){H.isScene!==!0&&(H=ue);let tt=Bt.get(E),nt=S.state.lights,Tt=S.state.shadowsArray,kt=nt.state.version,Et=ut.getParameters(E,nt.state,Tt,H,rt,S.state.lightProbeGridArray),Dt=ut.getProgramCacheKey(Et),Yt=tt.programs;tt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,tt.fog=H.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;tt.envMap=C.get(E.envMap||tt.environment,Qt),tt.envMapRotation=tt.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",mt),Yt=new Map,tt.programs=Yt,tt.programVariants=new Map);let ve=Yt.get(Dt);if(ve!==void 0){if(tt.currentProgram===ve&&tt.lightsStateVersion===kt)return Qe(E,Et),ve}else Et.uniforms=ut.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,rt,Et),E.onBeforeCompile(Et,A),ve=ut.acquireProgram(Et,Dt),Yt.set(Dt,ve),tt.uniforms=Et.uniforms;let Vt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=lt.uniform),Qe(E,Et),tt.needsLights=yc(E),tt.lightsStateVersion=kt,tt.needsLights&&(Vt.ambientLightColor.value=nt.state.ambient,Vt.sunLights.value=nt.state.sun,Vt.sunLightShadows.value=nt.state.sunShadow,Vt.directionalLights.value=nt.state.directional,Vt.directionalLightShadows.value=nt.state.directionalShadow,Vt.spotLights.value=nt.state.spot,Vt.spotLightShadows.value=nt.state.spotShadow,Vt.rectAreaLights.value=nt.state.rectArea,Vt.ltc_1.value=nt.state.rectAreaLTC1,Vt.ltc_2.value=nt.state.rectAreaLTC2,Vt.pointLights.value=nt.state.point,Vt.pointLightShadows.value=nt.state.pointShadow,Vt.hemisphereLights.value=nt.state.hemi,Vt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Vt.sunShadowCascade.value=nt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=nt.state.spotLightMatrix,Vt.spotLightMap.value=nt.state.spotLightMap,Vt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=di(S.state.lightProbeGridArray),tt.currentProgram=ve,tt.uniformsList=null,ve}function bo(E,H,rt,tt,nt){let Tt=Bt.get(E),kt=Tt.currentProgram.id+","+tt+","+nt,Et=Tt.programVariants.get(kt);return Et===void 0?(Et=fn(E,H,rt),Tt.programVariants.set(kt,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=tt,Tt.toneMapping=nt),Et}function fi(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Pa.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Qe(E,H){let rt=Bt.get(E);rt.outputColorSpace=H.outputColorSpace,rt.batching=H.batching,rt.batchingColor=H.batchingColor,rt.instancing=H.instancing,rt.instancingColor=H.instancingColor,rt.instancingMorph=H.instancingMorph,rt.skinning=H.skinning,rt.morphTargets=H.morphTargets,rt.morphNormals=H.morphNormals,rt.morphColors=H.morphColors,rt.morphTargetsCount=H.morphTargetsCount,rt.numClippingPlanes=H.numClippingPlanes,rt.numIntersection=H.numClipIntersection,rt.vertexAlphas=H.vertexAlphas,rt.vertexTangents=H.vertexTangents,rt.toneMapping=H.toneMapping}function In(E,H,rt,tt,nt){H.isScene!==!0&&(H=ue),qt.resetTextureUnits();let Tt=H.fog,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?H.environment:null,Et=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ye.workingColorSpace,Dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Yt=C.get(tt.envMap||kt,Dt),Qt=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ve=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!rt.morphAttributes.position,me=!!rt.morphAttributes.normal,je=!!rt.morphAttributes.color,ze=ys;tt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ze=A.toneMapping);let Fe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ni=Fe!==void 0?Fe.length:0,zt=Bt.get(tt),Yi=S.state.lights;if(se===!0&&(it===!0||E!==P)){let Ge=E===P&&tt.id===Y;lt.setState(tt,E,Ge)}let Ae=!1,Fr=!1;tt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Yi.state.version||nt.isBatchedMesh&&zt.batching===!1||!nt.isBatchedMesh&&zt.batching===!0||nt.isBatchedMesh&&zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&zt.instancing===!1||!nt.isInstancedMesh&&zt.instancing===!0||nt.isSkinnedMesh&&zt.skinning===!1||!nt.isSkinnedMesh&&zt.skinning===!0||nt.isInstancedMesh&&zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&zt.instancingMorph===!1&&nt.morphTexture!==null||zt.envMap!==Yt||tt.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==Qt||zt.vertexTangents!==ve||zt.morphTargets!==Vt||zt.morphNormals!==me||zt.morphColors!==je||zt.morphTargetsCount!==Ni||zt.numLightProbeGrids!==di(S.state.lightProbeGridArray)?Ae=!0:(zt.outputColorSpace!==Et||zt.toneMapping!==ze)&&(Fr=!0):(Ae=!0,zt.__version=tt.version);let Oi=zt.currentProgram;(Ae===!0||Fr===!0)&&(Oi=Fr===!0?bo(tt,H,nt,Et,ze):fn(tt,H,nt),O&&tt.isNodeMaterial&&O.onUpdateProgram(tt,Oi,zt));let Mc=!1,js=!1,Ur=!1,Ee=Oi.getUniforms(),yi=zt.uniforms;if(xt.useProgram(Oi.program)&&(Mc=!0,js=!0,Ur=!0),tt.id!==Y&&(Y=tt.id,js=!0),Mc||P!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(W,"projectionMatrix",E.projectionMatrix),Ee.setValue(W,"viewMatrix",E.matrixWorldInverse);let pi=Ee.map.cameraPosition;pi!==void 0&&pi.setValue(W,Ie.setFromMatrixPosition(E.matrixWorld)),Xt.logarithmicDepthBuffer&&Ee.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,js=!0,Ur=!0)}if(zt.needsLights&&(Yi.state.sunShadowMap.length>0&&Ee.setValue(W,"sunShadowMap",Yi.state.sunShadowMap,qt),Yi.state.directionalShadowMap.length>0&&Ee.setValue(W,"directionalShadowMap",Yi.state.directionalShadowMap,qt),Yi.state.spotShadowMap.length>0&&Ee.setValue(W,"spotShadowMap",Yi.state.spotShadowMap,qt),Yi.state.pointShadowMap.length>0&&Ee.setValue(W,"pointShadowMap",Yi.state.pointShadowMap,qt)),nt.isSkinnedMesh){Ee.setOptional(W,nt,"bindMatrix"),Ee.setOptional(W,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(W,"boneTexture",Ge.boneTexture,qt))}nt.isBatchedMesh&&(Ee.setOptional(W,nt,"batchingTexture"),Ee.setValue(W,"batchingTexture",nt._matricesTexture,qt),Ee.setOptional(W,nt,"batchingIdTexture"),Ee.setValue(W,"batchingIdTexture",nt._indirectTexture,qt),Ee.setOptional(W,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(W,"batchingColorTexture",nt._colorsTexture,qt));let qn=rt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&B.update(nt,rt,Oi),(js||zt.receiveShadow!==nt.receiveShadow)&&(zt.receiveShadow=nt.receiveShadow,Ee.setValue(W,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&H.environment!==null&&(yi.envMapIntensity.value=H.environmentIntensity),yi.dfgLUT!==void 0&&(yi.dfgLUT.value=gA()),js){if(Ee.setValue(W,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&Ua(yi,Ur),Tt&&tt.fog===!0&&vt.refreshFogUniforms(yi,Tt),vt.refreshMaterialUniforms(yi,tt,ct,gt,S.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ge=y,pi=0;for(let as of S.state.lightProbeGridArray)as.texture!==null&&(Ge.textures[pi]=as.texture,Ge.min[pi]=as.boundingBox.min,Ge.max[pi]=as.boundingBox.max,Ge.resolution[pi]=as.resolution,Ge.intensity[pi]=as.intensity,pi++);for(let as in Ge)Ge[as].length=pi;yi.probesSH.value=Ge.textures,yi.probesMin.value=Ge.min,yi.probesMax.value=Ge.max,yi.probesResolution.value=Ge.resolution,yi.probesIntensity.value=Ge.intensity}Pa.upload(W,fi(zt),yi,qt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Pa.upload(W,fi(zt),yi,qt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(W,"center",nt.center),Ee.setValue(W,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(W,"normalMatrix",nt.normalMatrix),Ee.setValue(W,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let Ge=tt.uniformsGroups;for(let pi=0,as=Ge.length;pi<as;pi++){let Wm=Ge[pi];F.update(Wm,Oi),F.bind(Wm,Oi)}}return Oi}function Ua(E,H){E.ambientLightColor.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function yc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,H,rt){let tt=Bt.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=H,Bt.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let rt=Bt.get(E);rt.__webglFramebuffer=H,rt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,rt=0){G=E,z=H,U=rt;let tt=null,nt=!1,Tt=!1;if(E){let Et=Bt.get(E);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),st.copy(E.viewport),ht.copy(E.scissor),Mt=E.scissorTest,xt.viewport(st),xt.scissor(ht),xt.setScissorTest(Mt),Y=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(Et.__hasExternalTextures)qt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Bt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Tt=!0);let Yt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?tt=Yt[H][rt]:tt=Yt[H],nt=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?tt=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?tt=Yt[rt]:tt=Yt,st.copy(E.viewport),ht.copy(E.scissor),Mt=E.scissorTest}else st.copy(bt).multiplyScalar(ct).round(),ht.copy(Gt).multiplyScalar(ct).round(),Mt=Ft;if(rt!==0&&(tt=L),xt.bindFramebuffer(W.FRAMEBUFFER,tt)&&xt.drawBuffers(E,tt),xt.viewport(st),xt.scissor(ht),xt.setScissorTest(Mt),nt){let Et=Bt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,rt)}else if(Tt){let Et=H;for(let Dt=0;Dt<E.textures.length;Dt++){let Yt=Bt.get(E.textures[Dt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Dt,Yt.__webglTexture,rt,Et)}}else if(E!==null&&rt!==0){let Et=Bt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,rt)}Y=-1};function Qs(E){let H=Bt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Xt.textureFormatReadable(E.format),H.__typeReadable=Xt.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,rt,tt,nt,Tt,kt,Et=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Dt=Dt[kt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Yt=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);try{let Qt=E.textures[Et],ve=Qt.format,Vt=Qt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let me=Qs(Qt);if(me.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-tt&&rt>=0&&rt<=E.height-nt&&W.readPixels(H,rt,tt,nt,I.convert(ve),I.convert(Vt),Tt)}finally{xt.bindFramebuffer(W.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,H,rt,tt,nt,Tt,kt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Dt=Dt[kt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(H>=0&&H<=E.width-tt&&rt>=0&&rt<=E.height-nt){let Yt=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);let Qt=E.textures[Et],ve=Qt.format,Vt=Qt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let me=Qs(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,je),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(H,rt,tt,nt,I.convert(ve),I.convert(Vt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(W.READ_FRAMEBUFFER,Yt);let ze=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Fx(W,ze,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,je),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(je),W.deleteSync(ze),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,rt=0){let tt=Math.pow(2,-rt),nt=Math.floor(E.image.width*tt),Tt=Math.floor(E.image.height*tt),kt=H!==null?H.x:0,Et=H!==null?H.y:0;qt.setTexture2D(E,0),xt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,kt,Et,nt,Tt),xt.unbindTexture()},this.copyTextureToTexture=function(E,H,rt=null,tt=null,nt=0,Tt=0){let kt,Et,Dt,Yt,Qt,ve,Vt,me,je,ze=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(rt!==null)kt=rt.max.x-rt.min.x,Et=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,Qt=rt.min.y,ve=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-nt);kt=Math.floor(E.width*Ee),Et=Math.floor(E.height*Ee),E.isDataArrayTexture?Dt=ze.depth:E.isData3DTexture?Dt=Math.floor(ze.depth*Ee):Dt=1,Yt=0,Qt=0,ve=0}tt!==null?(Vt=tt.x,me=tt.y,je=tt.z):(Vt=0,me=0,je=0);let Fe=I.convert(H.format),Ni=I.convert(H.type),zt;H.isData3DTexture?(qt.setTexture3D(H,0),zt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(qt.setTexture2DArray(H,0),zt=W.TEXTURE_2D_ARRAY):(qt.setTexture2D(H,0),zt=W.TEXTURE_2D),xt.activeTexture(W.TEXTURE0),xt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let Yi=xt.getParameter(W.UNPACK_ROW_LENGTH),Ae=xt.getParameter(W.UNPACK_IMAGE_HEIGHT),Fr=xt.getParameter(W.UNPACK_SKIP_PIXELS),Oi=xt.getParameter(W.UNPACK_SKIP_ROWS),Mc=xt.getParameter(W.UNPACK_SKIP_IMAGES);xt.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),xt.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,ve);let js=E.isDataArrayTexture||E.isData3DTexture,Ur=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Ee=Bt.get(E),yi=Bt.get(H),qn=Bt.get(Ee.__renderTarget),Ge=Bt.get(yi.__renderTarget);xt.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let pi=0;pi<Dt;pi++)js&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,nt,ve+pi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(H).__webglTexture,Tt,je+pi)),W.blitFramebuffer(Yt,Qt,Yt+kt,Qt+Et,Vt,me,Vt+kt,me+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(nt!==0||E.isRenderTargetTexture||Bt.has(E)){let Ee=Bt.get(E),yi=Bt.get(H);xt.bindFramebuffer(W.READ_FRAMEBUFFER,D),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let qn=0;qn<Dt;qn++)js?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,ve+qn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ee.__webglTexture,nt),Ur?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yi.__webglTexture,Tt,je+qn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yi.__webglTexture,Tt),nt!==0?W.blitFramebuffer(Yt,Qt,Yt+kt,Qt+Et,Vt,me,Vt+kt,me+Et,W.COLOR_BUFFER_BIT,W.NEAREST):Ur?W.copyTexSubImage3D(zt,Tt,Vt,me,je+qn,Yt,Qt,kt,Et):W.copyTexSubImage2D(zt,Tt,Vt,me,Yt,Qt,kt,Et);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ur?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(zt,Tt,Vt,me,je,kt,Et,Dt,Fe,Ni,ze.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(zt,Tt,Vt,me,je,ze.width,ze.height,Dt,Fe,ze.data):W.texSubImage3D(zt,Tt,Vt,me,je,kt,Et,Dt,Fe,Ni,ze):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Tt,Vt,me,kt,Et,Fe,Ni,ze.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Tt,Vt,me,ze.width,ze.height,Fe,ze.data):W.texSubImage2D(W.TEXTURE_2D,Tt,Vt,me,kt,Et,Fe,Ni,ze);xt.pixelStorei(W.UNPACK_ROW_LENGTH,Yi),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,Fr),xt.pixelStorei(W.UNPACK_SKIP_ROWS,Oi),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,Mc),Tt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(zt),xt.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){z=0,U=0,G=null,xt.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}});function Sv(){let s=[0,0,1.75],t=[0,-.08,-.28],e=[0,-.02,-1.02],i=[-1.12,.3,-.82],n=[1.12,.3,-.82],r=(k,z,U)=>k.map((G,Y)=>G+(z[Y]-G)*U),o=14,a=(k,z,U,G,Y,P)=>{let st=[],ht=[];for(let Z=0;Z<=o;Z++)for(let dt=0;dt<=o;dt++){let ft=Z/o,gt=dt/o,ct=r(r(k,z,ft),r(U,G,ft),gt);ct[1]+=Math.sin(ft*Math.PI)*Math.sin(gt*Math.PI)*Y,P&&(ct[2]+=Math.sin(ft*Math.PI)*gt*.27),st.push(...ct)}for(let Z=0;Z<o;Z++)for(let dt=0;dt<o;dt++){let ft=Z*(o+1)+dt;ht.push(ft,ft+1,ft+o+1,ft+1,ft+o+2,ft+o+1)}let Mt=new ui;return Mt.setAttribute("position",new Ne(st,3)),Mt.setIndex(ht),Mt.userData.base=new Float32Array(st),Mt},l=k=>new ba({color:k,metalness:0,roughness:.55,side:wi,clearcoat:.22,clearcoatRoughness:.35,specularIntensity:.5,envMapIntensity:.4}),h=l("#f56a00"),u=l("#1f9e2c"),f=l("#97106f"),d=l("#0660bd"),c=new Sa({color:"#ffffff",metalness:.1,roughness:.35}),p=new An,x=new An;p.add(x);let m=[[a(s,t,s,i,.13),h],[a(s,t,s,n,.13),u],[a(t,e,i,e,.07,1),f],[a(t,e,n,e,.07,1),d]].map(([k,z])=>{let U=new ke(k,z);return U.frustumCulled=!1,x.add(U),k});((k,z,U)=>{let G=new X(...k),Y=new X(...z),P=new ke(new ql(U,U,G.distanceTo(Y),10),c);P.position.copy(G).lerp(Y,.5),P.quaternion.setFromUnitVectors(new X(0,1,0),Y.sub(G).normalize()),x.add(P)})(s,e,.015);let v=(k,z)=>{for(let U of m){let G=U.userData.base,Y=U.attributes.position.array;for(let P=0;P<G.length;P+=3){let st=Math.abs(G[P]),ht=G[P+2];Y[P]=G[P]*(1-.035*Math.sin(k*z*.5)),Y[P+1]=G[P+1]+st*(.13*Math.sin(k*z*.5)+.045*Math.sin(k*z*1.7+ht*4.5+G[P]*2.5))}U.attributes.position.needsUpdate=!0,U.computeVertexNormals()}};v(0,1);let w=74,y=5,b=[],S=new ba({vertexColors:!0,metalness:0,roughness:.4,side:wi,clearcoat:.2,clearcoatRoughness:.35,specularIntensity:.5,envMapIntensity:.45}),_=[["#c2188a","#ff8416",0],["#0f74dc","#35b935",Math.PI]].map(([k,z,U])=>{let G=new ui,Y=new Float32Array(w*y*3),P=[];for(let dt=0;dt<w-1;dt++)for(let ft=0;ft<y-1;ft++){let gt=dt*y+ft;P.push(gt,gt+1,gt+y,gt+1,gt+y+1,gt+y)}G.setAttribute("position",new bi(Y,3)),G.setIndex(P);let st=new Float32Array(w*y*3),ht=new te(k),Mt=new te(z);for(let dt=0;dt<w;dt++)for(let ft=0;ft<y;ft++)ht.clone().lerp(Mt,fm.smoothstep(dt/w,.3,.75)).toArray(st,(dt*y+ft)*3);G.setAttribute("color",new bi(st,3));let Z=new ke(G,S);return Z.frustumCulled=!1,Z.userData={ph:U,p:Y,g:G},Z}),M=new X,R=new X,A=new X,N=new X(0,1,0),O=new X,L=new X;return{group:p,flap:v,trail:(k,z)=>{if(!_[0].parent&&p.parent&&_.forEach(G=>p.parent.add(G)),p.updateMatrixWorld(),L.set(0,-.02,-1).applyMatrix4(x.matrixWorld),O.set(0,0,-1).applyQuaternion(p.quaternion),O.y-=.32,!b.length)for(let G=0;G<w;G++)b.push(L.clone().addScaledVector(O,G*.045));let U=.046;b[0].copy(L);for(let G=1;G<w;G++){b[G].addScaledVector(O,k*1.1),R.copy(b[G]).sub(b[G-1]);let Y=R.length()||1e-4;b[G].copy(b[G-1]).addScaledVector(R,U/Y)}for(let G of _){let{ph:Y,p:P,g:st}=G.userData;for(let ht=0;ht<w;ht++){let Mt=b[Math.max(0,ht-1)],Z=b[Math.min(w-1,ht+1)];R.copy(Z).sub(Mt).normalize(),A.crossVectors(R,N).normalize(),M.crossVectors(A,R);let dt=ht/w,ft=Math.sin(dt*9-z*2.4+Y),gt=Math.cos(dt*9-z*2.4+Y),ct=Math.min(1,dt*5)*(.14+dt*.2),At=.075*Math.sin(Math.min(1,(1-dt)*2.2)*Math.PI/2)*Math.min(1,.3+dt*8),ne=dt*5-z*1.1+Y,bt=b[ht].x+(M.x*ft+A.x*gt*.6)*ct,Gt=b[ht].y+(M.y*ft+A.y*gt*.6)*ct,Ft=b[ht].z+(M.z*ft+A.z*gt*.6)*ct,St=Math.cos(ne)*.55,Ct=.84;for(let se=0;se<y;se++){let it=(se/(y-1)*2-1)*At,Wt=(1-(it/(At||1))**2)*At*.3,Ie=(ht*y+se)*3;P[Ie]=bt+(A.x*St+M.x*Ct)*it+(M.x*St-A.x*Ct)*Wt,P[Ie+1]=Gt+(A.y*St+M.y*Ct)*it+(M.y*St-A.y*Ct)*Wt,P[Ie+2]=Ft+(A.z*St+M.z*Ct)*it+(M.z*St-A.z*Ct)*Wt}}st.attributes.position.needsUpdate=!0,st.computeVertexNormals()}}}}var bv=pn(()=>{bd()});function _A(s){let t=new qs,e=(r,o,a,l,h,u,f)=>{let d=new ke(new Rr(a,l),new Gn({color:new te(r).multiplyScalar(o),side:wi}));d.position.set(h,u,f),d.lookAt(0,0,0),t.add(d)};t.background=new te("#3a3f49"),e("#fff1d8",9,8,4,-5,7,3),e("#ffffff",5,3,9,8,2,4),e("#ffcf8f",4,10,2,0,-1,9),e("#8fb0e0",2.5,8,6,3,3,-9),e("#20242c",1,12,12,0,-9,0);let i=new Ia(s),n=i.fromScene(t,.03).texture;return i.dispose(),n}var xA,vA,wd,Td,wv=pn(()=>{bd();Hc();bv();xA="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",vA=`
precision highp float;varying vec2 v;
uniform sampler2D a0,a1,b0,b1;uniform vec2 ra0,ra1,rb0,rb1;
uniform float mA,mB,split,time,scroll,rush,shade;uniform vec2 mouse;uniform float asp;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float grain(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 cover(vec2 u,vec2 r){float ia=r.x/r.y;vec2 s=ia>asp?vec2(asp/ia,1.):vec2(1.,ia/asp);return (u-.5)*s+.5;}
vec3 pic(sampler2D t,vec2 u,vec2 r,float z){
  float d=smoothstep(.75,.0,u.y);                       // foreground sits low in a landscape photo
  u=(u-.5)*(.93-.03*z-.10*scroll)+.5;
  u+=mouse*vec2(.016,.012)*(.35+d);
  u.y+=scroll*.10*(1.-d);
  return texture2D(t,cover(u,r)).rgb;}
vec3 fadepic(sampler2D t0,vec2 r0,sampler2D t1,vec2 r1,float m,vec2 u){
  float k=n(u*vec2(5.*asp,5.))*.6+n(u*vec2(16.*asp,16.))*.15+u.x*.25;
  float e=smoothstep(m*1.25-.25,m*1.25,k);
  vec3 p=pic(t0,u+vec2(.03*m*(1.-e),0.),r0,1.-m);
  if(m<.001)return pic(t0,u,r0,1.);
  return mix(pic(t1,u,r1,m),p,e);}
vec3 grade(vec3 c){float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.14);c=clamp(c,0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 west(float d){                                     // America
  vec2 u=vec2(v.x-split*.5+.5,v.y);u.x+=.05*exp(min(d,0.)*26.)*(1.+rush*2.);
  vec3 c=fadepic(a0,ra0,a1,ra1,mA,u);c=grade(c)*vec3(1.04,1.005,.955);
  return c*(1.-.42*exp(min(d,0.)*34.));}                // shadow cast by the raised edge of the other sheet
vec3 east(float d){                                     // Europe
  vec2 u=vec2(v.x-(1.+split)*.5+.5,v.y);u.x-=.07*exp(-max(d,0.)*30.)*(1.+rush*2.);
  vec3 c=fadepic(b0,rb0,b1,rb1,mB,u);c=grade(c)*vec3(1.03,.985,.955);
  return c+vec3(1.,.80,.50)*(1.1*exp(-max(d,0.)*260.)+.16*exp(-max(d,0.)*26.));} // gilded edge
void main(){
  float bend=sin(v.y*3.2+time*.5)*.010+sin(v.y*7.-time*.8)*.004+rush*(v.y-.5)*.28+rush*sin(v.y*5.+time*3.)*.05;
  float s=split+bend;float d=v.x-s;
  float w=fwidth(v.x)*1.2;vec3 c;
  if(d<-w)c=west(d);else if(d>w)c=east(d);else c=mix(west(d),east(d),smoothstep(-w,w,d));
  vec2 sp=vec2(mix(.80,.88,step(0.,d)),1.02);float sun=exp(-length((v-sp)*vec2(asp,1.))*1.9);
  c+=mix(vec3(.30,.19,.07),vec3(.24,.14,.09),step(0.,d))*sun*(.85+.15*sin(time*.4));       // low sun flaring into the lens
  float g=smoothstep(.70,.0,v.y)*.60+smoothstep(.80,1.,v.y)*.38;
  float tx=split>.5?v.x:v.x-split;g=max(g,smoothstep(.66,.0,tx)*smoothstep(1.05,.35,v.y)*.90);   // calm side for the headline
  c=mix(c,mix(vec3(.020,.050,.043),vec3(.046,.035,.029),step(0.,d)),clamp(g,0.,.86)*shade);
  c*=1.-.30*pow(length(v-.5)*1.25,3.);c+=(grain(gl_FragCoord.xy)-.5)*.018;
  gl_FragColor=vec4(c,1.);
}`,wd={voyages:()=>innerWidth<760?.84:.885,europe:()=>innerWidth<760?.16:.115},Td=class{constructor(t,{world:e,voyages:i,europe:n,reduced:r}){Object.assign(this,{el:t,world:e,reduced:r}),this.lists={voyages:i,europe:n},this.idx={voyages:0,europe:0};let o=this.r=new La({antialias:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(devicePixelRatio,1.75)),o.autoClear=!1,o.toneMapping=sc,o.toneMappingExposure=1.05,o.domElement.className="stage-canvas",o.domElement.setAttribute("aria-hidden","true"),t.append(o.domElement);let a=new Tr(new Uint8Array([20,50,70,255]),1,1);a.needsUpdate=!0;let l=()=>new Ht(1.5,1);this.u={a0:{value:a},a1:{value:a},b0:{value:a},b1:{value:a},ra0:{value:l()},ra1:{value:l()},rb0:{value:l()},rb1:{value:l()},mA:{value:0},mB:{value:0},split:{value:wd[e]()},time:{value:0},scroll:{value:0},rush:{value:0},shade:{value:1},mouse:{value:new Ht},asp:{value:1}},this.bg=new qs,this.bgCam=new go;let h=new ke(new Rr(2,2),new Pi({vertexShader:xA,fragmentShader:vA,uniforms:this.u,depthTest:!1,toneMapped:!1}));h.frustumCulled=!1,this.bg.add(h),this.scene=new qs,this.cam=new Ri(38,1,.1,100),this.cam.position.z=12,this.scene.environment=_A(o),this.hemi=new jl(16774886,4608106,.5),this.sun=new ec(16769716,2.2),this.sun.position.set(-4,6,6),this.scene.add(this.hemi,this.sun),this.kite=Sv(),this.scene.add(this.kite.group),this.makePaper(),this.target=new X,this.pos=new X(9,4,-4),this.prev=this.pos.clone(),this.path=null,this.roll=0,this.pointer=new Ht,this.hover=0,this.cache=new Map,this.clock=new ic,this.visible=!0,addEventListener("pointermove",u=>{this.pointer.set(u.clientX/innerWidth*2-1,1-u.clientY/innerHeight*2)},{passive:!0}),new ResizeObserver(()=>this.resize()).observe(t),this.resize(),new IntersectionObserver(([u])=>{this.visible=u.isIntersecting,this.visible&&this.loop()}).observe(t),this.boot()}async boot(){let t=this.world==="voyages"?"europe":"voyages";await this.put(this.world,0,0),this.el.classList.add("ready"),this.loop(),this.put(t,0,0)}slot(t,e){return(t==="voyages"?"a":"b")+e}load(t){return this.cache.has(t)||this.cache.set(t,new Promise(e=>new mo().setCrossOrigin("anonymous").load(t,i=>{i.colorSpace=Pn,i.minFilter=Ci,i.generateMipmaps=!1,this.r.initTexture(i),e(i)},void 0,()=>e(null)))),this.cache.get(t)}async put(t,e,i){let n=await this.load(this.lists[t][e].src);if(!n)return!1;let r=this.slot(t,i);return this.u[r].value=n,this.u["r"+r].value.set(n.image.width,n.image.height),!0}async slide(t){let e=this.world,i=e==="voyages"?this.u.mA:this.u.mB;if(t===this.idx[e]||this.sliding)return;if(this.sliding=!0,!await this.put(e,t,1)){this.sliding=!1;return}this.idx[e]=t,$t.to(i,{value:1,duration:this.reduced?.01:1.7,ease:"power2.inOut",onComplete:()=>{let r=this.slot(e,0),o=this.slot(e,1);this.u[r].value=this.u[o].value,this.u["r"+r].value.copy(this.u["r"+o].value),i.value=0,this.sliding=!1}})}peek(t){if(this.flying)return;let e=wd[this.world](),i=this.world==="voyages"?-.05:.05;$t.to(this.u.split,{value:e+(t?i:0),duration:.7,ease:"power3.out"})}switchTo(t,e){if(this.flying||t===this.world)return;this.flying=!0;let i=t==="europe",n=this.reduced?.01:1.9;this.world=t;let r=this.pos.clone(),o=i?1:-1,a=this.halfW;this.path=new Ar([r,new X(-o*a*.7,-1.2,1),new X(0,.3,6.2),new X(o*a*.6,1.6,2),new X(this.homeX(),1.2,0)]);let l={t:0};$t.timeline({onComplete:()=>{this.flying=!1,this.path=null,e&&e()}}).to(l,{t:1,duration:n,ease:"power1.inOut",onUpdate:()=>this.pt=l.t},0).to(this.u.split,{value:wd[t](),duration:n*.8,ease:"power3.inOut"},n*.16).to(this.u.rush,{value:o,duration:n*.45,ease:"sine.in"},n*.08).to(this.u.rush,{value:0,duration:n*.47,ease:"sine.out"},n*.53).to(this,{roll:this.roll+o*Math.PI*2,duration:n*.7,ease:"power2.inOut"},n*.2)}spin(){this.reduced||$t.to(this,{roll:this.roll+Math.PI*2,duration:1.1,ease:"power3.out"})}homeX(){return this.halfW*(innerWidth<760?.15:this.world==="voyages"?.46:.64)}makePaper(){let t=innerWidth<760?60:130,e=new Float32Array(t*3),i=new Float32Array(t*2);for(let r=0;r<t;r++)e.set([(Math.random()-.5)*24,(Math.random()-.5)*12,-5+Math.random()*11],r*3),i.set([Math.random()**5*.9+.1,Math.random()*6.3],r*2);let n=new ui;n.setAttribute("position",new bi(e,3)),n.setAttribute("k",new bi(i,2)),this.travel=0,this.dust=new po(n,new Pi({transparent:!0,depthWrite:!1,blending:Dr,uniforms:{t:{value:0},m:{value:0},r:{value:0},px:{value:1}},vertexShader:"attribute vec2 k;uniform float t,m,r,px;varying float a;varying float s;void main(){vec3 p=position;p.x=mod(p.x+m*(.5+k.x)+t*.10*(.4+k.x)+12.,24.)-12.;p.y+=sin(t*.35+k.y)*.35;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;s=k.x;gl_PointSize=(3.+k.x*30.)*px*7./-q.z*(1.+r*.8);a=(.35+.65*pow(.5+.5*sin(t*1.1+k.y*3.),2.))*mix(.95,.16,smoothstep(.12,.7,k.x))*(1.+r);}",fragmentShader:"varying float a;varying float s;void main(){float d=length(gl_PointCoord-.5)*2.;float core=exp(-d*d*6.);float disc=smoothstep(1.,.86,d)*(.55+.45*d);float v=mix(core,disc,smoothstep(.15,.5,s))*a;gl_FragColor=vec4(vec3(1.,.80,.50)*v,v);}"})),this.dust.frustumCulled=!1,this.scene.add(this.dust)}resize(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.r.setSize(t,e,!1),this.cam.aspect=this.u.asp.value=t/e,this.cam.updateProjectionMatrix(),this.halfW=Math.tan(19*Math.PI/180)*12*t/e,this.flying||(this.u.split.value=wd[this.world]()),(!this.visible||!this.on)&&this.draw(0))}loop(){if(this.on)return;this.on=!0,this.clock.getDelta();let t=()=>{if(!this.visible||document.hidden){this.on=!1;return}requestAnimationFrame(t),this.draw(Math.min(this.clock.getDelta(),.05))};t()}draw(t){if(!this.kite)return;let e=this.u,i=e.time.value+=this.reduced?0:t,n=1-Math.exp(-4*t);e.mouse.value.lerp(this.pointer,this.reduced?0:n*.6);let r=innerWidth<760;this.path?this.path.getPoint(Math.min(this.pt||0,1),this.pos):(this.target.set(this.homeX()+Math.sin(i*.6)*.7+this.pointer.x*1,(r?2.3:1.55)+Math.sin(i*.9)*.4+this.pointer.y*.9+e.scroll.value*3.5,Math.sin(i*.4)*.8),this.pos.lerp(this.target,1-Math.exp(-1.7*t)));let o=this.pos.clone().sub(this.prev);this.prev.copy(this.pos);let a=this.world==="europe"?1:-1,l=this.kite.group;l.position.copy(this.pos);let h=t?o.length()/t:0,u=this.path&&h>.5?Math.atan2(o.x,o.z):a*1.05+this.pointer.x*.35,f=this.path?-Math.atan2(o.y,Math.hypot(o.x,o.z)+.001)*.7:-.12-this.pointer.y*.25;this.yaw=this.yaw===void 0?u:this.yaw+Math.atan2(Math.sin(u-this.yaw),Math.cos(u-this.yaw))*(1-Math.exp(-5*t)),this.pitch=(this.pitch||0)+(f-(this.pitch||0))*n,l.rotation.set(this.pitch+.25,this.yaw,a*(this.path?.55:.95)+Math.sin(i*.8)*.14+this.roll,"YXZ"),l.scale.setScalar(r?.5:.72),this.kite.flap(i,this.path?6:2.6),this.kite.trail(t,i),this.travel+=e.rush.value*t*11;let d=this.dust.material.uniforms;d.t.value=i,d.m.value=this.travel,d.r.value=Math.abs(e.rush.value),d.px.value=this.r.getPixelRatio(),this.r.clear(),this.r.render(this.bg,this.bgCam),this.r.clearDepth(),this.r.render(this.scene,this.cam)}}});var _c,yA,MA,Tv,SA,Ed,Ev=pn(()=>{bd();Hc();_c=(s,t,e=1)=>{let i=s*Math.PI/180,n=t*Math.PI/180;return new X(Math.cos(i)*Math.sin(n)*e,Math.sin(i)*e,Math.cos(i)*Math.cos(n)*e)},yA={voyages:[20,-72],europe:[42,24]},MA=(s=new Date)=>{let t=(s-Date.UTC(s.getUTCFullYear(),0,0))/864e5;return _c(-23.44*Math.cos(2*Math.PI/365*(t+10)),-15*(s.getUTCHours()+s.getUTCMinutes()/60-12))},SA=()=>Tv||(Tv=new Promise((s,t)=>{let e=document.createElement("script");e.src=document.body.dataset.root+"assets/earth.js",e.onload=()=>Promise.all([EARTH.day,EARTH.night].map(i=>new mo().loadAsync(i))).then(s,t),e.onerror=t,document.head.append(e)})),Ed=class{constructor(t,{world:e,pins:i,reduced:n,offices:r,first:o=0,places:a,route:l}){this.offices=r,this.places=a,this.route=l,this.act=o,this.z=r?5.6:4.35,this.el=t,this.world=e,this.pins=i,this.reduced=n;let h=e==="europe",u=this.r=new La({antialias:!0,alpha:!0});u.setPixelRatio(Math.min(devicePixelRatio,2)),t.prepend(u.domElement),this.s=new qs,this.c=new Ri(32,1,.1,30),this.c.position.z=this.z,this.sunV=MA(),this.g=new An,this.s.add(this.g);let f=new X(...h&&!l?[-1,.42,-.12]:[-.62,.42,.62]).normalize(),d=new Tr(new Uint8Array([6,14,26,255]),1,1);d.needsUpdate=!0,this.sun=f,this.eu={day:{value:d},night:{value:d},sun:{value:f},on:{value:0},dim:{value:h?.85:1}};let c=new ke(new Js(1,128,96),new Pi({uniforms:this.eu,vertexShader:"varying vec3 n,p;varying vec2 u;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:`uniform sampler2D day,night;uniform vec3 sun;uniform float on,dim;varying vec3 n,p;varying vec2 u;
void main(){vec3 N=normalize(n),V=normalize(-p);vec3 a=texture2D(day,u).rgb;float e=.0011;
  float hx=dot(texture2D(day,u+vec2(e,0.)).rgb-texture2D(day,u-vec2(e,0.)).rgb,vec3(.33)),hy=dot(texture2D(day,u+vec2(0.,e)).rgb-texture2D(day,u-vec2(0.,e)).rgb,vec3(.33));
  float sea=smoothstep(.02,.10,a.b-a.r)*smoothstep(.34,.12,a.r);N=normalize(N-vec3(hx,hy,0.)*.55*(1.-sea));
  float l=dot(N,sun),d=smoothstep(-.12,.42,l);
  vec3 c=pow(a,vec3(.92))*1.35;c=mix(vec3(dot(c,vec3(.33))),c,1.12);c=mix(c,vec3(.015,.085,.15)+c*.5,sea*.75);
  c*=d*(.22+1.0*max(l,0.));c+=vec3(.75,.85,1.)*pow(max(dot(reflect(-sun,normalize(n)),V),0.),60.)*sea*.30;
  vec3 ni=texture2D(night,u).rgb;float lum=max(ni.r,ni.g);vec3 city=vec3(1.,.74,.38)*pow(smoothstep(.10,.9,lum),1.15)*3.4;
  c+=(1.-d)*(city+a*vec3(.07,.10,.19)*2.4)*dim;
  float f=pow(1.-max(dot(normalize(n),V),0.),3.);c+=vec3(.32,.56,1.)*f*(.18+.95*smoothstep(-.35,.6,l));
  c+=vec3(1.,.55,.25)*f*.35*smoothstep(.25,.0,abs(l));
  gl_FragColor=vec4(mix(vec3(.01,.02,.04),c,on),1.);}`}));c.rotation.y=-Math.PI/2,this.g.add(c),this.s.add(new ke(new Js(1.16,96,64),new Pi({side:Ii,transparent:!0,depthWrite:!1,blending:Dr,uniforms:{sun:{value:f}},vertexShader:"varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 sun;varying vec3 n,p;void main(){vec3 N=normalize(n);float f=pow(clamp(-dot(N,normalize(-p)),0.,1.)*1.75,4.2);float l=smoothstep(-.7,.8,dot(-N*vec3(-1.,-1.,1.),sun));float a=f*(.10+.75*l);gl_FragColor=vec4(vec3(.36,.60,1.)*a,a);}"})));let p=new Float32Array(420*3);for(let m=0;m<420;m++){let g=Math.random()*6.28,v=Math.random()*2-1,w=Math.sqrt(1-v*v);p.set([Math.cos(g)*w*9,v*9,-Math.abs(Math.sin(g)*w*9)-2],m*3)}let x=new ui;x.setAttribute("position",new bi(p,3)),this.s.add(new po(x,new va({color:"#cfd8ee",size:.022,transparent:!0,opacity:.7}))),this.arcs=new An,this.g.add(this.arcs),this.labels=t.querySelector(".globe-labels");{let m=r?[r[o].lat,r[o].lon+50]:yA[e];[this.rx,this.ry]=[m[0]*Math.PI/180,-m[1]*Math.PI/180]}this.vx=this.vy=0,this.t=0,this.build(),this.drag(),this.vis=!1,SA().then(([m,g])=>{for(let v of[m,g])v.colorSpace=Pn,v.anisotropy=8;this.eu.day.value=m,this.eu.night.value=g,this.ready=!0,r&&this.focus(this.act),this.reduced?(this.eu.on.value=1,this.draw(0)):$t.to(this.eu.on,{value:1,duration:1.4})}).catch(()=>t.classList.add("off")),new ResizeObserver(()=>this.size()).observe(t),this.size(),new IntersectionObserver(([m])=>{this.vis=m.isIntersecting,this.vis&&this.loop()}).observe(t)}buildOffices(){let t=this.offices.map(n=>_c(n.lat,n.lon)),e=new Js(.0095,16,12),i=new Ma(.02,.0235,48);if(this.links=[],this.rings=[],this.offices.forEach((n,r)=>{let o=new ke(e,new Gn({color:"#ffe3b0"}));o.position.copy(t[r]).multiplyScalar(1.004);let a=new ke(i,new Gn({color:"#f0cb86",transparent:!0,side:wi,depthWrite:!1}));a.position.copy(t[r]).multiplyScalar(1.006),a.lookAt(t[r].clone().multiplyScalar(3)),this.arcs.add(o,a),this.rings.push(a),t.forEach((h,u)=>{if(r===u||this.route&&u!==r+1)return;let f=new ke(this.path(t[r],h),this.arcMat);f.visible=!1,this.links.push({i:r,l:f}),this.arcs.add(f)});let l=document.createElement("button");l.type="button",l.className="pin",l.textContent=n.name,l.addEventListener("click",()=>this.pick?.(r)),this.labels.append(l),this.items.push({p:t[r].clone().multiplyScalar(1.01),l,show:!0,side:n.side})}),this.places)for(let n of this.pins[this.world]){if(n.office)continue;let r=_c(n.lat,n.lon),o=new ke(new Js(.0065,12,10),new Gn({color:"#ffe3b0"}));o.position.copy(r).multiplyScalar(1.004),this.arcs.add(o);let a=document.createElement("a");a.textContent=n.name,a.href=n.href,a.className="pin",this.labels.append(a),this.items.push({p:r.multiplyScalar(1.01),l:a,show:n.show,side:n.side||"r",place:!0})}}path(t,e){let i=t.angleTo(e),n=[],r=Math.sin(i);for(let a=0;a<=60;a++){let l=a/60;n.push(t.clone().multiplyScalar(Math.sin((1-l)*i)/r).addScaledVector(e,Math.sin(l*i)/r).multiplyScalar(1.003+Math.sin(l*Math.PI)*i*.075))}let o=new Jl(new Ar(n),100,.0021,6);return o.setAttribute("ph",new Ne(new Float32Array(o.attributes.position.count).fill(Math.random()),1)),o}focus(t){let e=this.offices[t],i=Math.PI/180,n=this.rx,r=this.ry,o=this.z,a=e.lat*i*.86,l=Math.atan2(Math.sin(-e.lon*i-r),Math.cos(-e.lon*i-r)),h=(this.w<700?3.9:3.45)-(this.route?.55:0),u=Math.hypot(l,a-n),f={v:0};this.act=t,this.vx=this.vy=0,this.links.forEach(c=>c.l.visible=this.route||c.i===t),this.items.forEach((c,p)=>c.l.classList.toggle("office",p===t)),this.fly?.kill();let d=()=>{let c=f.v;this.rx=n+(a-n)*c,this.ry=r+l*c,this.z=o+(h-o)*c+Math.sin(c*Math.PI)*Math.min(u*.42,1.1)};this.reduced?(f.v=1,d(),this.draw(0)):this.fly=$t.to(f,{v:1,duration:1.3+u*.45,ease:"power2.inOut",onUpdate:d})}build(){this.items=[];let t=_c(28.6,77.2);this.arcMat=new Pi({transparent:!0,depthWrite:!1,blending:Dr,uniforms:{t:{value:0}},vertexShader:"varying vec2 u;attribute float ph;varying float p;void main(){u=uv;p=ph;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t;varying vec2 u;varying float p;void main(){float f=fract(u.x-t*.12-p);float a=.42+1.1*pow(smoothstep(.70,1.,f),2.);gl_FragColor=vec4(vec3(1.,.78,.44)*a,a);}"});let e=new Js(.0085,16,12),i=new Gn({color:"#ffe3b0"}),n=new Gn({color:"#e2b66c",transparent:!0,opacity:.8,side:wi}),r=new Ma(.018,.0215,40);if(this.offices)return this.buildOffices();for(let o of this.pins[this.world]){let a=_c(o.lat,o.lon),l=new ke(e,i);if(l.position.copy(a).multiplyScalar(1.004),this.arcs.add(l),o.office){let u=new ke(r,n);u.position.copy(a).multiplyScalar(1.006),u.lookAt(a.clone().multiplyScalar(3)),this.arcs.add(u)}o.arc!==!1&&this.arcs.add(new ke(this.path(t,a),this.arcMat));let h=document.createElement(o.href?"a":"span");h.textContent=o.name,o.href&&(h.href=o.href),h.className="pin"+(o.office?" office":""),this.labels.append(h),this.items.push({p:a.multiplyScalar(1.01),l:h,show:o.show,side:o.side||"r"})}}drag(){let t=this.r.domElement,e=!1,i,n;t.style.touchAction="pan-y",t.tabIndex=0,t.setAttribute("role","img"),t.setAttribute("aria-label","Globe showing our offices and destinations. Turn it with the arrow keys."),t.addEventListener("pointerdown",o=>{e=!0,this.fly?.kill(),i=o.clientX,n=o.clientY,t.setPointerCapture(o.pointerId),this.touched=!0}),t.addEventListener("pointermove",o=>{let a=t.getBoundingClientRect();e&&(this.vy=(o.clientX-i)*.005,this.vx=(o.clientY-n)*.004,this.ry+=this.vy,this.rx+=this.vx,i=o.clientX,n=o.clientY),this.mx=o.clientX-a.left,this.my=o.clientY-a.top});let r=()=>e=!1;t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("pointerleave",()=>{this.mx=-999}),t.addEventListener("keydown",o=>{let a={ArrowLeft:[0,-.15],ArrowRight:[0,.15],ArrowUp:[-.1,0],ArrowDown:[.1,0]}[o.key];a&&(o.preventDefault(),this.fly?.kill(),this.rx+=a[0],this.ry+=a[1],this.touched=!0)}),this.held=()=>e}size(){let t=this.el.clientWidth,e=this.el.clientHeight;t&&(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.c.aspect=t/e,this.offices&&(this.side=t>1e3,this.side?this.c.setViewOffset(t,e,-t*.215,0,t,e):this.c.clearViewOffset()),this.c.updateProjectionMatrix(),this.draw(0))}loop(){if(this.on)return;this.on=!0;let t=performance.now(),e=i=>{if(!this.vis){this.on=!1;return}requestAnimationFrame(e),this.draw(Math.min((i-t)/1e3,.05)),t=i};requestAnimationFrame(e)}draw(t){this.reduced||(this.t+=t),this.held?.()||(this.ry+=this.vy,this.rx+=this.vx,this.vy*=.94,this.vx*=.9,!this.touched&&!this.reduced&&(this.ry+=Math.sin(this.t*.25)*6e-4)),this.rx=Math.max(-1.1,Math.min(1.3,this.rx)),this.g.rotation.set(this.rx,this.ry,0,"XYZ"),this.offices&&(this.c.position.z=this.z,this.route||this.sun.copy(this.sunV).applyEuler(this.g.rotation),this.rings.forEach((r,o)=>{let a=o===this.act&&!this.reduced?this.t*.55%1:0;r.scale.setScalar(1+a*2.2),r.material.opacity=.9*(1-a)})),this.arcMat.uniforms.t.value=this.t,this.r.render(this.s,this.c);let e=new X,i=null,n=26;this.g.updateMatrixWorld();for(let r of this.items){e.copy(r.p).applyMatrix4(this.g.matrixWorld);let o=e.z>.32;e.project(this.c),r.x=(e.x*.5+.5)*this.w,r.y=(.5-e.y*.5)*this.h,r.f=o;let a=Math.hypot(r.x-(this.mx??-999),r.y-(this.my??-999));o&&a<n&&(n=a,i=r)}for(let r of this.items){let o=this.offices?r.f&&(!this.route||this.w>700||r===this.items[this.act])&&(!r.place||r===i||r.show&&(this.w>520||/Miami|Rio/.test(r.l.textContent)))&&(!this.side||r.x>this.w*.5)&&r.x>0&&r.x<this.w&&r.y>20&&r.y<this.h-20:r.f&&(i?r===i:r.show&&(this.w>520||r.l.classList.contains("office")||/Athens|Madrid|Miami|Rio/.test(r.l.textContent)));r.l.classList.toggle("on",o),o&&(r.l.style.transform=`translate(${r.x}px,${r.y}px) translate(${r.side==="l"?"calc(-100% - 12px)":"12px"},-50%)`)}}}});var RA=zv(()=>{Hc();H0();u_();M_();wv();Ev();$t.registerPlugin(jt,xr);var Rt=(s,t=document)=>t.querySelector(s),Ot=(s,t=document)=>[...t.querySelectorAll(s)],Li=document.documentElement,Av=document.body,he=matchMedia("(prefers-reduced-motion: reduce)").matches,Hm=matchMedia("(hover: hover) and (pointer: fine)").matches,So="home"in Li.dataset,Yn=()=>Li.dataset.world,Iv=()=>Yn()==="europe"?"voyages":"europe",Lv=(s,t)=>{try{if(t===void 0)return sessionStorage.getItem(s);sessionStorage.setItem(s,t)}catch{return null}};Ot("[data-year]").forEach(s=>s.textContent=new Date().getFullYear());var Di;he||(Di=new v_({lerp:.11}),Di.on("scroll",jt.update),$t.ticker.add(s=>Di.raf(s*1e3)),$t.ticker.lagSmoothing(0));var dn,xc,Ts=Rt("[data-stage]");try{Ts&&(dn=new Td(Ts,{world:Yn(),...LAMOUR.hero,reduced:he}))}catch{Li.classList.add("no-gl")}var zm=()=>{let s=Iv()==="europe"?"Europe":"Voyages",t=Rt(".fold");t&&(t.setAttribute("aria-label",`Switch to ${s}`),So||(t.firstElementChild.textContent=s)),Ot(".swap button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.to===Yn()))};zm();function Fa(s){if(s===Yn()||dn?.flying)return;if(Nv(),!So){let e=()=>{Lv("lv-nav","fold"),location.href=Av.dataset.other};Li.classList.add("switching"),dn&&scrollY<innerHeight*.6?(Li.dataset.world=s,zm(),dn.switchTo(s,e)):Gm(Av.dataset.other);return}let t=()=>{Li.classList.add("switching");let e=Ot(".hero-copy, .spots",Ts);$t.to(e,{autoAlpha:0,x:s==="europe"?-40:40,duration:he?0:.4,ease:"power2.in"}),dn?.switchTo(s),$t.delayedCall(he?0:.75,()=>{Li.dataset.world=s,zm();try{history.replaceState(null,"",s==="europe"?"#europe":location.pathname+location.search)}catch{}Vm(),Fv(),jt.refresh(),$t.fromTo(e,{autoAlpha:0,x:s==="europe"?60:-60},{autoAlpha:1,x:0,duration:he?0:.9,delay:he?0:.35,stagger:.06,ease:"power3.out",clearProps:"transform"})}),$t.delayedCall(2.1,()=>Li.classList.remove("switching"))};scrollY>innerHeight*.4?Di?Di.scrollTo(0,{duration:.9,onComplete:t}):(scrollTo(0,0),t()):t()}Ot(".swap button").forEach(s=>s.addEventListener("click",()=>Fa(s.dataset.to)));var Ad=Rt(".fold");Ad&&(Ad.addEventListener("click",()=>Fa(Iv())),Hm&&(Ad.addEventListener("pointerenter",()=>dn?.peek(!0)),Ad.addEventListener("pointerleave",()=>dn?.peek(!1))));So&&addEventListener("hashchange",()=>{let s=/europe/.test(location.hash)?"europe":"voyages";(location.hash==="#europe"||!location.hash)&&Fa(s)});if(Ts){let s=null,t;Ts.addEventListener("pointerdown",e=>{e.target.closest("a,button")||(s=e.clientX,t=e.clientY)}),addEventListener("pointerup",e=>{if(s===null)return;let i=e.clientX-s,n=e.clientY-t;if(s=null,Math.abs(i)<90||Math.abs(n)>Math.abs(i)){Math.abs(i)<6&&Math.abs(n)<6&&dn?.spin();return}i<0&&Yn()==="voyages"&&Fa("europe"),i>0&&Yn()==="europe"&&Fa("voyages")}),addEventListener("pointercancel",()=>s=null)}var Rv;function Dv(s){dn?.slide(s),Ot(`.spots.only-${Yn()} [data-spot]`).forEach((t,e)=>t.classList.toggle("on",e===s))}function Vm(s){clearInterval(Rv),!(!So||he||s)&&(Rv=setInterval(()=>{document.hidden||scrollY>innerHeight*.7||dn?.flying||!dn||Dv((dn.idx[Yn()]+1)%5)},6500))}Ot("[data-spot]").forEach(s=>s.addEventListener("click",()=>{Dv(+s.dataset.spot),Vm(!0)}));Vm();dn&&!he&&jt.create({trigger:Ts,start:"top top",end:"bottom top",scrub:!0,onUpdate:s=>dn.u.scroll.value=s.progress});Ts&&!he&&$t.to(Rt(".hero-in",Ts),{yPercent:18,ease:"none",scrollTrigger:{trigger:Ts,start:"top top",end:"bottom top",scrub:!0}});var Rd=Rt(".top"),Um=0;addEventListener("scroll",()=>{let s=scrollY;Rd.classList.toggle("solid",s>(Ts?.offsetHeight||0)-90),Rd.classList.toggle("away",s>Um&&s>500&&!Li.classList.contains("menu")),Math.abs(s-Um)>2&&!Li.classList.contains("menu")&&Ot(".mega-btn[aria-expanded=true]").forEach(t=>t.setAttribute("aria-expanded","false")),Um=s},{passive:!0});Rd.addEventListener("focusin",()=>Rd.classList.remove("away"));function Nv(){Ot(".mega-btn").forEach(s=>s.setAttribute("aria-expanded","false")),Li.classList.remove("menu"),Rt(".burger").setAttribute("aria-expanded","false"),Di?.start()}Ot(".mega-btn").forEach(s=>{s.addEventListener("click",()=>{let t=s.getAttribute("aria-expanded")!=="true";s.setAttribute("aria-expanded",t)})});document.addEventListener("click",s=>{!s.target.closest(".has-mega")&&!Li.classList.contains("menu")&&Ot(".mega-btn").forEach(t=>t.setAttribute("aria-expanded","false"))});addEventListener("keydown",s=>{s.key==="Escape"&&Nv()});Rt(".burger").addEventListener("click",s=>{let t=Li.classList.toggle("menu");s.currentTarget.setAttribute("aria-expanded",t),t?Di?.stop():Di?.start()});function Gm(s){Lv("lv-nav","cover"),Li.classList.add("leaving"),setTimeout(()=>location.href=s,he?0:520)}Li.classList.contains("covered")&&requestAnimationFrame(()=>setTimeout(()=>Li.classList.replace("covered","uncover"),60));addEventListener("pageshow",s=>{s.persisted&&(Li.classList.remove("leaving","covered","switching","menu"),So||location.reload())});document.addEventListener("click",s=>{let t=s.target.closest("a[href]");if(!t||s.defaultPrevented||s.metaKey||s.ctrlKey||s.shiftKey||s.button||t.target||/^(mailto|tel):/.test(t.getAttribute("href")))return;let e=new URL(t.href,location.href);if(e.pathname===location.pathname&&e.search===location.search){if(e.hash==="#europe"||So&&!e.hash){s.preventDefault();let i=e.hash?"europe":"voyages";i===Yn()?Di?.scrollTo(0)??scrollTo(0,0):Fa(i)}else e.hash&&Rt(e.hash)&&(s.preventDefault(),Di?Di.scrollTo(e.hash):Rt(e.hash).scrollIntoView());return}s.preventDefault(),Gm(t.href)});function bA(s,t,e,i){let n=t.map(f=>{let d=Rt("strong",f);return{city:d.textContent,land:d.nextSibling?.textContent.trim()||d.textContent,href:f.getAttribute("href")}});Rt(".ring-head",s).append(e);let r=document.createElement("div");r.className="ring-foot",r.innerHTML='<div class="ring-name" aria-hidden="true"></div><a class="btn"></a><div class="wrap"><div class="ring-tabs" role="group" aria-label="Choose a city"></div></div>',s.append(r);let o=Rt(".ring-name",r),a=Rt(".btn",r),l=Rt(".ring-tabs",r),h=n.map((f,d)=>{let c=document.createElement("button");return c.type="button",c.textContent=f.city,c.addEventListener("click",()=>i(d)),l.append(c),c}),u=0;return{wait:f=>h[u].style.setProperty("--i",f.toFixed(3)),show(f){u=f,h.forEach((c,p)=>{c.style.removeProperty("--i"),p===f?c.setAttribute("aria-current","true"):c.removeAttribute("aria-current")}),l.scrollTo({left:h[f].offsetLeft-(l.clientWidth-h[f].offsetWidth)/2,behavior:he?"auto":"smooth"}),a.textContent=`Explore ${n[f].land}`,a.href=n[f].href;let d=document.createElement("b");[...n[f].city].forEach((c,p)=>{let x=document.createElement("span");x.textContent=c,x.style.setProperty("--k",p),d.append(x)}),[...o.children].forEach((c,p,x)=>{if(p<x.length-1)return c.remove();c.className="out",setTimeout(()=>c.remove(),he?0:480)}),o.append(d)}}}function wA(s){let t=Rt(".ring-in",s),e=Ot(".ring-card",s),i=e.length,n=s.closest(".ring-sec"),r=Rt(".ring-nav",s.parentElement),o=25*Math.PI/180,a=Math.min(3.5,i/2-.15),l=0,h=0,u=!1,f=0,d=0,c=0,p=!1,x=1,m=1,g=-1,v=0,w=document.createElement("div");w.className="ring-amb",w.setAttribute("aria-hidden","true"),n.prepend(w),e.forEach(D=>{let k=document.createElement("i");k.className="go",k.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',D.append(k)}),Rt(".hint",r)?.remove();let y=document.createElement("div");y.className="ring-count",y.innerHTML=`<b>1</b><span><i></i></span><em>${i}</em>`,y.setAttribute("aria-hidden","true"),r.insertBefore(y,r.lastElementChild);let b=n.classList.contains("ring-x")&&bA(n,e,r,D=>N(Math.round(_(D-Math.round(c))))),S=b?n:s,_=D=>((D+i/2)%i+i)%i-i/2,M=()=>(Math.round(l)%i+i)%i,R=()=>{x=e[0].offsetWidth,m=x*(innerWidth<760?1.02:1.06)/o,A()},A=()=>{e.forEach((k,z)=>{let U=_(z-l),G=U*o,Y=Math.abs(U),P=Math.max(0,1-Y),st=P*P*(3-2*P);k.style.transform=`translate3d(${(Math.sin(G)*m).toFixed(1)}px,0,${((Math.cos(G)-1)*m+st*70).toFixed(1)}px) rotateY(${(G*57.3*.92).toFixed(2)}deg)`;let ht=Math.max(0,Math.min(1,(a-Y)/.7));k.style.opacity=ht.toFixed(3),k.style.visibility=ht<.01?"hidden":"",k.style.setProperty("--f",st.toFixed(3)),k.style.setProperty("--dim",Math.min(.7,Y*.27).toFixed(3)),k.style.setProperty("--px",(U*-5).toFixed(2)+"%"),k.style.setProperty("--sh",(58-U*150).toFixed(1)+"%")});let D=M();if(D!==g){g=D,b&&b.show(D),e.forEach((U,G)=>{U.classList.toggle("front",G===D),U.tabIndex=G===D?0:-1}),Rt("b",y).textContent=D+1,Rt("span i",y).style.transform=`translateX(${D*100}%)`,Rt("span i",y).style.width=100/i+"%";let k=Rt("img",e[D]).getAttribute("src").replace(/w=\d+&h=\d+&fit=crop/,"w=120"),z=new Image;z.alt="",z.onload=()=>{w.append(z),requestAnimationFrame(()=>requestAnimationFrame(()=>z.classList.add("on"))),setTimeout(()=>{for(;w.children.length>1&&w.firstChild!==z;)w.firstChild.remove()},1500)},z.src=k}},N=D=>{c=Math.round(c)+D,h=0,v=0},O=(D,k)=>{if(!p)return;let z=Math.min(k,50)/1e3;if(!u){let U=c-l;l+=Math.abs(U)<4e-4?U:U*(he?1:1-Math.exp(-4.6*z)),v+=z,!he&&v>4.5&&!S.matches(":hover")&&!S.contains(document.activeElement)&&N(1),b&&b.wait(Math.min(1,v/4.5))}A()};$t.ticker.add(O),new IntersectionObserver(([D])=>{p=D.isIntersecting,v=0},{rootMargin:"80px"}).observe(s),new ResizeObserver(R).observe(s),s.addEventListener("pointerdown",D=>{u=!0,f=D.clientX,d=0,h=0}),addEventListener("pointermove",D=>{if(!u)return;let k=D.clientX-f;f=D.clientX,d+=Math.abs(k),h=h*.6-k/x*.4,l-=k/(x*1.05),d>6&&s.classList.add("drag")});let L=()=>{u&&(u=!1,v=0,c=d>6?Math.round(l+Math.max(-2,Math.min(2,h*9))):Math.round(c),setTimeout(()=>s.classList.remove("drag"),0))};addEventListener("pointerup",L),addEventListener("pointercancel",L),s.addEventListener("click",D=>{let k=D.target.closest(".ring-card");d>8?(D.preventDefault(),D.stopPropagation()):k&&!k.classList.contains("front")&&(D.preventDefault(),D.stopPropagation(),N(Math.round(_(e.indexOf(k)-Math.round(l)))))},!0),s.addEventListener("keydown",D=>{D.key==="ArrowLeft"&&N(-1),D.key==="ArrowRight"&&N(1),D.key==="Enter"&&D.target===s&&e[g].click()}),Ot("[data-ring-go]",r).forEach(D=>D.addEventListener("click",()=>N(+D.dataset.ringGo)))}Ot("[data-ring]").forEach(wA);Ot("[data-film]").forEach(s=>{let t=!1,e,i,n=0,r=0;s.addEventListener("pointerdown",o=>{o.pointerType==="mouse"&&(t=!0,e=o.clientX,i=s.scrollLeft,n=0,r=0)}),addEventListener("pointermove",o=>{if(!t)return;let a=i-(o.clientX-e);r=a-s.scrollLeft,s.scrollLeft=a,n=Math.max(n,Math.abs(o.clientX-e)),n>5&&s.classList.add("drag")}),addEventListener("pointerup",()=>{if(t&&(t=!1,s.classList.remove("drag"),!he)){let o={v:r*14},a=s.scrollLeft;$t.to(s,{scrollLeft:a+o.v,duration:.9,ease:"power3.out"})}}),s.addEventListener("click",o=>{n>8&&(o.preventDefault(),o.stopPropagation()),n=0},!0),s.addEventListener("keydown",o=>{o.key==="ArrowRight"&&s.scrollBy({left:340,behavior:"smooth"}),o.key==="ArrowLeft"&&s.scrollBy({left:-340,behavior:"smooth"})})});Ot("[data-film]").forEach(s=>{let t=Rt(".head-row > div",s.parentElement);if(!t)return;let e=document.createElement("div");e.className="film-nav",e.innerHTML=["Previous tours|M15 5l-7 7 7 7","Next tours|M9 5l7 7-7 7"].map(h=>{let[u,f]=h.split("|");return`<button type="button" class="round" aria-label="${u}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${f}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`}).join(""),t.append(e),s.classList.add("has-nav");let[i,n]=Ot("button",e),r=()=>s.scrollWidth-s.clientWidth,o=null,a=()=>{let h=o??s.scrollLeft;i.disabled=h<4,n.disabled=h>r()-4},l=h=>{let u=s.children[1].offsetLeft-s.children[0].offsetLeft,f=Math.max(1,Math.floor(s.clientWidth/u)-1),d=o??s.scrollLeft;o=Math.max(0,Math.min(r(),(Math.round(d/u)+h*f)*u)),$t.killTweensOf(s),$t.to(s,{scrollLeft:o,duration:he?0:.9,ease:"power3.inOut",onComplete:()=>{o=null,a()}}),a()};i.addEventListener("click",()=>l(-1)),n.addEventListener("click",()=>l(1)),s.addEventListener("pointerdown",()=>{$t.killTweensOf(s),o=null}),s.addEventListener("wheel",()=>{$t.killTweensOf(s),o=null},{passive:!0}),s.addEventListener("scroll",a,{passive:!0}),new ResizeObserver(a).observe(s)});Hm&&!he&&Ot("[data-tilt]").forEach(s=>{let t=$t.quickTo(s,"rotationY",{duration:.5}),e=$t.quickTo(s,"rotationX",{duration:.5});$t.set(s,{transformPerspective:900}),s.addEventListener("pointermove",i=>{let n=s.getBoundingClientRect();t(((i.clientX-n.left)/n.width-.5)*14),e((.5-(i.clientY-n.top)/n.height)*10)}),s.addEventListener("pointerleave",()=>{t(0),e(0)})});function TA(s){let t=Rt(".serv-pics",s),e=Ot(".serv-pic",s),i=Ot(".serv-list li",s),n=14,r=0,o=0,a=!1,l=[],h=m=>{let g=Rt("img",e[m]);return g.currentSrc||g.src},u=(m,g)=>{let v=document.createElement("div");return v.className=m,g?.append(v),v},f=(m,g)=>{let v=u("pg",m),w=new Image;return w.src=h(g),w.alt="",v.append(w),v},d=m=>e.forEach((g,v)=>g.classList.toggle("on",v===m));function c(m,g,v){a=!0;let w=g>m,y=w?m:g,b=w?g:m,S=t.clientWidth,_=S/2,M=_/n,R=u("stage-fold",t),A=f(u("half full",R),b),N=u("half left",R);f(N,y);let O=u("sh r",R),L=u("sh l",R),D=u("leaf",R);D.style.left=_+"px",l=[];let k=D;for(let st=0;st<n;st++){let ht=u("strip",k);ht.style.cssText=`left:${st?M:0}px;width:${M}px`;let Mt=(Z,dt,ft)=>{let gt=u("face "+Z,ht),ct=f(gt,dt);gt.style.width=M+.8+"px",ct.style.width=S+"px",ct.style.left=-ft+"px";let At=u("lit",ct);return At.style.cssText=`inset:0 auto 0 ${ft}px;width:${M+.8}px`,At};l.push({s:ht,f:Mt("front",y,_+st*M),b:Mt("back",b,_-(st+1)*M-.4)}),k=ht}let z=[],U=[],G={t:w?0:1},Y=()=>{let st=G.t,ht=Math.sin(st*Math.PI),Mt=ht*8.5,Z=-180*st-ht*20,dt=Z;l.forEach((gt,ct)=>{let At=ct?Mt*.64*(1-ct/n*.55):0;ct&&(dt+=At),gt.s.style.transform=`rotateY(${ct?At:Z}deg)`;let ne=Math.cos(dt*Math.PI/180),bt=Math.sin(-dt*Math.PI/180);z[ct]=Math.max(0,1-ne)*.5,U[ct]=Math.max(0,bt)*.34+Math.max(0,ne)*.4});let ft=(gt,ct)=>[(gt[Math.max(0,ct-1)]+gt[ct])/2,(gt[ct]+gt[Math.min(n-1,ct+1)])/2].map(At=>`rgba(8,12,18,${At.toFixed(3)})`);l.forEach((gt,ct)=>{let[At,ne]=ft(z,ct),[bt,Gt]=ft(U,ct);gt.f.style.background=`linear-gradient(90deg,${At},${ne})`,gt.b.style.background=`linear-gradient(90deg,${Gt},${bt})`}),O.style.opacity=(1-st)*Math.min(1,st*5)*.9,L.style.opacity=Math.max(0,st-.35)/.65*Math.min(1,(1-st)*6)*.9,L.style.setProperty("--w",(100*Math.min(1,Math.max(0,(st-.3)/.6))).toFixed(1)+"%")};Y();let P=()=>{d(-1),$t.to(G,{t:w?1:0,duration:v?.75:1.35,ease:"power2.inOut",onUpdate:Y,onComplete:()=>{r=g,d(g),R.remove(),a=!1,o!==r&&c(r,o,!0)}})};Promise.race([Promise.all(Ot("img",R).map(st=>st.decode().catch(()=>0))),new Promise(st=>setTimeout(st,900))]).then(P)}let p=m=>{m!==o&&(o=m,i.forEach((g,v)=>g.classList.toggle("on",v===m)),he?(r=m,d(m)):a||c(r,o))},x=()=>{if(!s.offsetParent)return;let m=innerWidth<760?innerHeight*.72:innerHeight*.5,g=0,v=1e9;i.forEach((w,y)=>{let b=w.getBoundingClientRect(),S=Math.abs(b.top+b.height/2-m);S<v&&(v=S,g=y)}),p(g)};new IntersectionObserver(([m])=>{m.isIntersecting?(e.forEach(g=>Rt("img",g).loading="eager"),addEventListener("scroll",x,{passive:!0})):removeEventListener("scroll",x)},{rootMargin:"200px"}).observe(s)}Ot("[data-serv]").forEach(TA);Ot("[data-sv]").forEach(s=>{let t=Rt(".sv-in",s),e=Ot(".serv-row",s),i=e.map(R=>Rt("figure",R)),n=i.map(R=>Rt("img",R)),r=e.length,o=r-1+.42,a=.12,l=Yn()==="europe",h=$t.utils.clamp(0,1),u=R=>R*R*(3-2*R),f={t:0,e:0},d=!1,c=-2,p=[],x,m=[],g=R=>l?`inset(${(100-R*100).toFixed(2)}% ${((1-R)*34).toFixed(2)}% 0% ${((1-R)*34).toFixed(2)}% round ${((1-R)*50).toFixed(2)}vw ${((1-R)*50).toFixed(2)}vw 0 0)`:(A=>`polygon(${A}% 0%, 100% 0%, 100% 100%, ${A+26}% 100%)`)(+(100-R*126).toFixed(2)),v=R=>{R!==c&&(c=R,e.forEach((A,N)=>A.classList.toggle("on",N===R)),Ot("button",x).forEach((A,N)=>{A.classList.toggle("past",N<R),N===Math.max(0,R)?A.setAttribute("aria-current","true"):A.removeAttribute("aria-current")}))},w=()=>{if(!d)return;let R=f.t,A=L=>L<=0?1:L>=r?0:u(h((R-L+.58)/.58)),N=0;i.forEach((L,D)=>{let k=A(D),z=A(D+1),U=Math.abs(D-R)<1.6;if(k>.5&&(N=D),U!==m[D]&&(m[D]=U,L.style.visibility=U?"visible":"hidden"),!U)return;L.style.clipPath=k<1?g(Math.max(k,.002)):"none",L.style.setProperty("--dim",(z*.55).toFixed(3));let G=1.22-.1*h((R-D+1)/2),Y=(l?-1:1)*z*-4;n[D].style.transform=l?`translateY(${Y.toFixed(2)}%) scale(${G.toFixed(4)})`:`translateX(${Y.toFixed(2)}%) scale(${G.toFixed(4)})`});let O=1-u(f.e);t.style.clipPath=O<.001?"none":l?`inset(${(O*12).toFixed(2)}% ${(O*30).toFixed(2)}% ${(O*12).toFixed(2)}% round ${(O*50).toFixed(2)}vw ${(O*50).toFixed(2)}vw 0 0)`:`inset(${(O*16).toFixed(2)}% ${(O*24).toFixed(2)}%)`,x.style.setProperty("--p",h(R/(r-1)).toFixed(4)),x.classList.toggle("in",f.e>=.8),v(f.e<.8?-1:N)},y=R=>{let A=s.getBoundingClientRect().top+scrollY+(R?(R+a)/o:0)*(s.offsetHeight-t.offsetHeight)+(R?0:2);Di?Di.scrollTo(A,{duration:1.3}):scrollTo(0,A)},b=()=>{d=!0,c=-2,m=[],n.forEach(R=>R.decoding="sync"),s.classList.add("live"),x||(e.forEach(R=>{let A=Rt("h2",R);A.innerHTML=A.textContent.split(" ").map((N,O)=>`<span class="w"><span style="--k:${O}">${N.replace("&","&amp;")}</span></span>`).join(" ")}),x=document.createElement("nav"),x.className="sv-rail",x.setAttribute("aria-label","Services"),e.forEach((R,A)=>{let N=document.createElement("button");N.type="button",N.innerHTML=`<span>${Rt("h2",R).textContent.replace("&","&amp;")}</span>`,N.addEventListener("click",()=>y(A)),x.append(N)}),t.append(x)),p=[$t.fromTo(f,{e:0},{e:1,ease:"none",onUpdate:w,scrollTrigger:{trigger:s,start:"top 80%",end:"top top",scrub:!0}}),$t.fromTo(f,{t:0},{t:o,ease:"none",onUpdate:w,immediateRender:!1,scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.45}})],w()},S=()=>{d=!1,p.forEach(R=>{R.scrollTrigger?.kill(),R.kill()}),s.classList.remove("live"),t.style.clipPath="",i.forEach((R,A)=>{R.removeAttribute("style"),n[A].style.transform=""})},_=()=>{let R=!he&&innerHeight>=520;R!==d&&(R?b():S(),jt.refresh())};_(),addEventListener("resize",_),Hm&&!he&&t.addEventListener("pointermove",R=>d&&$t.to(t,{"--mx":(.5-R.clientX/innerWidth)*22+"px","--my":(.5-R.clientY/innerHeight)*14+"px",duration:1.1,ease:"power3.out",overwrite:!0}),{passive:!0});let M=Rt(".ask-card");M&&!he&&($t.fromTo(M,{y:130,scale:.95},{y:0,scale:1,ease:"none",scrollTrigger:{trigger:M.parentElement,start:"top bottom",end:"top 35%",scrub:.6}}),$t.fromTo(Rt(".ask-side > img",M),{yPercent:-7,scale:1.16},{yPercent:7,scale:1.16,ease:"none",scrollTrigger:{trigger:M.parentElement,start:"top bottom",end:"bottom top",scrub:!0}}))});Ot("[data-deck-root]").forEach(s=>{let t=Ot(".card-review",s),e=o=>t.forEach((a,l)=>{a.inert=l>0,$t.to(a,{x:l*14,y:l*16,rotation:l?(l%2?2.2:-1.8)*l*.8:0,scale:1-l*.035,zIndex:20-l,autoAlpha:l>3?0:1,duration:o||he?0:.6,ease:"power3.out"})});e(1);let i=o=>{let a=t.shift();if(t.push(a),he)return e(1);$t.to(a,{x:o*innerWidth*.7,rotation:o*24,duration:.45,ease:"power2.in",onComplete:()=>{$t.set(a,{zIndex:0}),e()}})},n=()=>{let o=t.pop();t.unshift(o),e()};t.forEach(o=>xr.create(o,{type:"x",allowContextMenu:!0,dragClickables:!1,onDrag(){$t.set(o,{rotation:this.x*.05})},onDragEnd(){Math.abs(this.x)>90?i(Math.sign(this.x)):e()}}));let r=s.closest(".reviews");Rt("[data-deck=next]",r).addEventListener("click",()=>i(1)),Rt("[data-deck=prev]",r).addEventListener("click",n)});var EA=5;innerWidth>760&&Ot("[data-scatter] figure").forEach(s=>xr.create(s,{type:"x,y",bounds:s.closest(".photos"),edgeResistance:.7,onPress(){$t.set(s,{zIndex:++EA}),$t.to(s,{scale:1.04,duration:.25})},onRelease(){$t.to(s,{scale:1,duration:.3})}}));function Ov(s,t){let e=new Image,i=Ot("img",s);i.forEach(r=>{r.classList.contains("on")||(r.src="",r.remove())}),e.alt="",e.src=t,s.append(e);let n=setTimeout(()=>i.forEach(r=>r.classList.add("gone")),350);e.decode().catch(()=>0).then(()=>{clearTimeout(n),e.isConnected&&(e.offsetWidth,e.classList.add("on"),setTimeout(()=>i.forEach(r=>r.remove()),600))})}Ot("[data-atlas]").forEach(s=>{let t=Ot("a[data-c]",s),e=Object.fromEntries(Ot(".m-c",s).map(m=>[m.dataset.c,m])),i=Rt("svg",s),n=Rt(".m-now",s),r=Rt(".atlas-card",s),o="http://www.w3.org/2000/svg",a="",l,h=!1,u=0,f=(m,g)=>{let v=document.createElementNS(o,m);for(let w in g)v.setAttribute(w,g[w]);return v},d=m=>{if(m===a)return;a=m;let g=t.find(D=>D.dataset.c===m),v=e[m],[w,y,b,S]=v.dataset.b.split(",").map(Number),[_,M]=v.dataset.at.split(","),R=v.getAttribute("d"),A="mc"+u++;t.forEach(D=>D.classList.toggle("on",D===g));for(let D in e)e[D].classList.toggle("on",D===m);let N=f("g",{}),O=f("clipPath",{id:A});O.append(f("path",{d:R})),N.append(O,f("image",{href:g.dataset.pic,x:w,y,width:b-w,height:S-y,preserveAspectRatio:"xMidYMid slice","clip-path":`url(#${A})`}),f("path",{d:R,class:"m-line"}),f("circle",{cx:_,cy:M,r:5,class:"m-dot"}),f("circle",{cx:_,cy:M,r:5,class:"m-ping"})),n.append(N),[...n.children].slice(0,-1).forEach((D,k,z)=>{if(k<z.length-1)return D.remove();D.classList.add("out"),setTimeout(()=>D.remove(),500)}),Ov(Rt("figure",r),g.dataset.pic),r.href=g.href,Rt("strong",r).textContent=g.textContent,Rt("em",r).textContent=`Capital: ${g.dataset.cap}`;let L=Rt("span",r);L.classList.remove("in"),L.offsetWidth,L.classList.add("in"),r.hidden=!1},c=()=>{h=!0,clearInterval(l)};t.forEach(m=>{m.addEventListener("pointerenter",g=>{g.pointerType==="mouse"&&(c(),d(m.dataset.c))}),m.addEventListener("focus",()=>{c(),d(m.dataset.c)})});for(let m in e){let g=e[m];g.addEventListener("pointerenter",v=>{v.pointerType==="mouse"&&(c(),d(m))}),g.addEventListener("click",v=>{c(),a===m&&v.pointerType==="mouse"?r.click():d(m)})}Ot(".atlas-reg",s).forEach(m=>{let g=Rt(`svg g[data-reg=${m.dataset.reg}]`,s),v=Rt("h3 a",m);["pointerenter","focus"].forEach(w=>v.addEventListener(w,()=>g.classList.add("lit"))),["pointerleave","blur"].forEach(w=>v.addEventListener(w,()=>g.classList.remove("lit")))}),he||s.classList.add("wait");let p=["france","norway","italy","hungary","sweden","spain","germany","greece","united-kingdom","finland","romania","portugal"],x=0;new IntersectionObserver(([m])=>{clearInterval(l),m.isIntersecting&&(s.classList.remove("wait"),a||setTimeout(()=>a||d(p[0]),he?0:900),!h&&!he&&(l=setInterval(()=>document.hidden||d(p[++x%p.length]),3600)))},{threshold:.25}).observe(Rt(".atlas-map",s))});var ws=new WeakSet;function Fv(){let s=t=>!t.closest("[data-world-body]")||t.closest("[data-world-body]").dataset.worldBody===Yn();Ot("[data-words]").filter(s).forEach(t=>{if(ws.has(t)||(ws.add(t),he))return;let e=t.textContent.split(" ");t.setAttribute("aria-label",t.textContent),t.innerHTML=e.map(i=>`<span aria-hidden="true">${i} </span>`).join(""),t.setAttribute("role","text"),$t.fromTo(t.children,{opacity:.22},{opacity:1,stagger:.05,ease:"none",scrollTrigger:{trigger:t,start:"top 82%",end:"bottom 48%",scrub:.4}})}),he||Ot("[data-drift]").filter(s).forEach(t=>{ws.has(t)||(ws.add(t),$t.fromTo(Rt("img",t),{yPercent:-9,scale:1.18},{yPercent:9,scale:1.18,ease:"none",scrollTrigger:{trigger:t,start:"top bottom",end:"bottom top",scrub:!0}}))}),he||Ot("[data-rise]").filter(s).forEach(t=>{if(ws.has(t))return;ws.add(t);let e=+t.dataset.rise*(innerWidth<900?.35:1);$t.fromTo(t,{y:e},{y:-e,ease:"none",scrollTrigger:{trigger:t.parentNode,start:"top bottom",end:"bottom top",scrub:.5}})}),he||Ot(".rs-p").filter(s).forEach((t,e,i)=>{ws.has(t)||!i[e+1]||(ws.add(t),$t.fromTo(Rt(".rs-pic",t),{scale:1,filter:"brightness(1)"},{scale:1.12,filter:"brightness(.45)",ease:"none",scrollTrigger:{trigger:i[e+1],start:"top bottom",end:"top top",scrub:!0}}))}),Ot("[data-cine]").filter(s).forEach(t=>{if(ws.has(t))return;if(ws.add(t),he){t.classList.add("still");return}let e=Rt(".cine-img",t),i=Rt(".cine-txt",t);$t.timeline({scrollTrigger:{trigger:t,start:"top 30%",end:"bottom bottom",scrub:.5}}).fromTo(e,{clipPath:"inset(16% 27% 16% 27%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"power1.inOut",duration:1},0).fromTo(Rt("img",e),{scale:1.32},{scale:1.02,ease:"none",duration:1.4},0).fromTo(i,{autoAlpha:0,y:60},{autoAlpha:1,y:0,duration:.4},.8)})}Fv();var Oa=Rt("[data-day]");Oa&&Ot(".days-list li").forEach(s=>jt.create({trigger:s,start:"top 45%",end:"bottom 45%",onToggle:t=>{t.isActive&&(Ot(".days-list li").forEach(e=>e.classList.toggle("on",e===s)),Oa.textContent!==s.dataset.n&&(he?Oa.textContent=s.dataset.n:$t.timeline().to(Oa,{rotationX:90,duration:.16,ease:"power1.in"}).add(()=>Oa.textContent=s.dataset.n).fromTo(Oa,{rotationX:-90},{rotationX:0,duration:.26,ease:"power2.out"})))}}));Ot("details").forEach(s=>s.addEventListener("toggle",()=>jt.refresh()));addEventListener("load",()=>jt.refresh());Ot("[data-journey]").forEach(s=>{let t=Rt(".j-track",s),e=Rt(".j-view",s),i=Ot(".j-card",s),n=Rt(".j-line i",s),r=Rt(".j-ghost",s),[o,a]=Ot("[data-j]",s),l="",h,u=[],f=-1,d=g=>{g!==f&&(f=g,i.forEach((v,w)=>v.classList.toggle("now",w===g)),o.disabled=g<=0,a.disabled=g>=i.length-1)},c=()=>{let g=e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth),v=e.scrollLeft+e.clientWidth/2;n.style.transform=`scaleX(${Math.max(g,1/i.length)})`;let w=0,y=1e9;i.forEach((b,S)=>{let _=Math.abs(b.offsetLeft+b.offsetWidth/2-v);_<y&&(y=_,w=S)}),d(w)},p=()=>{let g=innerWidth>900&&innerHeight>520&&!he?"pin":"flat";if(g===l&&l==="flat"||(l=g,h?.scrollTrigger?.kill(),h?.kill(),h=null,$t.set([t,r],{clearProps:"transform"}),s.classList.toggle("pinned",g==="pin"),s.style.height="",f=-1,g==="flat"))return c();let v=t.scrollWidth-innerWidth;u=i.map(w=>Math.min(1,Math.max(0,(w.offsetLeft+w.offsetWidth/2-innerWidth/2)/v))),s.style.height=innerHeight+v*.85+"px",h=$t.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.6,onUpdate:w=>{let y=0;u.forEach((b,S)=>{Math.abs(b-w.progress)<Math.abs(u[y]-w.progress)&&(y=S)}),d(y)}}}).to(t,{x:-v,ease:"none",duration:1},0).fromTo(r,{xPercent:8},{xPercent:-42,ease:"none",duration:1},0).fromTo(n,{scaleX:1/i.length},{scaleX:1,ease:"none",duration:1},0).fromTo(Ot("figure img",t),{xPercent:-7},{xPercent:7,ease:"none",duration:1},0),d(0)};e.addEventListener("scroll",()=>l==="flat"&&c(),{passive:!0}),[o,a].forEach(g=>g.addEventListener("click",()=>{let v=Math.max(0,Math.min(i.length-1,f+ +g.dataset.j));if(l==="flat")return e.scrollTo({left:i[v].offsetLeft-(e.clientWidth-i[v].offsetWidth)/2,behavior:he?"auto":"smooth"});let w=s.offsetTop+u[v]*(s.offsetHeight-innerHeight);Di?Di.scrollTo(w,{duration:1.1}):scrollTo(0,w)}));let x=0,m=()=>{innerWidth!==x&&(x=innerWidth,p(),jt.refresh())};m(),addEventListener("resize",m)});!he&&innerWidth>760&&Ot("[data-float]").forEach(s=>$t.fromTo(s,{y:-s.dataset.float},{y:+s.dataset.float,ease:"none",scrollTrigger:{trigger:s.parentElement,start:"top bottom",end:"bottom top",scrub:.8}}));Ot(".months").forEach(s=>new IntersectionObserver(([t],e)=>{t.isIntersecting&&(s.classList.add("in"),e.disconnect())},{threshold:.4}).observe(s));he||Ot(".keep-row").forEach(s=>{let t=Ot("[data-tag]",s).map((n,r)=>({e:n,a:0,v:0,k:26+r*7%9})),e=!1,i=scrollY;t.forEach(n=>n.e.addEventListener("pointerenter",r=>{let o=n.e.getBoundingClientRect();n.v+=(r.clientX<o.left+o.width/2?-1:1)*34})),new IntersectionObserver(([n])=>e=n.isIntersecting).observe(s),$t.ticker.add((n,r)=>{if(!e){i=scrollY;return}let o=Math.min(r,40)/1e3,a=Math.max(-60,Math.min(60,scrollY-i));i=scrollY,t.forEach((l,h)=>{l.v+=a*(h%2?.34:-.28),l.v+=(-l.k*l.a-2.1*l.v)*o,l.a=Math.max(-9,Math.min(9,l.a+l.v*o)),l.e.style.transform=`rotate(${l.a.toFixed(2)}deg)`})})});function AA(s,t){let e=s.closest(".route"),i=Ot(".stops button",e),n=Rt(".stop-card",e),r=Rt("figure",n),o=Rt(".stop-txt",n),a=Ot(".stop-bars i",n),l=Rt(".stops",e),h=-1,u=!1,f=p=>{if(p===h)return;let x=h>=0;h=p;let m=i[p];i.forEach((v,w)=>{v.classList.toggle("past",w<p),w===p?v.setAttribute("aria-current","true"):v.removeAttribute("aria-current")}),l.style.setProperty("--p",p/(i.length-1)),x&&t.focus(p);let g=Rt("span",m).textContent;Ov(r,m.dataset.pic),a.forEach((v,w)=>v.className=w<p?"past":w===p?"now":""),n.href=m.dataset.href,n.setAttribute("aria-label",`${Rt("b",m).textContent}. Explore ${g}`),Rt("strong",n).textContent=Rt("b",m).textContent,Rt("em",n).textContent=g,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},d=()=>{u=!0,e.classList.remove("auto")},c=p=>{d(),f(p)};a.forEach(p=>p.addEventListener("animationend",()=>f((h+1)%i.length))),i.forEach((p,x)=>p.addEventListener("click",()=>c(x))),t.pick=c,s.addEventListener("pointerdown",d),f(0),new IntersectionObserver(([p])=>e.classList.toggle("auto",p.isIntersecting&&!u&&!he),{threshold:.35}).observe(e)}function Cv(s,t){let e=s.dataset.offices,i=e?Ot(".off",s.closest(".omap")):[],n=new Ed(s,{world:t,pins:LAMOUR.pins,reduced:he,offices:e&&JSON.parse(e),first:Math.max(0,i.findIndex(r=>r.open)),places:"places"in s.dataset,route:"route"in s.dataset});return"route"in s.dataset?(AA(s,n),n):(n.pick=r=>{i[r].open=!0},i.forEach((r,o)=>r.addEventListener("toggle",()=>{r.open&&n.act!==o&&n.focus(o)})),n)}Ot(".omap").forEach(s=>{let t=Ot(".off",s);t.forEach(e=>e.addEventListener("toggle",()=>{e.open&&t.forEach(i=>i!==e&&(i.open=!1))}))});var Bm=Ot("[data-globe]");if(Bm.length){let s=t=>{if(!(xc&&xc.el===t))try{xc?t.prepend(xc.r.domElement):xc=Cv(t,Yn())}catch{t.classList.add("off")}};if(!So)new IntersectionObserver(([t],e)=>{t.isIntersecting&&(s(t.target),e.disconnect())},{rootMargin:"400px"}).observe(Bm[0]);else{let t={},e=new IntersectionObserver(i=>i.forEach(n=>{if(!n.isIntersecting)return;let r=n.target.closest("[data-world-body]").dataset.worldBody;if(!t[r]){t[r]=1;try{Cv(n.target,r)}catch{n.target.classList.add("off")}}}),{rootMargin:"300px"});Bm.forEach(i=>e.observe(i))}}Ot("[data-packs]").forEach(s=>{let t=Rt("select",s),e=Rt(".pk-name b",s),i=Rt(".pk-lead i",s),n=Rt("figcaption",s),r=Ot(".pk-pics figure>div",s),o=["italy","france","switzerland","greece","norway","spain"],a=0,l=!1,h,u=t.value;s.classList.add("live");let f=(v,w,y)=>`https://images.pexels.com/photos/${v}/pexels-photo-${v}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${y}&fit=crop`,d=v=>{v.classList.remove("in","out"),v.offsetWidth,v.classList.add("in")},c=()=>{if(u===t.value)return;u=t.value;let v=t.selectedOptions[0];e.textContent=u,i.textContent=/^(United|Nether|Czech)/.test(u)?" the":"";let w=()=>{n.innerHTML="",v.dataset.see.split("|").forEach((y,b)=>{let S=document.createElement("span");S.textContent=y,S.style.setProperty("--k",b),n.append(S)}),d(n)};d(e),n.classList.add("out"),v.dataset.pic.split(",").forEach((y,b)=>{let S=r[b],_=new Image;Ot("img:not(.on)",S).forEach(R=>{R.src="",R.remove()}),_.alt="",_.src=b?f(y,460,620):f(y,1e3,1250),S.append(_);let M=[...S.children].slice(0,-1);_.decode().catch(()=>0).then(()=>{_.isConnected&&(b||w(),_.offsetWidth,_.classList.add("on"),setTimeout(()=>M.forEach(R=>R.remove()),1100))})})},p=v=>Rt(`[data-c=${o[v%o.length]}]`,t),x=()=>p(a+1).dataset.pic.split(",").forEach((v,w)=>{new Image().src=w?f(v,460,620):f(v,1e3,1250)}),m=()=>{l=!0,clearInterval(h)};t.addEventListener("change",()=>{m(),c()});let g=Rt("form",s);["pointerdown","focusin","pointerenter"].forEach(v=>g.addEventListener(v,m)),addEventListener("pageshow",c),he||new IntersectionObserver(([v])=>{clearInterval(h),v.isIntersecting&&!l&&(x(),h=setInterval(()=>{document.hidden||(p(++a).selected=!0,c(),x())},4200))},{threshold:.3}).observe(s)});Ot("[data-seen]").forEach(s=>new IntersectionObserver(([t],e)=>{t.isIntersecting&&(s.classList.add("in"),e.disconnect())},{threshold:.3}).observe(s));Ot("[data-story]").forEach(s=>{let t=Ot(".story-pics figure",s),e=Ot("article",s),i=0;s.classList.add("live"),e[0].classList.add("on"),new IntersectionObserver(([r],o)=>{r.isIntersecting&&(Ot("img",s).forEach(a=>a.loading="eager"),o.disconnect())},{rootMargin:"2200px"}).observe(s);let n=r=>{let o=Math.min(t.length-1,Math.floor(r*t.length));e.forEach((a,l)=>a.classList.toggle("on",l===Math.min(e.length-1,Math.floor(r*e.length)))),o!==i&&(t.forEach((a,l)=>{a.style.zIndex=l===o?3:l===i?2:1,a.classList.toggle("on",l===o||l===i)}),i=o,clearTimeout(s.t),s.t=setTimeout(()=>t.forEach((a,l)=>a.classList.toggle("on",l===i)),1150))};jt.create({trigger:s,start:"top 20%",end:"bottom 80%",onUpdate:r=>n(r.progress),onRefresh:r=>n(r.progress)})});Ot("[data-pick]").forEach(s=>{let t=Ot("li button",s),e=Rt("[role=status]",s),i=Rt("[data-query] [name=Message]"),n="";t.forEach(r=>r.addEventListener("click",()=>{r.setAttribute("aria-pressed",r.getAttribute("aria-pressed")!=="true");let o=t.filter(l=>l.getAttribute("aria-pressed")==="true").map(l=>l.textContent);e.textContent=o.length?`${o.length} chosen. ${o.length===1?"It is":"They are"} now in your query.`:"";let a=o.length?`I am interested in: ${o.join("; ")}.`:"";i&&(i.value=n&&i.value.includes(n)?i.value.replace(n,a):i.value.trim()?i.value.trim()+(a&&`
`+a):a,n=a)}))});var vc=new URLSearchParams(location.search).get("about");Ot("[data-query]").forEach(s=>{let t=Rt("form",s),e=Ot("[role=tab]",s),i=h=>{e.forEach((f,d)=>{f.setAttribute("aria-selected",d===h),f.tabIndex=d===h?0:-1}),t.dataset.kind=e[h].dataset.kind;let u=h===1;s.classList.toggle("group",u),t.elements.Persons.dataset.touched!=="1"&&(t.elements.Persons.value=u?20:2,t.elements.Rooms.value=u?10:1),t.setAttribute("aria-labelledby",e[h].id)};e.forEach((h,u)=>{h.addEventListener("click",()=>i(u)),h.addEventListener("keydown",f=>{/Arrow(Left|Right)/.test(f.key)&&(i(1-u),e[1-u].focus())})}),Ot("[data-step]",t).forEach(h=>{let u=Rt("input",h),[f,d]=Ot("button",h),c=()=>Math.max(1,parseInt(u.value,10)||1),p=x=>{u.value=Math.max(1,Math.min(999,x)),t.elements.Persons.dataset.touched="1",f.disabled=c()<=1};f.disabled=c()<=1,f.addEventListener("click",()=>p(c()-1)),d.addEventListener("click",()=>p(c()+1)),u.addEventListener("change",()=>p(c())),e.forEach(x=>x.addEventListener("click",()=>setTimeout(()=>f.disabled=c()<=1)))});let n=t.elements["Travel date"],r=new Date;n.min=new Date(r-r.getTimezoneOffset()*6e4).toISOString().slice(0,10),n.addEventListener("input",()=>n.classList.toggle("filled",!!n.value));let o=t.elements.Destination,a=t.dataset.subject||(vc&&!/^(Booking|Inquiry|Brochure)$/.test(vc)?vc:"");a&&(o.value=a),vc==="Brochure"&&(t.elements.Message.value="Please send me your updated brochure."),vc==="Booking"&&(t.elements.Message.value="I would like to make a booking.");let l=new URLSearchParams(location.search).getAll("with");l.length&&(t.elements.Message.value=`Please take care of: ${l.join(", ")}.`),t.addEventListener("submit",async h=>{h.preventDefault();let u=window.LAMOUR_CONFIG||{},f=[...new FormData(t)].filter(([,x])=>x),d=Rt(".form-note",t),c=t.dataset.world,p=u.email?.[c]||"ashutosh@lamourvoyages.com";if(u.endpoint){d.textContent="Sending your query.";try{if(!(await fetch(u.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({type:t.dataset.kind,side:c,...Object.fromEntries(f)})})).ok)throw 0;Gm(t.dataset.thanks)}catch{d.innerHTML=`Your query was not sent. Check your connection and try again, or write to <a href="mailto:${p}">${p}</a>.`}return}location.href=`mailto:${p}?subject=${encodeURIComponent(`${t.dataset.kind}${o.value?": "+o.value:""}`)}&body=${encodeURIComponent(f.map(([x,m])=>`${x}: ${m}`).join(`
`))}`,d.innerHTML=`Your email app should open with the query filled in. Press send there. If nothing opens, write to <a href="mailto:${p}">${p}</a>.`})});Ot("[data-top]").forEach(s=>s.addEventListener("click",()=>Di?Di.scrollTo(0,{duration:1.6}):scrollTo(0,0)));var Uv=Ot("[data-tz]"),Pv=()=>Uv.forEach(s=>{s.textContent=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:s.dataset.tz}).format(new Date)+" local"});Uv.length&&(Pv(),setInterval(Pv,2e4));if(!he){let s=Rt(".foot-scene");s&&$t.fromTo(s,{yPercent:-14},{yPercent:0,ease:"none",scrollTrigger:{trigger:".foot",start:"top bottom",end:"top top",scrub:!0}})}Ot("[data-print]").forEach(s=>s.addEventListener("click",()=>{Ot("img[loading=lazy]").forEach(t=>t.loading="eager"),print()}));var km=Rt(".cookie");try{localStorage.getItem("lv-cookie")||(km.hidden=!1,Rt("button",km).addEventListener("click",()=>{localStorage.setItem("lv-cookie","1"),km.hidden=!0}))}catch{}});RA();})();
