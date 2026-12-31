(()=>{var Lp=Object.create;var hc=Object.defineProperty;var kp=Object.getOwnPropertyDescriptor;var Dp=Object.getOwnPropertyNames;var Up=Object.getPrototypeOf,Np=Object.prototype.hasOwnProperty;var Op=i=>{throw TypeError(i)};var Fp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},ua=(i,t)=>{for(var e in t)hc(i,e,{get:t[e],enumerable:!0})},Bp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Dp(t))!Np.call(i,s)&&s!==e&&hc(i,s,{get:()=>t[s],enumerable:!(n=kp(t,s))||n.enumerable});return i};var Mu=(i,t,e)=>(e=i!=null?Lp(Up(i)):{},Bp(t||!i||!i.__esModule?hc(e,"default",{value:i,enumerable:!0}):e,i));var ur=(i,t,e)=>t.has(i)?Op("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);var Zh=Fp((kb,Yh)=>{"use strict";var et={};et.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};et.localCName=et.generateIdentifier();et.splitLines=function(i){return i.trim().split(`
`).map(t=>t.trim())};et.splitSections=function(i){return i.split(`
m=`).map((e,n)=>(n>0?"m="+e:e).trim()+`\r
`)};et.getDescription=function(i){let t=et.splitSections(i);return t&&t[0]};et.getMediaSections=function(i){let t=et.splitSections(i);return t.shift(),t};et.matchPrefix=function(i,t){return et.splitLines(i).filter(e=>e.indexOf(t)===0)};et.parseCandidate=function(i){let t;i.indexOf("a=candidate:")===0?t=i.substring(12).split(" "):t=i.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let n=8;n<t.length;n+=2)switch(t[n]){case"raddr":e.relatedAddress=t[n+1];break;case"rport":e.relatedPort=parseInt(t[n+1],10);break;case"tcptype":e.tcpType=t[n+1];break;case"ufrag":e.ufrag=t[n+1],e.usernameFragment=t[n+1];break;default:e[t[n]]===void 0&&(e[t[n]]=t[n+1]);break}return e};et.writeCandidate=function(i){let t=[];t.push(i.foundation);let e=i.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(i.protocol.toUpperCase()),t.push(i.priority),t.push(i.address||i.ip),t.push(i.port);let n=i.type;return t.push("typ"),t.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(t.push("raddr"),t.push(i.relatedAddress),t.push("rport"),t.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(t.push("ufrag"),t.push(i.usernameFragment||i.ufrag)),"candidate:"+t.join(" ")};et.parseIceOptions=function(i){return i.substring(14).split(" ")};et.parseRtpMap=function(i){let t=i.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};et.writeRtpMap=function(i){let t=i.payloadType;i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType);let e=i.channels||i.numChannels||1;return"a=rtpmap:"+t+" "+i.name+"/"+i.clockRate+(e!==1?"/"+e:"")+`\r
`};et.parseExtmap=function(i){let t=i.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};et.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};et.parseFmtp=function(i){let t={},e=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<e.length;n++){let[s,...r]=e[n].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};et.writeFmtp=function(i){let t="",e=i.payloadType;if(i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),t+="a=fmtp:"+e+" "+n.join(";")+`\r
`}return t};et.parseRtcpFb=function(i){let t=i.substring(i.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};et.writeRtcpFb=function(i){let t="",e=i.payloadType;return i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{t+="a=rtcp-fb:"+e+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),t};et.parseSsrcMedia=function(i){let t=i.indexOf(" "),e={ssrc:parseInt(i.substring(7,t),10)},n=i.indexOf(":",t);return n>-1?(e.attribute=i.substring(t+1,n),e.value=i.substring(n+1)):e.attribute=i.substring(t+1),e};et.parseSsrcGroup=function(i){let t=i.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};et.getMid=function(i){let t=et.matchPrefix(i,"a=mid:")[0];if(t)return t.substring(6)};et.parseFingerprint=function(i){let t=i.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};et.getDtlsParameters=function(i,t){return{role:"auto",fingerprints:et.matchPrefix(i+t,"a=fingerprint:").map(et.parseFingerprint)}};et.writeDtlsParameters=function(i,t){let e="a=setup:"+t+`\r
`;return i.fingerprints.forEach(n=>{e+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),e};et.parseCryptoLine=function(i){let t=i.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};et.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?et.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};et.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let t=i.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};et.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};et.getCryptoParameters=function(i,t){return et.matchPrefix(i+t,"a=crypto:").map(et.parseCryptoLine)};et.getIceParameters=function(i,t){let e=et.matchPrefix(i+t,"a=ice-ufrag:")[0],n=et.matchPrefix(i+t,"a=ice-pwd:")[0];return e&&n?{usernameFragment:e.substring(12),password:n.substring(10)}:null};et.writeIceParameters=function(i){let t="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(t+=`a=ice-lite\r
`),t};et.parseRtpParameters=function(i){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=et.splitLines(i)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let a=n[r],o=et.matchPrefix(i,"a=rtpmap:"+a+" ")[0];if(o){let c=et.parseRtpMap(o),l=et.matchPrefix(i,"a=fmtp:"+a+" ");switch(c.parameters=l.length?et.parseFmtp(l[0]):{},c.rtcpFeedback=et.matchPrefix(i,"a=rtcp-fb:"+a+" ").map(et.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}et.matchPrefix(i,"a=extmap:").forEach(r=>{t.headerExtensions.push(et.parseExtmap(r))});let s=et.matchPrefix(i,"a=rtcp-fb:* ").map(et.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};et.writeRtpDescription=function(i,t){let e="";e+="m="+i+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=et.writeRtpMap(s),e+=et.writeFmtp(s),e+=et.writeRtcpFb(s)});let n=0;return t.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(e+="a=maxptime:"+n+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=et.writeExtmap(s)}),e};et.parseRtpEncodingParameters=function(i){let t=[],e=et.parseRtpParameters(i),n=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=et.matchPrefix(i,"a=ssrc:").map(h=>et.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=et.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),t.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&a&&t.push({ssrc:a});let l=et.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};et.parseRtcpParameters=function(i){let t={},e=et.matchPrefix(i,"a=ssrc:").map(r=>et.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let n=et.matchPrefix(i,"a=rtcp-rsize");t.reducedSize=n.length>0,t.compound=n.length===0;let s=et.matchPrefix(i,"a=rtcp-mux");return t.mux=s.length>0,t};et.writeRtcpParameters=function(i){let t="";return i.reducedSize&&(t+=`a=rtcp-rsize\r
`),i.mux&&(t+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(t+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),t};et.parseMsid=function(i){let t,e=et.matchPrefix(i,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let n=et.matchPrefix(i,"a=ssrc:").map(s=>et.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return t=n[0].value.split(" "),{stream:t[0],track:t[1]}};et.parseSctpDescription=function(i){let t=et.parseMLine(i),e=et.matchPrefix(i,"a=max-message-size:"),n;e.length>0&&(n=parseInt(e[0].substring(19),10)),isNaN(n)&&(n=65536);let s=et.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:n};let r=et.matchPrefix(i,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:n}}};et.writeSctpDescription=function(i,t){let e=[];return i.protocol!=="DTLS/SCTP"?e=["m="+i.kind+" 9 "+i.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+i.kind+" 9 "+i.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};et.generateSessionId=function(){return Math.random().toString().substr(2,22)};et.writeSessionBoilerplate=function(i,t,e){let n,s=t!==void 0?t:2;return i?n=i:n=et.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};et.getDirection=function(i,t){let e=et.splitLines(i);for(let n=0;n<e.length;n++)switch(e[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[n].substring(2);default:}return t?et.getDirection(t):"sendrecv"};et.getKind=function(i){return et.splitLines(i)[0].split(" ")[0].substring(2)};et.isRejected=function(i){return i.split(" ",2)[1]==="0"};et.parseMLine=function(i){let e=et.splitLines(i)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};et.parseOLine=function(i){let e=et.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};et.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let t=et.splitLines(i);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof Yh=="object"&&(Yh.exports=et)});var zp=0,Su=1,Hp=2;var Qd=1,Pl=2,ni=3,Pi=0,ke=1,Re=2;var zn=0,Ai=1,Hn=2,Eu=3,Tu=4,Gp=5,ji=100,Vp=101,Wp=102,wu=103,Au=104,Xp=200,$p=201,qp=202,Yp=203,$c=204,qc=205,Zp=206,Jp=207,jp=208,Kp=209,Qp=210,tm=211,em=212,nm=213,im=214,sm=0,rm=1,am=2,Ga=3,om=4,cm=5,lm=6,hm=7,Il=0,um=1,dm=2,Ri=0,kr=1,Ll=2,kl=3,Zs=4,fm=5,Dl=6;var tf=300,Hs=301,Gs=302,Yc=303,Zc=304,go=306,ai=1e3,Pn=1001,Jc=1002,cn=1003,Ru=1004;var uc=1005;var Sn=1006,pm=1007;var wr=1008;var Ci=1009,mm=1010,gm=1011,Ul=1012,ef=1013,Ti=1014,wi=1015,un=1016,nf=1017,sf=1018,ts=1020,xm=1021,In=1023,_m=1024,ym=1025,es=1026,Vs=1027,vm=1028,rf=1029,bm=1030,af=1031,of=1033,dc=33776,fc=33777,pc=33778,mc=33779,Cu=35840,Pu=35841,Iu=35842,Lu=35843,cf=36196,ku=37492,Du=37496,Uu=37808,Nu=37809,Ou=37810,Fu=37811,Bu=37812,zu=37813,Hu=37814,Gu=37815,Vu=37816,Wu=37817,Xu=37818,$u=37819,qu=37820,Yu=37821,gc=36492,Zu=36494,Ju=36495,Mm=36283,ju=36284,Ku=36285,Qu=36286;var Va=2300,Wa=2301,xc=2302,td=2400,ed=2401,nd=2402;var lf=3e3,ns=3001,Sm=3200,Em=3201,Nl=0,Tm=1,En="",Ae="srgb",oi="srgb-linear",Ol="display-p3",xo="display-p3-linear",Xa="linear",ue="srgb",$a="rec709",qa="p3";var gs=7680;var id=519,wm=512,Am=513,Rm=514,hf=515,Cm=516,Pm=517,Im=518,Lm=519,jc=35044,os=35048;var sd="300 es",Kc=1035,si=2e3,Ya=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,Mr=Math.PI/180,Ar=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Fl(i,t){return(i%t+t)%t}function km(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dm(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function Um(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function Nm(i,t=1){return t-Math.abs(Fl(i,t*2)-t)}function Om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zm(i,t){return i+Math.random()*(t-i)}function Hm(i){return i*(.5-Math.random())}function Gm(i){i!==void 0&&(rd=i);let t=rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vm(i){return i*Mr}function Wm(i){return i*Ar}function Qc(i){return(i&i-1)===0&&i!==0}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Za(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $m(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gi={DEG2RAD:Mr,RAD2DEG:Ar,generateUUID:ri,clamp:qe,euclideanModulo:Fl,mapLinear:km,inverseLerp:Dm,lerp:Sr,damp:Um,pingpong:Nm,smoothstep:Om,smootherstep:Fm,randInt:Bm,randFloat:zm,randFloatSpread:Hm,seededRandom:Gm,degToRad:Vm,radToDeg:Wm,isPowerOfTwo:Qc,ceilPowerOfTwo:Xm,floorPowerOfTwo:Za,setQuaternionFromProperEuler:$m,normalize:le,denormalize:Bn},_t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],M=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*x+o*v+c*E,r[3]=a*m+o*y+c*S,r[6]=a*p+o*M+c*T,r[1]=l*x+h*v+u*E,r[4]=l*m+h*y+u*S,r[7]=l*p+h*M+u*T,r[2]=d*x+f*v+g*E,r[5]=d*m+f*y+g*S,r[8]=d*p+f*M+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_c.makeScale(t,e)),this}rotate(t){return this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_c=new jt;function uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=Ja("canvas");return i.style.display="block",i}var ad={};function Er(i){i in ad||(ad[i]=!0,console.warn(i))}var od=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cd=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),da={[oi]:{transfer:Xa,primaries:$a,toReference:i=>i,fromReference:i=>i},[Ae]:{transfer:ue,primaries:$a,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xo]:{transfer:Xa,primaries:qa,toReference:i=>i.applyMatrix3(cd),fromReference:i=>i.applyMatrix3(od)},[Ol]:{transfer:ue,primaries:qa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(cd),fromReference:i=>i.applyMatrix3(od).convertLinearToSRGB()}},Ym=new Set([oi,xo]),ie={enabled:!0,_workingColorSpace:oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ym.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=da[t].toReference,s=da[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return da[i].primaries},getTransfer:function(i){return i===En?Xa:da[i].transfer}};function Bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,ja=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Ja("canvas")),xs.width=t.width,xs.height=t.height;let n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bs(e[n]/255)*255):e[n]=Bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,Ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ri(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jm=0,Tn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Sn,a=wr,o=In,c=Ci,l=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ri(),this.name="",this.source=new Ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?Ae:En),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ae?ns:lf}set encoding(t){Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ns?Ae:En}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=tf;Tn.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(f+1)/2,E=(p+1)/2,S=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=T/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ns?Ae:En),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),S=Math.atan2(E,p*v);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let M=o*v;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new I,ld=new be,ci=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),pa.subVectors(this.max,dr),_s.subVectors(t.a,dr),ys.subVectors(t.b,dr),vs.subVectors(t.c,dr),vi.subVectors(ys,_s),bi.subVectors(vs,ys),$i.subVectors(_s,vs);let e=[0,-vi.z,vi.y,0,-bi.z,bi.y,0,-$i.z,$i.y,vi.z,0,-vi.x,bi.z,0,-bi.x,$i.z,0,-$i.x,-vi.y,vi.x,0,-bi.y,bi.x,0,-$i.y,$i.x,0];return!Mc(e,_s,ys,vs,pa)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,_s,ys,vs,pa))?!1:(ma.crossVectors(vi,bi),e=[ma.x,ma.y,ma.z],Mc(e,_s,ys,vs,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],An=new I,fa=new ci,_s=new I,ys=new I,vs=new I,vi=new I,bi=new I,$i=new I,dr=new I,pa=new I,ma=new I,qi=new I;function Mc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jm=new ci,fr=new I,Sc=new I,Li=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Sc)),this.expandByPoint(fr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new I,Ec=new I,ga=new I,Mi=new I,Tc=new I,xa=new I,wc=new I,to=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ec.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Ec);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=Mi.dot(this.direction),c=-Mi.dot(ga),l=Mi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(ga,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Tc.subVectors(e,t),xa.subVectors(n,t),wc.crossVectors(Tc,xa);let a=this.direction.dot(wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,t);let c=o*this.direction.dot(xa.crossVectors(Mi,xa));if(c<0)return null;let l=o*this.direction.dot(Tc.cross(Mi));if(l<0||c+l>a)return null;let h=-o*Mi.dot(wc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Qm)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),_a.crossVectors(gn,Si),s[0]=Si.x,s[4]=_a.x,s[8]=gn.x,s[1]=Si.y,s[5]=_a.y,s[9]=gn.y,s[2]=Si.z,s[6]=_a.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],M=n[11],E=n[15],S=s[0],T=s[4],A=s[8],_=s[12],b=s[1],P=s[5],D=s[9],H=s[13],k=s[2],L=s[6],U=s[10],z=s[14],G=s[3],W=s[7],F=s[11],B=s[15];return r[0]=a*S+o*b+c*k+l*G,r[4]=a*T+o*P+c*L+l*W,r[8]=a*A+o*D+c*U+l*F,r[12]=a*_+o*H+c*z+l*B,r[1]=h*S+u*b+d*k+f*G,r[5]=h*T+u*P+d*L+f*W,r[9]=h*A+u*D+d*U+f*F,r[13]=h*_+u*H+d*z+f*B,r[2]=g*S+x*b+m*k+p*G,r[6]=g*T+x*P+m*L+p*W,r[10]=g*A+x*D+m*U+p*F,r[14]=g*_+x*H+m*z+p*B,r[3]=v*S+y*b+M*k+E*G,r[7]=v*T+y*P+M*L+E*W,r[11]=v*A+y*D+M*U+E*F,r[15]=v*_+y*H+M*z+E*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,y=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,M=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,E=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,S=e*v+n*y+s*M+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*T,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*T,t[4]=y*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*T,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*T,t[8]=M*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*T,t[12]=E*T,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=c*l,y=c*h,M=c*u,E=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+y)*T,s[9]=(m-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let l=1/r,h=1/a,u=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===si)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ya)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,f=(n+s)*h,g,x;if(o===si)g=(a+r)*u,x=-2*u;else if(o===Ya)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new I,Rn=new Bt,Km=new I(0,0,0),Qm=new I(1,1,1),Si=new I,_a=new I,gn=new I,hd=new Bt,ud=new be,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,dd=new I,Ms=new be,Qn=new Bt,ya=new I,pr=new I,e0=new I,n0=new be,fd=new I(1,0,0),pd=new I(0,1,0),md=new I(0,0,1),i0={type:"added"},s0={type:"removed"},Ye=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ln,n=new be,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new jt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(pr,ya,this.up):Qn.lookAt(ya,pr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(i0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new I(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new I,ti=new I,Ac=new I,ei=new I,Ss=new I,Es=new I,gd=new I,Rc=new I,Cc=new I,Pc=new I,va=!1,Qi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ti.subVectors(n,e),Ac.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(ti),c=Cn.dot(Ac),l=ti.dot(ti),h=ti.dot(Ac),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getUV(t,e,n,s,r,a,o,c){return va===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),va=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ti.subVectors(t,e),Cn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Cn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return va===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),va=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),Es.subVectors(r,n),Rc.subVectors(t,n);let c=Ss.dot(Rc),l=Es.dot(Rc);if(c<=0&&l<=0)return e.copy(n);Cc.subVectors(t,s);let h=Ss.dot(Cc),u=Es.dot(Cc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ss,a);Pc.subVectors(t,r);let f=Ss.dot(Pc),g=Es.dot(Pc);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Es,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return gd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(gd,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Fl(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=yc(t.r),this.g=yc(t.g),this.b=yc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ie.fromWorkingColorSpace(Ke.copy(this),t),Math.round(qe(Ke.r*255,0,255))*65536+Math.round(qe(Ke.g*255,0,255))*256+Math.round(qe(Ke.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ae){ie.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ba);let n=Sr(Ei.h,ba.h,e),s=Sr(Ei.s,ba.s,e),r=Sr(Ei.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ot;ot.NAMES=df;var r0=0,Gn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ai,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=qc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ga&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==id&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yt=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new I,Ma=new _t,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}};var no=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}};var a0=0,Mn=new Bt,Lc=new Ye,Ts=new I,xn=new ci,mr=new ci,Ve=new I,te=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?io:no)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Gt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(xn.min,mr.min),xn.expandByPoint(Ve),Ve.addVectors(xn.max,mr.max),xn.expandByPoint(Ve)):(xn.expandByPoint(mr.min),xn.expandByPoint(mr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(t,l),Ve.add(Ts)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new I,h[b]=new I;let u=new I,d=new I,f=new I,g=new _t,x=new _t,m=new _t,p=new I,v=new I;function y(b,P,D){u.fromArray(s,b*3),d.fromArray(s,P*3),f.fromArray(s,D*3),g.fromArray(a,b*2),x.fromArray(a,P*2),m.fromArray(a,D*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let H=1/(x.x*m.y-m.x*x.y);isFinite(H)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(H),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(H),l[b].add(p),l[P].add(p),l[D].add(p),h[b].add(v),h[P].add(v),h[D].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let b=0,P=M.length;b<P;++b){let D=M[b],H=D.start,k=D.count;for(let L=H,U=H+k;L<U;L+=3)y(n[L+0],n[L+1],n[L+2])}let E=new I,S=new I,T=new I,A=new I;function _(b){T.fromArray(r,b*3),A.copy(T);let P=l[b];E.copy(P),E.sub(T.multiplyScalar(T.dot(P))).normalize(),S.crossVectors(A,P);let H=S.dot(h[b])<0?-1:1;c[b*4]=E.x,c[b*4+1]=E.y,c[b*4+2]=E.z,c[b*4+3]=H}for(let b=0,P=M.length;b<P;++b){let D=M[b],H=D.start,k=D.count;for(let L=H,U=H+k;L<U;L+=3)_(n[L+0]),_(n[L+1]),_(n[L+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new Bt,Yi=new to,Sa=new Li,_d=new I,ws=new I,As=new I,Rs=new I,kc=new I,Ea=new I,Ta=new _t,wa=new _t,Aa=new _t,yd=new I,vd=new I,bd=new I,Ra=new I,Ca=new I,at=class extends Ye{constructor(t=new te,e=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(kc.fromBufferAttribute(u,t),a?Ea.addScaledVector(kc,h):Ea.addScaledVector(kc.sub(e),h))}e.add(Ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Sa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Sa,_d)===null||Yi.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(xd.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=y;M<E;M+=3){let S=o.getX(M),T=o.getX(M+1),A=o.getX(M+2);s=Pa(this,p,t,n,l,h,u,S,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Pa(this,a,t,n,l,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=y;M<E;M+=3){let S=M,T=M+1,A=M+2;s=Pa(this,p,t,n,l,h,u,S,T,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,M=m+2;s=Pa(this,a,t,n,l,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o0(i,t,e,n,s,r,a,o){let c;if(t.side===ke?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Pi,o),c===null)return null;Ca.copy(o),Ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ca);return l<e.near||l>e.far?null:{distance:l,point:Ca.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ws),i.getVertexPosition(c,As),i.getVertexPosition(l,Rs);let h=o0(i,t,e,n,ws,As,Rs,Ra);if(h){s&&(Ta.fromBufferAttribute(s,o),wa.fromBufferAttribute(s,c),Aa.fromBufferAttribute(s,l),h.uv=Qi.getInterpolation(Ra,ws,As,Rs,Ta,wa,Aa,new _t)),r&&(Ta.fromBufferAttribute(r,o),wa.fromBufferAttribute(r,c),Aa.fromBufferAttribute(r,l),h.uv1=Qi.getInterpolation(Ra,ws,As,Rs,Ta,wa,Aa,new _t),h.uv2=h.uv1),a&&(yd.fromBufferAttribute(a,o),vd.fromBufferAttribute(a,c),bd.fromBufferAttribute(a,l),h.normal=Qi.getInterpolation(Ra,ws,As,Rs,yd,vd,bd,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Qi.getNormal(ws,As,Rs,u.normal),h.face=u}return h}var fe=class i extends te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(x,m,p,v,y,M,E,S,T,A,_){let b=M/T,P=E/A,D=M/2,H=E/2,k=S/2,L=T+1,U=A+1,z=0,G=0,W=new I;for(let F=0;F<U;F++){let B=F*P-H;for(let X=0;X<L;X++){let N=X*b-D;W[x]=N*v,W[m]=B*y,W[p]=k,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(X/T),u.push(1-F/A),z+=1}}for(let F=0;F<A;F++)for(let B=0;B<T;B++){let X=d+B+L*F,N=d+B+L*(F+1),q=d+(B+1)+L*(F+1),K=d+(B+1)+L*F;c.push(X,N,K),c.push(N,q,K),G+=6}o.addGroup(f,G,_),f+=G,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function c0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ff(i){return i.getRenderTarget()===null?i.outputColorSpace:ie.workingColorSpace}var Vn={clone:Ws,merge:on},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},so=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Le=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,nl=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Le(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new Le(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new Le(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let c=new Le(Cs,Ps,t,e);c.layers=this.layers,this.add(c);let l=new Le(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Tn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ns?Ae:En),this.texture=new ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:zn});r.uniforms.tEquirect.value=e;let a=new at(s,r),o=e.minFilter;return e.minFilter===wr&&(e.minFilter=Sn),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dc=new I,u0=new I,d0=new jt,ii=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new Li,Ia=new I,Rr=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,m-f,M-p).normalize(),n[1].setComponents(c+r,d+l,m+f,M+p).normalize(),n[2].setComponents(c+a,d+h,m+g,M+v).normalize(),n[3].setComponents(c-a,d-h,m-g,M-v).normalize(),n[4].setComponents(c-o,d-u,m-x,M-y).normalize(),e===si)n[5].setComponents(c+o,d+u,m+x,M+y).normalize();else if(e===Ya)n[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Ce=class i extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<l;y++){let M=y*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,M=v+l*(p+1),E=v+1+l*(p+1),S=v+1+l*p;f.push(y,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,O0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ng=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,og=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,fg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,bx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kx=`#define NORMAL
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
}`,Dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ux=`#define PHONG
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
}`,Nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ox=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,$x=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:b0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:w0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:k0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:O0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:H0,emissivemap_fragment:G0,emissivemap_pars_fragment:V0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:$0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:og,envmap_vertex:J0,fog_vertex:j0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:tg,gradientmap_pars_fragment:eg,lightmap_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:lg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:dg,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:vg,map_fragment:bg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:kg,normal_pars_vertex:Dg,normal_vertex:Ug,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:$g,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:jg,shadowmask_pars_fragment:Kg,skinbase_vertex:Qg,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:yx,depth_frag:vx,distanceRGBA_vert:bx,distanceRGBA_frag:Mx,equirect_vert:Sx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:wx,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Lx,meshnormal_vert:kx,meshnormal_frag:Dx,meshphong_vert:Ux,meshphong_frag:Nx,meshphysical_vert:Ox,meshphysical_frag:Fx,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:Hx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:$x},lt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Fn={basic:{uniforms:on([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:on([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:on([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:on([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:on([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:on([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:on([lt.points,lt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:on([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:on([lt.common,lt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:on([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:on([lt.sprite,lt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:on([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:on([lt.lights,lt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Fn.physical={uniforms:on([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var La={r:0,b:0,g:0};function qx(i,t,e,n,s,r,a){let o=new ot(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(m,p){let v=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?e:t).get(y)),y===null?x(o,c):y&&y.isColor&&(x(y,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===go)?(h===void 0&&(h=new at(new fe(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Ws(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new at(new Ce(2,2),new Te({name:"BackgroundMaterial",uniforms:Ws(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(La,ff(i)),n.buffers.color.setClear(La.r,La.g,La.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(o,c)},render:g}}function Yx(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(k,L,U,z,G){let W=!1;if(a){let F=x(z,U,L);l!==F&&(l=F,f(l.object)),W=p(k,z,U,G),W&&v(k,z,U,G)}else{let F=L.wireframe===!0;(l.geometry!==z.id||l.program!==U.id||l.wireframe!==F)&&(l.geometry=z.id,l.program=U.id,l.wireframe=F,W=!0)}G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,A(k,L,U,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function g(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function x(k,L,U){let z=U.wireframe===!0,G=o[k.id];G===void 0&&(G={},o[k.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let F=W[z];return F===void 0&&(F=m(d()),W[z]=F),F}function m(k){let L=[],U=[],z=[];for(let G=0;G<s;G++)L[G]=0,U[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:k,attributes:{},index:null}}function p(k,L,U,z){let G=l.attributes,W=L.attributes,F=0,B=U.getAttributes();for(let X in B)if(B[X].location>=0){let q=G[X],K=W[X];if(K===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(K=k.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;F++}return l.attributesNum!==F||l.index!==z}function v(k,L,U,z){let G={},W=L.attributes,F=0,B=U.getAttributes();for(let X in B)if(B[X].location>=0){let q=W[X];q===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let K={};K.attribute=q,q&&q.data&&(K.data=q.data),G[X]=K,F++}l.attributes=G,l.attributesNum=F,l.index=z}function y(){let k=l.newAttributes;for(let L=0,U=k.length;L<U;L++)k[L]=0}function M(k){E(k,0)}function E(k,L){let U=l.newAttributes,z=l.enabledAttributes,G=l.attributeDivisors;U[k]=1,z[k]===0&&(i.enableVertexAttribArray(k),z[k]=1),G[k]!==L&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,L),G[k]=L)}function S(){let k=l.newAttributes,L=l.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==k[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function T(k,L,U,z,G,W,F){F===!0?i.vertexAttribIPointer(k,L,U,G,W):i.vertexAttribPointer(k,L,U,z,G,W)}function A(k,L,U,z){if(n.isWebGL2===!1&&(k.isInstancedMesh||z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let G=z.attributes,W=U.getAttributes(),F=L.defaultAttributeValues;for(let B in W){let X=W[B];if(X.location>=0){let N=G[B];if(N===void 0&&(B==="instanceMatrix"&&k.instanceMatrix&&(N=k.instanceMatrix),B==="instanceColor"&&k.instanceColor&&(N=k.instanceColor)),N!==void 0){let q=N.normalized,K=N.itemSize,Q=e.get(N);if(Q===void 0)continue;let it=Q.buffer,dt=Q.type,ut=Q.bytesPerElement,Et=n.isWebGL2===!0&&(dt===i.INT||dt===i.UNSIGNED_INT||N.gpuType===ef);if(N.isInterleavedBufferAttribute){let Dt=N.data,$=Dt.stride,pe=N.offset;if(Dt.isInstancedInterleavedBuffer){for(let mt=0;mt<X.locationSize;mt++)E(X.location+mt,Dt.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let mt=0;mt<X.locationSize;mt++)M(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let mt=0;mt<X.locationSize;mt++)T(X.location+mt,K/X.locationSize,dt,q,$*ut,(pe+K/X.locationSize*mt)*ut,Et)}else{if(N.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)E(X.location+Dt,N.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)M(X.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Dt=0;Dt<X.locationSize;Dt++)T(X.location+Dt,K/X.locationSize,dt,q,K*ut,K/X.locationSize*Dt*ut,Et)}}else if(F!==void 0){let q=F[B];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(X.location,q);break;case 3:i.vertexAttrib3fv(X.location,q);break;case 4:i.vertexAttrib4fv(X.location,q);break;default:i.vertexAttrib1fv(X.location,q)}}}}S()}function _(){D();for(let k in o){let L=o[k];for(let U in L){let z=L[U];for(let G in z)g(z[G].object),delete z[G];delete L[U]}delete o[k]}}function b(k){if(o[k.id]===void 0)return;let L=o[k.id];for(let U in L){let z=L[U];for(let G in z)g(z[G].object),delete z[G];delete L[U]}delete o[k.id]}function P(k){for(let L in o){let U=o[L];if(U[k.id]===void 0)continue;let z=U[k.id];for(let G in z)g(z[G].object),delete z[G];delete U[k.id]}}function D(){H(),h=!0,l!==c&&(l=c,f(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:D,resetDefaultState:H,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:M,disableUnusedAttributes:S}}function Zx(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Jx(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=a||t.has("OES_texture_float"),E=y&&M,S=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:S}}function jx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,M=p.clippingState||null;c.value=M,M=h(g,d,y,f);for(let E=0;E!==y;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Kx(i){let t=new WeakMap;function e(a,o){return o===Yc?a.mapping=Hs:o===Zc&&(a.mapping=Gs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yc||o===Zc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new il(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xs=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,Md=[.125,.215,.35,.446,.526,.582],Ki=20,Uc=new Xs,Sd=new ot,Nc=null,Oc=0,Fc=0,Ji=(1+Math.sqrt(5))/2,Is=1/Ji,Ed=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ji,Is),new I(0,Ji,-Is),new I(Is,0,Ji),new I(-Is,0,Ji),new I(Ji,Is,0),new I(-Ji,Is,0)],$s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Nc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Oc,Fc),t.scissorTest=!1,ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:un,format:In,colorSpace:oi,depthBuffer:!1},s=Td(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qx(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){let e=new at(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,n,s){let o=new Le(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Sd),h.toneMapping=Ri,h.autoClear=!1;let f=new Yt({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new at(new fe,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Sd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let y=this._cubeSize;ka(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ka(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ed[(s-1)%Ed.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let p=[],v=0;for(let T=0;T<Ki;++T){let A=T/x,_=Math.exp(-A*A/2);p.push(_),T===0?v+=_:T<m&&(v+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let M=this._sizeLods[s],E=3*M*(s>y-Os?s-y+Os:0),S=4*(this._cubeSize-M);ka(e,E,S,3*M,2*M),c.setRenderTarget(e),c.render(u,Uc)}};function Qx(i){let t=[],e=[],n=[],s=i,r=i-Os+1+Md.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Os?c=Md[a-i+Os-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,A=S>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(_,x*g*S),y.set(d,m*g*S);let b=[S,S,S,S,S,S];M.set(b,p*g*S)}let E=new te;E.setAttribute("position",new Kt(v,x)),E.setAttribute("uv",new Kt(y,m)),E.setAttribute("faceIndex",new Kt(M,p)),t.push(E),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Td(i,t,e){let n=new We(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t_(i,t,e){let n=new Float32Array(Ki),s=new I(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function wd(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Ad(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function e_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Yc||c===Zc,h=c===Hs||c===Gs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new $s(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new $s(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i_(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,M=v.length;y<M;y+=3){let E=v[y+0],S=v[y+1],T=v[y+2];d.push(E,S,S,T,T,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,M=v.length/3-1;y<M;y+=3){let E=y+0,S=y+1,T=y+2;d.push(E,S,S,T,T,E)}}else return;let m=new(uf(d)?io:no)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function s_(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,o,f*c),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*c,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function r_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a_(i,t){return i[0]-t[0]}function o_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function c_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new ve,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let k=function(){D.dispose(),r.delete(h),h.removeEventListener("dispose",k)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],A=0;v===!0&&(A=1),y===!0&&(A=2),M===!0&&(A=3);let _=h.attributes.position.count*A,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let P=new Float32Array(_*b*4*g),D=new Qa(P,_,b,g);D.type=wi,D.needsUpdate=!0;let H=A*4;for(let L=0;L<g;L++){let U=E[L],z=S[L],G=T[L],W=_*b*4*L;for(let F=0;F<U.count;F++){let B=F*H;v===!0&&(a.fromBufferAttribute(U,F),P[W+B+0]=a.x,P[W+B+1]=a.y,P[W+B+2]=a.z,P[W+B+3]=0),y===!0&&(a.fromBufferAttribute(z,F),P[W+B+4]=a.x,P[W+B+5]=a.y,P[W+B+6]=a.z,P[W+B+7]=0),M===!0&&(a.fromBufferAttribute(G,F),P[W+B+8]=a.x,P[W+B+9]=a.y,P[W+B+10]=a.z,P[W+B+11]=G.itemSize===4?a.w:1)}}x={count:g,texture:D,size:new _t(_,b)},r.set(h,x),h.addEventListener("dispose",k)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<f;y++){let M=g[y];M[0]=y,M[1]=d[y]}g.sort(o_);for(let y=0;y<8;y++)y<f&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(a_);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=o[y],E=M[0],S=M[1];E!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+y)!==x[E]&&h.setAttribute("morphTarget"+y,x[E]),m&&h.getAttribute("morphNormal"+y)!==m[E]&&h.setAttribute("morphNormal"+y,m[E]),s[y]=S,p+=S):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function l_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ao=class extends Tn{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:es,h!==es&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ti),n===void 0&&h===Vs&&(n=ts),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mf=new Tn,gf=new ao(1,1);gf.compareFunction=hf;var xf=new Qa,_f=new el,yf=new ro,Rd=[],Cd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Ld=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=Cd[t];e===void 0&&(e=new Int32Array(t),Cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Ne(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),Ne(e,n)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),Ne(e,n)}}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?gf:mf;e.setTexture2D(t||r,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_f,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yf,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xf,s)}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(i,t){i.uniform1fv(this.addr,t)}function I_(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function L_(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function k_(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U_(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N_(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function z_(i,t){i.uniform4iv(this.addr,t)}function H_(i,t){i.uniform1uiv(this.addr,t)}function G_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function W_(i,t){i.uniform4uiv(this.addr,t)}function X_(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mf,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_f,r[a])}function q_(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yf,r[a])}function Y_(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xf,r[a])}function Z_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return k_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return O_;case 35667:case 35671:return F_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return H_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}},al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function J_(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),a=Bc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kd(e,l===void 0?new sl(o,i,t):new rl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new al(o),kd(e,u)),e=u}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);J_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j_=37297,K_=0;function Q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ty(i){let t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(i),n;switch(t===e?n="":t===qa&&e===$a?n="LinearDisplayP3ToLinearSRGB":t===$a&&e===qa&&(n="LinearSRGBToLinearDisplayP3"),i){case oi:case xo:return[n,"LinearTransferOETF"];case Ae:case Ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q_(i.getShaderSource(t),a)}else return s}function ey(i,t){let e=ty(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ny(i,t){let e;switch(t){case kr:e="Linear";break;case Ll:e="Reinhard";break;case kl:e="OptimizedCineon";break;case Zs:e="ACESFilmic";break;case Dl:e="AgX";break;case fm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function iy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fs).join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fs).join(`
`)}function ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fs(i){return i!==""}function Nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(oy,ly)}var cy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ly(i,t){let e=Xt[t];if(e===void 0){let n=cy.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(hy,uy)}function uy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function fy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function py(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function my(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Il:t="ENVMAP_BLENDING_MULTIPLY";break;case um:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function gy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=dy(e),l=fy(e),h=py(e),u=my(e),d=gy(e),f=e.isWebGL2?"":iy(e),g=sy(e),x=ry(r),m=s.createProgram(),p,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fs).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fs).join(`
`),v.length>0&&(v+=`
`)):(p=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),v=[f,Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ey("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=ol(a),a=Nd(a,e),a=Od(a,e),o=ol(o),o=Nd(o,e),o=Od(o,e),a=Fd(a),o=Fd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=y+p+a,E=y+v+o,S=Dd(s,s.VERTEX_SHADER,M),T=Dd(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(m).trim(),k=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(T).trim(),U=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let G=Ud(s,S,"vertex"),W=Ud(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+G+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||L==="")&&(z=!1);z&&(D.diagnostics={runnable:U,programLog:H,vertexShader:{log:k,prefix:p},fragmentShader:{log:L,prefix:v}})}s.deleteShader(S),s.deleteShader(T),_=new zs(s,m),b=ay(s,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,j_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var _y=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function yy(i,t,e,n,s,r,a){let o=new eo,c=new cl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,b,P,D,H){let k=D.fog,L=H.geometry,U=_.isMeshStandardMaterial?D.environment:null,z=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),G=z&&z.mapping===go?z.image.height:null,W=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=F!==void 0?F.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let N,q,K,Q;if(W){let sn=Fn[W];N=sn.vertexShader,q=sn.fragmentShader}else N=_.vertexShader,q=_.fragmentShader,c.update(_),K=c.getVertexShaderID(_),Q=c.getFragmentShaderID(_);let it=i.getRenderTarget(),dt=H.isInstancedMesh===!0,ut=H.isBatchedMesh===!0,Et=!!_.map,Dt=!!_.matcap,$=!!z,pe=!!_.aoMap,mt=!!_.lightMap,Tt=!!_.bumpMap,bt=!!_.normalMap,se=!!_.displacementMap,Nt=!!_.emissiveMap,C=!!_.metalnessMap,w=!!_.roughnessMap,Y=_.anisotropy>0,tt=_.clearcoat>0,nt=_.iridescence>0,rt=_.sheen>0,yt=_.transmission>0,ht=Y&&!!_.anisotropyMap,Mt=tt&&!!_.clearcoatMap,Ut=tt&&!!_.clearcoatNormalMap,$t=tt&&!!_.clearcoatRoughnessMap,st=nt&&!!_.iridescenceMap,ce=nt&&!!_.iridescenceThicknessMap,Qt=rt&&!!_.sheenColorMap,zt=rt&&!!_.sheenRoughnessMap,Ct=!!_.specularMap,St=!!_.specularColorMap,Wt=!!_.specularIntensityMap,re=yt&&!!_.transmissionMap,Se=yt&&!!_.thicknessMap,Zt=!!_.gradientMap,ct=!!_.alphaMap,O=_.alphaTest>0,ft=!!_.alphaHash,pt=!!_.extensions,Ot=!!L.attributes.uv1,It=!!L.attributes.uv2,me=!!L.attributes.uv3,ge=Ri;return _.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:h,shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:N,fragmentShader:q,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ut,instancing:dt,instancingColor:dt&&H.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:oi,map:Et,matcap:Dt,envMap:$,envMapMode:$&&z.mapping,envMapCubeUVHeight:G,aoMap:pe,lightMap:mt,bumpMap:Tt,normalMap:bt,displacementMap:d&&se,emissiveMap:Nt,normalMapObjectSpace:bt&&_.normalMapType===Tm,normalMapTangentSpace:bt&&_.normalMapType===Nl,metalnessMap:C,roughnessMap:w,anisotropy:Y,anisotropyMap:ht,clearcoat:tt,clearcoatMap:Mt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:$t,iridescence:nt,iridescenceMap:st,iridescenceThicknessMap:ce,sheen:rt,sheenColorMap:Qt,sheenRoughnessMap:zt,specularMap:Ct,specularColorMap:St,specularIntensityMap:Wt,transmission:yt,transmissionMap:re,thicknessMap:Se,gradientMap:Zt,opaque:_.transparent===!1&&_.blending===Ai,alphaMap:ct,alphaTest:O,alphaHash:ft,combine:_.combine,mapUv:Et&&x(_.map.channel),aoMapUv:pe&&x(_.aoMap.channel),lightMapUv:mt&&x(_.lightMap.channel),bumpMapUv:Tt&&x(_.bumpMap.channel),normalMapUv:bt&&x(_.normalMap.channel),displacementMapUv:se&&x(_.displacementMap.channel),emissiveMapUv:Nt&&x(_.emissiveMap.channel),metalnessMapUv:C&&x(_.metalnessMap.channel),roughnessMapUv:w&&x(_.roughnessMap.channel),anisotropyMapUv:ht&&x(_.anisotropyMap.channel),clearcoatMapUv:Mt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ct&&x(_.specularMap.channel),specularColorMapUv:St&&x(_.specularColorMap.channel),specularIntensityMapUv:Wt&&x(_.specularIntensityMap.channel),transmissionMapUv:re&&x(_.transmissionMap.channel),thicknessMapUv:Se&&x(_.thicknessMap.channel),alphaMapUv:ct&&x(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(bt||Y),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:It,vertexUv3s:me,pointsUvs:H.isPoints===!0&&!!L.attributes.uv&&(Et||ct),fog:!!k,useFog:_.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:X,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:pt&&_.extensions.derivatives===!0,extensionFragDepth:pt&&_.extensions.fragDepth===!0,extensionDrawBuffers:pt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(b,_),y(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function y(_,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function M(_){let b=g[_.type],P;if(b){let D=Fn[b];P=Vn.clone(D.uniforms)}else P=_.uniforms;return P}function E(_,b){let P;for(let D=0,H=l.length;D<H;D++){let k=l[D];if(k.cacheKey===b){P=k,++P.usedTimes;break}}return P===void 0&&(P=new xy(i,b,_,r),l.push(P)),P}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:A}}function vy(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function by(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||by),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function My(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hd,i.set(n,[a])):s>=r.length?(a=new Hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ot};break;case"SpotLight":e={position:new I,direction:new I,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function wy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ay(i,t){let e=new Sy,n=Ey(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Bt,o=new Bt;function c(h,u){let d=0,f=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,m=0,p=0,v=0,y=0,M=0,E=0,S=0,T=0,A=0,_=0;h.sort(wy);let b=u===!0?Math.PI:1;for(let D=0,H=h.length;D<H;D++){let k=h[D],L=k.color,U=k.intensity,z=k.distance,G=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=L.r*U*b,f+=L.g*U*b,g+=L.b*U*b;else if(k.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(k.sh.coefficients[W],U);_++}else if(k.isDirectionalLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity*b),k.castShadow){let F=k.shadow,B=n.get(k);B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,s.directionalShadow[x]=B,s.directionalShadowMap[x]=G,s.directionalShadowMatrix[x]=k.shadow.matrix,M++}s.directional[x]=W,x++}else if(k.isSpotLight){let W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(L).multiplyScalar(U*b),W.distance=z,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,s.spot[p]=W;let F=k.shadow;if(k.map&&(s.spotLightMap[T]=k.map,T++,F.updateMatrices(k),k.castShadow&&A++),s.spotLightMatrix[p]=F.matrix,k.castShadow){let B=n.get(k);B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,s.spotShadow[p]=B,s.spotShadowMap[p]=G,S++}p++}else if(k.isRectAreaLight){let W=e.get(k);W.color.copy(L).multiplyScalar(U),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),s.rectArea[v]=W,v++}else if(k.isPointLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity*b),W.distance=k.distance,W.decay=k.decay,k.castShadow){let F=k.shadow,B=n.get(k);B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,s.pointShadow[m]=B,s.pointShadowMap[m]=G,s.pointShadowMatrix[m]=k.shadow.matrix,E++}s.point[m]=W,m++}else if(k.isHemisphereLight){let W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(U*b),W.groundColor.copy(k.groundColor).multiplyScalar(U*b),s.hemi[y]=W,y++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_FLOAT_1,s.rectAreaLTC2=lt.LTC_FLOAT_2):(s.rectAreaLTC1=lt.LTC_HALF_1,s.rectAreaLTC2=lt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_FLOAT_1,s.rectAreaLTC2=lt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_HALF_1,s.rectAreaLTC2=lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let P=s.hash;(P.directionalLength!==x||P.pointLength!==m||P.spotLength!==p||P.rectAreaLength!==v||P.hemiLength!==y||P.numDirectionalShadows!==M||P.numPointShadows!==E||P.numSpotShadows!==S||P.numSpotMaps!==T||P.numLightProbes!==_)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=S+T-A,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=_,P.directionalLength=x,P.pointLength=m,P.spotLength=p,P.rectAreaLength=v,P.hemiLength=y,P.numDirectionalShadows=M,P.numPointShadows=E,P.numSpotShadows=S,P.numSpotMaps=T,P.numLightProbes=_,s.version=Ty++)}function l(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let M=h[v];if(M.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Gd(i,t){let e=new Ay(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ry(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Gd(i,t),e.set(r,[c])):a>=o.length?(c=new Gd(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var hl=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iy(i,t,e){let n=new Rr,s=new _t,r=new _t,a=new ve,o=new hl({depthPacking:Em}),c=new ul,l={},h=e.maxTextureSize,u={[Pi]:ke,[ke]:Pi,[Re]:Re},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Cy,fragmentShader:Py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let p=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let H=p!==ni&&this.type===ni,k=p===ni&&this.type!==ni;for(let L=0,U=S.length;L<U;L++){let z=S[L],G=z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let W=G.getFrameExtents();if(s.multiply(W),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,G.mapSize.y=r.y)),G.map===null||H===!0||k===!0){let B=this.type!==ni?{minFilter:cn,magFilter:cn}:{};G.map!==null&&G.map.dispose(),G.map=new We(s.x,s.y,B),G.map.texture.name=z.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let F=G.getViewportCount();for(let B=0;B<F;B++){let X=G.getViewport(B);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(a),G.updateMatrices(z,B),n=G.getFrustum(),M(T,A,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===ni&&v(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,P)};function v(S,T){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new We(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,f,x,null)}function y(S,T,A,_){let b=null,P=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=b.uuid,H=T.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let L=k[H];L===void 0&&(L=b.clone(),k[H]=L,T.addEventListener("dispose",E)),b=L}if(b.visible=T.visible,b.wireframe=T.wireframe,_===ni?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=A}return b}function M(S,T,A,_,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ni)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let H=t.update(S),k=S.material;if(Array.isArray(k)){let L=H.groups;for(let U=0,z=L.length;U<z;U++){let G=L[U],W=k[G.materialIndex];if(W&&W.visible){let F=y(S,W,_,b);S.onBeforeShadow(i,S,T,A,H,F,G),i.renderBufferDirect(A,null,H,F,S,G),S.onAfterShadow(i,S,T,A,H,F,G)}}}else if(k.visible){let L=y(S,k,_,b);S.onBeforeShadow(i,S,T,A,H,L,null),i.renderBufferDirect(A,null,H,L,S,null),S.onAfterShadow(i,S,T,A,H,L,null)}}let D=S.children;for(let H=0,k=D.length;H<k;H++)M(D[H],T,A,_,b)}function E(S){S.target.removeEventListener("dispose",E);for(let A in l){let _=l[A],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}function Ly(i,t,e){let n=e.isWebGL2;function s(){let O=!1,ft=new ve,pt=null,Ot=new ve(0,0,0,0);return{setMask:function(It){pt!==It&&!O&&(i.colorMask(It,It,It,It),pt=It)},setLocked:function(It){O=It},setClear:function(It,me,ge,He,sn){sn===!0&&(It*=He,me*=He,ge*=He),ft.set(It,me,ge,He),Ot.equals(ft)===!1&&(i.clearColor(It,me,ge,He),Ot.copy(ft))},reset:function(){O=!1,pt=null,Ot.set(-1,0,0,0)}}}function r(){let O=!1,ft=null,pt=null,Ot=null;return{setTest:function(It){It?ut(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(It){ft!==It&&!O&&(i.depthMask(It),ft=It)},setFunc:function(It){if(pt!==It){switch(It){case sm:i.depthFunc(i.NEVER);break;case rm:i.depthFunc(i.ALWAYS);break;case am:i.depthFunc(i.LESS);break;case Ga:i.depthFunc(i.LEQUAL);break;case om:i.depthFunc(i.EQUAL);break;case cm:i.depthFunc(i.GEQUAL);break;case lm:i.depthFunc(i.GREATER);break;case hm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=It}},setLocked:function(It){O=It},setClear:function(It){Ot!==It&&(i.clearDepth(It),Ot=It)},reset:function(){O=!1,ft=null,pt=null,Ot=null}}}function a(){let O=!1,ft=null,pt=null,Ot=null,It=null,me=null,ge=null,He=null,sn=null;return{setTest:function(xe){O||(xe?ut(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(xe){ft!==xe&&!O&&(i.stencilMask(xe),ft=xe)},setFunc:function(xe,rn,On){(pt!==xe||Ot!==rn||It!==On)&&(i.stencilFunc(xe,rn,On),pt=xe,Ot=rn,It=On)},setOp:function(xe,rn,On){(me!==xe||ge!==rn||He!==On)&&(i.stencilOp(xe,rn,On),me=xe,ge=rn,He=On)},setLocked:function(xe){O=xe},setClear:function(xe){sn!==xe&&(i.clearStencil(xe),sn=xe)},reset:function(){O=!1,ft=null,pt=null,Ot=null,It=null,me=null,ge=null,He=null,sn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,y=null,M=null,E=null,S=null,T=null,A=null,_=new ot(0,0,0),b=0,P=!1,D=null,H=null,k=null,L=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=W>=2);let B=null,X={},N=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),K=new ve().fromArray(N),Q=new ve().fromArray(q);function it(O,ft,pt,Ot){let It=new Uint8Array(4),me=i.createTexture();i.bindTexture(O,me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<pt;ge++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(ft,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(ft+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return me}let dt={};dt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(dt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ut(i.DEPTH_TEST),c.setFunc(Ga),Nt(!1),C(Su),ut(i.CULL_FACE),bt(zn);function ut(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Et(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Dt(O,ft){return f[O]!==ft?(i.bindFramebuffer(O,ft),f[O]=ft,n&&(O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft)),!0):!1}function $(O,ft){let pt=x,Ot=!1;if(O)if(pt=g.get(ft),pt===void 0&&(pt=[],g.set(ft,pt)),O.isWebGLMultipleRenderTargets){let It=O.texture;if(pt.length!==It.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ge=It.length;me<ge;me++)pt[me]=i.COLOR_ATTACHMENT0+me;pt.length=It.length,Ot=!0}}else pt[0]!==i.COLOR_ATTACHMENT0&&(pt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else pt[0]!==i.BACK&&(pt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function pe(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let mt={[ji]:i.FUNC_ADD,[Vp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};if(n)mt[wu]=i.MIN,mt[Au]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(mt[wu]=O.MIN_EXT,mt[Au]=O.MAX_EXT)}let Tt={[Xp]:i.ZERO,[$p]:i.ONE,[qp]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[Qp]:i.SRC_ALPHA_SATURATE,[jp]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[em]:i.ONE_MINUS_CONSTANT_COLOR,[nm]:i.CONSTANT_ALPHA,[im]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(O,ft,pt,Ot,It,me,ge,He,sn,xe){if(O===zn){p===!0&&(Et(i.BLEND),p=!1);return}if(p===!1&&(ut(i.BLEND),p=!0),O!==Gp){if(O!==v||xe!==P){if((y!==ji||S!==ji)&&(i.blendEquation(i.FUNC_ADD),y=ji,S=ji),xe)switch(O){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,E=null,T=null,A=null,_.set(0,0,0),b=0,v=O,P=xe}return}It=It||ft,me=me||pt,ge=ge||Ot,(ft!==y||It!==S)&&(i.blendEquationSeparate(mt[ft],mt[It]),y=ft,S=It),(pt!==M||Ot!==E||me!==T||ge!==A)&&(i.blendFuncSeparate(Tt[pt],Tt[Ot],Tt[me],Tt[ge]),M=pt,E=Ot,T=me,A=ge),(He.equals(_)===!1||sn!==b)&&(i.blendColor(He.r,He.g,He.b,sn),_.copy(He),b=sn),v=O,P=!1}function se(O,ft){O.side===Re?Et(i.CULL_FACE):ut(i.CULL_FACE);let pt=O.side===ke;ft&&(pt=!pt),Nt(pt),O.blending===Ai&&O.transparent===!1?bt(zn):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),o.setMask(O.colorWrite);let Ot=O.stencilWrite;l.setTest(Ot),Ot&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Y(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function C(O){O!==zp?(ut(i.CULL_FACE),O!==H&&(O===Su?i.cullFace(i.BACK):O===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),H=O}function w(O){O!==k&&(G&&i.lineWidth(O),k=O)}function Y(O,ft,pt){O?(ut(i.POLYGON_OFFSET_FILL),(L!==ft||U!==pt)&&(i.polygonOffset(ft,pt),L=ft,U=pt)):Et(i.POLYGON_OFFSET_FILL)}function tt(O){O?ut(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function nt(O){O===void 0&&(O=i.TEXTURE0+z-1),B!==O&&(i.activeTexture(O),B=O)}function rt(O,ft,pt){pt===void 0&&(B===null?pt=i.TEXTURE0+z-1:pt=B);let Ot=X[pt];Ot===void 0&&(Ot={type:void 0,texture:void 0},X[pt]=Ot),(Ot.type!==O||Ot.texture!==ft)&&(B!==pt&&(i.activeTexture(pt),B=pt),i.bindTexture(O,ft||dt[O]),Ot.type=O,Ot.texture=ft)}function yt(){let O=X[B];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(O){K.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function re(O){Q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function Se(O,ft){let pt=u.get(ft);pt===void 0&&(pt=new WeakMap,u.set(ft,pt));let Ot=pt.get(O);Ot===void 0&&(Ot=i.getUniformBlockIndex(ft,O.name),pt.set(O,Ot))}function Zt(O,ft){let Ot=u.get(ft).get(O);h.get(ft)!==Ot&&(i.uniformBlockBinding(ft,Ot,O.__bindingPointIndex),h.set(ft,Ot))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},B=null,X={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,y=null,M=null,E=null,S=null,T=null,A=null,_=new ot(0,0,0),b=0,P=!1,D=null,H=null,k=null,L=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:ut,disable:Et,bindFramebuffer:Dt,drawBuffers:$,useProgram:pe,setBlending:bt,setMaterial:se,setFlipSided:Nt,setCullFace:C,setLineWidth:w,setPolygonOffset:Y,setScissorTest:tt,activeTexture:nt,bindTexture:rt,unbindTexture:yt,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Ct,texImage3D:St,updateUBOMapping:Se,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:zt,texSubImage2D:Ut,texSubImage3D:$t,compressedTexSubImage2D:st,compressedTexSubImage3D:ce,scissor:Wt,viewport:re,reset:ct}}function ky(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return f?new OffscreenCanvas(C,w):Ja("canvas")}function x(C,w,Y,tt){let nt=1;if((C.width>tt||C.height>tt)&&(nt=tt/Math.max(C.width,C.height)),nt<1||w===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap){let rt=w?Za:Math.floor,yt=rt(nt*C.width),ht=rt(nt*C.height);u===void 0&&(u=g(yt,ht));let Mt=Y?g(yt,ht):u;return Mt.width=yt,Mt.height=ht,Mt.getContext("2d").drawImage(C,0,0,yt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+yt+"x"+ht+")."),Mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return Qc(C.width)&&Qc(C.height)}function p(C){return o?!1:C.wrapS!==Pn||C.wrapT!==Pn||C.minFilter!==cn&&C.minFilter!==Sn}function v(C,w){return C.generateMipmaps&&w&&C.minFilter!==cn&&C.minFilter!==Sn}function y(C){i.generateMipmap(C)}function M(C,w,Y,tt,nt=!1){if(o===!1)return w;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=w;if(w===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),w===i.RGBA){let yt=nt?Xa:ie.getTransfer(tt);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=yt===ue?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function E(C,w,Y){return v(C,Y)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Sn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){return C===cn||C===Ru||C===uc?i.NEAREST:i.LINEAR}function T(C){let w=C.target;w.removeEventListener("dispose",T),_(w),w.isVideoTexture&&h.delete(w)}function A(C){let w=C.target;w.removeEventListener("dispose",A),P(w)}function _(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Y=C.source,tt=d.get(Y);if(tt){let nt=tt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(C),Object.keys(tt).length===0&&d.delete(Y)}n.remove(C)}function b(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Y=C.source,tt=d.get(Y);delete tt[w.__cacheKey],a.memory.textures--}function P(C){let w=C.texture,Y=n.get(C),tt=n.get(w);if(tt.__webglTexture!==void 0&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(Y.__webglFramebuffer[nt]))for(let rt=0;rt<Y.__webglFramebuffer[nt].length;rt++)i.deleteFramebuffer(Y.__webglFramebuffer[nt][rt]);else i.deleteFramebuffer(Y.__webglFramebuffer[nt]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[nt])}else{if(Array.isArray(Y.__webglFramebuffer))for(let nt=0;nt<Y.__webglFramebuffer.length;nt++)i.deleteFramebuffer(Y.__webglFramebuffer[nt]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let nt=0;nt<Y.__webglColorRenderbuffer.length;nt++)Y.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[nt]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let nt=0,rt=w.length;nt<rt;nt++){let yt=n.get(w[nt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(w[nt])}n.remove(w),n.remove(C)}let D=0;function H(){D=0}function k(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function L(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function U(C,w){let Y=n.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){let tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,C,w);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function z(C,w){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){K(Y,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function G(C,w){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){K(Y,C,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function W(C,w){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Q(Y,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let F={[ai]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},B={[cn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[pm]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},X={[wm]:i.NEVER,[Lm]:i.ALWAYS,[Am]:i.LESS,[hf]:i.LEQUAL,[Rm]:i.EQUAL,[Im]:i.GEQUAL,[Cm]:i.GREATER,[Pm]:i.NOTEQUAL};function N(C,w,Y){if(Y?(i.texParameteri(C,i.TEXTURE_WRAP_S,F[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,F[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,F[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,B[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,B[w.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==Pn||w.wrapT!==Pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,S(w.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==cn&&w.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let tt=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===cn||w.minFilter!==uc&&w.minFilter!==wr||w.type===wi&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===un&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function q(C,w){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let tt=w.source,nt=d.get(tt);nt===void 0&&(nt={},d.set(tt,nt));let rt=L(w);if(rt!==C.__cacheKey){nt[rt]===void 0&&(nt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),nt[rt].usedTimes++;let yt=nt[C.__cacheKey];yt!==void 0&&(nt[C.__cacheKey].usedTimes--,yt.usedTimes===0&&b(w)),C.__cacheKey=rt,C.__webglTexture=nt[rt].texture}return Y}function K(C,w,Y){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let nt=q(C,w),rt=w.source;e.bindTexture(tt,C.__webglTexture,i.TEXTURE0+Y);let yt=n.get(rt);if(rt.version!==yt.__version||nt===!0){e.activeTexture(i.TEXTURE0+Y);let ht=ie.getPrimaries(ie.workingColorSpace),Mt=w.colorSpace===En?null:ie.getPrimaries(w.colorSpace),Ut=w.colorSpace===En||ht===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let $t=p(w)&&m(w.image)===!1,st=x(w.image,$t,!1,s.maxTextureSize);st=Nt(w,st);let ce=m(st)||o,Qt=r.convert(w.format,w.colorSpace),zt=r.convert(w.type),Ct=M(w.internalFormat,Qt,zt,w.colorSpace,w.isVideoTexture);N(tt,w,ce);let St,Wt=w.mipmaps,re=o&&w.isVideoTexture!==!0&&Ct!==cf,Se=yt.__version===void 0||nt===!0,Zt=E(w,st,ce);if(w.isDepthTexture)Ct=i.DEPTH_COMPONENT,o?w.type===wi?Ct=i.DEPTH_COMPONENT32F:w.type===Ti?Ct=i.DEPTH_COMPONENT24:w.type===ts?Ct=i.DEPTH24_STENCIL8:Ct=i.DEPTH_COMPONENT16:w.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===es&&Ct===i.DEPTH_COMPONENT&&w.type!==Ul&&w.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ti,zt=r.convert(w.type)),w.format===Vs&&Ct===i.DEPTH_COMPONENT&&(Ct=i.DEPTH_STENCIL,w.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ts,zt=r.convert(w.type))),Se&&(re?e.texStorage2D(i.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,Qt,zt,null));else if(w.isDataTexture)if(Wt.length>0&&ce){re&&Se&&e.texStorage2D(i.TEXTURE_2D,Zt,Ct,Wt[0].width,Wt[0].height);for(let ct=0,O=Wt.length;ct<O;ct++)St=Wt[ct],re?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,St.width,St.height,Qt,zt,St.data):e.texImage2D(i.TEXTURE_2D,ct,Ct,St.width,St.height,0,Qt,zt,St.data);w.generateMipmaps=!1}else re?(Se&&e.texStorage2D(i.TEXTURE_2D,Zt,Ct,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Qt,zt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,Qt,zt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Ct,Wt[0].width,Wt[0].height,st.depth);for(let ct=0,O=Wt.length;ct<O;ct++)St=Wt[ct],w.format!==In?Qt!==null?re?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,st.depth,Qt,St.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Ct,St.width,St.height,st.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,st.depth,Qt,zt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Ct,St.width,St.height,st.depth,0,Qt,zt,St.data)}else{re&&Se&&e.texStorage2D(i.TEXTURE_2D,Zt,Ct,Wt[0].width,Wt[0].height);for(let ct=0,O=Wt.length;ct<O;ct++)St=Wt[ct],w.format!==In?Qt!==null?re?e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,St.width,St.height,Qt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Ct,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,St.width,St.height,Qt,zt,St.data):e.texImage2D(i.TEXTURE_2D,ct,Ct,St.width,St.height,0,Qt,zt,St.data)}else if(w.isDataArrayTexture)re?(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Ct,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Qt,zt,st.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,Qt,zt,st.data);else if(w.isData3DTexture)re?(Se&&e.texStorage3D(i.TEXTURE_3D,Zt,Ct,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Qt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,Qt,zt,st.data);else if(w.isFramebufferTexture){if(Se)if(re)e.texStorage2D(i.TEXTURE_2D,Zt,Ct,st.width,st.height);else{let ct=st.width,O=st.height;for(let ft=0;ft<Zt;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ct,ct,O,0,Qt,zt,null),ct>>=1,O>>=1}}else if(Wt.length>0&&ce){re&&Se&&e.texStorage2D(i.TEXTURE_2D,Zt,Ct,Wt[0].width,Wt[0].height);for(let ct=0,O=Wt.length;ct<O;ct++)St=Wt[ct],re?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Qt,zt,St):e.texImage2D(i.TEXTURE_2D,ct,Ct,Qt,zt,St);w.generateMipmaps=!1}else re?(Se&&e.texStorage2D(i.TEXTURE_2D,Zt,Ct,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,zt,st)):e.texImage2D(i.TEXTURE_2D,0,Ct,Qt,zt,st);v(w,ce)&&y(tt),yt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,Y){if(w.image.length!==6)return;let tt=q(C,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let rt=n.get(nt);if(nt.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+Y);let yt=ie.getPrimaries(ie.workingColorSpace),ht=w.colorSpace===En?null:ie.getPrimaries(w.colorSpace),Mt=w.colorSpace===En||yt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,$t=w.image[0]&&w.image[0].isDataTexture,st=[];for(let ct=0;ct<6;ct++)!Ut&&!$t?st[ct]=x(w.image[ct],!1,!0,s.maxCubemapSize):st[ct]=$t?w.image[ct].image:w.image[ct],st[ct]=Nt(w,st[ct]);let ce=st[0],Qt=m(ce)||o,zt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),St=M(w.internalFormat,zt,Ct,w.colorSpace),Wt=o&&w.isVideoTexture!==!0,re=rt.__version===void 0||tt===!0,Se=E(w,ce,Qt);N(i.TEXTURE_CUBE_MAP,w,Qt);let Zt;if(Ut){Wt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,St,ce.width,ce.height);for(let ct=0;ct<6;ct++){Zt=st[ct].mipmaps;for(let O=0;O<Zt.length;O++){let ft=Zt[O];w.format!==In?zt!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O,St,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O,0,0,ft.width,ft.height,zt,Ct,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O,St,ft.width,ft.height,0,zt,Ct,ft.data)}}}else{Zt=w.mipmaps,Wt&&re&&(Zt.length>0&&Se++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,St,st[0].width,st[0].height));for(let ct=0;ct<6;ct++)if($t){Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,st[ct].width,st[ct].height,zt,Ct,st[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,St,st[ct].width,st[ct].height,0,zt,Ct,st[ct].data);for(let O=0;O<Zt.length;O++){let pt=Zt[O].image[ct].image;Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O+1,0,0,pt.width,pt.height,zt,Ct,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O+1,St,pt.width,pt.height,0,zt,Ct,pt.data)}}else{Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt,Ct,st[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,St,zt,Ct,st[ct]);for(let O=0;O<Zt.length;O++){let ft=Zt[O];Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O+1,0,0,zt,Ct,ft.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,O+1,St,zt,Ct,ft.image[ct])}}}v(w,Qt)&&y(i.TEXTURE_CUBE_MAP),rt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function it(C,w,Y,tt,nt,rt){let yt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),Mt=M(Y.internalFormat,yt,ht,Y.colorSpace);if(!n.get(w).__hasExternalTextures){let $t=Math.max(1,w.width>>rt),st=Math.max(1,w.height>>rt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,rt,Mt,$t,st,w.depth,0,yt,ht,null):e.texImage2D(nt,rt,Mt,$t,st,0,yt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,nt,n.get(Y).__webglTexture,0,Tt(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,nt,n.get(Y).__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let tt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||bt(w)){let nt=w.depthTexture;nt&&nt.isDepthTexture&&(nt.type===wi?tt=i.DEPTH_COMPONENT32F:nt.type===Ti&&(tt=i.DEPTH_COMPONENT24));let rt=Tt(w);bt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,tt,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,tt,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let tt=Tt(w);Y&&bt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,i.DEPTH24_STENCIL8,w.width,w.height):bt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let tt=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let nt=0;nt<tt.length;nt++){let rt=tt[nt],yt=r.convert(rt.format,rt.colorSpace),ht=r.convert(rt.type),Mt=M(rt.internalFormat,yt,ht,rt.colorSpace),Ut=Tt(w);Y&&bt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Mt,w.width,w.height):bt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let tt=n.get(w.depthTexture).__webglTexture,nt=Tt(w);if(w.depthTexture.format===es)bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Vs)bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Et(C){let w=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ut(w.__webglFramebuffer,C)}else if(Y){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]=i.createRenderbuffer(),dt(w.__webglDepthbuffer[tt],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),dt(w.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(C,w,Y){let tt=n.get(C);w!==void 0&&it(tt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Et(C)}function $(C){let w=C.texture,Y=n.get(C),tt=n.get(w);C.addEventListener("dispose",A),C.isWebGLMultipleRenderTargets!==!0&&(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++);let nt=C.isWebGLCubeRenderTarget===!0,rt=C.isWebGLMultipleRenderTargets===!0,yt=m(C)||o;if(nt){Y.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(o&&w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[ht]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)Y.__webglFramebuffer[ht][Mt]=i.createFramebuffer()}else Y.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)Y.__webglFramebuffer[ht]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(rt)if(s.drawBuffers){let ht=C.texture;for(let Mt=0,Ut=ht.length;Mt<Ut;Mt++){let $t=n.get(ht[Mt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&bt(C)===!1){let ht=rt?w:[w];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){let Ut=ht[Mt];Y.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt]);let $t=r.convert(Ut.format,Ut.colorSpace),st=r.convert(Ut.type),ce=M(Ut.internalFormat,$t,st,Ut.colorSpace,C.isXRRenderTarget===!0),Qt=Tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),N(i.TEXTURE_CUBE_MAP,w,yt);for(let ht=0;ht<6;ht++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)it(Y.__webglFramebuffer[ht][Mt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Mt);else it(Y.__webglFramebuffer[ht],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);v(w,yt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){let ht=C.texture;for(let Mt=0,Ut=ht.length;Mt<Ut;Mt++){let $t=ht[Mt],st=n.get($t);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),N(i.TEXTURE_2D,$t,yt),it(Y.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),v($t,yt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,tt.__webglTexture),N(ht,w,yt),o&&w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)it(Y.__webglFramebuffer[Mt],C,w,i.COLOR_ATTACHMENT0,ht,Mt);else it(Y.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ht,0);v(w,yt)&&y(ht),e.unbindTexture()}C.depthBuffer&&Et(C)}function pe(C){let w=m(C)||o,Y=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let tt=0,nt=Y.length;tt<nt;tt++){let rt=Y[tt];if(v(rt,w)){let yt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ht=n.get(rt).__webglTexture;e.bindTexture(yt,ht),y(yt),e.unbindTexture()}}}function mt(C){if(o&&C.samples>0&&bt(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Y=C.width,tt=C.height,nt=i.COLOR_BUFFER_BIT,rt=[],yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),Mt=C.isWebGLMultipleRenderTargets===!0;if(Mt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){rt.push(i.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&rt.push(yt);let $t=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if($t===!1&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Mt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Ut]),$t===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[yt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[yt])),Mt){let st=n.get(w[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,nt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Ut]);let $t=n.get(w[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function bt(C){let w=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function se(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Nt(C,w){let Y=C.colorSpace,tt=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Kc||Y!==oi&&Y!==En&&(ie.getTransfer(Y)===ue?o===!1?t.has("EXT_sRGB")===!0&&tt===In?(C.format=Kc,C.minFilter=Sn,C.generateMipmaps=!1):w=ja.sRGBToLinear(w):(tt!==In||nt!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}this.allocateTextureUnit=k,this.resetTextureUnits=H,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=Dt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=it,this.useMultisampledRTT=bt}function Dy(i,t,e){let n=e.isWebGL2;function s(r,a=En){let o,c=ie.getTransfer(a);if(r===Ci)return i.UNSIGNED_BYTE;if(r===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===sf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===mm)return i.BYTE;if(r===gm)return i.SHORT;if(r===Ul)return i.UNSIGNED_SHORT;if(r===ef)return i.INT;if(r===Ti)return i.UNSIGNED_INT;if(r===wi)return i.FLOAT;if(r===un)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===xm)return i.ALPHA;if(r===In)return i.RGBA;if(r===_m)return i.LUMINANCE;if(r===ym)return i.LUMINANCE_ALPHA;if(r===es)return i.DEPTH_COMPONENT;if(r===Vs)return i.DEPTH_STENCIL;if(r===Kc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===vm)return i.RED;if(r===rf)return i.RED_INTEGER;if(r===bm)return i.RG;if(r===af)return i.RG_INTEGER;if(r===of)return i.RGBA_INTEGER;if(r===dc||r===fc||r===pc||r===mc)if(c===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===dc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===dc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Cu||r===Pu||r===Iu||r===Lu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Cu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Iu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Lu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cf)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ku||r===Du)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ku)return c===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Du)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uu||r===Nu||r===Ou||r===Fu||r===Bu||r===zu||r===Hu||r===Gu||r===Vu||r===Wu||r===Xu||r===$u||r===qu||r===Yu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Uu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ou)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$u)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yu)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gc||r===Zu||r===Ju)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===gc)return c===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Zu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ju)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mm||r===ju||r===Ku||r===Qu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===gc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ju)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ku)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var dl=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uy={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fl=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=e.getContextAttributes(),m=null,p=null,v=[],y=[],M=new _t,E=null,S=new Le;S.layers.enable(1),S.viewport=new ve;let T=new Le;T.layers.enable(2),T.viewport=new ve;let A=[S,T],_=new dl;_.layers.enable(1),_.layers.enable(2);let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=v[N];return q===void 0&&(q=new Tr,v[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=v[N];return q===void 0&&(q=new Tr,v[N]=q),q.getGripSpace()},this.getHand=function(N){let q=v[N];return q===void 0&&(q=new Tr,v[N]=q),q.getHandSpace()};function D(N){let q=y.indexOf(N.inputSource);if(q===-1)return;let K=v[q];K!==void 0&&(K.update(N.inputSource,N.frame,l||a),K.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",k);for(let N=0;N<v.length;N++){let q=y[N];q!==null&&(y[N]=null,v[N].disconnect(q))}b=null,P=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",H),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new We(f.framebufferWidth,f.framebufferHeight,{format:In,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let q=null,K=null,Q=null;x.depth&&(Q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=x.stencil?Vs:es,K=x.stencil?ts:Ti);let it={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new We(d.textureWidth,d.textureHeight,{format:In,type:Ci,depthTexture:new ao(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let dt=t.properties.get(p);dt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(N){for(let q=0;q<N.removed.length;q++){let K=N.removed[q],Q=y.indexOf(K);Q>=0&&(y[Q]=null,v[Q].disconnect(K))}for(let q=0;q<N.added.length;q++){let K=N.added[q],Q=y.indexOf(K);if(Q===-1){for(let dt=0;dt<v.length;dt++)if(dt>=y.length){y.push(K),Q=dt;break}else if(y[dt]===null){y[dt]=K,Q=dt;break}if(Q===-1)break}let it=v[Q];it&&it.connect(K)}}let L=new I,U=new I;function z(N,q,K){L.setFromMatrixPosition(q.matrixWorld),U.setFromMatrixPosition(K.matrixWorld);let Q=L.distanceTo(U),it=q.projectionMatrix.elements,dt=K.projectionMatrix.elements,ut=it[14]/(it[10]-1),Et=it[14]/(it[10]+1),Dt=(it[9]+1)/it[5],$=(it[9]-1)/it[5],pe=(it[8]-1)/it[0],mt=(dt[8]+1)/dt[0],Tt=ut*pe,bt=ut*mt,se=Q/(-pe+mt),Nt=se*-pe;q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Nt),N.translateZ(se),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert();let C=ut+se,w=Et+se,Y=Tt-Nt,tt=bt+(Q-Nt),nt=Dt*Et/w*C,rt=$*Et/w*C;N.projectionMatrix.makePerspective(Y,tt,nt,rt,C,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}function G(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;_.near=T.near=S.near=N.near,_.far=T.far=S.far=N.far,(b!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,P=_.far);let q=N.parent,K=_.cameras;G(_,q);for(let Q=0;Q<K.length;Q++)G(K[Q],q);K.length===2?z(_,S,T):_.projectionMatrix.copy(S.projectionMatrix),W(N,_,q)};function W(N,q,K){K===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(K.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ar*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)};let F=null;function B(N,q){if(h=q.getViewerPose(l||a),g=q,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Q=!1;K.length!==_.cameras.length&&(_.cameras.length=0,Q=!0);for(let it=0;it<K.length;it++){let dt=K[it],ut=null;if(f!==null)ut=f.getViewport(dt);else{let Dt=u.getViewSubImage(d,dt);ut=Dt.viewport,it===0&&(t.setRenderTargetTextures(p,Dt.colorTexture,d.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(p))}let Et=A[it];Et===void 0&&(Et=new Le,Et.layers.enable(it),Et.viewport=new ve,A[it]=Et),Et.matrix.fromArray(dt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(dt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(ut.x,ut.y,ut.width,ut.height),it===0&&(_.matrix.copy(Et.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Q===!0&&_.cameras.push(Et)}}for(let K=0;K<v.length;K++){let Q=y[K],it=v[K];Q!==null&&it!==void 0&&it.update(Q,q,l||a)}F&&F(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let X=new pf;X.setAnimationLoop(B),this.setAnimationLoop=function(N){F=N},this.dispose=function(){}}};function Ny(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ff(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Oy(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,y){let M=y.program;n.uniformBlockBinding(v,M)}function l(v,y){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let M=i.createBuffer(),E=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,T=M.length;S<T;S++){let A=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,b=A.length;_<b;_++){let P=A[_];if(f(P,S,_,E)===!0){let D=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],k=0;for(let L=0;L<H.length;L++){let U=H[L],z=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+k,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,M,E){let S=v.value,T=y+"_"+M;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let A=E[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(v){let y=v.uniforms,M=0,E=16;for(let T=0,A=y.length;T<A;T++){let _=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,P=_.length;b<P;b++){let D=_[b],H=Array.isArray(D.value)?D.value:[D.value];for(let k=0,L=H.length;k<L;k++){let U=H[k],z=x(U),G=M%E;G!==0&&E-G<z.boundary&&(M+=E-G),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=z.storage}}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Cr=class{constructor(t={}){let{canvas:e=qm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=Ri,this.toneMappingExposure=1;let y=this,M=!1,E=0,S=0,T=null,A=-1,_=null,b=new ve,P=new ve,D=null,H=new ot(0),k=0,L=e.width,U=e.height,z=1,G=null,W=null,F=new ve(0,0,L,U),B=new ve(0,0,L,U),X=!1,N=new Rr,q=!1,K=!1,Q=null,it=new Bt,dt=new _t,ut=new I,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Dt(){return T===null?z:1}let $=n;function pe(R,V){for(let J=0;J<R.length;J++){let j=R[J],Z=e.getContext(j,V);if(Z!==null)return Z}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ft,!1),$===null){let V=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&V.shift(),$=pe(V,R),$===null)throw pe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let mt,Tt,bt,se,Nt,C,w,Y,tt,nt,rt,yt,ht,Mt,Ut,$t,st,ce,Qt,zt,Ct,St,Wt,re;function Se(){mt=new n_($),Tt=new Jx($,mt,t),mt.init(Tt),St=new Dy($,mt,Tt),bt=new Ly($,mt,Tt),se=new r_($),Nt=new vy,C=new ky($,mt,bt,Nt,Tt,St,se),w=new Kx(y),Y=new e_(y),tt=new f0($,Tt),Wt=new Yx($,mt,tt,Tt),nt=new i_($,tt,se,Wt),rt=new l_($,nt,tt,se),Qt=new c_($,Tt,C),$t=new jx(Nt),yt=new yy(y,w,Y,mt,Tt,Wt,$t),ht=new Ny(y,Nt),Mt=new My,Ut=new Ry(mt,Tt),ce=new qx(y,w,Y,bt,rt,d,c),st=new Iy(y,rt,Tt),re=new Oy($,se,Tt,bt),zt=new Zx($,mt,se,Tt),Ct=new s_($,mt,se,Tt),se.programs=yt.programs,y.capabilities=Tt,y.extensions=mt,y.properties=Nt,y.renderLists=Mt,y.shadowMap=st,y.state=bt,y.info=se}Se();let Zt=new fl(y,$);this.xr=Zt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(L,U,!1))},this.getSize=function(R){return R.set(L,U)},this.setSize=function(R,V,J=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,U=V,e.width=Math.floor(R*z),e.height=Math.floor(V*z),J===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(L*z,U*z).floor()},this.setDrawingBufferSize=function(R,V,J){L=R,U=V,z=J,e.width=Math.floor(R*J),e.height=Math.floor(V*J),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,V,J,j){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,V,J,j),bt.viewport(b.copy(F).multiplyScalar(z).floor())},this.getScissor=function(R){return R.copy(B)},this.setScissor=function(R,V,J,j){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,V,J,j),bt.scissor(P.copy(B).multiplyScalar(z).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(R){bt.setScissorTest(X=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){W=R},this.getClearColor=function(R){return R.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(R=!0,V=!0,J=!0){let j=0;if(R){let Z=!1;if(T!==null){let xt=T.texture.format;Z=xt===of||xt===af||xt===rf}if(Z){let xt=T.texture.type,At=xt===Ci||xt===Ti||xt===Ul||xt===ts||xt===nf||xt===sf,Lt=ce.getClearColor(),Ft=ce.getClearAlpha(),qt=Lt.r,Ht=Lt.g,Vt=Lt.b;At?(f[0]=qt,f[1]=Ht,f[2]=Vt,f[3]=Ft,$.clearBufferuiv($.COLOR,0,f)):(g[0]=qt,g[1]=Ht,g[2]=Vt,g[3]=Ft,$.clearBufferiv($.COLOR,0,g))}else j|=$.COLOR_BUFFER_BIT}V&&(j|=$.DEPTH_BUFFER_BIT),J&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Mt.dispose(),Ut.dispose(),Nt.dispose(),w.dispose(),Y.dispose(),rt.dispose(),Wt.dispose(),re.dispose(),yt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",sn),Zt.removeEventListener("sessionend",xe),Q&&(Q.dispose(),Q=null),rn.stop()};function ct(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=se.autoReset,V=st.enabled,J=st.autoUpdate,j=st.needsUpdate,Z=st.type;Se(),se.autoReset=R,st.enabled=V,st.autoUpdate=J,st.needsUpdate=j,st.type=Z}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let V=R.target;V.removeEventListener("dispose",pt),Ot(V)}function Ot(R){It(R),Nt.remove(R)}function It(R){let V=Nt.get(R).programs;V!==void 0&&(V.forEach(function(J){yt.releaseProgram(J)}),R.isShaderMaterial&&yt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,J,j,Z,xt){V===null&&(V=Et);let At=Z.isMesh&&Z.matrixWorld.determinant()<0,Lt=Rp(R,V,J,j,Z);bt.setMaterial(j,At);let Ft=J.index,qt=1;if(j.wireframe===!0){if(Ft=nt.getWireframeAttribute(J),Ft===void 0)return;qt=2}let Ht=J.drawRange,Vt=J.attributes.position,we=Ht.start*qt,mn=(Ht.start+Ht.count)*qt;xt!==null&&(we=Math.max(we,xt.start*qt),mn=Math.min(mn,(xt.start+xt.count)*qt)),Ft!==null?(we=Math.max(we,0),mn=Math.min(mn,Ft.count)):Vt!=null&&(we=Math.max(we,0),mn=Math.min(mn,Vt.count));let Ge=mn-we;if(Ge<0||Ge===1/0)return;Wt.setup(Z,j,Lt,J,Ft);let Jn,Me=zt;if(Ft!==null&&(Jn=tt.get(Ft),Me=Ct,Me.setIndex(Jn)),Z.isMesh)j.wireframe===!0?(bt.setLineWidth(j.wireframeLinewidth*Dt()),Me.setMode($.LINES)):Me.setMode($.TRIANGLES);else if(Z.isLine){let Jt=j.linewidth;Jt===void 0&&(Jt=1),bt.setLineWidth(Jt*Dt()),Z.isLineSegments?Me.setMode($.LINES):Z.isLineLoop?Me.setMode($.LINE_LOOP):Me.setMode($.LINE_STRIP)}else Z.isPoints?Me.setMode($.POINTS):Z.isSprite&&Me.setMode($.TRIANGLES);if(Z.isBatchedMesh)Me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)Me.renderInstances(we,Ge,Z.count);else if(J.isInstancedBufferGeometry){let Jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ac=Math.min(J.instanceCount,Jt);Me.renderInstances(we,Ge,ac)}else Me.render(we,Ge)};function me(R,V,J){R.transparent===!0&&R.side===Re&&R.forceSinglePass===!1?(R.side=ke,R.needsUpdate=!0,ha(R,V,J),R.side=Pi,R.needsUpdate=!0,ha(R,V,J),R.side=Re):ha(R,V,J)}this.compile=function(R,V,J=null){J===null&&(J=R),m=Ut.get(J),m.init(),v.push(m),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==J&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights(y._useLegacyLights);let j=new Set;return R.traverse(function(Z){let xt=Z.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let Lt=xt[At];me(Lt,J,Z),j.add(Lt)}else me(xt,J,Z),j.add(xt)}),v.pop(),m=null,j},this.compileAsync=function(R,V,J=null){let j=this.compile(R,V,J);return new Promise(Z=>{function xt(){if(j.forEach(function(At){Nt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){Z(R);return}setTimeout(xt,10)}mt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ge=null;function He(R){ge&&ge(R)}function sn(){rn.stop()}function xe(){rn.start()}let rn=new pf;rn.setAnimationLoop(He),typeof self!="undefined"&&rn.setContext(self),this.setAnimationLoop=function(R){ge=R,Zt.setAnimationLoop(R),R===null?rn.stop():rn.start()},Zt.addEventListener("sessionstart",sn),Zt.addEventListener("sessionend",xe),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(V),V=Zt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,V,T),m=Ut.get(R,v.length),m.init(),v.push(m),it.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),N.setFromProjectionMatrix(it),K=this.localClippingEnabled,q=$t.init(this.clippingPlanes,K),x=Mt.get(R,p.length),x.init(),p.push(x),On(R,V,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(G,W),this.info.render.frame++,q===!0&&$t.beginShadows();let J=m.state.shadowsArray;if(st.render(J,R,V),q===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(x,R),m.setupLights(y._useLegacyLights),V.isArrayCamera){let j=V.cameras;for(let Z=0,xt=j.length;Z<xt;Z++){let At=j[Z];gu(x,R,At,At.viewport)}}else gu(x,R,V);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,V),Wt.resetDefaultState(),A=-1,_=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function On(R,V,J,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||N.intersectsSprite(R)){j&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let At=rt.update(R),Lt=R.material;Lt.visible&&x.push(R,At,Lt,J,ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||N.intersectsObject(R))){let At=rt.update(R),Lt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ut.copy(At.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Lt)){let Ft=At.groups;for(let qt=0,Ht=Ft.length;qt<Ht;qt++){let Vt=Ft[qt],we=Lt[Vt.materialIndex];we&&we.visible&&x.push(R,At,we,J,ut.z,Vt)}}else Lt.visible&&x.push(R,At,Lt,J,ut.z,null)}}let xt=R.children;for(let At=0,Lt=xt.length;At<Lt;At++)On(xt[At],V,J,j)}function gu(R,V,J,j){let Z=R.opaque,xt=R.transmissive,At=R.transparent;m.setupLightsView(J),q===!0&&$t.setGlobalState(y.clippingPlanes,J),xt.length>0&&Ap(Z,xt,V,J),j&&bt.viewport(b.copy(j)),Z.length>0&&la(Z,V,J),xt.length>0&&la(xt,V,J),At.length>0&&la(At,V,J),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ap(R,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let xt=Tt.isWebGL2;Q===null&&(Q=new We(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")?un:Ci,minFilter:wr,samples:xt?4:0})),y.getDrawingBufferSize(dt),xt?Q.setSize(dt.x,dt.y):Q.setSize(Za(dt.x),Za(dt.y));let At=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(H),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear();let Lt=y.toneMapping;y.toneMapping=Ri,la(R,J,j),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q);let Ft=!1;for(let qt=0,Ht=V.length;qt<Ht;qt++){let Vt=V[qt],we=Vt.object,mn=Vt.geometry,Ge=Vt.material,Jn=Vt.group;if(Ge.side===Re&&we.layers.test(j.layers)){let Me=Ge.side;Ge.side=ke,Ge.needsUpdate=!0,xu(we,J,j,mn,Ge,Jn),Ge.side=Me,Ge.needsUpdate=!0,Ft=!0}}Ft===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q)),y.setRenderTarget(At),y.setClearColor(H,k),y.toneMapping=Lt}function la(R,V,J){let j=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,xt=R.length;Z<xt;Z++){let At=R[Z],Lt=At.object,Ft=At.geometry,qt=j===null?At.material:j,Ht=At.group;Lt.layers.test(J.layers)&&xu(Lt,V,J,Ft,qt,Ht)}}function xu(R,V,J,j,Z,xt){R.onBeforeRender(y,V,J,j,Z,xt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(y,V,J,j,R,xt),Z.transparent===!0&&Z.side===Re&&Z.forceSinglePass===!1?(Z.side=ke,Z.needsUpdate=!0,y.renderBufferDirect(J,V,j,Z,R,xt),Z.side=Pi,Z.needsUpdate=!0,y.renderBufferDirect(J,V,j,Z,R,xt),Z.side=Re):y.renderBufferDirect(J,V,j,Z,R,xt),R.onAfterRender(y,V,J,j,Z,xt)}function ha(R,V,J){V.isScene!==!0&&(V=Et);let j=Nt.get(R),Z=m.state.lights,xt=m.state.shadowsArray,At=Z.state.version,Lt=yt.getParameters(R,Z.state,xt,V,J),Ft=yt.getProgramCacheKey(Lt),qt=j.programs;j.environment=R.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(R.isMeshStandardMaterial?Y:w).get(R.envMap||j.environment),qt===void 0&&(R.addEventListener("dispose",pt),qt=new Map,j.programs=qt);let Ht=qt.get(Ft);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===At)return yu(R,Lt),Ht}else Lt.uniforms=yt.getUniforms(R),R.onBuild(J,Lt,y),R.onBeforeCompile(Lt,y),Ht=yt.acquireProgram(Lt,Ft),qt.set(Ft,Ht),j.uniforms=Lt.uniforms;let Vt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=$t.uniform),yu(R,Lt),j.needsLights=Pp(R),j.lightsStateVersion=At,j.needsLights&&(Vt.ambientLightColor.value=Z.state.ambient,Vt.lightProbe.value=Z.state.probe,Vt.directionalLights.value=Z.state.directional,Vt.directionalLightShadows.value=Z.state.directionalShadow,Vt.spotLights.value=Z.state.spot,Vt.spotLightShadows.value=Z.state.spotShadow,Vt.rectAreaLights.value=Z.state.rectArea,Vt.ltc_1.value=Z.state.rectAreaLTC1,Vt.ltc_2.value=Z.state.rectAreaLTC2,Vt.pointLights.value=Z.state.point,Vt.pointLightShadows.value=Z.state.pointShadow,Vt.hemisphereLights.value=Z.state.hemi,Vt.directionalShadowMap.value=Z.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Vt.spotShadowMap.value=Z.state.spotShadowMap,Vt.spotLightMatrix.value=Z.state.spotLightMatrix,Vt.spotLightMap.value=Z.state.spotLightMap,Vt.pointShadowMap.value=Z.state.pointShadowMap,Vt.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function _u(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=zs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function yu(R,V){let J=Nt.get(R);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Rp(R,V,J,j,Z){V.isScene!==!0&&(V=Et),C.resetTextureUnits();let xt=V.fog,At=j.isMeshStandardMaterial?V.environment:null,Lt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oi,Ft=(j.isMeshStandardMaterial?Y:w).get(j.envMap||At),qt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ht=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!J.morphAttributes.position,we=!!J.morphAttributes.normal,mn=!!J.morphAttributes.color,Ge=Ri;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ge=y.toneMapping);let Jn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Me=Jn!==void 0?Jn.length:0,Jt=Nt.get(j),ac=m.state.lights;if(q===!0&&(K===!0||R!==_)){let bn=R===_&&j.id===A;$t.setState(j,R,bn)}let Ee=!1;j.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==ac.state.version||Jt.outputColorSpace!==Lt||Z.isBatchedMesh&&Jt.batching===!1||!Z.isBatchedMesh&&Jt.batching===!0||Z.isInstancedMesh&&Jt.instancing===!1||!Z.isInstancedMesh&&Jt.instancing===!0||Z.isSkinnedMesh&&Jt.skinning===!1||!Z.isSkinnedMesh&&Jt.skinning===!0||Z.isInstancedMesh&&Jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Jt.instancingColor===!1&&Z.instanceColor!==null||Jt.envMap!==Ft||j.fog===!0&&Jt.fog!==xt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==$t.numPlanes||Jt.numIntersection!==$t.numIntersection)||Jt.vertexAlphas!==qt||Jt.vertexTangents!==Ht||Jt.morphTargets!==Vt||Jt.morphNormals!==we||Jt.morphColors!==mn||Jt.toneMapping!==Ge||Tt.isWebGL2===!0&&Jt.morphTargetsCount!==Me)&&(Ee=!0):(Ee=!0,Jt.__version=j.version);let Wi=Jt.currentProgram;Ee===!0&&(Wi=ha(j,V,Z));let vu=!1,hr=!1,oc=!1,Je=Wi.getUniforms(),Xi=Jt.uniforms;if(bt.useProgram(Wi.program)&&(vu=!0,hr=!0,oc=!0),j.id!==A&&(A=j.id,hr=!0),vu||_!==R){Je.setValue($,"projectionMatrix",R.projectionMatrix),Je.setValue($,"viewMatrix",R.matrixWorldInverse);let bn=Je.map.cameraPosition;bn!==void 0&&bn.setValue($,ut.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&Je.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue($,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,hr=!0,oc=!0)}if(Z.isSkinnedMesh){Je.setOptional($,Z,"bindMatrix"),Je.setOptional($,Z,"bindMatrixInverse");let bn=Z.skeleton;bn&&(Tt.floatVertexTextures?(bn.boneTexture===null&&bn.computeBoneTexture(),Je.setValue($,"boneTexture",bn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Je.setOptional($,Z,"batchingTexture"),Je.setValue($,"batchingTexture",Z._matricesTexture,C));let cc=J.morphAttributes;if((cc.position!==void 0||cc.normal!==void 0||cc.color!==void 0&&Tt.isWebGL2===!0)&&Qt.update(Z,J,Wi),(hr||Jt.receiveShadow!==Z.receiveShadow)&&(Jt.receiveShadow=Z.receiveShadow,Je.setValue($,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xi.envMap.value=Ft,Xi.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),hr&&(Je.setValue($,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&Cp(Xi,oc),xt&&j.fog===!0&&ht.refreshFogUniforms(Xi,xt),ht.refreshMaterialUniforms(Xi,j,z,U,Q),zs.upload($,_u(Jt),Xi,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zs.upload($,_u(Jt),Xi,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue($,"center",Z.center),Je.setValue($,"modelViewMatrix",Z.modelViewMatrix),Je.setValue($,"normalMatrix",Z.normalMatrix),Je.setValue($,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let bn=j.uniformsGroups;for(let lc=0,Ip=bn.length;lc<Ip;lc++)if(Tt.isWebGL2){let bu=bn[lc];re.update(bu,Wi),re.bind(bu,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function Cp(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Pp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,V,J){Nt.get(R.texture).__webglTexture=V,Nt.get(R.depthTexture).__webglTexture=J;let j=Nt.get(R);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,V){let J=Nt.get(R);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,J=0){T=R,E=V,S=J;let j=!0,Z=null,xt=!1,At=!1;if(R){let Ft=Nt.get(R);Ft.__useDefaultFramebuffer!==void 0?(bt.bindFramebuffer($.FRAMEBUFFER,null),j=!1):Ft.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ft.__hasExternalTextures&&C.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);let qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(At=!0);let Ht=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[V])?Z=Ht[V][J]:Z=Ht[V],xt=!0):Tt.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?Z=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?Z=Ht[J]:Z=Ht,b.copy(R.viewport),P.copy(R.scissor),D=R.scissorTest}else b.copy(F).multiplyScalar(z).floor(),P.copy(B).multiplyScalar(z).floor(),D=X;if(bt.bindFramebuffer($.FRAMEBUFFER,Z)&&Tt.drawBuffers&&j&&bt.drawBuffers(R,Z),bt.viewport(b),bt.scissor(P),bt.setScissorTest(D),xt){let Ft=Nt.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ft.__webglTexture,J)}else if(At){let Ft=Nt.get(R.texture),qt=V||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ft.__webglTexture,J||0,qt)}A=-1},this.readRenderTargetPixels=function(R,V,J,j,Z,xt,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){bt.bindFramebuffer($.FRAMEBUFFER,Lt);try{let Ft=R.texture,qt=Ft.format,Ht=Ft.type;if(qt!==In&&St.convert(qt)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Vt=Ht===un&&(mt.has("EXT_color_buffer_half_float")||Tt.isWebGL2&&mt.has("EXT_color_buffer_float"));if(Ht!==Ci&&St.convert(Ht)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===wi&&(Tt.isWebGL2||mt.has("OES_texture_float")||mt.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&J>=0&&J<=R.height-Z&&$.readPixels(V,J,j,Z,St.convert(qt),St.convert(Ht),xt)}finally{let Ft=T!==null?Nt.get(T).__webglFramebuffer:null;bt.bindFramebuffer($.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(R,V,J=0){let j=Math.pow(2,-J),Z=Math.floor(V.image.width*j),xt=Math.floor(V.image.height*j);C.setTexture2D(V,0),$.copyTexSubImage2D($.TEXTURE_2D,J,0,0,R.x,R.y,Z,xt),bt.unbindTexture()},this.copyTextureToTexture=function(R,V,J,j=0){let Z=V.image.width,xt=V.image.height,At=St.convert(J.format),Lt=St.convert(J.type);C.setTexture2D(J,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment),V.isDataTexture?$.texSubImage2D($.TEXTURE_2D,j,R.x,R.y,Z,xt,At,Lt,V.image.data):V.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,j,R.x,R.y,V.mipmaps[0].width,V.mipmaps[0].height,At,V.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,j,R.x,R.y,At,Lt,V.image),j===0&&J.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,J,j,Z=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=R.max.x-R.min.x+1,At=R.max.y-R.min.y+1,Lt=R.max.z-R.min.z+1,Ft=St.convert(j.format),qt=St.convert(j.type),Ht;if(j.isData3DTexture)C.setTexture3D(j,0),Ht=$.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)C.setTexture2DArray(j,0),Ht=$.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,j.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,j.unpackAlignment);let Vt=$.getParameter($.UNPACK_ROW_LENGTH),we=$.getParameter($.UNPACK_IMAGE_HEIGHT),mn=$.getParameter($.UNPACK_SKIP_PIXELS),Ge=$.getParameter($.UNPACK_SKIP_ROWS),Jn=$.getParameter($.UNPACK_SKIP_IMAGES),Me=J.isCompressedTexture?J.mipmaps[Z]:J.image;$.pixelStorei($.UNPACK_ROW_LENGTH,Me.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Me.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,R.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,R.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,R.min.z),J.isDataTexture||J.isData3DTexture?$.texSubImage3D(Ht,Z,V.x,V.y,V.z,xt,At,Lt,Ft,qt,Me.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D(Ht,Z,V.x,V.y,V.z,xt,At,Lt,Ft,Me.data)):$.texSubImage3D(Ht,Z,V.x,V.y,V.z,xt,At,Lt,Ft,qt,Me),$.pixelStorei($.UNPACK_ROW_LENGTH,Vt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,we),$.pixelStorei($.UNPACK_SKIP_PIXELS,mn),$.pixelStorei($.UNPACK_SKIP_ROWS,Ge),$.pixelStorei($.UNPACK_SKIP_IMAGES,Jn),Z===0&&j.generateMipmaps&&$.generateMipmap(Ht),bt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,bt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ol?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===xo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ae?ns:lf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ns?Ae:oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},pl=class extends Cr{};pl.prototype.isWebGL1Renderer=!0;var is=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},li=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new I,oo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hi=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,gr=new I,ks=new I,Ds=new I,Us=new _t,xr=new _t,vf=new Bt,Da=new I,_r=new I,Ua=new I,Vd=new _t,zc=new _t,Wd=new _t,ki=class extends Ye{constructor(t=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new oo(n,3,0,!1)),Ls.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Na(Da.set(-.5,-.5,0),Ds,a,ks,s,r),Na(_r.set(.5,-.5,0),Ds,a,ks,s,r),Na(Ua.set(.5,.5,0),Ds,a,ks,s,r),Vd.set(0,0),zc.set(1,0),Wd.set(1,1);let o=t.ray.intersectTriangle(Da,_r,Ua,!1,gr);if(o===null&&(Na(_r.set(-.5,.5,0),Ds,a,ks,s,r),zc.set(0,1),o=t.ray.intersectTriangle(Da,Ua,_r,!1,gr),o===null))return;let c=t.ray.origin.distanceTo(gr);c<t.near||c>t.far||e.push({distance:c,point:gr.clone(),uv:Qi.getInterpolation(gr,Da,_r,Ua,Vd,zc,Wd,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Na(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Us.x-s*Us.y,xr.y=s*Us.x+r*Us.y):xr.copy(Us),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(vf)}var co=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Bt,Xd=new Bt,Oa=[],$d=new ci,Fy=new Bt,yr=new at,vr=new Li,dn=class extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),$d.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),vr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Xd.multiplyMatrices(n,Ns),yr.matrixWorld=Xd,yr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){let c=Oa[a];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Di=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qd=new Bt,gl=new to,Fa=new Li,Ba=new I,ui=class extends Ye{constructor(t=new te,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;qd.copy(s).invert(),gl.copy(t.ray).applyMatrix4(qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Ba.fromBufferAttribute(u,m),Yd(Ba,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ba.fromBufferAttribute(u,g),Yd(Ba,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yd(i,t,e,n,s,r,a){let o=gl.distanceSqToPoint(i);if(o<e){let c=new I;gl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var Ui=class extends Tn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new _t:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new Bt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function zl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var za=new I,Hc=new zl,Gc=new zl,Vc=new zl,lo=class extends xl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Gc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Vc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Gc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Hc.calc(c),Gc.calc(c),Vc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var wn=class i extends te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new _t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function v(){let M=new I,E=new I,S=0,T=(e-t)/n;for(let A=0;A<=r;A++){let _=[],b=A/r,P=b*(e-t)+t;for(let D=0;D<=s;D++){let H=D/s,k=H*c+o,L=Math.sin(k),U=Math.cos(k);E.x=P*L,E.y=-b*n+m,E.z=P*U,u.push(E.x,E.y,E.z),M.set(L,T,U).normalize(),d.push(M.x,M.y,M.z),f.push(H,1-b),_.push(g++)}x.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let b=x[_][A],P=x[_+1][A],D=x[_+1][A+1],H=x[_][A+1];h.push(b,P,H),h.push(P,D,H),S+=6}l.addGroup(p,S,0),p+=S}function y(M){let E=g,S=new _t,T=new I,A=0,_=M===!0?t:e,b=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let k=D/s*c+o,L=Math.cos(k),U=Math.sin(k);T.x=_*U,T.y=m*b,T.z=_*L,u.push(T.x,T.y,T.z),d.push(0,b,0),S.x=L*.5+.5,S.y=U*.5*b+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let H=E+D,k=P+D;M===!0?h.push(k,k+1,H):h.push(k+1,k,H),A+=3}l.addGroup(p,A,M===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xe=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class i extends te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,M=new I,E=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],M),f(e[S+2],E),c(y,M,E,v)}function c(v,y,M,E){let S=E+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let _=v.clone().lerp(M,A/S),b=y.clone().lerp(M,A/S),P=S-A;for(let D=0;D<=P;D++)D===0&&A===S?T[A][D]=_:T[A][D]=_.clone().lerp(b,D/P)}for(let A=0;A<S;A++)for(let _=0;_<2*(S-A)-1;_++){let b=Math.floor(_/2);_%2===0?(d(T[A][b+1]),d(T[A+1][b]),d(T[A][b])):(d(T[A][b+1]),d(T[A+1][b+1]),d(T[A+1][b]))}}function l(v){let y=new I;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let M=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(M,1-E)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],M=a[v+2],E=a[v+4],S=Math.max(y,M,E),T=Math.min(y,M,E);S>.9&&T<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let v=new I,y=new I,M=new I,E=new I,S=new _t,T=new _t,A=new _t;for(let _=0,b=0;_<r.length;_+=9,b+=6){v.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),S.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),E.copy(v).add(y).add(M).divideScalar(3);let P=m(E);x(S,b+0,v,P),x(T,b+2,y,P),x(A,b+4,M,P)}}function x(v,y,M,E){E<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},qs=class i extends Pr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var di=class i extends Pr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ni=class i extends Pr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ho=class i extends te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new I,g=new _t;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,M=v+n+1,E=v+n+2,S=v+1;o.push(y,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qe=class i extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+M,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],M=h[p][v],E=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&f.push(y,M,S),(p!==n-1||c<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class i extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var uo=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pi=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function By(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ed:r=t,o=2*e-n;break;case nd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ed:a=t,c=2*n-e;break;case nd:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[l+E]+y*a[c+E]+M*a[u+E];return r}},yl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},vl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&By(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Wa;var ss=class extends kn{};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Va;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends kn{};bl.prototype.ValueTypeName="color";var Ml=class extends kn{};Ml.prototype.ValueTypeName="number";var Sl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)be.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ir=class extends kn{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=Wa;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends kn{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Va;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends kn{};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},zy=new Tl,wl=class{constructor(t){this.manager=t!==void 0?t:zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},as=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wc=new Bt,Zd=new I,Jd=new I,fo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jd=new Bt,br=new I,Xc=new I,Al=class extends fo{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),n.position.copy(br),Xc.copy(n.position),Xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xc),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},po=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends fo{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Kd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Kd(){return(typeof performance=="undefined"?Date:performance).now()}var Hl="\\[\\]\\.:\\/",Hy=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",Gy="[^"+Hl.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Wy=/(WCOD+)?/.source.replace("WCOD",Gy),Xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),qy=new RegExp("^"+Vy+Wy+Xy+$y+"$"),Yy=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hy,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Cl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ee=[{id:"kessler",name:"Kessler",color:"#d6202a",accent:"#ffffff",stats:{speed:3,accel:3,handling:3,weight:3},desc:"Allrounder"},{id:"moretti",name:"Moretti",color:"#1f4fd6",accent:"#ffd23a",stats:{speed:2,accel:4,handling:5,weight:1},desc:"Kurvenspezialist"},{id:"tanaka",name:"Tanaka",color:"#e8e8ec",accent:"#d6202a",stats:{speed:3,accel:4,handling:4,weight:2},desc:"Techniker"},{id:"novak",name:"Novak",color:"#1d1f25",accent:"#ffb040",stats:{speed:4,accel:2,handling:2,weight:5},desc:"Schwergewicht"},{id:"silva",name:"Silva",color:"#e0b020",accent:"#222222",stats:{speed:5,accel:2,handling:3,weight:2},desc:"Topspeed"},{id:"dubois",name:"Dubois",color:"#5a3aa8",accent:"#ffffff",stats:{speed:4,accel:3,handling:2,weight:3},desc:"Vollgas"},{id:"lindqvist",name:"Lindqvist",color:"#1f8a5a",accent:"#ffffff",stats:{speed:2,accel:5,handling:4,weight:1},desc:"Blitzstart"},{id:"okafor",name:"Okafor",color:"#e06a1a",accent:"#ffffff",stats:{speed:5,accel:1,handling:2,weight:5},desc:"Kraftpaket"}],Oi={50:{label:"50 ccm",speed:23,ai:.86},100:{label:"100 ccm",speed:28,ai:.94},150:{label:"150 ccm",speed:33,ai:1}},js={meadow:{sky:["#3d8be0","#9fd2ff","#e9f6ff"],fog:"#b9d3ea",fogNear:260,fogFar:1300,ground:"grass",asphalt:"#3b3f47",line:"#ffffff",curb:["#e5322d","#ffffff"],barrier:["#e5322d","#f4f4f4"],post:"#9aa0a8",sun:"#fff1d6",sunI:2.3,hemi:["#cfe2f5","#52704a"],hemiI:1,mountains:["#6f8a7e","#8a9cb2"],sunSky:{elev:38,az:130,turb:6,ray:1.6},decor:[],props:"meadow"},desert:{sky:["#2f7fd6","#f7c58a","#ffe7c2"],fog:"#e6c7a2",fogNear:240,fogFar:1200,ground:"sand",asphalt:"#4a4440",line:"#fff4dc",curb:["#ff8a1c","#ffffff"],barrier:["#ff8a1c","#3a2a1c"],post:"#7a5a3a",sun:"#ffe2b0",sunI:3,hemi:["#ffe6c4","#b5703a"],hemiI:1,mountains:["#c0683a","#d98c55"],sunSky:{elev:16,az:230,turb:10,ray:2.4},decor:[],props:"desert"},snow:{sky:["#5a7fb4","#bcd2ec","#f2f7ff"],fog:"#c3d3e6",fogNear:200,fogFar:1100,ground:"snow",asphalt:"#3c4350",line:"#dff3ff",curb:["#2f6bff","#ffffff"],barrier:["#2f6bff","#ffffff"],post:"#6f7f99",sun:"#fff6ea",sunI:2,hemi:["#dbe8fa","#7d8fa8"],hemiI:.95,mountains:["#ffffff","#9fb5d4"],sunSky:{elev:26,az:160,turb:3,ray:1.2},decor:[],props:"snow",snowfall:!0},city:{sky:["#05030f","#1b0f3d","#3a1760"],fog:"#1a0f33",fogNear:120,fogFar:650,ground:"city",asphalt:"#22242e",line:"#47f0ff",curb:["#ff2bd6","#2b2b40"],barrier:["#ff2bd6","#141428"],post:"#3a3a58",sun:"#c4bcff",sunI:1.7,hemi:["#9a90ff","#2a2050"],hemiI:1.9,mountains:["#160c2e","#2a1550"],decor:[["building",0]],props:"city",night:!0,neon:"#47f0ff"},beach:{sky:["#1d86e0","#86d6ff","#eafcff"],fog:"#bfe9f6",fogNear:240,fogFar:1250,set:"beach",tex:"beach",ground:"sand",asphalt:"#45474e",line:"#ffffff",curb:["#18c6c0","#ffffff"],terrain:[14267514,10127978],rockColor:10129544,barrier:["#18c6c0","#ffffff"],post:"#a08a6a",sun:"#fff4da",sunI:2.6,hemi:["#d8f2ff","#b89a6a"],hemiI:1.05,mountains:["#3f8a4a","#5a9a5a"],sunSky:{elev:50,az:150,turb:4,ray:1.4},decor:[],props:"beach",sink:{from:22,depth:8},water:{y:-1.8,color:"#1fb2cf"}},jungle:{sky:["#3d7fb0","#a6d8c6","#eef7e4"],fog:"#a6c8ae",fogNear:150,fogFar:900,set:"jungle",tex:"jungle",ground:"grass",asphalt:"#3c3a38",line:"#f4ecd0",curb:["#d9a020","#2a3a22"],terrain:[6986314,7240282],barrier:["#d9a020","#2a3a22"],post:"#6a5a40",sun:"#fff0cc",sunI:2.1,hemi:["#d0ecd4","#3a5a2a"],hemiI:1.05,mountains:["#3a6a3a","#4f7f45"],sunSky:{elev:44,az:100,turb:9,ray:2},decor:[],props:"jungle"},volcano:{sky:["#1a0806","#6a1e10","#e8763a"],fog:"#6a2c1c",fogNear:140,fogFar:950,set:"volcano",tex:"ash",ground:"sand",asphalt:"#2c2a2c",line:"#ffcf6a",curb:["#ff5a1a","#1a1a1e"],terrain:[4865082,2761252],barrier:["#ff5a1a","#1a1a1e"],post:"#3a3236",sun:"#ffb070",sunI:2,hemi:["#ff9a6a","#3a1a14"],hemiI:1.4,mountains:["#3a2622","#4a2e26"],decor:[],props:"volcano",sink:{from:20,depth:7},water:{y:-1.6,color:"#ff5a10",lava:!0},embers:!0,noClouds:!0,rockColor:2761252},space:{sky:["#010108","#0a0a2a","#1e1446"],fog:"#0c0a24",fogNear:160,fogFar:900,set:"space",tex:"metal",ground:"city",asphalt:"#262a36",line:"#ffb040",curb:["#ffb040","#262a36"],barrier:["#ffb040","#1a1c28"],post:"#3a3e52",sun:"#d6dcff",sunI:1.9,hemi:["#a8b0ff","#2a2a48"],hemiI:1.6,mountains:["#14122a","#201a3a"],decor:[],props:"space",night:!0,neon:"#ffb040",gravity:20}},Dn=[{id:"sonnental",name:"Sonnental-Ring",theme:"meadow",width:15,shoulder:7,laps:2,closed:!0,medal:[95.4,101.2,108],zones:[["mud",.16,1,30],["mud",.44,-1,30],["mud",.71,1,34],["ring",.58,0]],points:[[0,0,0],[130,0,0],[215,-12,2],[280,25,5],[292,95,7],[255,140,7],[200,130,5],[165,92,4],[112,106,3],[92,165,4],[135,222,7],[215,240,9],[285,236,8],[330,282,6],[305,342,4],[220,362,2],[120,340,1],[40,298,0],[-35,322,2],[-115,300,4],[-150,232,3],[-110,170,1],[-160,108,0],[-150,38,0],[-85,0,0]],items:[.1,.3,.52,.74,.9],pads:[[.04,-.35],[.45,.35],[.82,0]],jumps:[[.36,1.7,9],[.66,1.4,8]]},{id:"canyon",name:"Canyon-Etappe",theme:"desert",width:15,shoulder:7,laps:1,closed:!1,medal:[54.9,58.3,62.2],zones:[["sand",.12,1,34],["sand",.34,-1,34],["sand",.6,1,30],["ring",.46,0],["ring",.8,0]],points:[[0,0,0],[150,10,0],[250,60,2],[282,150,4],[232,228,3],[250,318,1],[340,368,0],[440,338,2],[520,378,5],[540,468,3],[470,540,0],[380,580,0],[330,660,2],[380,740,4],[480,762,2],[580,722,0],[680,760,1],[760,840,0],[805,930,2],[765,1012,0],[665,1040,1],[580,1105,3],[560,1200,0]],items:[.08,.24,.42,.6,.78],pads:[[.15,.3],[.5,-.3],[.88,0]],jumps:[[.2,1.8,9],[.47,2.2,10],[.7,1.6,8],[.93,2,9]]},{id:"gletscher",name:"Gletscher-Pass",theme:"snow",width:15,shoulder:7,laps:1,closed:!1,medal:[62.2,65.9,70.3],zones:[["ice",.12,0,40],["ice",.32,-1,36],["ice",.52,1,36],["ice",.74,0,40]],points:[[0,0,92],[200,0,81.5],[262,3,79.1],[302,8,77.7],[326,22,76.9],[332,36,76.5],[326,50,76.2],[302,64,75.5],[262,68,74.7],[200,66,73.5],[80,60,71],[18,72,69.2],[-2,108,67.9],[24,140,66.2],[120,134,61.7],[250,138,54.5],[330,162,49.8],[352,222,46.5],[302,282,43.2],[200,292,39.9],[100,302,37.6],[0,330,35.7],[-60,390,33.7],[-20,452,31.5],[80,472,27.2],[200,472,20.9],[300,482,15.2],[385,520,10.2],[405,590,7],[360,645,4.4],[270,660,2],[170,655,0]],items:[.1,.27,.45,.63,.82],pads:[[.2,.3],[.58,-.3]],jumps:[[.34,1.6,8],[.56,2,9],[.76,1.8,9],[.92,1.5,8]]},{id:"neon",name:"Neon-City",theme:"city",width:15,shoulder:6,laps:3,closed:!0,medal:[97.6,103.5,110.4],zones:[["ring",.14,0],["ring",.4,1],["ring",.66,-1],["ring",.88,0]],points:[[0,0,0],[170,0,0],[215,18,0],[228,62,0],[228,120,0],[250,158,0],[300,168,0],[340,195,0],[345,250,0],[315,290,0],[255,298,0],[205,282,0],[150,290,0],[110,318,0],[55,322,0],[20,295,0],[15,245,0],[-15,210,0],[-70,205,0],[-102,175,0],[-105,120,0],[-90,85,0],[-98,45,0],[-80,8,0]],items:[.1,.3,.5,.7,.88],pads:[[.04,0],[.38,.35],[.62,-.35]],jumps:[[.22,1.5,8],[.8,1.5,8]]},{id:"bucht",name:"K\xFCstenkurs",theme:"beach",width:15,shoulder:7,laps:2,closed:!0,medal:[103.9,110.1,117.5],zones:[["water",.14,-1,34],["water",.36,1,30],["water",.52,-1,30],["water",.8,1,34]],points:[[0,0,0],[140,0,0],[230,20,1],[290,80,2],[300,160,3],[260,220,3],[190,230,2],[150,280,1],[170,350,2],[250,380,4],[340,370,5],[400,410,4],[390,480,2],[310,510,1],[200,500,0],[100,470,0],[40,410,1],[-30,400,2],[-90,350,1],[-100,270,0],[-60,200,0],[-110,140,1],[-120,60,0],[-70,10,0]],items:[.1,.3,.52,.74,.9],pads:[[.05,.3],[.42,-.3],[.7,0]],jumps:[[.27,1.6,9],[.6,1.9,9],[.86,1.4,8]]},{id:"dschungel",name:"Ruinen-Ring",theme:"jungle",width:14,shoulder:6,laps:2,closed:!0,medal:[96.7,102.6,109.4],zones:[["mud",.12,-1,30],["mud",.26,1,30],["mud",.46,-1,34],["mud",.74,1,30]],points:[[0,0,0],[120,0,0],[200,-30,3],[270,-10,6],[300,60,8],[270,130,9],[200,150,7],[160,210,5],[200,280,6],[290,300,9],[350,350,11],[330,430,9],[250,460,6],[170,430,4],[100,470,3],[30,440,2],[0,370,3],[40,300,4],[-20,240,3],[-90,250,2],[-140,190,1],[-120,110,0],[-140,40,0],[-80,0,0]],items:[.1,.3,.5,.7,.9],pads:[[.18,0],[.55,.3]],jumps:[[.33,2,10],[.64,1.6,8],[.84,1.8,9]]},{id:"vulkan",name:"Vulkan-Pass",theme:"volcano",width:15,shoulder:6,laps:1,closed:!1,climb:85,medal:[69.4,73.6,78.5],zones:[["lava",.1,-1,30],["lava",.32,1,30],["lava",.56,-1,32],["lava",.8,1,30],["ring",.46,0]],points:[[0,0],[160,0],[260,30],[300,110],[250,180],[160,190],[90,240],[100,330],[190,370],[300,350],[380,400],[400,490],[340,560],[240,580],[150,630],[160,720],[250,760],[350,740],[450,700],[550,730],[600,810],[570,900],[480,950],[380,940],[300,980],[280,1070],[340,1140]],items:[.1,.28,.46,.64,.82],pads:[[.15,0],[.5,.3],[.78,-.3]],jumps:[[.22,1.8,9],[.42,2.1,10],[.68,1.7,9],[.9,2.2,10]]},{id:"orbit",name:"Orbit-Station",theme:"space",width:15,shoulder:6,laps:2,closed:!0,medal:[98.9,104.9,111.9],zones:[["ring",.12,1],["ring",.38,-1],["ring",.62,0],["ring",.88,1]],points:[[0,0,0],[160,0,0],[230,40,4],[240,120,8],[190,170,8],[110,160,6],[60,200,4],[70,270,4],[140,300,6],[230,290,8],[300,320,8],[320,400,6],[260,450,4],[170,440,2],[90,470,1],[10,440,0],[-30,370,2],[-90,330,4],[-130,260,4],[-100,190,2],[-130,120,0],[-110,50,0],[-60,5,0]],items:[.1,.3,.5,.7,.9],pads:[[.04,0],[.3,.3],[.56,-.3],[.8,0]],jumps:[[.2,2.2,10],[.46,2.6,11],[.72,2.4,10]]}];for(let i of Dn)if(i.climb){let t=i.points,e=0,n=[0];for(let s=1;s<t.length;s++)e+=Math.hypot(t[s][0]-t[s-1][0],t[s][1]-t[s-1][1]),n.push(e);t.forEach((s,r)=>{let a=n[r]/e;s[2]=+(i.climb*(a*a*(3-2*a)*.5+a*.5)).toFixed(1)})}var cs=[{id:"sonne",name:"Sonnen-Cup",tracks:["sonnental","bucht","canyon","dschungel"]},{id:"sterne",name:"Sternen-Cup",tracks:["gletscher","vulkan","neon","orbit"]}],Vl=[15,12,10,8,6,4,2,1],bf={turbo:{icon:"\u{1F344}",name:"Turbo"},turbo3:{icon:"\u{1F344}",name:"3\xD7 Turbo"},oil:{icon:"\u{1F6E2}\uFE0F",name:"\xD6lfleck"},rocket:{icon:"\u{1F680}",name:"Rakete"},bomb:{icon:"\u{1F4A3}",name:"Bombe"},shield:{icon:"\u{1F6E1}\uFE0F",name:"Schild"},star:{icon:"\u2B50",name:"Stern"}},_n={chassis:[{id:"standard",name:"Sportcoup\xE9",desc:"Ausgewogen",d:{}},{id:"formel",name:"Formelwagen",desc:"Flach und pr\xE4zise",d:{speed:1,handling:1,accel:-1,offroad:-1}},{id:"rakete",name:"Prototyp",desc:"Lang, sehr schnell",d:{speed:2,accel:-1,handling:-1,offroad:-1}},{id:"flitzer",name:"Hot Hatch",desc:"Klein und wendig",d:{accel:1,handling:1,speed:-1}},{id:"sport",name:"Limousine",desc:"Kraft auf Asphalt",d:{speed:1,weight:1,accel:-1}},{id:"luxus",name:"Luxus-SUV",desc:"Schwer, aber schnell",d:{speed:1,weight:2,accel:-1,handling:-1,offroad:1}},{id:"buggy",name:"Gel\xE4ndewagen",desc:"Mag Gel\xE4nde",d:{offroad:2,speed:-1,weight:1}},{id:"panzer",name:"Pickup",desc:"Robust",d:{weight:2,offroad:1,accel:-1,handling:-1}}],wheels:[{id:"standard",name:"Strasse",desc:"Allrounder",d:{}},{id:"slicks",name:"Slicks",desc:"F\xFCr Asphalt",d:{speed:1,offroad:-1}},{id:"dunkel",name:"Leichtbau",desc:"Schneller Antritt",d:{accel:1,weight:-1}},{id:"monster",name:"Offroad",desc:"Gross, rollt \xFCber alles",d:{offroad:2,weight:1,accel:-1,handling:-1}},{id:"traktor",name:"Stollen",desc:"Grobes Profil",d:{offroad:1,accel:1,speed:-1}}],wing:[{id:"standard",name:"Ohne",desc:"",d:{}}]},Ks=[{id:"auto",name:"Fahrerfarbe"},{id:"#e23b2e",name:"Rot"},{id:"#ff8a1a",name:"Orange"},{id:"#ffd400",name:"Gelb"},{id:"#3dbb3a",name:"Gr\xFCn"},{id:"#2f6bff",name:"Blau"},{id:"#8a4bff",name:"Lila"},{id:"#ff5fb4",name:"Pink"},{id:"#f2f2f2",name:"Weiss"},{id:"#1d1f25",name:"Schwarz"},{id:"#c9a227",name:"Gold"}],Mf=[["speed","Tempo"],["accel","Beschleunigung"],["handling","Handling"],["weight","Gewicht"],["offroad","Gel\xE4nde"]],Zy={chassis:"standard",wheels:"standard",wing:"standard",paint:"auto",accent:"auto",rim:"auto"};function Ze(i){let t=Object.assign({},Zy,i||{});for(let e of["chassis","wheels","wing"])_n[e].some(n=>n.id===t[e])||(t[e]="standard");for(let e of["paint","accent","rim"])Ks.some(n=>n.id===t[e])||(t[e]="auto");return t}function Dr(i,t){t=Ze(t);let e={speed:i.stats.speed,accel:i.stats.accel,handling:i.stats.handling,weight:i.stats.weight,offroad:3};for(let n of["chassis","wheels","wing"]){let s=_n[n].find(r=>r.id===t[n]);for(let r in s.d)e[r]+=s.d[r]}for(let n in e)e[n]=Math.max(1,Math.min(6,e[n]));return e}function yo(i=Math.random){let t=e=>e[Math.floor(i()*e.length)].id;return{chassis:t(_n.chassis),wheels:t(_n.wheels),wing:t(_n.wing),paint:"auto",accent:"auto",rim:"auto"}}var Pt=(i,t,e)=>i<t?t:i>e?e:i,Jy=(i,t,e)=>i+(t-i)*e,Pe=(i,t,e,n)=>Jy(i,t,1-Math.exp(-e*n));function he(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Wn(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function yn(i){if(i==null||!isFinite(i))return"--:--.---";let t=Math.floor(i/60),e=i-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}var Sf=()=>"ontouchstart"in window||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;function tn(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Xn(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Oe(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var Wl=!1;function Xl(i){if(Wl!==i){Wl=i;for(let t in vo)delete vo[t]}}function jy(i,t){if(i.width<=t&&i.height<=t)return i;let e=t/Math.max(i.width,i.height),n=document.createElement("canvas");n.width=Math.max(4,Math.round(i.width*e)),n.height=Math.max(4,Math.round(i.height*e));let s=n.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(i,0,0,n.width,n.height),n}function Fe(i,t=!0,e=!0){Wl&&(i=jy(i,t?64:160));let n=new Ui(i);return t&&(n.wrapS=n.wrapT=ai),e&&(n.colorSpace=Ae),n.anisotropy=4,n}function Ef(i,t,e,n,s,r=.12){let a=Wn(s);for(let o=0;o<n;o++){let c=Math.floor(a()*255);i.fillStyle=`rgba(${c},${c},${c},${r*a()})`;let l=1+a()*3;i.fillRect(a()*t,a()*e,l,l)}}var vo={};function $e(i,t){return vo[i]||(vo[i]=t())}function Tf(i="#3a3d44",t="#f2f2f2",e=!1){return $e("asphalt"+i+t,()=>{let[s,r]=Oe(1024,1024);r.fillStyle=i,r.fillRect(0,0,1024,1024);let a=Wn(7);for(let l=0;l<60;l++){let h=a()<.5?0:255;r.fillStyle=`rgba(${h},${h},${h},${.015+a()*.03})`,r.beginPath(),r.ellipse(a()*1024,a()*1024,30+a()*120,30+a()*160,a()*3,0,Math.PI*2),r.fill()}let o=r.createLinearGradient(0,0,1024,0);o.addColorStop(.18,"rgba(0,0,0,0)"),o.addColorStop(.32,"rgba(0,0,0,0.10)"),o.addColorStop(.5,"rgba(0,0,0,0.04)"),o.addColorStop(.68,"rgba(0,0,0,0.10)"),o.addColorStop(.82,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,1024,1024);for(let l=0;l<7e4;l++){let h=Math.floor(a()*255);r.fillStyle=`rgba(${h},${h},${h},${.05+a()*.12})`,r.fillRect(a()*1024,a()*1024,1,1)}for(let l=0;l<6e3;l++){let h=120+Math.floor(a()*135);r.fillStyle=`rgba(${h},${h},${h},${.04+a()*.08})`,r.fillRect(a()*1024,a()*1024,2,2)}r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=1.2;for(let l=0;l<10;l++){let h=a()*1024,u=a()*1024;r.beginPath(),r.moveTo(h,u);for(let d=0;d<8;d++)h+=(a()-.5)*40,u+=a()*30,r.lineTo(h,u);r.stroke()}r.fillStyle=t,r.fillRect(26,0,18,1024),r.fillRect(980,0,18,1024),r.fillStyle="rgba(60,60,60,0.35)";for(let l=0;l<400;l++)r.fillRect(26+a()*18,a()*1024,2,2),r.fillRect(980+a()*18,a()*1024,2,2);r.fillStyle=e?"#ffd23a":"rgba(255,255,255,0.7)",r.fillRect(1024/2-7,0,14,1024*.42);let c=Fe(s);return c.anisotropy=8,c})}function wf(){return $e("ramp",()=>{let[i,t]=Oe(256,256);t.fillStyle="#1b1c22",t.fillRect(0,0,256,256);for(let n=-4;n<8;n++)t.fillStyle="#ffc21a",t.beginPath(),t.moveTo(0,n*40),t.lineTo(128,n*40-50),t.lineTo(256,n*40),t.lineTo(256,n*40+18),t.lineTo(128,n*40-32),t.lineTo(0,n*40+18),t.closePath(),t.fill();return t.fillStyle="#e8e8e8",t.fillRect(0,0,10,256),t.fillRect(246,0,10,256),Ef(t,256,256,2e3,4,.15),Fe(i)})}function Af(i){return $e("nb"+i,()=>{let[t,e]=Oe(128,96);return e.fillStyle="#ffffff",e.fillRect(0,0,128,96),e.strokeStyle="#14151c",e.lineWidth=6,e.strokeRect(3,3,122,90),e.fillStyle="#14151c",e.font='700 54px "Russo One", Arial Black, Arial',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),64,52),Fe(t,!1)})}function Ur(i){return $e("flag"+i,()=>{let[t,e]=Oe(128,80);if(i==="ch")e.fillStyle="#d52b1e",e.fillRect(0,0,128,80),e.fillStyle="#fff",e.fillRect(56,18,16,44),e.fillRect(42,32,44,16);else if(i==="check")for(let n=0;n<8;n++)for(let s=0;s<5;s++)e.fillStyle=(n+s)%2?"#111":"#fff",e.fillRect(n*16,s*16,16,16);else e.fillStyle=i==="red"?"#e8202a":"#ffc21a",e.fillRect(0,0,128,80),e.fillStyle="rgba(255,255,255,0.85)",e.font='700 28px "Russo One", Arial',e.textAlign="center",e.fillText("RACER",64,50);return Fe(t,!1)})}function Rf(){return $e("fence",()=>{let[i,t]=Oe(64,64);t.clearRect(0,0,64,64),t.strokeStyle="rgba(200,205,212,1)",t.lineWidth=2;for(let n=-64;n<128;n+=12)t.beginPath(),t.moveTo(n,0),t.lineTo(n+64,64),t.stroke(),t.beginPath(),t.moveTo(n+64,0),t.lineTo(n,64),t.stroke();return t.fillStyle="#8a9099",t.fillRect(0,0,4,64),Fe(i)})}function bo(){return $e("cloud",()=>{let[i,t]=Oe(256,128),e=Wn(21);for(let s=0;s<26;s++){let r=40+e()*176,a=50+e()*40,o=18+e()*34,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-atop";let n=t.createLinearGradient(0,40,0,128);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,135,160,0.45)"),t.fillStyle=n,t.fillRect(0,0,256,128),Fe(i,!1)})}function $l(i,t,e,n=""){return $e("ad"+i+t+e,()=>{let[s,r]=Oe(512,128);return r.fillStyle=t,r.fillRect(0,0,512,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,0,512,10),r.fillRect(0,118,512,10),r.font='italic 900 70px "Russo One", "Arial Black", Arial',r.textAlign="center",r.textBaseline="middle",r.fillStyle=e,r.fillText(i,256,n?56:68),n&&(r.font="600 22px Arial",r.globalAlpha=.8,r.fillText(n,256,104),r.globalAlpha=1),Fe(s,!1)})}var ql={grass:"#56863f",sand:"#d9a764",snow:"#dde6ef",city:"#2a2d3a",beach:"#ecd49a",jungle:"#3f7030",ash:"#3a3234",metal:"#3a3e4c"};function Yl(i){return $e("ground"+i,()=>{let[t,e]=Oe(256,256),n={grass:["#56863f",["#628f47","#46733a","#6f9a4c"]],sand:["#d9a764",["#e3b574","#c8945a","#eac08a"]],snow:["#dde6ef",["#eef3f8","#cbd7e4","#bccbdc"]],city:["#2a2d3a",["#30344a","#23263a","#383c52"]],beach:["#ecd49a",["#f4e0aa","#dcc086","#fff0c8"]],jungle:["#3f7030",["#4a7d36","#335f28","#5a8a3c"]],ash:["#3a3234",["#463c3c","#2c2628","#5a3a2e"]],metal:["#3a3e4c",["#444858","#30343f","#4c5062"]]}[i];e.fillStyle=n[0],e.fillRect(0,0,256,256);let s=Wn(i.length*31);for(let r=0;r<2600;r++){e.fillStyle=n[1][Math.floor(s()*3)];let a=i==="grass"||i==="jungle"?2:3;i==="grass"||i==="jungle"?e.fillRect(s()*256,s()*256,1+s(),2+s()*4):e.fillRect(s()*256,s()*256,a,a)}if(i==="city"||i==="metal"){e.strokeStyle="rgba(120,130,170,0.25)",e.lineWidth=2;for(let r=0;r<=256;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}return Fe(t)})}function Zl(i,t,e=2,n=!1){return $e("stripe"+i+t+e+n,()=>{let[s,r]=Oe(64,64),a=64/e;for(let o=0;o<e;o++)r.fillStyle=o%2?t:i,n?r.fillRect(o*a,0,a,64):r.fillRect(0,o*a,64,a);return Ef(r,64,64,200,11,.1),Fe(s)})}function Cf(){return $e("checker",()=>{let[i,t]=Oe(128,32);for(let e=0;e<16;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#111":"#fafafa",t.fillRect(e*8,n*8,8,8);return Fe(i,!1)})}function Pf(){return $e("itembox",()=>{let[i,t]=Oe(128,128),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#ff6ad5"),e.addColorStop(.35,"#ffd23a"),e.addColorStop(.7,"#3ae0ff"),e.addColorStop(1,"#8a5bff"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(6,6,116,116),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=6,t.strokeRect(6,6,116,116),t.font="bold 86px Arial Black, Arial",t.textAlign="center",t.textBaseline="middle",t.lineWidth=8,t.strokeStyle="#2b1a55",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70),Fe(i,!1)})}function If(){return $e("boostpad",()=>{let[i,t]=Oe(128,256);t.fillStyle="#1c1030",t.fillRect(0,0,128,256);for(let e=0;e<3;e++){let n=30+e*75,s=t.createLinearGradient(0,n,0,n+60);s.addColorStop(0,"#fff7a8"),s.addColorStop(1,"#ff8a00"),t.fillStyle=s,t.beginPath(),t.moveTo(64,n),t.lineTo(118,n+55),t.lineTo(90,n+55),t.lineTo(64,n+28),t.lineTo(38,n+55),t.lineTo(10,n+55),t.closePath(),t.fill()}return t.strokeStyle="#ffb300",t.lineWidth=8,t.strokeRect(4,4,120,248),Fe(i,!1)})}function Jl(i=1){return $e("windows"+i,()=>{let[t,e]=Oe(128,256);e.fillStyle="#0d0f1c",e.fillRect(0,0,128,256);let n=Wn(i*97),s=["#ffd27a","#9fe8ff","#ff9ad8","#fff3c4"];for(let r=8;r<256;r+=16)for(let a=6;a<128;a+=16)n()<.32&&(e.fillStyle=s[Math.floor(n()*4)],e.globalAlpha=.35+n()*.45,e.fillRect(a,r,9,10));return e.globalAlpha=1,Fe(t)})}function jl(i,t="#d6202a",e="#ffffff"){return $e("banner"+i+t,()=>{let[n,s]=Oe(1024,128);return s.fillStyle=t,s.fillRect(0,0,1024,128),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(0,0,1024,40),s.font="bold 84px Arial Black, Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(i,512,70),Fe(n,!1)})}function Lf(i,t,e){let[n,s]=Oe(16,256),r=s.createLinearGradient(0,0,0,256);return r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,16,256),Fe(n,!1)}function kf(){return $e("glow",()=>{let[i,t]=Oe(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Fe(i,!1,!1)})}function Df(){return $e("blob",()=>{let[i,t]=Oe(64,64),e=t.createRadialGradient(32,32,4,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Fe(i,!1,!1)})}function Uf(){return $e("water",()=>{let[i,t]=Oe(128,128);t.fillStyle="#d8eef4",t.fillRect(0,0,128,128);let e=Wn(77);for(let n=0;n<70;n++){t.strokeStyle=`rgba(255,255,255,${.35+e()*.5})`,t.lineWidth=1+e()*2;let s=e()*128,r=e()*128,a=8+e()*22;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+a/2,r-3,s+a,r),t.stroke()}for(let n=0;n<40;n++)t.fillStyle=`rgba(120,170,190,${e()*.25})`,t.fillRect(e()*128,e()*128,6+e()*14,2);return Fe(i)})}function Nf(){return $e("lava",()=>{let[i,t]=Oe(128,128);t.fillStyle="#ffffff",t.fillRect(0,0,128,128);let e=Wn(91);for(let n=0;n<46;n++)t.fillStyle=`rgba(${60+e()*50},${10+e()*20},10,${.55+e()*.4})`,t.beginPath(),t.ellipse(e()*128,e()*128,6+e()*16,4+e()*10,e()*3,0,Math.PI*2),t.fill();for(let n=0;n<30;n++)t.fillStyle=`rgba(255,240,150,${.4+e()*.5})`,t.fillRect(e()*128,e()*128,2+e()*4,2+e()*4);return Fe(i)})}var Mo=class extends li{constructor(t=null){super();let e=new fe;e.deleteAttribute("uv");let n=new wt({side:ke}),s=new wt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new po(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new at(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new at(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new at(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new at(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new at(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new at(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new at(e,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new at(e,Qs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new at(e,Qs(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new at(e,Qs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new at(e,Qs(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let v=new at(e,Qs(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new at(e,Qs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Qs(i){let t=new Yt;return t.color.setScalar(i),t}var Nr=null;function Of(i){if(Nr)return Nr;let t=new $s(i);return Nr=t.fromScene(new Mo(i),.04).texture,t.dispose(),Nr}function Or(){return Nr}var So=new Map,Ky=/^nature\//,Fr=new ot,ls={},Ql=new Map;function Br(i,t){let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)}var Qy=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function zr(i){if(So.has(i))return So.get(i);let t=(window.RACER_MODELS||{})[i];if(!t)return console.warn("Modell fehlt: "+i),So.set(i,null),null;let n={parts:t.p.map(s=>{let r=Br(s.v,Int16Array),a=Br(s.m,Int8Array),o=Br(s.c,Uint8Array),c=new Float32Array(r.length),l=new Float32Array(a.length),h=new Float32Array(o.length),u=t.s/32767;for(let d=0;d<r.length;d++)c[d]=r[d]*u;for(let d=0;d<a.length;d++)l[d]=a[d]/127;for(let d=0;d<o.length;d++)h[d]=Qy(o[d]/255);if(Ky.test(i))for(let d=0;d<h.length;d+=3)Fr.setRGB(h[d],h[d+1],h[d+2]).getHSL(ls),ls.s>.25&&ls.h>.36&&ls.h<.52&&(Fr.setHSL(.27+(ls.h-.44)*.4,Math.min(1,ls.s*.95),ls.l),h[d]=Fr.r,h[d+1]=Fr.g,h[d+2]=Fr.b);return{name:s.n,pivot:s.o,pos:c,nor:l,col:h,idx:s.w===4?Br(s.i,Uint32Array):Br(s.i,Uint16Array)}}),box:t.b};return So.set(i,n),n}function Bf(i){return!!(window.RACER_MODELS||{})[i]}function Un(i){let t=zr(i);return t?t.box:[0,0,0,0,0,0]}function zf(i,t){let e=0,n=0;for(let u of i)e+=u.pos.length/3,n+=u.idx.length;let s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=e>65535?new Uint32Array(n):new Uint16Array(n),c=0,l=0;for(let u of i){s.set(u.pos,c*3),r.set(u.nor,c*3),a.set(u.col,c*3);for(let d=0;d<u.idx.length;d++)o[l+d]=u.idx[d]+c;c+=u.pos.length/3,l+=u.idx.length}if(t)for(let u=0;u<e;u++)s[u*3]-=t[0],s[u*3+1]-=t[1],s[u*3+2]-=t[2];let h=new te;return h.setAttribute("position",new Kt(s,3)),h.setAttribute("normal",new Kt(r,3)),h.setAttribute("color",new Kt(a,3)),h.setIndex(new Kt(o,1)),h}function $n(i){if(Ql.has(i))return Ql.get(i);let t=zr(i),e=t?zf(t.parts):new fe(1,1,1);return Ql.set(i,e),e}function Hf(i,t,e=!0){let n=zr(i);if(!n)return null;let s=n.parts.filter(r=>typeof t=="function"?t(r.name):r.name===t);return s.length?{geo:zf(s,e?s[0].pivot:null),pivot:s[0].pivot}:null}var Ff=null;function xi(){return Ff||(Ff=new wt({vertexColors:!0,roughness:.8,metalness:0}))}function th(i,t,e={}){var d,f;let n=i.attributes.color,s=n.array,r=new ot(t),a={},o={};r.getHSL(o);let c=new ot,l=new Float32Array(24);for(let g=0;g<s.length;g+=3)c.setRGB(s[g],s[g+1],s[g+2]).getHSL(a),a.s>((d=e.minS)!=null?d:.3)&&a.l>.12&&a.l<.9&&l[Math.floor(a.h*24)%24]++;let h=0;for(let g=1;g<24;g++)l[g]>l[h]&&(h=g);if(!l[h])return i;let u=(h+.5)/24;for(let g=0;g<s.length;g+=3){c.setRGB(s[g],s[g+1],s[g+2]).getHSL(a);let x=Math.abs(a.h-u);if(x=Math.min(x,1-x),a.s>((f=e.minS)!=null?f:.3)&&x<.07&&a.l>.12&&a.l<.9){let m=gi.clamp(o.l+(a.l-.5)*.5,.04,.96);c.setHSL(o.h,o.s,m),s[g]=c.r,s[g+1]=c.g,s[g+2]=c.b}}return n.needsUpdate=!0,i}var Gf=new I(0,1,0);function Vf(i,t,e){let n=i.theme,s=i.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.2:1,c=_=>Math.max(1,Math.round(_*o)),l=i.bounds,h=[],u=(_,b,P)=>{for(let D of h)if((D[0]-_)**2+(D[1]-b)**2<(D[2]+P)**2)return!1;return!0},d=(_,b)=>i.terrainH(_,b),f=(_,b)=>{let P=i.nearestGrid(_,b).i;return P<0?t()*6:Math.atan2(i.px[P]-_,i.pz[P]-b)},g=(_,b)=>i.waterY==null||d(_,b)>i.waterY+.5,x=(_,b,P,D,H,k=g)=>{let L=0,U=0;for(;L<_&&U<_*60;){U++;let z=l.minX-160+t()*(l.maxX-l.minX+320),G=l.minZ-160+t()*(l.maxZ-l.minZ+320),W=i.distToTrack(z,G);W<b||W>P||!u(z,G,D)||!k(z,G)||(h.push([z,G,D]),H(z,G,W),L++)}},m=(_={})=>new wt({vertexColors:!0,roughness:.85,..._}),p=(_,b,P,D=!0)=>{if(!P.length)return null;let H=new dn(_,b,P.length);return P.forEach((k,L)=>H.setMatrixAt(L,k)),H.castShadow=D&&a,H.receiveShadow=!0,s.add(H),H},v=(_,b,P,D=0,H=1,k=H)=>new Bt().compose(new I(_,b,P),new be().setFromAxisAngle(Gf,D),new I(H,k,H)),y=i.hw+i.shoulder+5,M=(l.minX+l.maxX)/2,E=(l.minZ+l.maxZ)/2,S=Math.max(l.maxX-l.minX,l.maxZ-l.minZ)/2,T=(_,b)=>{for(let P=0;P<_;P++){let D=i.wrap(Math.floor((P+.5)/_*i.N)+Math.floor(t()*20));if(i.curbF[D]>.3)continue;let H=b();H.position.set(i.px[D],i.py[D],i.pz[D]),H.rotation.y=i.yawAt(D),s.add(H)}},A=i.hw+i.shoulder+1.2;if(n.set==="volcano"){let _=t()*Math.PI*2,b=M+Math.cos(_)*(S+330),P=E+Math.sin(_)*(S+330),D=new de;D.position.set(b,-4,P);let H=new at($n("proofofplay/volcano"),xi());H.scale.setScalar(5.6),D.add(H);let k=new at(new wn(26,10).rotateX(-Math.PI/2),new Yt({color:16742936,fog:!1}));k.position.y=262,D.add(k);let L=[];for(let U=0;U<(r?4:9);U++){let z=new ki(new hi({map:bo(),color:3811880,transparent:!0,opacity:.8,fog:!1,depthWrite:!1}));D.add(z),L.push([z,t()])}i.animated.push(U=>L.forEach(([z,G])=>{let W=(U*.05+G)%1;z.position.set(Math.sin(G*9)*30*W,270+W*260,Math.cos(G*7)*30*W);let F=80+W*260;z.scale.set(F,F*.7,1),z.material.opacity=.8*(1-W)})),s.add(D);{let U=[];x(c(50),y-2,120,3,(z,G)=>U.push(new Bt().compose(new I(z,d(z,G)+.06,G),new be().setFromAxisAngle(Gf,t()*6),new I(1+t()*2,1,1)))),p(new Ce(.5,6).rotateX(-Math.PI/2),new Yt({color:16734736}),U,!1)}if(!r){let U=a?1800:1e3,z=new Float32Array(U*3),G=new Float32Array(U*3);for(let B=0;B<U;B++){let X=t()*Math.PI*2,N=t()*(S+150);G.set([M+Math.cos(X)*N,t()*60,E+Math.sin(X)*N],B*3)}z.set(G);let W=new te;W.setAttribute("position",new Kt(z,3));let F=new ui(W,new Di({color:16752704,size:.35,transparent:!0,opacity:.9,depthWrite:!1}));F.frustumCulled=!1,s.add(F),i.animated.push(B=>{for(let X=0;X<U;X++)z[X*3+1]=(G[X*3+1]+B*3)%60,z[X*3]=G[X*3]+Math.sin(B+X)*1.5;W.attributes.position.needsUpdate=!0})}}else if(n.set==="space"){let _=[];for(let L=0;L<(r?25:60);L++){let U=t()*Math.PI*2,z=60+t()*(S+260);_.push([M+Math.cos(U)*z,35+t()*140,E+Math.sin(U)*z,4+t()*14,t()*6,(t()-.5)*.4])}let b=p($n("space/meteor_detailed"),xi(),_.map(([L,U,z,G])=>v(L,U,z,0,G)),!1);if(b){let L=new Bt,U=new be,z=new Ln,G=new I,W=new I;i.animated.push(F=>{_.forEach(([B,X,N,q,K,Q],it)=>{z.set(F*Q+K,F*Q*.7,0),U.setFromEuler(z),L.compose(G.set(B,X+Math.sin(F*.3+K)*2,N),U,W.set(q,q,q)),b.setMatrixAt(it,L)}),b.instanceMatrix.needsUpdate=!0})}let P=i.sky,D=new at(new Qe(150,32,20),new pi({color:14191178,emissive:3807754,fog:!1}));D.position.set(-520,330,-650),P.add(D);let H=new at(new ho(190,270,48),new Yt({color:15255706,side:Re,transparent:!0,opacity:.55,fog:!1}));H.position.copy(D.position),H.rotation.set(1.2,.3,.2),P.add(H);let k=new at(new Qe(40,20,14),new pi({color:13159640,emissive:2106416,fog:!1}));k.position.set(600,260,300),P.add(k)}}var ae=i=>i.split(" ").map(t=>"nature/"+t),gt=(i,t)=>t.split(" ").map(e=>i+"/"+e),tv=[[gt("racing","tent tentLong tentClosed"),12,6,45,[4.5,5.5],{r:7,face:"track"}],[gt("racing","bannerTowerRed bannerTowerGreen"),14,2,8,[9,11],{r:3}],[gt("racing","flagCheckers flagRed flagGreen"),16,1.5,6,[6,7],{r:2,face:"track"}],[gt("racing","radarEquipment"),3,4,20,[4,4],{r:4,face:"track"}]],ev={meadow:[[gt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),12,34,280,[0,0],{r:34,s:[3,5.5],sink:.06}],[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,220,[1.5,5],{r:4}],[ae("tree_default tree_oak tree_detailed tree_fat tree_tall tree_simple tree_thin"),420,3,170,[7,12],{r:2.5}],[ae("tree_small plant_bushLarge plant_bush plant_bushDetailed"),220,2,200,[1.2,2.6],{r:1.5}],[ae("flower_redA flower_yellowA flower_purpleA"),280,.5,120,[.6,1],{free:!0}],[ae("grass_large"),520,.3,45,[.5,.9],{free:!0}],[ae("stone_largeA stone_largeB stone_largeC stone_tallA stone_tallB"),70,3,240,[1.4,4.5],{r:3}],[ae("log_stack stump_old stump_round mushroom_redGroup"),50,3,120,[.8,1.4],{r:2}],[ae("tent_detailedOpen tent_smallOpen"),8,8,70,[3,3.6],{r:6,face:"track"}],[["castle/tower-square-base"],4,45,220,[9,11],{r:12,stack:gt("castle","tower-square-base tower-square-mid-windows tower-square-mid tower-square-top-roof-high")}],[["castle/siege-trebuchet"],2,20,90,[10,10],{r:9,face:"track"}],[ae("crops_cornStageD crops_wheatStageB"),260,14,160,[1.6,2.6],{free:!0,cluster:26}]],desert:[[gt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),12,34,300,[0,0],{r:34,s:[3.5,6.5],sink:.06,tint:15245414}],[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,220,[1.5,6],{r:4,tint:14721136}],[ae("cactus_tall cactus_short"),260,3,220,[3,6.5],{r:2}],[ae("rock_tallA rock_tallB rock_tallC rock_tallD rock_tallE"),190,4,260,[3,10],{r:4}],[ae("rock_largeA rock_largeB rock_largeC rock_largeD rock_smallA rock_smallC"),160,1.5,200,[1,3],{r:3}],[ae("rock_tallA rock_tallB rock_tallC"),46,26,320,[14,30],{r:16,sink:.08}],[ae("statue_obelisk statue_column statue_columnDamaged"),16,6,120,[6,9],{r:4}],[gt("survival","tree-autumn tree-autumn-tall"),50,5,200,[6,9],{r:3}],[gt("survival","tree-trunk tree-autumn-trunk tree-log"),50,3,140,[1.2,2],{r:2}],[gt("survival","tent-canvas structure-canvas tent"),9,8,80,[4,5],{r:6,face:"track"}],[gt("survival","signpost signpost-single barrel box-large"),26,2,30,[1.6,2.6],{r:2,face:"track"}],[gt("survival","rock-sand-a rock-sand-b rock-sand-c"),400,.3,50,[.3,.7],{free:!0}]],snow:[[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),50,3,220,[1.5,5],{r:4,tint:14674166}],[gt("holiday","tree-snow-a tree-snow-b tree-snow-c"),460,3,180,[8,13],{r:2.5}],[gt("holiday","tree"),90,4,230,[7,11],{r:2.5}],[gt("holiday","rocks-large rocks-medium rocks-small"),90,3,240,[1.4,5],{r:4}],[gt("holiday","snow-pile snow-bunker"),500,.3,60,[.4,.9],{free:!0}],[gt("holiday","lantern"),30,1.5,6,[4,4.5],{r:3}],[gt("holiday","sled sled-long bench"),14,4,40,[1.2,2.4],{r:3}],[gt("survival","structure"),8,10,100,[5,6],{r:7,face:"track"}]],city:[[gt("city","building-a building-b building-c building-d building-e building-f building-g building-h building-i building-j building-k building-l building-m building-n"),120,10,240,[0,0],{r:14,s:[15,19],face:"track"}],[gt("city","building-skyscraper-a building-skyscraper-b building-skyscraper-c building-skyscraper-d building-skyscraper-e"),60,60,420,[0,0],{r:20,s:[20,30],face:"track"}],[gt("city","low-detail-building-a low-detail-building-c low-detail-building-e low-detail-building-g low-detail-building-wide-a low-detail-building-wide-b"),90,260,560,[0,0],{r:14,s:[34,60],far:!0}],[gt("car","taxi sedan van police delivery"),34,3,9,[0,0],{r:4,s:[1.7,1.7],along:!0}],[gt("car","cone"),40,1,4,[.8,.8],{r:1.2}]],beach:[[gt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),6,40,260,[0,0],{r:34,s:[3,4.5],sink:.06,tint:15786160}],[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),40,3,220,[1.5,5],{r:4,tint:15259832}],[gt("pirate","palm-bend palm-straight palm-detailed-bend palm-detailed-straight"),250,3,210,[8,13],{r:3}],[gt("pirate","rocks-sand-a rocks-sand-b rocks-sand-c"),50,4,200,[2,5],{r:5}],[gt("pirate","rocks-a rocks-b rocks-c"),26,30,400,[3,7],{r:6,where:"any"}],[gt("pirate","grass-plant"),500,.4,80,[.6,1.2],{free:!0}],[gt("pirate","patch-sand-foliage patch-grass-foliage"),40,6,120,[.8,1.2],{r:8}],[gt("pirate","ship-large ship-medium ship-small ship-pirate-large"),12,70,430,[0,0],{r:30,s:[2,2.6],where:"water",bob:!0}],[gt("pirate","boat-row-large boat-row-small"),14,30,200,[0,0],{r:8,s:[1.4,1.6],where:"water",bob:!0}],[["pirate/ship-wreck"],2,40,200,[0,0],{r:20,s:[2,2],where:"shore"}],[["pirate/tower-complete-large"],2,40,200,[24,28],{r:12}],[gt("pirate","tower-watch structure-roof structure"),14,8,90,[6,8],{r:8,face:"track"}],[gt("pirate","barrel chest crate crate-bottles"),46,2,40,[1.2,1.6],{r:2}],[gt("pirate","flag-high flag flag-pirate-high"),16,1.5,8,[7,9],{r:3,face:"track"}],[gt("pirate","cannon"),8,3,30,[1.8,2],{r:3,face:"track"}],[ae("canoe"),10,6,60,[.9,1],{r:4}]],jungle:[[gt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),14,30,260,[0,0],{r:34,s:[3,6],sink:.06,tint:12114072}],[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),70,3,200,[1.5,6],{r:4,tint:12109984}],[ae("tree_detailed_dark tree_fat_darkh tree_thin_dark tree_default_dark tree_tall_dark tree_plateau tree_plateau_dark"),520,3,150,[10,17],{r:2.5}],[ae("tree_palmDetailedTall tree_palmTall tree_palmBend tree_palm"),110,3,180,[8,12],{r:2.5}],[ae("plant_bushDetailed plant_flatTall plant_bushLarge grass_leafsLarge plant_flatShort"),520,.4,70,[.8,2.2],{free:!0}],[ae("crops_bambooStageB"),200,3,140,[4,7],{free:!0,cluster:30}],[ae("statue_head"),10,5,70,[7,11],{r:6,face:"track"}],[ae("statue_column statue_columnDamaged statue_obelisk"),60,2.5,90,[5,9],{r:3}],[ae("statue_ring"),6,6,60,[8,9],{r:6,face:"track"}],[ae("statue_block"),40,2,70,[1.6,3],{r:2.5}],[["castle/tower-hexagon-base"],5,30,200,[0,0],{r:14,s:[11,14],stack:gt("castle","tower-hexagon-base tower-hexagon-mid tower-hexagon-mid tower-hexagon-roof"),tint:10135696}],[["castle/wall"],26,6,120,[6,8],{r:6,tint:10135696}],[ae("stone_largeA stone_largeB stone_tallA stone_tallB stone_tallC"),90,3,200,[1.4,5],{r:3,tint:11057306}],[ae("mushroom_tanGroup mushroom_redGroup log_large stump_old"),60,2,80,[.8,1.6],{r:2}],[gt("survival","tent campfire-pit"),8,6,50,[3.4,3.4],{r:6,face:"track"}]],volcano:[[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),80,3,220,[2,8],{r:4,tint:5917260}],[ae("rock_tallA rock_tallB rock_tallC rock_tallD rock_tallE"),240,3,240,[3,11],{r:4,tint:5917260}],[ae("rock_tallA rock_tallB rock_tallC"),60,24,300,[12,28],{r:14,tint:4865086,sink:.08}],[ae("rock_largeA rock_largeB rock_largeC rock_largeD"),160,1.5,200,[1,3.4],{r:3,tint:5917260}],[gt("survival","tree-autumn tree-autumn-tall"),46,4,180,[6,9],{r:3,tint:6965818}],[gt("survival","tree-trunk tree-autumn-trunk tree-log"),60,2,140,[1.2,2.2],{r:2,tint:5917252}],[gt("survival","structure-metal"),6,8,70,[5,6],{r:7,face:"track"}],[gt("survival","fence-fortified barrel box-large"),30,2,30,[1.6,2.4],{r:2.5,face:"track"}],[ae("rock_smallA rock_smallC"),500,.3,60,[.3,.8],{free:!0,tint:4865086}],[ae("rock_tallC rock_tallD rock_smallA"),90,3,200,[1.2,3],{r:2.5,glow:!0}]],space:[[gt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,240,[2,9],{r:4,tint:9076904}],[gt("space","hangar_largeA hangar_largeB hangar_roundA hangar_roundGlass hangar_smallA"),14,12,180,[0,0],{r:16,s:[6,8],face:"track"}],[["space/rocket_baseA"],3,20,140,[0,0],{r:12,s:[6,7],stack:gt("space","rocket_baseA rocket_fuelA rocket_sidesA rocket_fuelA rocket_topA")}],[gt("space","satelliteDish_large satelliteDish_detailed satelliteDish"),16,6,160,[6,9],{r:6}],[gt("space","machine_generatorLarge machine_wireless machine_barrelLarge barrels"),30,4,100,[2.2,3.4],{r:4}],[gt("space","chimney_detailed"),12,6,150,[12,18],{r:4}],[gt("space","rock_crystals rock_crystalsLargeA rock_crystalsLargeB"),110,3,200,[1.6,4],{r:4}],[gt("space","rock_largeA rock_largeB meteor_half"),150,3,240,[1.4,5],{r:4}],[gt("space","crater craterLarge rocks_smallA"),60,4,200,[0,0],{r:8,s:[8,16],sink:.02}],[gt("space","craft_speederA craft_speederB craft_cargoA craft_racer craft_miner"),12,6,80,[0,0],{r:6,s:[2.6,3]}],[gt("space","rover"),10,4,70,[1.8,2.2],{r:3}],[gt("space","astronautA astronautB"),30,1.5,12,[2,2.2],{r:1.5,face:"track"}],[gt("space","turret_double structure_detailed structure"),16,8,120,[4,6],{r:6}]]},nv=new I(0,1,0);function iv(){let i=new pi({vertexColors:!0});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      #ifdef USE_COLOR
        float isWin = step(0.2, vColor.b - vColor.r) * step(0.3, vColor.b);
        totalEmissiveRadiance += vec3(1.0, 0.78, 0.38) * isWin * 1.25;
      #endif`)},i}function Wf(i,t,e){let n=i.theme,s=i.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.15:1,c=i.bounds,l=[],h=(F,B,X)=>{for(let N of l)if((N[0]-F)**2+(N[1]-B)**2<(N[2]+X)**2)return!1;return!0},u=(F,B)=>i.terrainH(F,B),d=i.hw+i.shoulder,f=new Map,g=new be,x=new I,m=new I,p=(F,B,X,N,q,K,Q,it)=>{if(!Bf(F))return;let dt=F+(it?"|g":""),ut=f.get(dt);ut||f.set(dt,ut={name:F,list:[],cols:[],glow:it,tinted:!1}),ut.list.push(new Bt().compose(x.set(B,X,N),g.setFromAxisAngle(nv,q),m.set(K,K,K))),ut.cols.push(Q==null?16777215:Q),Q!=null&&(ut.tinted=!0)},v=(F,B)=>{let X=i.nearestGrid(F,B).i;return X<0?t()*6.28:Math.atan2(i.px[X]-F,i.pz[X]-B)},y=(F,B,X)=>X.s?X.s[0]+t()*(X.s[1]-X.s[0]):(B[0]+t()*(B[1]-B[0]))/Math.max(.05,Un(F)[4]),M=[],E=F=>{let[B,X,N,q,K,Q]=F,it=Math.round(X*(Q.r&&Q.r>=6?Math.max(.75,o):o));if(!it)return;let dt=0,ut=0,Et=0,Dt=0,$=0,pe=Q.far?420:170;for(;dt<it&&ut<it*50;){ut++;let mt,Tt;Q.cluster&&$>0?(mt=Et+(t()-.5)*16,Tt=Dt+(t()-.5)*16,$--):(mt=c.minX-pe+t()*(c.maxX-c.minX+pe*2),Tt=c.minZ-pe+t()*(c.maxZ-c.minZ+pe*2));let bt=i.distToTrack(mt,Tt)-d;if(bt<N||bt>q)continue;Q.cluster&&$<=0&&(Et=mt,Dt=Tt,$=Q.cluster);let se=u(mt,Tt),Nt=i.waterY,C=Q.where||"dry";if(Nt!=null){if(C==="dry"&&se<Nt+.4||C==="water"&&se>Nt-1.2||C==="shore"&&(se>Nt+.6||se<Nt-1.5))continue}else if(C==="water"||C==="shore")continue;let w=Q.r||0;if(!Q.free&&!h(mt,Tt,w))continue;let Y=B[Math.floor(t()*B.length)],tt=y(Y,K,Q);if(!Q.free){let yt=Un(Y),ht=.5*Math.max(yt[3]-yt[0],yt[5]-yt[2])*tt;if(bt<N+ht*.85)continue;l.push([mt,Tt,Math.max(w,ht*.8)])}let nt=Q.face==="track"?v(mt,Tt)+(Q.yaw||0):Q.along?i.yawAt(Math.max(0,i.nearestGrid(mt,Tt).i))+(t()<.5?0:Math.PI):t()*6.28,rt=C==="water"?Nt-.12*tt:se-.08-(Q.sink||0)*Un(Y)[4]*tt;if(Q.stack){let yt=rt;for(let ht of Q.stack)p(ht,mt,yt,Tt,nt,tt,Q.tint),yt+=Un(ht)[4]*tt}else p(Y,mt,rt,Tt,nt,tt,Q.tint,Q.glow);Q.bob&&M.push({key:Y,index:f.get(Y).list.length-1,x:mt,y:rt,z:Tt,ry:nt,s:tt,ph:t()*6}),dt++}};for(let F of ev[n.set||n.props]||[])E(F);for(let F of tv)E(F);let S={meadow:[gt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass mountain_A").concat(["hexagon/stone-mountain"]),null,[60,110]],snow:[["hexagon/stone-mountain","hexagon/stone-mountain","kaykit/mountain_A","kaykit/mountain_B","kaykit/mountain_C"],15134460,[60,115]],desert:[gt("kaykit","mountain_A mountain_B mountain_C"),14192732,[55,100]],beach:[gt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass"),13168800,[28,55]],jungle:[gt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass"),11065472,[60,110]],volcano:[gt("kaykit","mountain_A mountain_B mountain_C"),5915718,[55,105]],space:[gt("kaykit","mountain_A mountain_B mountain_C"),5920890,[40,80]]}[n.props];if(S){let F=(c.minX+c.maxX)/2,B=(c.minZ+c.maxZ)/2,X=Math.max(c.maxX-c.minX,c.maxZ-c.minZ)/2+300,N=r?26:44;for(let q=0;q<N;q++){let K=q/N*Math.PI*2+t()*.12,Q=X+t()*190,it=S[0][Math.floor(t()*S[0].length)],dt=S[2][0]+t()*(S[2][1]-S[2][0]),ut=it.startsWith("hexagon");p(it,F+Math.cos(K)*Q,(n.sink?-n.sink.depth:0)-(ut?.14:.03)*Un(it)[4]*dt*(ut?1.6:1),B+Math.sin(K)*Q,t()*6.28,ut?dt*1.6:dt,ut&&n.props!=="snow"?null:S[1])}}let T=i.wrap(i.startIdx-Math.round(34/i.spacing)),A=i.curv[0]>0?-1:1,_=(F,B,X,N,q,K,Q=1)=>{let it=(Un(F)[3]-Un(F)[0])*q*Q;for(let dt=0;dt<N;dt++){let ut=i.wrap(B+Math.round((dt-(N-1)/2)*it/i.spacing)),Et=Math.sign(X);p(F,i.px[ut]+i.rx[ut]*X,i.py[ut]-.05,i.pz[ut]+i.rz[ut]*X,i.yawAt(ut)+(Et>0?-Math.PI/2:Math.PI/2)+K,q)}};_("racing/grandStandCovered",T,A*(d+9),6,11,Math.PI),_("racing/grandStand",i.wrap(T+Math.round(90/i.spacing)),A*(d+8),3,10,Math.PI);let b=i.wrap(i.startIdx+Math.round(26/i.spacing));_("racing/pitsGarage",b,-A*(d+9),6,9,Math.PI),_("racing/pitsOffice",i.wrap(b+Math.round(40/i.spacing)),-A*(d+8),2,9,Math.PI);let P=-1,D=0,H=0;for(let F=Math.round(i.N*.25);F<i.N*.9;F++)i.curbF[F]<.05?(H++,H>D&&(D=H,P=F-Math.floor(H/2))):H=0;P>0&&D*i.spacing>50&&_("racing/grandStandAwning",P,(i.curv[P]>0?-1:1)*(d+9),4,10,Math.PI);let k=["racing/overheadRoundColored","racing/overhead","racing/overheadLights","racing/overheadRound"],L=i.closed?3:4;for(let F=0;F<L;F++){let B=i.wrap(i.startIdx+Math.round((F+.5)/L*(i.closed?i.N:i.finishIdx-i.startIdx)));if(i.curbF[B]>.4)continue;let X=k[F%k.length],N=Un(X),q=(d*2+3)/(N[3]-N[0]);p(X,i.px[B],i.py[B]-.1,i.pz[B],i.yawAt(B),q)}if(n.night&&n.props!=="city")for(let F=0;F<i.N;F+=Math.round(46/i.spacing)){let B=F/23%2<1?1:-1,X=B*(d+2.5);p("racing/lightPostLarge",i.px[F]+i.rx[F]*X,i.py[F],i.pz[F]+i.rz[F]*X,i.yawAt(F)+(B>0?-Math.PI/2:Math.PI/2),12)}let U=new Map,z=new ot,G=null,W=null;for(let[F,B]of f){let X=B.glow?G||(G=new wt({vertexColors:!0,color:3811878,emissive:16730640,emissiveIntensity:.6,roughness:.9})):n.night&&B.name.startsWith("city/")?W||(W=iv()):xi(),N=new dn($n(B.name),X,B.list.length);B.list.forEach((q,K)=>{N.setMatrixAt(K,q),B.tinted&&N.setColorAt(K,z.set(B.cols[K]))}),N.castShadow=a,N.receiveShadow=!0,s.add(N),U.set(F,N)}if(M.length){let F=new Bt,B=new Ln;i.animated.push(X=>{let N=new Set;for(let q of M){let K=U.get(q.key);K&&(B.set(Math.sin(X*1.3+q.ph)*.05,q.ry,Math.cos(X*1.1+q.ph)*.07),F.compose(x.set(q.x,q.y+Math.sin(X*1.6+q.ph)*.2,q.z),g.setFromEuler(B),m.set(q.s,q.s,q.s)),K.setMatrixAt(q.index,F),N.add(K))}for(let q of N)q.instanceMatrix.needsUpdate=!0})}}var sv=new I(0,1,0);function Xf(i,t,e){let n=i.theme,s=i.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.2:1,c=Or(),l=(A={})=>new wt({vertexColors:!0,roughness:.85,...A}),h=[],u=(A,_,b)=>{for(let P of h)if((P[0]-A)**2+(P[1]-_)**2<(P[2]+b)**2)return!1;return!0},d=(A,_)=>i.terrainH(A,_),f=(A,_)=>{let b=i.nearestGrid(A,_).i;return b<0?t()*6:Math.atan2(i.px[b]-A,i.pz[b]-_)},g=i.bounds,x=(A,_,b,P,D)=>{let H=0,k=0;for(;H<A&&k<A*40;){k++;let L=g.minX-120+t()*(g.maxX-g.minX+240),U=g.minZ-120+t()*(g.maxZ-g.minZ+240),z=i.distToTrack(L,U);z<_||z>b||!u(L,U,P)||i.waterY!=null&&i.terrainH(L,U)<i.waterY+.5||(h.push([L,U,P]),D(L,U,z),H++)}},m=(A,_,b,P,D=!0)=>{if(!b.length)return null;let H=new dn(A,_,b.length);return b.forEach((k,L)=>{H.setMatrixAt(L,k),P&&H.setColorAt(L,P[L])}),H.castShadow=D&&a,H.receiveShadow=!0,s.add(H),H},p=(A,_,b,P=0,D=1,H=D)=>new Bt().compose(new I(A,_,b),new be().setFromAxisAngle(sv,P),new I(D,H,D)),v=i.hw+i.shoulder+6,y=A=>Math.round(A*o),M=[];for(let A=30;A<i.N-30;A++){if(!(i.curbF[A]>.7&&i.curbF[A-1]<=.7))continue;let _=i.curv[A+10]>0?-1:1;[150,100,50].forEach(b=>{let P=i.wrap(A-Math.round(b/i.spacing)+8),D=_*(i.hw+i.shoulder+1);M.push([P,D,b])})}for(let[A,_,b]of M.slice(0,r?9:24)){let P=new at(new Ce(1.1,.8),new wt({map:Af(b),side:Re,roughness:.6}));P.position.set(i.px[A]+i.rx[A]*_,i.py[A]+1.3,i.pz[A]+i.rz[A]*_),P.rotation.y=i.yawAt(A)+Math.PI,s.add(P);let D=new at(new _e(.04,.04,1,5),new wt({color:7829367}));D.position.set(P.position.x,i.py[A]+.5,P.position.z),s.add(D)}let E=[],S=[Ur("ch"),Ur("check"),Ur("red"),Ur("yellow")],T=[];for(let A=-6;A<=6;A++)T.push(i.wrap(i.startIdx+A*4));for(let A=0;A<(r?4:10);A++)T.push(i.wrap(Math.floor(t()*i.N)));T.forEach((A,_)=>{let b=_%2?1:-1,P=b*(i.hw+i.shoulder+2.4),D=i.px[A]+i.rx[A]*P,H=i.pz[A]+i.rz[A]*P,k=new at(new _e(.06,.08,7,6),new wt({color:14212322,metalness:.7,roughness:.3,envMap:c}));k.position.set(D,i.py[A]+3.5,H),s.add(k);let L=new Ce(2.2,1.4,10,4);L.translate(1.1,0,0);let U=new at(L,new wt({map:S[_%4],side:Re,roughness:.8}));U.position.set(D,i.py[A]+6.2,H),U.rotation.y=t()*6,U.userData.base=L.attributes.position.array.slice(),U.userData.ph=t()*6,s.add(U),E.push(U)}),i.animated.push(A=>{for(let _ of E){let b=_.geometry.attributes.position,P=_.userData.base;for(let D=0;D<b.count;D++){let H=P[D*3];b.array[D*3+2]=Math.sin(H*2.2-A*6+_.userData.ph)*.18*(H/2.2)}b.needsUpdate=!0}});{let A=Rf(),_=new wt({map:A,transparent:!0,alphaTest:.35,side:Re,roughness:.6,metalness:.5}),b=i.startIdx-Math.round(90/i.spacing),P=i.startIdx+Math.round(90/i.spacing);for(let D of[-1,1]){let H=[],k=[],L=[],U=0;for(let G=b;G<=P;G++){let W=i.wrap(G),F=D*(i.hw+i.shoulder+.35),B=i.px[W]+i.rx[W]*F,X=i.pz[W]+i.rz[W]*F;if(H.push(B,i.py[W]+.85,X,B,i.py[W]+3.6,X),k.push((G-b)*i.spacing/2,0,(G-b)*i.spacing/2,1.4),G>b){let N=(U-1)*2;L.push(N,N+1,N+2,N+1,N+3,N+2)}U++}let z=new te;z.setAttribute("position",new Gt(H,3)),z.setAttribute("uv",new Gt(k,2)),z.setIndex(L),z.computeVertexNormals(),s.add(new at(z,_))}}}var Hr=class i extends at{constructor(){let t=i.SkyShader,e=new Te({name:t.name,uniforms:Vn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ke,depthWrite:!1});super(new fe(1,1,1),e),this.isSky=!0}};Hr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var rv=new I(0,1,0),Eo=class{constructor(t,e="mittel",n=!1){this.retro=n,this.def=t,this.theme=js[t.theme],this.quality=e,this.hw=t.width/2,this.shoulder=t.shoulder,this.curbW=1.4,this.limit=this.hw+this.shoulder-1.1,this.closed=t.closed!==!1,this.group=new de,this.animated=[],this._sample(),this._build()}_sample(){let t=this.def.points.map(f=>new I(f[0],f[2],f[1])),e=new lo(t,this.closed,"centripetal");this.curve=e;let n=e.getLength(),s=Math.round(n/2)+(this.closed?0:1),r=this.closed?s:s-1;this.N=s,this.L=n,this.spacing=n/r,this.px=new Float32Array(s),this.py=new Float32Array(s),this.pz=new Float32Array(s),this.tx=new Float32Array(s),this.ty=new Float32Array(s),this.tz=new Float32Array(s),this.rx=new Float32Array(s),this.rz=new Float32Array(s),this.curv=new Float32Array(s);let a=e.getSpacedPoints(r);for(let f=0;f<s;f++){let g=a[f],x=e.getTangentAt(Math.min(1,f/r));this.px[f]=g.x,this.py[f]=g.y,this.pz[f]=g.z,this.tx[f]=x.x,this.ty[f]=x.y,this.tz[f]=x.z;let m=Math.hypot(x.x,x.z)||1;this.rx[f]=-x.z/m,this.rz[f]=x.x/m}for(let f=0;f<3;f++){let g=this.py.slice();for(let x=0;x<s;x++)this.py[x]=(g[this.wrap(x-1)]+g[x]*2+g[this.wrap(x+1)])/4}for(let f=0;f<s;f++){let g=this.wrap(f+4),x=Math.atan2(this.tx[f],this.tz[f]),p=Math.atan2(this.tx[g],this.tz[g])-x;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.curv[f]=-p/(Math.max(1,Math.abs(g-f))*this.spacing)}let o=new Float32Array(s);for(let f=0;f<s;f++){let g=0;for(let m=-10;m<=10;m++)g=Math.max(g,Math.abs(this.curv[this.wrap(f+m)]));let x=Pt((g-.007)/.008,0,1);o[f]=x*x*(3-2*x)}this.curbF=new Float32Array(s);for(let f=0;f<s;f++){let g=0;for(let x=-6;x<=6;x++)g+=o[this.wrap(f+x)];this.curbF[f]=g/13}this.closed?(this.startIdx=0,this.finishIdx=0,this.raceLen=(this.def.laps||3)*n):(this.startIdx=Math.round(42/this.spacing),this.finishIdx=s-1-Math.round(38/this.spacing),this.raceLen=(this.finishIdx-this.startIdx)*this.spacing),this.startS=this.startIdx*this.spacing,this.ramps=(this.def.jumps||[]).map(([f,g,x])=>{let m=this.idxAt(f);return{s0:m*this.spacing,s1:m*this.spacing+x,h:g,i0:m,i1:m+Math.ceil(x/this.spacing)}}),this.zones=[],this.rings=[];let c=(f,g)=>this.ramps.some(x=>g>x.i0-12&&f<x.i1+22)||(this.def.pads||[]).some(([x])=>{let m=this.idxAt(x);return m>f-10&&m<g+10})||f<this.startIdx+30&&g>this.startIdx-30;for(let[f,g,x,m]of this.def.zones||[]){let p=this.idxAt(g),v=Math.max(2,Math.round((m||26)/this.spacing));for(let y=0;y<40&&c(p,p+v);y++)p=this.wrap(p+12);c(p,p+v)||!this.closed&&p+v>this.finishIdx-20||(f==="ring"?this.rings.push({i:p,lat:x*this.hw*.5}):this.zones.push({type:f,i0:p,i1:p+v,l0:x<0?-this.hw:x>0?.5:-this.hw*.5,l1:x<0?-.5:x>0?this.hw:this.hw*.5}))}this.cell=24,this.grid=new Map;for(let f=0;f<s;f++){let g=Math.floor(this.px[f]/this.cell)+","+Math.floor(this.pz[f]/this.cell);this.grid.has(g)||this.grid.set(g,[]),this.grid.get(g).push(f)}let l=1e9,h=-1e9,u=1e9,d=-1e9;for(let f=0;f<s;f++)l=Math.min(l,this.px[f]),h=Math.max(h,this.px[f]),u=Math.min(u,this.pz[f]),d=Math.max(d,this.pz[f]);this.bounds={minX:l,maxX:h,minZ:u,maxZ:d}}wrap(t){return this.closed?(t%=this.N,t<0?t+this.N:t):t<0?0:t>=this.N?this.N-1:t}idxAt(t){return this.closed?this.wrap(Math.round(t*this.N)):Math.round(this.startIdx+t*(this.finishIdx-this.startIdx))}rampAt(t,e){if(Math.abs(e)>this.hw+.2)return 0;for(let n of this.ramps)if(t>=n.s0&&t<n.s1)return n.h*(t-n.s0)/(n.s1-n.s0);return 0}groundAt(t,e,n){return this.heightAt(t,e)+(this.ramps.length?this.rampAt(t*this.spacing+e,n):0)}nearest(t,e,n){if(n==null||n<0)return this.nearestGlobal(t,e);let s=n,r=1e18;for(let a=-12;a<=30;a++){let o=this.wrap(n+a),c=this.px[o]-t,l=this.pz[o]-e,h=c*c+l*l;h<r&&(r=h,s=o)}return r>3600?this.nearestGlobal(t,e):s}nearestGlobal(t,e){let n=0,s=1e18;for(let r=0;r<this.N;r++){let a=this.px[r]-t,o=this.pz[r]-e,c=a*a+o*o;c<s&&(s=c,n=r)}return n}distToTrack(t,e){return this.nearestGrid(t,e).d}nearestGrid(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=1e18,a=-1;for(let o=-3;o<=3;o++)for(let c=-3;c<=3;c++){let l=this.grid.get(n+o+","+(s+c));if(l)for(let h of l){let u=this.px[h]-t,d=this.pz[h]-e,f=u*u+d*d;f<r&&(r=f,a=h)}}return{d:Math.sqrt(r),i:a}}local(t,e,n){let s=e-this.px[t],r=n-this.pz[t],a=Math.hypot(this.tx[t],this.tz[t])||1;return{along:(s*this.tx[t]+r*this.tz[t])/a,lat:s*this.rx[t]+r*this.rz[t]}}heightAt(t,e){let n=e>=0?this.wrap(t+1):this.wrap(t-1),s=Pt(Math.abs(e)/this.spacing,0,1);return this.py[t]+(this.py[n]-this.py[t])*s}point(t,e=0,n=new I){return t=this.wrap(Math.round(t)),n.set(this.px[t]+this.rx[t]*e,this.py[t],this.pz[t]+this.rz[t]*e)}yawAt(t){return t=this.wrap(Math.round(t)),Math.atan2(this.tx[t],this.tz[t])}gridSlot(t){let e=Math.floor(t/2),n=t%2,s=7+e*6.5,r=this.wrap(this.startIdx-Math.round(s/this.spacing)),a=(n?1:-1)*this.hw*.42+(e%2?.8:-.8)*(n?1:-1)*.5;return{idx:r,pos:this.point(r,a),yaw:this.yawAt(r),back:s}}_strip(t,e,n,s,r,a,o={}){let c=this.N,l=new Float32Array((c+1)*2*3),h=new Float32Array((c+1)*2*2),u=[],d=this.closed?c:c-1;for(let x=0;x<=d;x++){let m=x%c,p=typeof t=="function"?t(m):t,v=typeof e=="function"?e(m):e,y=typeof n=="function"?n(m):this.py[m]+n,M=typeof s=="function"?s(m):this.py[m]+s,E=this.px[m]+this.rx[m]*p,S=this.pz[m]+this.rz[m]*p,T=this.px[m]+this.rx[m]*v,A=this.pz[m]+this.rz[m]*v;l.set([E,y,S,T,M,A],x*6);let _=x*this.spacing;if(r==="world"?h.set([E/10,S/10,T/10,A/10],x*4):r==="road"?h.set([0,_/(this.hw*2),1,_/(this.hw*2)],x*4):h.set([0,_/r,1,_/r],x*4),x<d){let b=x*2,P=b+1,D=b+2,H=b+3;o.flip?u.push(b,D,P,P,D,H):u.push(b,P,D,P,H,D)}}let f=new te;f.setAttribute("position",new Kt(l,3)),f.setAttribute("uv",new Kt(h,2)),f.setIndex(u),f.computeVertexNormals();let g=new at(f,a);return g.receiveShadow=!0,o.cast&&(g.castShadow=!0),this.group.add(g),g}_build(){let t=this.theme,e=this.hw,n=this.shoulder,s=this.curbW,r=Wn(this.def.id.length*977+13),a=this.quality==="hoch",o=this.quality==="niedrig",c=M=>new wt({roughness:.9,metalness:0,...M}),l=new at(new Qe(1100,32,16),new Yt({map:Lf(t.sky[0],t.sky[1],t.sky[2]),side:ke,fog:!1,depthWrite:!1}));if(l.renderOrder=-10,this.sunDir=new I(.5,.75,.35).normalize(),t.sunSky&&!this.retro){let M=new Hr;M.scale.setScalar(2800);let E=M.material.uniforms;E.turbidity.value=t.sunSky.turb,E.rayleigh.value=t.sunSky.ray,E.mieCoefficient.value=.004,E.mieDirectionalG.value=.82;let S=gi.degToRad(90-t.sunSky.elev),T=gi.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,S,T),E.sunPosition.value.copy(this.sunDir),M.renderOrder=-10,M.material.fragmentShader=M.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( pow(retColor, vec3(1.25)) * 0.78, 1.0 );"),this.group.add(M),this.sky=M,l.geometry.dispose()}else{if(t.sunSky){let M=gi.degToRad(90-t.sunSky.elev),E=gi.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,M,E)}this.group.add(l),this.sky=l}if(t.night){let E=new Float32Array(2700);for(let A=0;A<900;A++){let _=r()*Math.PI*2,b=.15+r()*1.3;E.set([Math.cos(_)*Math.cos(b)*1e3,Math.sin(b)*1e3,Math.sin(_)*Math.cos(b)*1e3],A*3)}let S=new te;S.setAttribute("position",new Kt(E,3));let T=new ui(S,new Di({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));this.sky.add(T)}let h=new as(t.hemi[0],t.hemi[1],t.hemiI);this.group.add(h);let u=new mi(t.sun,t.sunI);if(u.position.copy(this.sunDir).multiplyScalar(250),this.sun=u,a&&!this.retro){u.castShadow=!0,u.shadow.mapSize.set(2048,2048);let M=u.shadow.camera;M.left=-70,M.right=70,M.top=70,M.bottom=-70,M.near=10,M.far=500,u.shadow.bias=-6e-4,u.shadow.normalBias=.6}this.group.add(u),this.group.add(u.target),this._buildTerrain(r,o);let d=Tf(t.asphalt,t.line,t.night);this._strip(-e,e,.02,.02,"road",c({map:d,roughness:t.night?.5:.88,metalness:t.night?.15:0}));let f=Zl(t.curb[0],t.curb[1],2),g=c({map:f,roughness:.6}),x=M=>s*this.curbF[M];this._strip(e,M=>e+x(M),.02,M=>this.py[M]+.02+.06*this.curbF[M],3.2,g),this._strip(M=>-e-x(M),-e,M=>this.py[M]+.02+.06*this.curbF[M],.02,3.2,g);let m=c({map:Yl(t.tex||t.ground)});this._strip(M=>e+x(M),e+n,0,0,"world",m),this._strip(-e-n,M=>-e-x(M),0,0,"world",m),this._buildRamps(),this._buildZones(),this.closed||this._buildEndCaps();let p=new Bt,v=Or();if(t.night){let E=c({map:Zl(t.barrier[0],t.barrier[1],2,!1),side:Re,roughness:.6});this._strip(e+n,e+n,0,1.3,4,E,{flip:!0}),this._strip(-e-n,-e-n,0,1.3,4,E);let S=new Yt({color:t.neon}),T=new Yt({color:t.curb[0]});this._strip(e+n-.02,e+n+.02,1.3,1.3+.12,4,T),this._strip(-e-n-.02,-e-n+.02,1.3,1.3+.12,4,T),this._strip(A=>e+x(A),A=>e+x(A)+.22,.06,.06,4,S),this._strip(A=>-e-x(A)-.22,A=>-e-x(A),.06,.06,4,S)}else{let M=new wt({color:12172998,metalness:.8,roughness:.45,envMap:v,envMapIntensity:.45,side:Re});for(let L of[-1,1]){let U=L*(e+n),z=L*.09;this._strip(U,U+z,.42,.55,4,M,{cast:a}),this._strip(U+z,U,.55,.68,4,M,{cast:a}),this._strip(U,U+z,.68,.81,4,M,{cast:a})}let E=new fe(.14,.85,.22),S=c({color:7172988,metalness:.7,roughness:.45,envMap:v}),T=new dn(E,S,Math.ceil(this.N/2)*2+2),A=0;for(let L=0;L<this.N;L+=2)for(let U of[-1,1]){let z=U*(e+n+.14);p.makeRotationY(this.yawAt(L)).setPosition(this.px[L]+this.rx[L]*z,this.py[L]+.42,this.pz[L]+this.rz[L]*z),T.setMatrixAt(A++,p)}T.count=A,T.castShadow=a,this.group.add(T);let _=new te,b=[],P=[],D=[],H=[],k=[new ot(t.barrier[0]),new ot(15921906),new ot(1710622)];for(let L=0;L<this.N;L+=1){if(this.curbF[L]<.6)continue;let U=this.curv[L]>0?-1:1;{let z=U*(e+n+.75),G=new Bt().compose(new I(this.px[L]+this.rx[L]*z,this.py[L],this.pz[L]+this.rz[L]*z),new be().setFromAxisAngle(new I(0,1,0),this.yawAt(L)+Math.PI/2),new I(1,1,1));((L>>1)%2?D:H).push(G)}for(let z of[]){let G=U*(e+n+.7+z*.75);for(let W=0;W<3;W++)b.push(new Bt().makeTranslation(this.px[L]+this.rx[L]*G,this.py[L]+.16+W*.31,this.pz[L]+this.rz[L]*G)),P.push(W===1?k[(L>>1)%2]:k[2])}}for(let[L,U]of[["racing/barrierRed",D],["racing/barrierWhite",H]]){if(!U.length)continue;let z=$n(L).clone();z.center(),z.computeBoundingBox();let G=this.spacing*.98/(z.boundingBox.max.x-z.boundingBox.min.x);z.scale(G,G*1.15,G*1.15),z.computeBoundingBox(),z.translate(0,-z.boundingBox.min.y,0);let W=new dn(z,xi(),U.length);U.forEach((F,B)=>W.setMatrixAt(B,F)),W.castShadow=a,W.receiveShadow=!0,this.group.add(W)}if(b.length){let L=new dn(_,new wt({color:16777215,roughness:.85}),b.length);b.forEach((U,z)=>{L.setMatrixAt(z,U),L.setColorAt(z,P[z])}),L.castShadow=a,L.receiveShadow=!0,this.group.add(L)}}this._buildStart(),this.pads=[];let y=If();for(let[M,E]of this.def.pads){let S=this.idxAt(M),T=E*e,A=new at(new Ce(3.4,5.6),new Yt({map:y,transparent:!0})),_=this.point(S,T);A.position.set(_.x,_.y+.06,_.z),A.rotation.order="YXZ",A.rotation.y=this.yawAt(S)+Math.PI,A.rotation.x=-Math.PI/2,this.group.add(A),this.pads.push({idx:S,lat:T,mesh:A}),this.animated.push(b=>{y.offset.y=-(b*1.5)%1})}y.wrapT=ai,this.itemSlots=[];for(let M of this.def.items){let E=this.idxAt(M);for(let S=-2;S<=2;S++){let T=this.point(E,S*e*.3);this.itemSlots.push({x:T.x,y:T.y,z:T.z,idx:E})}}this._buildScenery(r,o,a)}_buildStart(){this.closed?this._gantry(this.startIdx,"START  \xB7  ZIEL",!0):(this._gantry(this.startIdx,"START",!0),this._gantry(this.finishIdx,"ZIEL",!1))}_gantry(t,e,n){let s=this.hw,r=this.yawAt(t),a=this.point(t,0),o=new at(new Ce(s*2,2.4),new wt({map:Cf(),roughness:.8}));o.rotation.order="YXZ",o.rotation.y=r,o.rotation.x=-Math.PI/2,o.position.set(a.x,a.y+.05,a.z),o.receiveShadow=!0,this.group.add(o);let c=new de;c.position.set(a.x,a.y,a.z),c.rotation.y=r;let l=new wt({color:14672874,metalness:.7,roughness:.3,envMap:Or(),envMapIntensity:.6}),h=s+this.shoulder-.4;for(let f of[-1,1]){let g=new at(new fe(.7,8,.7),l);g.position.set(f*h,4,0),g.castShadow=!0,c.add(g)}let u=new at(new fe(h*2+1,1.8,.8),new wt({color:2303020,roughness:.5}));u.position.y=8,c.add(u);let d=new Yt({map:jl(e,this.theme.night?"#8a2bff":e==="ZIEL"?"#14151c":"#d6202a")});for(let f of[-1,1]){let g=new at(new Ce(h*2-1,1.5),d);g.position.set(0,8,f*.42),f<0&&(g.rotation.y=Math.PI),c.add(g)}if(n){let f=new at(new fe(4.2,1.2,.6),new wt({color:1118481}));f.position.set(0,6.4,-.5),c.add(f),this.startLights=[];for(let g=0;g<3;g++){let x=new at(new wn(.42,16),new Yt({color:3346705}));x.position.set(-1.3+g*1.3,6.4,-.82),x.rotation.y=Math.PI,c.add(x),this.startLights.push(x)}}this.group.add(c)}zoneAt(t,e){for(let n of this.zones){let s=t-n.i0;if(this.closed&&s<0&&(s+=this.N),s>=0&&s<=n.i1-n.i0&&e>=n.l0&&e<=n.l1)return n.type}return null}_buildZones(){let t={mud:[5914406,.92,!1],sand:[14463088,.95,!1],water:[4175576,.6,!1],ice:[13627135,.78,!1],lava:[16734736,1,!0]};for(let e of this.zones){let[n,s,r]=t[e.type],a=[],o=[],c=[],l=e.i1-e.i0,h=new ot(n);for(let g=0;g<=l;g++){let x=this.wrap(e.i0+g),m=Math.min(1,g/3,(l-g)/3),p=Math.sin(g*1.7+e.i0)*.35,v=(e.l0+e.l1)/2,y=(e.l1-e.l0)/2*(.35+.65*m);for(let M of[v-y+p,v+y+p]){let E=Pt(M,-this.hw,this.hw);a.push(this.px[x]+this.rx[x]*E,this.py[x]+.045,this.pz[x]+this.rz[x]*E);let S=.82+.18*Math.sin(g*2.3+M);o.push(h.r*S,h.g*S,h.b*S)}if(g<l){let M=g*2;c.push(M,M+1,M+2,M+1,M+3,M+2)}}let u=new te;u.setAttribute("position",new Gt(a,3)),u.setAttribute("color",new Gt(o,3)),u.setIndex(c),u.computeVertexNormals();let d=r?new Yt({vertexColors:!0}):new wt({vertexColors:!0,transparent:s<1,opacity:s,roughness:e.type==="ice"||e.type==="water"?.15:.95,polygonOffset:!0,polygonOffsetFactor:-2}),f=new at(u,d);f.receiveShadow=!0,this.group.add(f),r&&this.animated.push(g=>d.color.setScalar(.8+.2*Math.sin(g*3+e.i0)))}for(let e of this.rings){let n=this.point(e.i,e.lat),s=new de;s.position.set(n.x,n.y+2.3,n.z),s.rotation.y=this.yawAt(e.i);let r=new at(new fi(2.5,.2,6,20),new Yt({color:5232895})),a=new at(new fi(1.9,.07,5,20),new Yt({color:16777215}));s.add(r),s.add(a),this.group.add(s),e.mesh=s,this.animated.push(o=>{a.rotation.z=o*2;let c=1+Math.sin(o*4+e.i)*.05;r.scale.set(c,c,1)})}}_buildRamps(){if(!this.ramps.length)return;let t=wf(),e=new wt({map:t,roughness:.55,metalness:.2}),n=new wt({color:2763827,roughness:.7}),s=this.hw;for(let r of this.ramps){let a=[],o=[],c=[],l=r.i1-r.i0;for(let y=0;y<=l;y++){let M=this.wrap(r.i0+y),E=r.h*y/l;for(let S of[-s,s])a.push(this.px[M]+this.rx[M]*S,this.py[M]+.03+E,this.pz[M]+this.rz[M]*S),o.push(S<0?0:1,y/l);if(y<l){let S=y*2;c.push(S,S+1,S+2,S+1,S+3,S+2)}}let h=new te;h.setAttribute("position",new Gt(a,3)),h.setAttribute("uv",new Gt(o,2)),h.setIndex(c),h.computeVertexNormals();let u=new at(h,e);u.castShadow=!0,u.receiveShadow=!0,this.group.add(u);let d=[],f=[],g=(y,M,E,S)=>{let T=d.length/3;d.push(...y,...M,...E,...S),f.push(T,T+1,T+2,T+1,T+3,T+2)};for(let y=0;y<l;y++){let M=this.wrap(r.i0+y),E=this.wrap(r.i0+y+1);for(let S of[-s,s]){let T=(A,_)=>[this.px[A]+this.rx[A]*S,this.py[A]+_,this.pz[A]+this.rz[A]*S];g(T(M,0),T(E,0),T(M,.03+r.h*y/l),T(E,.03+r.h*(y+1)/l))}}let x=this.wrap(r.i1),m=(y,M)=>[this.px[x]+this.rx[x]*y,this.py[x]+M,this.pz[x]+this.rz[x]*y];g(m(-s,0),m(s,0),m(-s,r.h+.03),m(s,r.h+.03));let p=new te;p.setAttribute("position",new Gt(d,3)),p.setIndex(f),p.computeVertexNormals();let v=new at(p,new wt({color:2763827,roughness:.7,side:Re}));v.castShadow=!0,this.group.add(v)}}_buildEndCaps(){let t=new wt({color:16777215,roughness:.85}),e=new fi(.4,.18,6,14).rotateX(Math.PI/2),n=[],s=[],r=new ot(this.theme.barrier[0]),a=new ot(1710622);for(let c of[0,this.N-1]){let l=this.hw+this.shoulder;for(let h=-l;h<=l;h+=.95)for(let u=0;u<4;u++)n.push(new Bt().makeTranslation(this.px[c]+this.rx[c]*h,this.py[c]+.18+u*.34,this.pz[c]+this.rz[c]*h)),s.push(u%2?r:a)}let o=new dn(e,t,n.length);n.forEach((c,l)=>{o.setMatrixAt(l,c),o.setColorAt(l,s[l])}),o.castShadow=!0,this.group.add(o)}terrainH(t,e){let n=this.tGrid;if(!n)return 0;let s=Pt((t-n.x0)/n.cs,0,n.nx-.001),r=Pt((e-n.z0)/n.cs,0,n.nz-.001),a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=n.H,u=n.nx+1,d=o*u+a;return(h[d]*(1-c)+h[d+1]*c)*(1-l)+(h[d+u]*(1-c)+h[d+u+1]*c)*l}_hills(t,e){let n={grass:7,sand:5,snow:18,city:0}[this.theme.ground]||0;return n?((Math.sin(t*.011+1.3)*Math.cos(e*.013-.7)*.6+Math.sin(t*.027+e*.019)*.3+Math.sin(t*.061-e*.047)*.1)*.5+.5)*n:0}_buildTerrain(t,e){let n=this.bounds,s=this.theme,r=260,a=n.minX-r,o=n.maxX+r,c=n.minZ-r,l=n.maxZ+r,h=e?8:5,u=Math.ceil((o-a)/h),d=Math.ceil((l-c)/h),f=u+1,g=(u+1)*(d+1),x=this.hw+this.shoulder+1.5,m=s.ground==="snow"?.3:.4,p=new Float32Array(g).fill(0),v=new Float32Array(g).fill(1e9),y=new Float32Array(g),M=190,E=Math.ceil(M/h);for(let B=0;B<this.N;B++){let X=(this.px[B]-a)/h,N=(this.pz[B]-c)/h,q=this.py[B],K=Math.max(0,Math.floor(X-E)),Q=Math.min(u,Math.ceil(X+E)),it=Math.max(0,Math.floor(N-E)),dt=Math.min(d,Math.ceil(N+E));for(let ut=it;ut<=dt;ut++)for(let Et=K;Et<=Q;Et++){let Dt=(Et-X)*h,$=(ut-N)*h,pe=Math.sqrt(Dt*Dt+$*$);if(pe>M)continue;let mt=ut*f+Et;pe<v[mt]&&(v[mt]=pe,y[mt]=q-.14);let Tt=q-.14-Math.max(0,pe-x)*m;Tt>p[mt]&&(p[mt]=Tt)}}let S=new Float32Array(g),T=new Float32Array(g*3),A=new Float32Array(g*2),_=new Float32Array(g*3);for(let B=0;B<=d;B++)for(let X=0;X<=u;X++){let N=B*f+X,q=a+X*h,K=c+B*h,Q=v[N],it=Q<x?y[N]:p[N]+this._hills(q,K)*Pt((Q-x)/50,0,1);Q>=x&&Q<x+10&&(it=Math.min(it,y[N]+(Q-x)*.8));let dt=Math.min(X,u-X,B,d-B)/10;s.sink&&Q>=x&&(it-=Pt((Q-x-s.sink.from)/45,0,1)*s.sink.depth),dt<1&&(it=it*dt+(s.sink?-s.sink.depth*(1-dt):0)),S[N]=it,T.set([q,it,K],N*3),A.set([q/10,K/10],N*2)}this.tGrid={H:S,x0:a,z0:c,cs:h,nx:u,nz:d};let b=new ot(16777215),P=new ot(s.terrain?s.terrain[0]:s.ground==="snow"?11122376:s.ground==="sand"?12882016:s.ground==="city"?16777215:9417338),D=new ot(s.terrain?s.terrain[1]:s.ground==="snow"?7831694:s.ground==="sand"?11034166:8225906),H=new ot(15127162);for(let B=0;B<=d;B++)for(let X=0;X<=u;X++){let N=B*f+X,q=S[N+(X<u?1:0)]-S[N-(X>0?1:0)],K=S[N+(B<d?f:0)]-S[N-(B>0?f:0)],Q=Math.hypot(q,K)/(2*h),it=a+X*h,dt=c+B*h,ut=Math.sin(it*.021+Math.cos(dt*.017)*2)*Math.cos(dt*.019-it*.007),Et=Math.sin(it*.067+dt*.053)*.5+Math.sin(it*.13-dt*.11)*.25,Dt=b.clone().lerp(P,Pt(.25+ut*.35+Et*.15,0,.7));s.ground==="grass"&&ut>.55&&Dt.lerp(H,Pt((ut-.55)*3,0,.75)),Dt.lerp(D,Pt((Q-.45)*2.2,0,.85)),Dt.multiplyScalar(.93+(Math.sin(it*12.9898+dt*78.233)*43758.5453%1+1)%1*.14),_.set([Dt.r,Dt.g,Dt.b],N*3)}let k=new Uint32Array(u*d*6),L=0;for(let B=0;B<d;B++)for(let X=0;X<u;X++){let N=B*(u+1)+X,q=N+1,K=N+u+1,Q=K+1;k.set([N,K,q,q,K,Q],L),L+=6}let U=new te;U.setAttribute("position",new Kt(T,3)),U.setAttribute("uv",new Kt(A,2)),U.setAttribute("color",new Kt(_,3)),U.setIndex(new Kt(k,1)),U.computeVertexNormals();let z=new wt({color:ql[s.tex||s.ground]||"#56863f",vertexColors:!0,roughness:.95,flatShading:!0}),G=new at(U,z);G.receiveShadow=!0,this.group.add(G);let W=Yl(s.tex||s.ground).clone();W.needsUpdate=!0,W.repeat.set(400,400);let F=new at(new Ce(4e3,4e3),new wt({color:new ot(ql[s.tex||s.ground]||"#56863f").multiplyScalar(.78),roughness:1}));if(F.rotation.x=-Math.PI/2,F.position.set((a+o)/2,s.sink?-s.sink.depth-.4:-.4,(c+l)/2),this.group.add(F),this.waterY=null,s.water){this.waterY=s.water.y;let B=s.water.lava?new Yt({color:s.water.color,map:Nf()}):new wt({color:s.water.color,map:Uf(),roughness:.25,metalness:.1,transparent:!0,opacity:.88});B.map&&B.map.repeat.set(160,160);let X=new at(new Ce(4e3,4e3),B);X.rotation.x=-Math.PI/2,X.position.set((a+o)/2,s.water.y,(c+l)/2),this.group.add(X),this.animated.push(N=>{B.map&&(B.map.offset.x=N*.012,B.map.offset.y=N*.007)})}}setStartLights(t,e){this.startLights.forEach((n,s)=>{n.material.color.set(e?2293589:s<t?16720418:3346705)})}_buildScenery(t,e,n){let s=this.theme,r=this.bounds,a=this.hw+this.shoulder+4,o=e?.45:n?1.25:1,c=v=>new wt({roughness:.85,flatShading:!0,...v}),l=(v,y,M,E)=>{let S=0,T=0;for(;S<v&&T<v*25;){T++;let A=r.minX-160+t()*(r.maxX-r.minX+320),_=r.minZ-160+t()*(r.maxZ-r.minZ+320),b=this.distToTrack(A,_);b<y||b>M||this.waterY!=null&&this.terrainH(A,_)<this.waterY+.5||(E(A,_,b),S++)}},h=(v,y,M,E=!0)=>{if(!M.length)return;let S=new dn(v,y,M.length);return M.forEach((T,A)=>S.setMatrixAt(A,T)),S.castShadow=E&&n,S.receiveShadow=!0,this.group.add(S),S},u=(v,y,M,E,S=0,T=E)=>new Bt().compose(new I(v,y,M),new be().setFromAxisAngle(new I(0,1,0),S),new I(E,T,E)),d=(v,y)=>this.terrainH(v,y);for(let[v,y]of s.decor){let M=Math.round(y*o);if(v==="tree"||v==="pine"){let E=[],S=[],T=[];if(l(M,a+2,230,(A,_)=>{let b=.8+t()*.9,P=d(A,_)-.1,D=t()*6;E.push(u(A,P,_,b,D)),S.push(u(A,P,_,b,D)),v==="pine"&&T.push(u(A,P,_,b,D))}),h(new _e(.22,.38,3.4,6).translate(0,1.7,0),c({color:5979942}),E),v==="tree"){let A=qn([new di(2.1,1).translate(0,4.8,0),new di(1.6,1).translate(1.2,4.1,.4),new di(1.5,1).translate(-1,4.3,-.6),new di(1.3,1).translate(.2,6,-.3)]),_=h(A,c({color:16777215,roughness:.9}),S);if(_){let b=new ot;for(let P=0;P<S.length;P++)_.setColorAt(P,b.setHSL(.24+t()*.08,.45+t()*.2,.26+t()*.12))}}else{let A=qn([new Xe(2.8,3.6,8).translate(0,3.6,0),new Xe(2.2,3.2,8).translate(0,5.3,0),new Xe(1.5,2.8,8).translate(0,6.9,0)]),_=h(A,c({color:16777215}),S);if(_){let b=new ot;for(let P=0;P<S.length;P++)_.setColorAt(P,b.setHSL(.38+t()*.05,.35+t()*.15,.2+t()*.08))}h(qn([new Xe(2,1.2,8).translate(0,4.6,0),new Xe(1.55,1.1,8).translate(0,6.2,0),new Xe(1.05,1.4,8).translate(0,7.8,0)]),c({color:15923199}),T)}}else if(v==="palm"){let E=[];l(M,a,200,(_,b)=>E.push(u(_,d(_,b)-.1,b,.8+t()*.6,t()*6)));let S=[];for(let _=0;_<6;_++)S.push(new _e(.22-_*.015,.27-_*.015,1.25,6).translate(_*_*.04,.62+_*1.15,0));h(qn(S),c({color:9071172}),E);let T=[];for(let _=0;_<7;_++){let b=new fe(.9,.08,3.6).translate(0,0,1.8);b.rotateX(.35),b.rotateY(_/7*Math.PI*2),b.translate(1,7.1,0),T.push(b)}T.push(new Qe(.45,6,5).translate(1,6.8,0));let A=h(qn(T),c({color:16777215}),E);if(A){let _=new ot;for(let b=0;b<E.length;b++)A.setColorAt(b,_.setHSL(.27+t()*.06,.55,.3+t()*.08))}}else if(v==="jungletree"){let E=[];l(M,a+1,220,(A,_)=>E.push(u(A,d(A,_)-.2,_,.9+t()*.9,t()*6))),h(new _e(.35,.6,11,7).translate(0,5.5,0),c({color:5916210}),E);let S=qn([new _e(3.6,4.2,1.4,8).translate(0,10.5,0),new _e(2.6,3.2,1.3,8).translate(.6,12,.3),new di(1.6,0).translate(-.8,13,-.4),new _e(2.4,2.8,1,7).translate(1.8,7.6,-.8)]),T=h(S,c({color:16777215}),E);if(T){let A=new ot;for(let _=0;_<E.length;_++)T.setColorAt(_,A.setHSL(.28+t()*.07,.5+t()*.2,.18+t()*.1))}}else if(v==="fern"){let E=[];l(M,this.hw+this.shoulder+1.5,160,(A,_)=>E.push(u(A,d(A,_),_,.7+t()*.9,t()*6)));let S=[];for(let A=0;A<6;A++){let _=new fe(.35,.05,1.7).translate(0,0,.85);_.rotateX(-.6),_.rotateY(A/6*Math.PI*2),_.translate(0,.3,0),S.push(_)}let T=h(qn(S),c({color:16777215}),E,!1);if(T){let A=new ot;for(let _=0;_<E.length;_++)T.setColorAt(_,A.setHSL(.3+t()*.06,.55,.22+t()*.1))}}else if(v==="lavarock"){let E=[];l(M,a,200,(S,T)=>{let A=.8+t()*1.8;E.push(u(S,d(S,T)-.3,T,A,t()*6,A*.7))}),h(new qs(1.1,0),new wt({color:2759704,emissive:16730640,emissiveIntensity:.55,roughness:.9,flatShading:!0}),E)}else if(v==="crystal"){let E=[];l(M,a,200,(A,_)=>{let b=.7+t()*1.6;E.push(new Bt().compose(new I(A,d(A,_),_),new be().setFromEuler(new Ln((t()-.5)*.5,t()*6,(t()-.5)*.5)),new I(b,b*(1.5+t()*2),b)))});let S=qn([new Ni(.8,0).scale(.6,1.4,.6).translate(0,1,0),new Ni(.5,0).scale(.6,1.4,.6).rotateZ(.5).translate(.6,.6,.2),new Ni(.45,0).scale(.6,1.4,.6).rotateZ(-.6).translate(-.5,.5,-.2)]),T=h(S,new Yt({color:16777215}),E,!1);if(T){let A=new ot,_=[5959935,11565823,16756800];for(let b=0;b<E.length;b++)T.setColorAt(b,A.set(_[b%3]))}}else if(v==="bush"){let E=[];l(M,a,200,(S,T)=>E.push(u(S,d(S,T),T,.7+t()*.9,t()*6))),h(new di(1.2,0).scale(1.3,.8,1.3).translate(0,.5,0),c({color:s.ground==="sand"?9080634:5020220}),E)}else if(v==="flower"){let E=[];l(M,this.hw+2.5,150,(T,A)=>E.push(u(T,d(T,A),A,.6+t()*.6,t()*6)));let S=h(new Xe(.25,.6,5).translate(0,.3,0),c({color:16777215}),E,!1);if(S){let T=new ot,A=[16736180,16765498,16777215,16742970,11565823];for(let _=0;_<E.length;_++)S.setColorAt(_,T.set(A[_%5]))}}else if(v==="rock"){let E=[];l(M,a,240,(S,T)=>{let A=.6+t()*2.4;E.push(u(S,d(S,T)-.2,T,A,t()*6,A*(.6+t()*.5)))}),h(new qs(1.2,0),c({color:s.rockColor||(s.ground==="sand"?11560506:s.ground==="snow"?9148328:9080726)}),E)}else if(v==="cactus"){let E=[],S=[];l(M,a,220,(P,D)=>{let H=.8+t()*.8,k=t()*6,L=d(P,D);E.push(u(P,L,D,H,k)),S.push(u(P,L,D,H,k))});let T=c({color:4164154});h(new _e(.45,.5,4.5,8).translate(0,2.25,0),T,E);let A=new _e(.3,.3,1.8,7).translate(.9,2.7,0),_=new _e(.3,.3,1.4,7).translate(-.9,2.2,0),b=qn([A,_,new _e(.28,.28,.9,7).rotateZ(Math.PI/2).translate(.45,1.85,0),new _e(.28,.28,.9,7).rotateZ(Math.PI/2).translate(-.45,1.5,0)]);h(b,T,S)}else if(v==="mesa"){let E=[];l(M,a+30,320,(S,T)=>{let A=8+t()*14;E.push(u(S,-1,T,A,t()*6,1.4+t()*2.4))}),h(new _e(1.6,2,10,7).translate(0,5,0),c({color:12872252}),E)}else if(v==="snowman"){let E=[];l(M,a,90,(T,A)=>E.push(u(T,d(T,A),A,1,t()*6)));let S=qn([new Qe(1,10,8).translate(0,.9,0),new Qe(.7,10,8).translate(0,2.2,0),new Qe(.5,10,8).translate(0,3.2,0)]);h(S,new wt({color:16777215,roughness:.9}),E)}else if(v==="building"){let E=[[],[],[]];l(M,this.hw+this.shoulder+16,280,(b,P,D)=>{let H=12+t()*16,k=18+t()*(D<60?40:75),L=this.yawAt(this.nearestGlobal(b,P));E[Math.floor(t()*3)].push(new Bt().compose(new I(b,k/2,P),new be().setFromAxisAngle(rv,L),new I(H,k,H*(.7+t()*.6))))}),E.forEach((b,P)=>{let D=Jl(P+1).clone();D.needsUpdate=!0,D.repeat.set(2,4);let H=new wt({color:[1776942,2234670,1384746][P],emissive:16777215,emissiveMap:D,emissiveIntensity:.45,roughness:.6,metalness:.3}),k=h(new fe(1,1,1),H,b);k&&(k.userData.building=!0)});let S=[],T=[];for(let b=0;b<this.N;b+=14)for(let P of[-1,1]){let D=P*(this.hw+this.shoulder+1.5),H=this.px[b]+this.rx[b]*D,k=this.pz[b]+this.rz[b]*D;S.push(u(H,0,k,1)),T.push(u(H-this.rx[b]*P*1.2,7,k-this.rz[b]*P*1.2,1))}h(new _e(.12,.16,7.2,6).translate(0,3.6,0),c({color:2763322,metalness:.6}),S),h(new fe(1.8,.25,.6),new Yt({color:12580607}),T,!1);let A=["#ff2bd6","#47f0ff","#ffd23a","#7dff6a"],_=["TURBO","NEON","DRIFT","GO!","NITRO","RACE"];for(let b=0;b<14;b++){let P=Math.floor(t()*this.N),H=(t()<.5?-1:1)*(this.hw+this.shoulder+7),k=new at(new Ce(9,2.6),new Yt({map:jl(_[b%6],"#0b0b1a",A[b%4]),side:Re}));k.position.set(this.px[P]+this.rx[P]*H,9+t()*6,this.pz[P]+this.rz[P]*H),k.rotation.y=this.yawAt(P)+Math.PI/2,this.group.add(k)}}}let f=[],g=[],x=(r.minX+r.maxX)/2,m=(r.minZ+r.maxZ)/2,p=Math.max(r.maxX-r.minX,r.maxZ-r.minZ)/2+280;for(let v=0;v<40;v++){let y=v/40*Math.PI*2+t()*.1,M=p+t()*160,E=s.night?0:s.set==="beach"?25+t()*55:60+t()*130;if(!E)continue;let S=new Bt().compose(new I(x+Math.cos(y)*M,-2,m+Math.sin(y)*M),new be,new I(70+t()*60,E,70+t()*60));(v%2?f:g).push(S)}if(s.props&&(f.length=0,g.length=0),h(new Xe(1,1,6).translate(0,.5,0),c({color:s.mountains[0]}),f,!1),h(new Xe(1,1,5).translate(0,.5,0),c({color:s.mountains[1]}),g,!1),(s.ground==="snow"||s.ground==="grass")&&!s.set){let v=f.concat(g).map(y=>{let M=new I,E=new be,S=new I;return y.decompose(M,E,S),new Bt().compose(new I(M.x,M.y+S.y*.62,M.z),E,new I(S.x*.39,S.y*.39,S.z*.39))});h(new Xe(1,1,6).translate(0,.5,0),c({color:16777215}),v,!1)}if(s.night&&!s.set){let v=[];for(let M=0;M<90;M++){let E=t()*Math.PI*2,S=p+40+t()*200,T=40+t()*160,A=20+t()*30;v.push(new Bt().compose(new I(x+Math.cos(E)*S,T/2,m+Math.sin(E)*S),new be,new I(A,T,A)))}let y=Jl(9).clone();y.needsUpdate=!0,y.repeat.set(3,5),h(new fe(1,1,1),new wt({color:987168,emissive:16777215,emissiveMap:y,emissiveIntensity:.8}),v,!1)}if(this._buildExtras(t,e,n,d),Xf(this,t,this.quality),Wf(this,t,this.quality),s.set&&Vf(this,t,this.quality,p,x,m),s.snowfall&&!e){let v=n?2500:1400,y=new Float32Array(v*3);for(let S=0;S<v;S++)y.set([(t()-.5)*90,t()*40,(t()-.5)*90],S*3);let M=new te;M.setAttribute("position",new Kt(y,3));let E=new ui(M,new Di({color:16777215,size:.22,transparent:!0,opacity:.9,depthWrite:!1}));E.frustumCulled=!1,this.group.add(E),this.snow=E}}_buildExtras(t,e,n,s){let r=this.theme,a=this.hw,o=this.shoulder,c=f=>new wt({roughness:.85,...f});if(!r.night&&!r.noClouds){let f=bo(),g=(this.bounds.minX+this.bounds.maxX)/2,x=(this.bounds.minZ+this.bounds.maxZ)/2;for(let m=0;m<(e?8:22);m++){let p=new ki(new hi({map:f,transparent:!0,opacity:.75+t()*.25,fog:!1,depthWrite:!1})),v=t()*Math.PI*2,y=250+t()*550;p.position.set(g+Math.cos(v)*y,140+t()*120,x+Math.sin(v)*y);let M=140+t()*160;p.scale.set(M,M*.45,1),this.group.add(p)}}let l=this.wrap(Math.round(-30/this.spacing)),h=[["TURBO OIL","#d6202a","#ffffff"],["ALPEN GP","#14151c","#ffd23a"],["SCHWYZ","#ffffff","#d6202a"],["GRIP+","#1f4fd6","#ffffff"],["FUNKEN","#ffd23a","#14151c"],["MORSCHACH","#2a8a3a","#ffffff"]],u=0,d=0;for(let f=0;f<this.N;f++){if(f<u||this.curbF[f]>.05)continue;u=f+Math.round(26/this.spacing);let g=d%2?1:-1,x=h[d++%h.length],m=g*(a+o+1.2),p=new at(new Ce(6,1.1),new wt({map:$l(x[0],x[1],x[2]),roughness:.6,side:Re}));if(p.position.set(this.px[f]+this.rx[f]*m,this.py[f]+1.15,this.pz[f]+this.rz[f]*m),p.rotation.y=this.yawAt(f)+Math.PI/2*g,this.group.add(p),d>(r.night?6:14))break}}update(t,e,n){for(let s of this.animated)s(t);if(this.snow&&n){let s=this.snow.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r)-e*4,o=s.getX(r)+Math.sin(t+r)*e*.6;a<0&&(a+=40),s.setXY(r,o,a)}s.needsUpdate=!0,this.snow.position.set(n.x,n.y-8,n.z)}this.sun.castShadow&&n&&(this.sun.position.set(n.x+this.sunDir.x*200,n.y+this.sunDir.y*200,n.z+this.sunDir.z*200),this.sun.target.position.copy(n))}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.emissiveMap&&e.emissiveMap.dispose(),e.dispose()})})}};function qn(i){let t=0,e=[],n=[],s=[];for(let a of i){let o=(a.index,a),c=o.attributes.position.array,l=o.attributes.normal.array;for(let h=0;h<c.length;h++)e.push(c[h]),n.push(l[h]);if(o.index)for(let h of o.index.array)s.push(h+t);else for(let h=0;h<c.length/3;h++)s.push(h+t);t+=c.length/3}let r=new te;return r.setAttribute("position",new Gt(e,3)),r.setAttribute("normal",new Gt(n,3)),r.setIndex(s),r}var tr=[16773568,3842303,16751130,13655039];var $f={standard:{model:"car/sedan-sports",scale:1.12},formel:{model:"car/race",scale:1.15},rakete:{model:"car/race-future",scale:1.1},flitzer:{model:"car/hatchback-sports",scale:1},sport:{model:"car/sedan",scale:1.1},luxus:{model:"car/suv-luxury",scale:1},buggy:{model:"car/suv",scale:1},panzer:{model:"car/truck",scale:1}},qf={standard:{model:"car/wheel-default",k:1},slicks:{model:"car/wheel-racing",k:1.05},dunkel:{model:"car/wheel-dark",k:.95},monster:{model:"car/wheel-truck",k:1.3},traktor:{model:"car/wheel-tractor-back",k:1.2}},eh=new Map;function av(i){if(eh.has(i))return eh.get(i);let t=$n(i);t.computeBoundingBox();let e=t.boundingBox,n=(e.max.y-e.min.y)/2,s=t.attributes.position.array,r=t.attributes.color.array,a=0,o=0;for(let l=0;l<s.length;l+=3){let h=r[l]+r[l+1]+r[l+2];s[l]>e.max.x*.5?o+=h:s[l]<e.min.x*.5&&(a+=h)}let c={r:n,hub:o>=a?1:-1};return eh.set(i,c),c}var nh=null;function ov(){if(nh)return nh;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),nh=new Ui(i)}function er(i,t=1,e){let n=Ze(e),s=$f[n.chassis]||$f.standard,r=qf[n.wheels]||qf.standard,a=new de,o=new de;a.add(o);let c=n.paint==="auto"?i.color:n.paint,l=new wt({vertexColors:!0,roughness:.55,metalness:.05}),h=xi(),u=new de;u.scale.setScalar(s.scale),o.add(u);let d=(F,B,X)=>{let N=new at(F,B);return N.castShadow=!0,X.add(N),N},f=F=>F.startsWith("wheel"),g=Hf(s.model,F=>!f(F)&&!(s.drop||[]).includes(F),!1),x=new de;u.add(x),g&&d(th(g.geo,c),l,x);let m=Un(s.model),p=[],v=av(r.model),y=n.rim==="auto"?null:n.rim,M=0,E=zr(s.model);for(let F of E?E.parts.filter(B=>f(B.name)):[]){let B=1e9,X=-1e9;for(let ut=1;ut<F.pos.length;ut+=3)B=Math.min(B,F.pos[ut]),X=Math.max(X,F.pos[ut]);let N=(X-B)/2,q=N/v.r*r.k;M=Math.max(M,N*r.k-N);let K=new de;K.position.set(F.pivot[0],F.pivot[1],F.pivot[2]),u.add(K);let Q=new de;K.add(Q);let it=$n(r.model);y&&(it=th(it.clone(),y,{minS:.25}));let dt=d(it,h,Q);dt.scale.setScalar(q),Math.sign(F.pivot[0]||1)!==v.hub&&(dt.rotation.y=Math.PI),p.push({pivot:K,spin:Q,r:N*r.k*s.scale,front:F.pivot[2]>0,y0:F.pivot[1],ph:Math.random()*6})}u.position.y=M*s.scale;let S=new de,T=new de;u.add(S),S.add(T);let A=ov(),_=(F,B,X,N,q)=>{let K=new ki(new hi({map:A,color:F,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}));return K.position.set(B,X,N),K.scale.setScalar(q),K.userData.keep=!0,x.add(K),K},b=(m[3]-m[0])*.32,P=m[1]+(m[4]-m[1])*.42,D=[_(16722458,b,P,m[2]-.03,.55),_(16722458,-b,P,m[2]-.03,.55)],H=[_(16773312,b,P*.92,m[5]+.03,.7),_(16773312,-b,P*.92,m[5]+.03,.7)],k=[],L=new Yt({color:6736127,transparent:!0,opacity:.9,blending:Hn,depthWrite:!1});for(let F of[.24,-.24]){let B=new at(new Xe(.13,.8,8).rotateX(-Math.PI/2).translate(0,0,-.4),L);B.position.set(F,.42+M*s.scale,m[2]*s.scale-.05),B.visible=!1,B.userData.keep=!0,o.add(B),k.push(B)}let U=new at(new Qe(1.85,20,14),new Yt({color:5627391,transparent:!0,opacity:.25,blending:Hn,depthWrite:!1}));U.position.y=.8,U.visible=!1,o.add(U);let z=(m[3]-m[0])*s.scale,G=(m[5]-m[2])*s.scale,W=new at(new Ce(z+.9,G+.8),new Yt({map:Df(),transparent:!0,depthWrite:!1}));return W.rotation.x=-Math.PI/2,W.position.y=.06,W.renderOrder=1,a.add(W),{root:a,tilt:o,wheels:p,flames:k,flameMat:L,shield:U,paint:l,accent:l,driver:S,head:T,shell:x,brakeLights:D,headLights:H,rearZ:m[2]*s.scale,rearX:Math.max(.5,...p.filter(F=>!F.front).map(F=>Math.abs(F.pivot.position.x)*s.scale)),rearWZ:Math.min(-.4,...p.filter(F=>!F.front).map(F=>F.pivot.position.z*s.scale)),radius:gi.clamp(.24*(z+G),.9,1.25)}}var cv=0,Gr=class{constructor(t,e={}){var s;this.ch=t,this.id=e.id!=null?e.id:"k"+cv++,this.name=e.name||t.name,this.isAI=!!e.ai,this.human=!e.ai,this.local=e.local!==!1,this.playerIndex=(s=e.playerIndex)!=null?s:-1,this.cfg=Ze(e.cfg),this.model=er(t,e.number||1,this.cfg),this.obj=this.model.root;let n=Dr(t,this.cfg);this.stats=n,this.weight=.6+n.weight*.2,this.radius=this.model.radius,this.pos=new I,this.yaw=0,this.velYaw=0,this.spd=0,this.driftKick=0,this.driftSteer=0,this.squash=0,this.vy=0,this.air=!1,this.airT=0,this.trick=0,this.trickT=0,this.groundY=0,this.push=new I,this.idx=0,this.lat=0,this.progress=0,this.lastS=0,this.finished=!1,this.finishTime=null,this.lapTimes=[],this.lapStart=0,this.item=null,this.itemCount=0,this.roulette=0,this.rouletteItem=null,this.boostT=0,this.boostPow=1,this.nitro=0,this.nitroT=0,this.draft=0,this.draftT=0,this.drifting=!1,this.driftDir=0,this.driftCharge=0,this.driftStage=0,this.hopT=0,this.spinT=0,this.spinDur=1,this.shieldT=0,this.starT=0,this.offroad=!1,this.wallCD=0,this.wrongWay=0,this.prevDrift=!1,this.prevItem=!1,this.steerVis=0,this.slipVis=0,this.wheelRot=0,this.rank=1,this.lap=1,this.aiSpeedMul=1,this.netTarget=null}place(t,e){this.pos.copy(e.pos),this.yaw=e.yaw,this.velYaw=e.yaw,this.idx=e.idx,this.progress=-e.back,this.lastS=e.idx*t.spacing,this.groundY=this.pos.y,this.syncObj(t,0)}get driftColor(){return tr[this.driftStage]}boost(t,e=1.32){this.boostT=Math.max(this.boostT,t),this.boostPow=Math.max(e,this.boostT>t?this.boostPow:e),this.onBoost&&this.onBoost(this)}hit(t="spin"){return this.starT>0?!1:this.shieldT>0?(this.shieldT=0,this.onShieldBreak&&this.onShieldBreak(this),!1):(this.spinDur=t==="boom"?1.7:1.15,this.spinT=this.spinDur,this.spd*=t==="boom"?.15:.35,this.drifting=!1,this.driftCharge=0,this.driftStage=0,this.boostT=0,this.hitKind=t,this.onHit&&this.onHit(this,t),!0)}update(t,e,n){let s=n.track,r=n.ccSpeed,a=this.stats,o=r*(.93+a.speed*.025)*this.aiSpeedMul,c=11+a.accel*2.6,l=1.75+a.handling*.13,h=Pt(e.steer||0,-1,1),u=e.gas?1:0,d=e.brake?1:0;if(!this.driver){h=Math.sign(h)*Math.pow(Math.abs(h),1.5);let P=this.steerIn||0,H=Math.abs(h)>Math.abs(P)&&Math.sign(h||P)===Math.sign(P||h)?5.5:10;this.steerIn=P+Pt(h-P,-H*t,H*t),h=this.steerIn}let f=!1,g=!!e.drift,x=!!e.item,m=g&&!this.prevDrift,p=x&&!this.prevItem;if(this.prevDrift=g,this.prevItem=x,this.finished&&(!this.isAI||!s.closed)&&(h=n.autopilot(this).steer,u=s.closed?1:0,d=!s.closed&&this.spd>1?1:0,s.closed||(f=!0)),!n.started){u?this.startCharge=(this.startCharge||0)+t:this.startCharge=0,this.spd=0,this.prevGasPre=u,this.syncObj(s,t);return}this.spinT>0&&(this.spinT-=t,h=0,u=0,d=0,this.spd*=Math.pow(.35,t)),this.hopT>0&&(this.hopT-=t),this.shieldT>0&&(this.shieldT-=t),this.starT>0&&(this.starT-=t,o*=1.18),this.wallCD>0&&(this.wallCD-=t),this.roulette>0?(this.roulette-=t,this.roulette<=0&&(this.item=this.rouletteItem,this.itemCount=this.item==="turbo3"?3:1)):p&&this.item&&this.spinT<=0?n.items.use(this):p&&!this.item&&this.nitro>=1&&this.spinT<=0&&!this.finished&&(this.nitro-=1,this.nitroT=1.5,this.boost(1.5,1.3),this.onNitro&&this.onNitro(this)),this.nitroT>0&&(this.nitroT-=t);let v=P=>{this.finished||(this.nitro=Math.min(3,this.nitro+P))};this.drifting&&v(t*(.16+.07*this.driftStage)),this.draft>.5&&v(t*.22),this.air&&v(t*.18),this.draft>0&&(o*=1+.075*this.draft);let y=this.boostT>0;y&&(this.boostT-=t,o*=this.boostPow),this.offroad&&!y&&this.starT<=0&&(o*=.3+a.offroad*.09),this.air&&(u=0,d=0),this.air?this.spd*=Math.pow(.97,t):u&&this.spinT<=0?this.spd<o?this.spd+=c*t*Math.max(.25,1-this.spd/o)*(y?2.5:1):this.spd=Math.max(o,this.spd-(this.spd-o)*2.2*t):d?(this.spd>.5?this.spd-=32*t:this.spd=Math.max(-9,this.spd-12*t),this.drifting&&this.endDrift(!1)):(this.spd*=Math.pow(.55,t),this.spd>o&&(this.spd=Math.max(o,this.spd-(this.spd-o)*2.2*t))),y&&this.spd<o*.9&&(this.spd+=45*t),this.air&&m&&this.airT<.4&&!this.trick&&this.spinT<=0&&this.vy>1&&(this.trick=Math.random()<.5?1:-1,this.trickT=0,this.onTrick&&this.onTrick(this)),!this.air&&m&&this.hopT<=0&&this.spinT<=0&&this.spd>6&&(this.hopT=.3,this.squash=1,Math.abs(h)>.25?this.startDrift(Math.sign(h)):(this.pendingDrift=!0,this.pendingT=.45)),this.pendingDrift&&(this.pendingT-=t,Math.abs(h)>.25&&g?this.startDrift(Math.sign(h)):(this.pendingT<=0||!g)&&(this.pendingDrift=!1)),this.drifting&&(!g||this.spd<6)&&this.endDrift(!g);let M=Pt(Math.abs(this.spd)/9,0,1)*Math.sign(this.spd||1)*(1-Pt((Math.abs(this.spd)-30)/60,0,.25)),E,S;if(this.drifting){this.driftSteer=Pe(this.driftSteer,h*this.driftDir,3.2,t);let P=s.wrap(this.idx+Math.round((6+Math.abs(this.spd)*.35)/s.spacing)),D=s.curv[P]*this.driftDir*Math.abs(this.spd)/Math.max(.5,l*Math.abs(M)),H=Pt(D*1.1,.22,1.4),k=Pt(this.lat*this.driftDir*.03,-.2,.3),L=Math.max(.22,.35*.6+.65*H-k+.36*this.driftSteer);E=-this.driftDir*l*L*M,this.driftKick>0&&(E-=this.driftDir*.9*(this.driftKick/.15),this.driftKick-=t),this.driftCharge+=t*(.85+.4*Math.max(0,this.driftSteer));let U=this.driftCharge>3?3:this.driftCharge>1.9?2:this.driftCharge>.9?1:0;U>this.driftStage&&(this.driftStage=U,this.onDriftStage&&this.onDriftStage(this,U)),S=4.2,this.spd-=Math.abs(this.driftSteer)*.6*t}else{let P=1-.28*Pt((Math.abs(this.spd)-12)/24,0,1);E=-h*l*P*M*(this.offroad?.85:1)*(this.air?.45:1),S=this.spinT>0?1.2:this.air?.6:this.zone==="ice"?2.6:this.offroad?9:15}this.yawVel=Pe(this.yawVel||0,E,this.drifting?9:13,t),this.yaw=he(this.yaw+this.yawVel*t);let T=he(this.yaw-this.velYaw);this.spd<0&&(T=0,this.velYaw=this.yaw),this.velYaw=he(this.velYaw+T*Math.min(1,S*t)),T=he(this.yaw-this.velYaw);let A=this.drifting?.46:.35;Math.abs(T)>A&&(this.velYaw=he(this.yaw-Math.sign(T)*A)),this.slip=he(this.yaw-this.velYaw),!this.drifting&&Math.abs(this.slip)>.15&&(this.spd-=Math.abs(Math.sin(this.slip))*8*t);let _=Math.sin(this.velYaw),b=Math.cos(this.velYaw);this.pos.x+=(_*this.spd+this.push.x)*t,this.pos.z+=(b*this.spd+this.push.z)*t,this.push.multiplyScalar(Math.pow(.02,t)),this.constrain(s,t,n),this.updateProgress(s,n);for(let P of s.pads)Math.abs((this.idx-P.idx+s.N+s.N/2)%s.N-s.N/2)*s.spacing<3&&Math.abs(this.lat-P.lat)<2&&this.boost(1,1.38);this.steerVis=Pe(this.steerVis,this.drifting?-this.driftDir*.35+h*.35:h,12,t),this.slipVis=Pe(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.squash>0&&(this.squash=Math.max(0,this.squash-t*3)),this.syncObj(s,t)}startDrift(t){this.drifting=!0,this.driftDir=t,this.driftCharge=0,this.driftStage=0,this.pendingDrift=!1,this.driftKick=.15,this.driftSteer=0}endDrift(t){if(t&&this.driftStage>0){let e=[0,.6,1.1,1.7][this.driftStage];this.boost(e,[0,1.32,1.37,1.43][this.driftStage]),this.spd+=2+this.driftStage*1.5,this.miniTurbo=this.driftStage}this.drifting=!1,this.driftCharge=0,this.driftStage=0}constrain(t,e,n){this.idx=t.nearest(this.pos.x,this.pos.z,this.idx);let s=t.local(this.idx,this.pos.x,this.pos.z),r=s.lat,a=t.limit;if(Math.abs(r)>a){let l=Math.sign(r),h=r-l*a,u=t.rx[this.idx],d=t.rz[this.idx];this.pos.x-=u*h,this.pos.z-=d*h,r=l*a;let f=Math.sin(this.velYaw),g=Math.cos(this.velYaw),x=(f*u+g*d)*l*Math.sign(this.spd||1);if(x>.05){this.wallCD<=0&&(this.spd*=Pt(1-x*.7,.35,.95),this.wallCD=.25,this.onWall&&this.onWall(this,x),this.drifting&&x>.5&&this.endDrift(!1));let m=t.yawAt(this.idx),p=Math.cos(he(this.yaw-m))>=0?m:he(m+Math.PI);this.yaw=he(this.yaw+he(p-this.yaw)*Math.min(1,x*6*e+.08)),this.velYaw=he(this.velYaw+he(p-this.velYaw)*Math.min(1,x*8*e+.12)),this.push.x-=u*l*3,this.push.z-=d*l*3}}if(!t.closed){let l=t.tx[this.idx],h=t.tz[this.idx],u=Math.hypot(l,h)||1;(this.idx===0&&s.along<0||this.idx===t.N-1&&s.along>0)&&(this.pos.x-=l/u*s.along,this.pos.z-=h/u*s.along,s.along=0,this.spd>0&&this.idx>0&&(this.spd=Math.min(this.spd,2)),this.spd<0&&this.idx===0&&(this.spd=0))}this.lat=r,this.offroad=Math.abs(r)>t.hw+t.curbW*Math.max(.15,t.curbF[this.idx])*.9+.3,this.zone=this.air?null:t.zoneAt(this.idx,r),this.zone&&this.zone!=="ice"&&this.starT<=0&&(this.offroad=!0),this.zone==="lava"&&(this.nitro=Math.max(0,this.nitro-e*.7));for(let l=0;l<t.rings.length;l++){let h=t.rings[l],u=this.idx-h.i;t.closed&&(u>t.N/2&&(u-=t.N),u<-t.N/2&&(u+=t.N)),this._ringCD=this._ringCD||[],this._ringCD[l]>0?this._ringCD[l]-=e:Math.abs(u)<=1&&Math.abs(r-h.lat)<2.9&&this.pos.y-this.groundY<3.5&&(this._ringCD[l]=4,this.finished||(this.nitro=Math.min(3,this.nitro+1)),this.onRing&&this.onRing(this,h))}this.along=s.along;let o=t.groundAt(this.idx,s.along,r);this.groundY=o;let c=t.theme.gravity||26;if(this.air){if(this.airT+=e,this.vy-=c*e,this.pos.y+=this.vy*e,this.trick&&(this.trickT+=e),this.pos.y<=o){let l=-this.vy;this.pos.y=o,this.air=!1,this.vy=0,this.squash=Pt(l/14,.2,1),this.trick&&(this.boost(.75,1.36),this.miniTurbo=2,this.nitro=Math.min(3,this.nitro+.5)),this.trick=0,this.onLand&&this.onLand(this,l)}}else{let l=this.pos.y,h=l+this.vy*e-.5*c*e*e;o<h-.06&&this.vy>1.5&&Math.abs(this.spd)>8?(this.air=!0,this.airT=0,this.pos.y=h,this.vy-=c*e,this.endDrift(!0)):(this.vy=Pt((o-l)/Math.max(e,.001),-25,25),this.pos.y=o)}}updateProgress(t,e){if(!t.closed){this.progress=this.idx*t.spacing+Pt(this.along,-t.spacing,t.spacing)-t.startS;let c=t.yawAt(this.idx);Math.cos(he(this.yaw-c))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60),this.lap=1,!this.finished&&this.progress>=t.raceLen&&(this.finished=!0,this.finishTime=e.time,this.lapTimes=[e.time],e.onFinish(this));return}let n=this.idx*t.spacing+Pt(this.along,-t.spacing,t.spacing),s=n-this.lastS;s<-t.L/2&&(s+=t.L),s>t.L/2&&(s-=t.L),this.lastS=n,this.progress+=s;let r=t.yawAt(this.idx);Math.cos(he(this.yaw-r))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60);let a=Math.floor(this.progress/t.L)+1,o=e.laps;if(!this.finished){if(a>this.lap&&a>(this.maxLap||1)){let c=e.time;this.lapTimes.push(c-this.lapStart),this.lapStart=c,this.maxLap=a,a>o?(this.finished=!0,this.finishTime=c,this.lap=o,e.onFinish(this)):e.onLap(this,a)}this.finished||(this.lap=Pt(Math.max(a,1),1,o))}}syncObj(t,e){var p,v;let n=this.obj;n.position.copy(this.pos),n.rotation.y=this.yaw;let s=this.model,r=t.ty[this.idx],a=Math.cos(he(this.yaw-t.yawAt(this.idx))),o=-Math.asin(Pt(r,-.5,.5))*a;this.air&&(o=Pt(-this.vy*.025,-.35,.35)),s.tilt.rotation.x=Pe(s.tilt.rotation.x,o,this.air?4:10,e||1);let c=this.hopT>0?Math.sin(Math.PI*(1-this.hopT/.3))*.5:0;s.tilt.position.y=c;let l=this.hopT>0?1+Math.sin(Math.PI*(1-this.hopT/.3))*.08:1-Math.sin((this.squash||0)*Math.PI)*0;s.tilt.scale.set(1/Math.sqrt(l),l,1/Math.sqrt(l));let h=0;if(this.spinT>0){let y=1-this.spinT/this.spinDur;h=y*Math.PI*(this.hitKind==="boom",4),this.hitKind==="boom"&&(s.tilt.position.y+=Math.sin(y*Math.PI)*2.2)}s.tilt.rotation.y=this.slipVis+h,s.root.children[1]&&(s.root.children[1].position.y=this.groundY-this.pos.y+.06);let u=this.drifting?this.driftDir*.07:-this.steerVis*.06;s.tilt.rotation.z=Pe(s.tilt.rotation.z,u*Math.min(1,Math.abs(this.spd)/25),8,e||1),this.trick&&(s.tilt.rotation.z=this.trick*Math.min(1,this.trickT/.45)*Math.PI*2),this.wheelRot+=this.spd*(e||0);let d=e||0,f=performance.now()*.001,g=Math.abs(this.spd),x=this.offroad&&!this.air?1:0;for(let y of s.wheels){y.spin.rotation.x=this.wheelRot/Math.max(.15,y.r),y.front&&(y.pivot.rotation.y=-this.steerVis*.45);let M=y.y0+(this.air?-.07:x*Math.sin(f*38+y.ph)*.035*Math.min(1,g/10));y.pivot.position.y=Pe(y.pivot.position.y,M,18,d||1)}if(d>0){let y=Pt((this.spd-((p=this._vSpd)!=null?p:this.spd))/d,-40,40);this._vSpd=this.spd,this._acc=Pe(this._acc||0,y,8,d);let M=he(this.yaw-((v=this._vYaw)!=null?v:this.yaw))/d;this._vYaw=this.yaw,this._lat=Pe(this._lat||0,Pt(M*g,-40,40),8,d);let E=(Math.random()-.5)*g*(x?9:1.4);this._wasAir&&!this.air&&(this._sv=(this._sv||0)-1.6),this._wasAir=this.air,this._sv=(this._sv||0)+(-140*(this._sy||0)-13*(this._sv||0)+E)*d,this._sy=Pt((this._sy||0)+this._sv*d,-.09,.07);let S=g<1.5?Math.sin(f*55)*(this.startCharge>0?.012:.004):0,T=s.shell;T.position.y=this._sy+S,T.rotation.x=Pe(T.rotation.x,Pt(-this._acc*.0045,-.075,.09)-(this.boostT>0?.03:0),9,d),T.rotation.z=Pe(T.rotation.z,Pt(this._lat*.0042,-.1,.1)+S*1.5,9,d);let A=this.boostT>0?1.05:1;T.scale.z=Pe(T.scale.z,A,10,d),T.scale.y=Pe(T.scale.y,2-A,10,d);let _=this._acc<-6||this.spd<-.5;for(let b of s.brakeLights)b.material.opacity=Pe(b.material.opacity,_?.95:this.night?.3:0,14,d);for(let b of s.headLights)b.material.opacity=this.night?.9:0}s.head.rotation.y=-this.steerVis*.3,s.driver.rotation.z=-this.steerVis*.08;let m=this.boostT>0||this.starT>0;for(let y of s.flames){y.visible=m||this.driftStage>0;let M=m?1+Math.random()*.6:.45+Math.random()*.2;y.scale.set(1,1,M)}if(s.flameMat.color.set(m?this.starT>0?16769354:16747050:tr[this.driftStage]),s.shield.visible=this.shieldT>0,this.shieldT>0&&s.shield.scale.setScalar(1+Math.sin(performance.now()*.01)*.03),this.starT>0){let y=performance.now()*.002%1;s.paint.emissive.setHSL(y,1,.35)}else s.paint.emissive.setRGB(0,0,0)}getState(){return[+this.pos.x.toFixed(2),+this.pos.y.toFixed(2),+this.pos.z.toFixed(2),+this.yaw.toFixed(3),+this.spd.toFixed(2),+this.progress.toFixed(1),this.idx,this.drifting?this.driftDir:0,this.driftStage,+this.boostT.toFixed(2),+this.spinT.toFixed(2),+this.shieldT.toFixed(1),+this.starT.toFixed(1),this.hopT>0?1:0,this.hitKind==="boom"?1:0,+this.steerVis.toFixed(2),this.finished?1:0,this.trick,+this.vy.toFixed(1)]}setState(t){this.netTarget=t}netUpdate(t,e){let n=this.netTarget;if(!n)return;let s=n[0]+Math.sin(n[3])*n[4]*.05,r=n[2]+Math.cos(n[3])*n[4]*.05,a=s-this.pos.x,o=r-this.pos.z;a*a+o*o>400?this.pos.set(s,n[1],r):(this.pos.x+=a*Math.min(1,t*12),this.pos.z+=o*Math.min(1,t*12),this.pos.y=n[1]),this.yaw=he(this.yaw+he(n[3]-this.yaw)*Math.min(1,t*14)),this.spd=n[4],this.progress=n[5],this.idx=e.nearest(this.pos.x,this.pos.z,this.idx),this.drifting=n[7]!==0,this.driftDir=n[7],this.driftStage=n[8],this.boostT=n[9],n[10]>0&&this.spinT<=0&&(this.spinDur=n[14]?1.7:1.15,this.hitKind=n[14]?"boom":"spin"),this.spinT=n[10],this.shieldT=n[11],this.starT=n[12],n[13]&&this.hopT<=0&&(this.hopT=.3),this.hopT>0&&(this.hopT-=t),this.steerVis=n[15],n[17]&&!this.trick&&(this.trickT=0),this.trick=n[17]||0,this.trick&&(this.trickT+=t),this.vy=n[18]||0,this.air=this.trick!==0||Math.abs(this.vy)>2,this.groundY=e.groundAt(this.idx,0,0),this.slipVis=Pe(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.lap=Pt(Math.floor(this.progress/e.L)+1,1,99),this.syncObj(e,t)}};var ih=[{oil:40,shield:22,bomb:16,turbo:22},{turbo:24,rocket:24,oil:14,bomb:22,shield:10,turbo3:6},{turbo3:30,rocket:26,star:20,turbo:14,bomb:10}];function lv(i,t){let e=t<=1?.5:(i-1)/(t-1),n=e<.25?ih[0]:e<.7?ih[1]:ih[2],s=0;for(let a in n)s+=n[a];let r=Math.random()*s;for(let a in n)if(r-=n[a],r<=0)return a;return"turbo"}var sh=0,To=class{constructor(t){this.race=t,this.scene=t.scene,this.track=t.track,this.boxes=[],this.oils=[],this.rockets=[],this.bombs=[],this.enabled=t.itemsOn,this.enabled&&this._makeBoxes(),this._geo()}_geo(){this.oilGeo=new wn(1.7,20).rotateX(-Math.PI/2),this.oilMat=new wt({color:789012,roughness:.05,metalness:.6,transparent:!0,opacity:.92});let t=new de,e=new at(new _e(.22,.22,1.3,10).rotateX(Math.PI/2),new wt({color:15658734,metalness:.5,roughness:.3})),n=new at(new Xe(.22,.5,10).rotateX(Math.PI/2).translate(0,0,.9),new wt({color:14689835})),s=new at(new fe(.8,.05,.3).translate(0,0,-.5),new wt({color:14689835})),r=s.clone();r.rotation.z=Math.PI/2,t.add(e,n,s,r),this.rocketProto=t;let a=new de;a.add(new at(new Qe(.6,16,12),new wt({color:1381660,metalness:.5,roughness:.35})));let o=new at(new _e(.08,.08,.35),new wt({color:13148256}));o.position.y=.7,a.add(o),this.bombProto=a}_makeBoxes(){let t=new fe(1.4,1.4,1.4),e=new wt({map:Pf(),transparent:!0,opacity:.92,emissive:3351125,roughness:.2,metalness:.1}),n=new Yt({color:16777215,transparent:!0,opacity:.5});this.track.itemSlots.forEach((s,r)=>{let a=new de,o=new at(t,e);o.castShadow=!0,a.add(o),a.add(new at(new Ni(.35),n)),a.position.set(s.x,s.y+1.3,s.z),a.rotation.y=r,this.scene.add(a),this.boxes.push({g:a,x:s.x,y:s.y,z:s.z,t:0,k:r})})}takeBox(t){let e=this.boxes[t];e&&(e.t=2.6,e.g.visible=!1)}use(t){let e=t.item;if(!e)return;t.itemCount--,t.itemCount<=0&&(t.item=null,t.itemCount=0);let n=this.race,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a={kind:e,kid:t.id};switch(e){case"turbo":case"turbo3":t.boost(1.25,1.42),n.sfx("boost",t);break;case"shield":t.shieldT=10,n.sfx("shield",t);break;case"star":t.starT=6.5,n.sfx("star",t);break;case"oil":a.pid=t.id+"_"+sh++,a.p=[t.pos.x-s*3.2,t.pos.y,t.pos.z-r*3.2],this.spawn(a);break;case"rocket":{a.pid=t.id+"_"+sh++;let o=n.kartAhead(t);a.target=o?o.id:null,a.p=[t.pos.x+s*2.2,t.pos.y+.7,t.pos.z+r*2.2],a.yaw=t.yaw,a.idx=t.idx,this.spawn(a);break}case"bomb":a.pid=t.id+"_"+sh++,a.p=[t.pos.x+s*1.5,t.pos.y+1.4,t.pos.z+r*1.5],a.v=[s*(Math.max(t.spd,0)+16),7.5,r*(Math.max(t.spd,0)+16)],this.spawn(a);break}n.netEvent({e:"use",...a})}spawn(t){let e=this.race;if(t.kind==="oil"){let n=new at(this.oilGeo,this.oilMat),s=this.track.nearest(t.p[0],t.p[2],-1);n.position.set(t.p[0],this.track.py[s]+.08,t.p[2]),n.scale.setScalar(.2),this.scene.add(n),this.oils.push({id:t.pid,m:n,x:t.p[0],z:t.p[2],life:45,owner:t.kid,age:0}),e.sfx("drop",null,n.position)}else if(t.kind==="rocket"){let n=this.rocketProto.clone();n.position.set(...t.p),this.scene.add(n),this.rockets.push({id:t.pid,m:n,pos:n.position,yaw:t.yaw,idx:t.idx,target:t.target,owner:t.kid,life:7,age:0}),e.sfx("rocket",null,n.position)}else if(t.kind==="bomb"){let n=this.bombProto.clone();n.position.set(...t.p),this.scene.add(n),this.bombs.push({id:t.pid,m:n,pos:n.position,vel:new I(...t.v),landed:!1,fuse:1.6,owner:t.kid,age:0}),e.sfx("throw",null,n.position)}}remove(t,e=!0){for(let n of[this.oils,this.rockets,this.bombs]){let s=n.findIndex(r=>r.id===t);if(s>=0){let r=n[s];this.scene.remove(r.m),e&&n!==this.oils&&this.race.explosion(r.m.position,n===this.bombs?"bombe":"boom"),n.splice(s,1);return}}}update(t,e){let n=this.race,s=this.track,r=n.karts;for(let o of this.boxes){if(o.t>0){o.t-=t,o.t<=0&&(o.g.visible=!0,o.g.scale.setScalar(.1));continue}o.g.rotation.y+=t*1.4,o.g.rotation.x=Math.sin(e*1.3+o.k)*.3,o.g.position.y=o.y+1.3+Math.sin(e*2+o.k)*.15,o.g.scale.x<1&&o.g.scale.setScalar(Math.min(1,o.g.scale.x+t*3));for(let c of r){if(!c.local||c.finished)continue;let l=c.pos.x-o.x,h=c.pos.z-o.z;if(l*l+h*h<2.4*2.4){this.takeBox(o.k),n.netEvent({e:"box",k:o.k}),n.particles.burst(o.x,o.y+1.3,o.z,11827967),!c.item&&c.roulette<=0&&(c.roulette=c.isAI?.5:1.1,c.rouletteItem=lv(c.rank,r.length),n.sfx("box",c));break}}}for(let o=this.oils.length-1;o>=0;o--){let c=this.oils[o];if(c.age+=t,c.life-=t,c.m.scale.x<1&&c.m.scale.setScalar(Math.min(1,c.m.scale.x+t*4)),c.life<=0){this.remove(c.id,!1);continue}for(let l of r){if(!l.local||c.owner===l.id&&c.age<.6)continue;let h=l.pos.x-c.x,u=l.pos.z-c.z;if(h*h+u*u<4){l.hit("spin"),this.remove(c.id,!1),n.netEvent({e:"rm",pid:c.id,x:0});break}}}let a=new I;for(let o=this.rockets.length-1;o>=0;o--){let c=this.rockets[o];if(c.age+=t,c.life-=t,c.life<=0){this.remove(c.id,!0);continue}c.idx=s.nearest(c.pos.x,c.pos.z,c.idx);let l=c.target?r.find(x=>x.id===c.target):null,h;if(l&&l.pos.distanceTo(c.pos)<26)h=a.copy(l.pos).setY(l.pos.y+.6);else{let x=l?Pt(l.lat,-s.hw*.7,s.hw*.7):0;h=s.point(c.idx+7,x,a),h.y+=.8}let d=Math.atan2(h.x-c.pos.x,h.z-c.pos.z);c.yaw=he(c.yaw+Pt(he(d-c.yaw),-6*t,6*t));let f=54;c.pos.x+=Math.sin(c.yaw)*f*t,c.pos.z+=Math.cos(c.yaw)*f*t,c.pos.y+=(s.py[c.idx]+.9-c.pos.y)*Math.min(1,t*5);let g=s.local(c.idx,c.pos.x,c.pos.z);Math.abs(g.lat)>s.limit&&(c.pos.x-=s.rx[c.idx]*(g.lat-Math.sign(g.lat)*s.limit),c.pos.z-=s.rz[c.idx]*(g.lat-Math.sign(g.lat)*s.limit)),c.m.rotation.y=c.yaw,n.particles.fire(c.pos.x-Math.sin(c.yaw),c.pos.y,c.pos.z-Math.cos(c.yaw),0,.5,0,16747050,.8,.3),n.particles.dust(c.pos.x-Math.sin(c.yaw)*1.2,c.pos.y,c.pos.z-Math.cos(c.yaw)*1.2,0,.3,0,13421772,.7,.6);for(let x of r)if(x.local&&!(x.id===c.owner&&c.age<.8)&&x.pos.distanceTo(c.pos)<2){x.hit("boom"),this.remove(c.id,!0),n.netEvent({e:"rm",pid:c.id,x:1});break}}for(let o=this.bombs.length-1;o>=0;o--){let c=this.bombs[o];if(c.age+=t,c.landed){c.fuse-=t;let h=1+(c.fuse<.6?Math.sin(c.age*40)*.15:0);c.m.scale.setScalar(h)}else{c.vel.y-=22*t,c.pos.addScaledVector(c.vel,t);let h=s.nearest(c.pos.x,c.pos.z,-1),u=s.local(h,c.pos.x,c.pos.z);Math.abs(u.lat)>s.limit&&(c.pos.x-=s.rx[h]*(u.lat-Math.sign(u.lat)*s.limit),c.pos.z-=s.rz[h]*(u.lat-Math.sign(u.lat)*s.limit));let d=s.py[h]+.6;c.pos.y<d&&(c.pos.y=d,c.landed=!0,n.sfx("land",null,c.pos))}let l=c.landed&&c.fuse<=0;if(!l&&c.age>.5){for(let h of r)if(h.pos.distanceTo(c.pos)<2.4){l=!0;break}}if(l){let h=c.pos.clone();this.remove(c.id,!0);for(let u of r)u.local&&u.pos.distanceTo(h)<7.5&&u.hit("boom")}}}clear(){for(let t of[this.oils,this.rockets,this.bombs])for(let e of t)this.scene.remove(e.m);this.oils=[],this.rockets=[],this.bombs=[]}};var hs=class{constructor(t,e=1){this.kart=t,this.skill=e,this.lane=(Math.random()-.5)*.8,this.laneT=0,this.itemHold=0,this.driftTarget=1+Math.floor(Math.random()*2+e),this.out={steer:0,gas:!0,brake:!1,drift:!1,item:!1}}think(t,e){let n=this.kart,s=e.track,r=this.out;this.laneT-=t,this.laneT<=0&&(this.laneT=2+Math.random()*3,this.lane=Pt(this.lane+(Math.random()-.5)*.7,-.6,.6));let a=this.lane*s.hw;for(let p of s.zones){let v=p.i0-n.idx;s.closed&&v<-20&&(v+=s.N),!(v>28||v<-(p.i1-p.i0))&&a>p.l0-1.6&&a<p.l1+1.6&&(a=(p.l0+p.l1)/2>0?p.l0-2.4:p.l1+2.4)}if(n.nitro<2.5)for(let p of s.rings){let v=p.i-n.idx;s.closed&&v<0&&(v+=s.N),v>0&&v<34&&(a=p.lat)}for(let p of e.items.oils){let v=p.x-n.pos.x,y=p.z-n.pos.z;if(v*v+y*y<900){let E=s.local(n.idx,p.x,p.z);v*Math.sin(n.yaw)+y*Math.cos(n.yaw)>0&&Math.abs(E.lat-a)<3&&(a=E.lat+(E.lat>0?-4.5:4.5))}}let o=Math.round((9+Math.abs(n.spd)*.5)/s.spacing),c=s.wrap(n.idx+o),l=s.curv[s.wrap(n.idx+Math.round(o*1.4))];a=Pt(a+Pt(l*160,-1,1)*s.hw*.35*this.skill,-s.hw*.8,s.hw*.8);let h=s.px[c]+s.rx[c]*a,u=s.pz[c]+s.rz[c]*a,d=Math.atan2(h-n.pos.x,u-n.pos.z),f=he(d-n.yaw),g=Pt(-f*2.6,-1,1);r.gas=!0,r.brake=!1,Math.abs(f)>1.4&&n.spd>8&&(r.gas=!1),Math.abs(f)>2.2&&(r.brake=!0,g=-g);let x=s.curv[s.wrap(n.idx+Math.round(6/s.spacing))],m=Math.abs(x)>.012;if(n.drifting?(r.drift=!0,g=Pt(-f*3,-1,1),n.driftDir!==Math.sign(-f||n.driftDir)&&Math.abs(f)>.35&&(r.drift=!1),(n.driftStage>=this.driftTarget||!m&&n.driftStage>=1||Math.abs(x)<.004)&&(r.drift=!1,this.driftTarget=1+Math.floor(Math.random()*(1+this.skill*2)))):(r.drift=!1,m&&n.spd>16&&Math.random()<.08*this.skill&&Math.abs(f)<.8&&(r.drift=!0,this.dDir=Math.sign(x))),r.drift&&!n.drifting&&(g=this.dDir||Math.sign(-f)),r.steer=g,r.item=!1,n.item&&n.roulette<=0){this.itemHold+=t;let p=n.item;if(this.itemHold>.6){if(p==="turbo"||p==="turbo3")(Math.abs(l)<.01&&!n.offroad||n.offroad)&&(r.item=!0);else if(p==="shield"||p==="star")r.item=!0;else if(p==="oil"){let v=e.kartBehind(n);(v&&n.progress-v.progress<25||this.itemHold>6)&&(r.item=!0)}else if(p==="rocket")(e.kartAhead(n)||this.itemHold>4)&&(r.item=!0);else if(p==="bomb"){let v=e.kartAhead(n);(v&&v.progress-n.progress<40||this.itemHold>6)&&(r.item=!0)}}r.item&&(this.itemHold=0),r.item&&n.prevItem&&(r.item=!1)}else this.itemHold=0,n.nitro>=1&&n.boostT<=0&&!n.drifting&&!n.air&&Math.abs(l)<.005&&Math.abs(f)<.15&&Math.random()<t*.9*this.skill&&!n.prevItem&&(r.item=!0);return r}};function Yf(i,t){let e=Math.round((10+Math.abs(i.spd)*.5)/t.spacing),n=t.wrap(i.idx+e),s=Math.atan2(t.px[n]-i.pos.x,t.pz[n]-i.pos.z);return{steer:Pt(-he(s-i.yaw)*2.4,-1,1)}}var hv=`
attribute float size;
attribute vec4 col;
varying vec4 vCol;
uniform float scale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(size * scale / max(0.5, -mv.z), scale * 0.22);
  gl_Position = projectionMatrix * mv;
}`,uv=`
uniform sampler2D map;
varying vec4 vCol;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  gl_FragColor = vec4(vCol.rgb, vCol.a * t.a);
}`,wo=class{constructor(t,e){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.life=new Float32Array(t),this.ml=new Float32Array(t),this.sz=new Float32Array(t),this.grow=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let n=new te;this.aPos=new Kt(new Float32Array(t*3),3).setUsage(os),this.aSize=new Kt(new Float32Array(t),1).setUsage(os),this.aCol=new Kt(new Float32Array(t*4),4).setUsage(os),n.setAttribute("position",this.aPos),n.setAttribute("size",this.aSize),n.setAttribute("col",this.aCol),this.mat=new Te({uniforms:{map:{value:kf()},scale:{value:400}},vertexShader:hv,fragmentShader:uv,transparent:!0,depthWrite:!1,blending:e?Hn:Ai}),this.points=new ui(n,this.mat),this.points.frustumCulled=!1,this.additive=e}emit(t,e,n,s,r,a,o,c,l,h={}){if(this.n>=this.max)return;let u=this.n++;this.p.set([t,e,n],u*3),this.v.set([s,r,a],u*3);let d=typeof o=="number"?new ot(o):o;this.c.set([d.r,d.g,d.b],u*3),this.life[u]=l,this.ml[u]=l,this.sz[u]=c,this.grow[u]=h.grow||0,this.grav[u]=h.grav||0,this.drag[u]=h.drag||0}update(t){let e=0;for(let a=0;a<this.n;a++){let o=this.life[a]-t;if(o<=0)continue;let c=a*3,l=e*3,h=Math.max(0,1-this.drag[a]*t);this.v[c]*=h,this.v[c+1]=this.v[c+1]*h-this.grav[a]*t,this.v[c+2]*=h,this.p[l]=this.p[c]+this.v[c]*t,this.p[l+1]=this.p[c+1]+this.v[c+1]*t,this.p[l+2]=this.p[c+2]+this.v[c+2]*t,this.v[l]=this.v[c],this.v[l+1]=this.v[c+1],this.v[l+2]=this.v[c+2],this.c[l]=this.c[c],this.c[l+1]=this.c[c+1],this.c[l+2]=this.c[c+2],this.life[e]=o,this.ml[e]=this.ml[a],this.sz[e]=this.sz[a]+this.grow[a]*t,this.grow[e]=this.grow[a],this.grav[e]=this.grav[a],this.drag[e]=this.drag[a],e++}this.n=e;let n=this.aPos.array,s=this.aSize.array,r=this.aCol.array;for(let a=0;a<e;a++){n[a*3]=this.p[a*3],n[a*3+1]=this.p[a*3+1],n[a*3+2]=this.p[a*3+2],s[a]=this.sz[a];let o=this.life[a]/this.ml[a];r[a*4]=this.c[a*3],r[a*4+1]=this.c[a*3+1],r[a*4+2]=this.c[a*3+2],r[a*4+3]=this.additive?o:o*.42}this.points.geometry.setDrawRange(0,e),this.aPos.needsUpdate=this.aSize.needsUpdate=this.aCol.needsUpdate=!0}},Ao=class{constructor(t,e){let n=e==="niedrig"?.4:1;this.glow=new wo(Math.round(2500*n),!0),this.smoke=new wo(Math.round(1500*n),!1),this.rate=n,t.add(this.glow.points),t.add(this.smoke.points)}setScale(t){this.glow.mat.uniforms.scale.value=t*.9,this.smoke.mat.uniforms.scale.value=t*.9}spark(t,e,n,s,r,a,o,c=.35,l=.35){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,a,o,c,l,{grav:9,drag:2})}fire(t,e,n,s,r,a,o,c=.6,l=.25){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,a,o,c,l,{grow:-1.5,drag:3})}dust(t,e,n,s,r,a,o,c=1,l=.8){Math.random()<this.rate&&this.smoke.emit(t,e,n,s,r,a,o,c,l,{grow:1.4,drag:2.5,grav:-.5})}explode(t,e,n,s=16752688){for(let r=0;r<50;r++){let a=Math.random()*Math.PI*2,o=Math.random()*Math.PI/2,c=6+Math.random()*14;this.glow.emit(t,e+.5,n,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%3?s:16777130,.7+Math.random()*.6,.5+Math.random()*.3,{grav:6,drag:2.5,grow:-1})}for(let r=0;r<30;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*5;this.smoke.emit(t,e+.5,n,Math.cos(a)*o,2+Math.random()*3,Math.sin(a)*o,11579568,1.2,.9,{grow:1.8,drag:1.5,grav:-1})}}burst(t,e,n,s){for(let r=0;r<26;r++){let a=Math.random()*Math.PI*2,o=Math.random()*1.2,c=4+Math.random()*6;this.glow.emit(t,e,n,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%2?s:16777215,.6+Math.random()*.4,.45,{drag:3,grow:-.8})}}update(t){this.glow.update(t),this.smoke.update(t)}};var Ro=class{constructor(t,e=1600){this.max=e,this.next=0;let n=new te;this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let s=new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;s.set([a,a+1,a+2,a+1,a+3,a+2],r*6)}n.setAttribute("position",new Kt(this.pos,3).setUsage(os)),n.setAttribute("color",new Kt(this.col,4).setUsage(os)),n.setIndex(new Kt(s,1)),this.mesh=new at(n,new Yt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last=new Map,this.dirty=!1}add(t,e,n,s,r,a=1118481,o=.32){let c=this.last.get(t);if(!c){this.last.set(t,{x:e,y:n,z:s});return}let l=e-c.x,h=s-c.z,u=Math.hypot(l,h);if(u<.45)return;if(u>4){this.last.set(t,{x:e,y:n,z:s});return}let d=-h/u*o/2,f=l/u*o/2,g=this.next;this.next=(this.next+1)%this.max;let x=g*12,m=(c.y+n)/2+.035;this.pos.set([c.x-d,m,c.z-f,c.x+d,m,c.z+f,e-d,m,s-f,e+d,m,s+f],x);let p=new ot(a);for(let v=0;v<4;v++)this.col.set([p.r,p.g,p.b,r],g*16+v*4);this.last.set(t,{x:e,y:n,z:s}),this.dirty=!0}cut(t){this.last.delete(t)}update(){if(!this.dirty)return;let t=this.mesh.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,this.dirty=!1}};var Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dv=new Xs(-1,1,1,-1,0,1),rh=class extends te{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},fv=new rh,Fi=class{constructor(t){this._mesh=new at(fv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nr=class extends vn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vn.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Fi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Vr=class extends vn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Po=class extends vn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Wr=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(Co),this.copyPass.material.blending=zn,this.clock=new mo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vr!==void 0&&(a instanceof Vr?n=!0:a instanceof Po&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xr=class extends vn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Zf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ir=class i extends vn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new We(r,a,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new We(r,a,{type:un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Zf;this.highPassUniforms=Vn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _t(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Co;this.copyUniforms=Vn.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ot,this.oldClearAlpha=1,this.basic=new Yt,this.fsQuad=new Fi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ir.BlurDirectionX=new _t(1,0);ir.BlurDirectionY=new _t(0,1);var Jf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $r=class extends vn{constructor(){super();let t=Jf;this.uniforms=Vn.clone(t.uniforms),this.material=new uo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Fi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Io=new Map;function jf(i){if(!i||!(i.isMeshStandardMaterial||i.isMeshPhysicalMaterial))return i;if(Io.has(i.uuid))return Io.get(i.uuid);let t=new pi({color:i.color.clone().multiplyScalar(i.metalness>.6?.8:1),map:i.map,emissive:i.emissive,emissiveMap:i.emissiveMap,emissiveIntensity:i.emissiveIntensity,vertexColors:i.vertexColors,transparent:i.transparent,opacity:i.opacity,alphaTest:i.alphaTest,side:i.side,flatShading:i.flatShading,depthWrite:i.depthWrite,polygonOffset:i.polygonOffset,polygonOffsetFactor:i.polygonOffsetFactor,polygonOffsetUnits:i.polygonOffsetUnits}),e={};return t.color.getHSL(e),t.color.setHSL(e.h,Math.min(1,e.s*.96),e.l),Io.set(i.uuid,t),t}function us(i){i.traverse(t=>{!t.isMesh&&!t.isInstancedMesh||(Array.isArray(t.material)?t.material=t.material.map(jf):t.material=jf(t.material),t.castShadow=!1)})}function Kf(){Io.clear()}function Qf(){return new nr({uniforms:{tDiffuse:{value:null},res:{value:new _t(320,240)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 res; varying vec2 vUv;
      float bayer(vec2 p){ int x=int(mod(p.x,4.0)); int y=int(mod(p.y,4.0)); int i=x+y*4;
        float m[16]; m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
        for(int k=0;k<16;k++){ if(k==i) return m[k]/16.0; } return 0.0; }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        float d = bayer(floor(vUv*res)) - 0.5;
        vec3 q = vec3(31.0, 63.0, 31.0);
        c.rgb = floor(c.rgb * q + 0.5 + d * 0.9) / q;
        gl_FragColor = vec4(c.rgb, 1.0);
      }`})}var yi=new Set,_i=new Set,Nn=null,rr=null,tp=null,ah=0;function pv(i){return i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")}window.addEventListener("keydown",i=>{if(Nn){i.preventDefault(),i.stopPropagation(),i.code==="Escape"?Bi(null):i.code==="Delete"?Bi(""):rr!=="pad"&&Bi(i.code);return}pv(i)||(yi.has(i.code)||_i.add(i.code),yi.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&document.body.classList.contains("racing")&&i.preventDefault())},!0);window.addEventListener("keyup",i=>yi.delete(i.code));window.addEventListener("blur",()=>yi.clear());window.addEventListener("mousedown",i=>{let t="Mouse"+i.button;if(Nn&&rr!=="pad"&&performance.now()-ah>250){i.preventDefault(),i.stopPropagation(),ar=!0,setTimeout(()=>ar=!1,350),Bi(t);return}yi.has(t)||_i.add(t),yi.add(t)},!0);window.addEventListener("mouseup",i=>yi.delete("Mouse"+i.button));var ar=!1;window.addEventListener("click",i=>{ar&&(ar=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("auxclick",i=>{ar&&(ar=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("wheel",i=>{let t=i.deltaY<0?"WheelUp":"WheelDown";if(Nn&&rr!=="pad"){Bi(t);return}_i.add(t)},{passive:!0});window.addEventListener("contextmenu",i=>{(document.body.classList.contains("racing")||Nn)&&i.preventDefault()});function Bi(i){let t=Nn;Nn=null,rr=null,yi.clear(),_i.clear(),t&&t(i)}var ln={left:!1,right:!1,drift:!1,item:!1,brake:!1,gas:!1,steer:0},oh=[["gas","Gas"],["brake","Bremse / R\xFCckw\xE4rts"],["left","Links lenken"],["right","Rechts lenken"],["drift","Drift / Springen"],["item","Nitro / Item"],["pause","Pause"]],ch=[["kb","Tastatur & Maus"],["kb1","Splitscreen links"],["kb2","Splitscreen rechts"],["pad","Controller"]],Lo={kb:{gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],drift:["Space","ShiftLeft","ShiftRight"],item:["KeyE","ControlLeft","Enter"],pause:["Escape","KeyP"]},kb1:{gas:["KeyW"],brake:["KeyS"],left:["KeyA"],right:["KeyD"],drift:["Space"],item:["KeyE","KeyQ"],pause:["Escape"]},kb2:{gas:["ArrowUp"],brake:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],drift:["ShiftRight","Minus"],item:["Enter","ControlRight"],pause:["Backspace"]},pad:{gas:["B0","B7"],brake:["B1","B6"],left:["A0-","B14"],right:["A0+","B15"],drift:["B5","B3"],item:["B4","B2"],pause:["B9"]}},ko=3;function Do(i){return JSON.parse(JSON.stringify(i))}function lh(i){let t=Do(Lo);if(i&&typeof i=="object"){for(let e in t)if(i[e])for(let n in t[e])Array.isArray(i[e][n])&&(t[e][n]=i[e][n].filter(s=>typeof s=="string").slice(0,ko))}return t}var mv=["A","B","X","Y","LB","RB","LT","RT","Back","Start","L3","R3","Kreuz \u2191","Kreuz \u2193","Kreuz \u2190","Kreuz \u2192","Home"],ep={Space:"Leertaste",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Enter:"Enter",NumpadEnter:"Num-Enter",Escape:"Esc",Backspace:"R\xFCcktaste",Tab:"Tab",CapsLock:"Feststell",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Minus:"\xDF / -",Period:".",Comma:",",Slash:"- (CH)",Backquote:"\xA7",Mouse0:"Maus links",Mouse1:"Maus Mitte",Mouse2:"Maus rechts",Mouse3:"Maus Taste 4",Mouse4:"Maus Taste 5",WheelUp:"Mausrad \u2191",WheelDown:"Mausrad \u2193"};function qr(i){if(!i)return"\u2013";if(ep[i])return ep[i];if(i.startsWith("Key"))return i.slice(3);if(i.startsWith("Digit"))return i.slice(5);if(i.startsWith("Numpad"))return"Num "+i.slice(6);if(/^B\d+$/.test(i))return mv[+i.slice(1)]||"Knopf "+i.slice(1);let t=/^A(\d+)([+-])$/.exec(i);if(t){let e=+t[1],n=t[2],s=e<2?"L-Stick":e<4?"R-Stick":"Achse "+e,r=e%2===0?n==="-"?"\u2190":"\u2192":n==="-"?"\u2191":"\u2193";return e<4?`${s} ${r}`:`${s} ${n}`}return i}function sr(){return(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).filter(Boolean)}function gv(i){return(navigator.getGamepads?navigator.getGamepads()[i]:null)||null}function np(i){return i==="WheelUp"||i==="WheelDown"?_i.has(i)?1:0:yi.has(i)||_i.has(i)?1:0}function ip(i,t){if(!i)return 0;if(t[0]==="B"){let r=i.buttons[+t.slice(1)];return r?r.pressed?Math.max(r.value,.8):r.value>.25?r.value:0:0}let e=/^A(\d+)([+-])$/.exec(t);if(!e)return 0;let n=i.axes[+e[1]]||0,s=e[2]==="+"?n:-n;return s>.2?Math.min(1,(s-.2)/.7):0}var oe={autoGas:!1,bindings:Do(Lo),setBindings(i){this.bindings=lh(i)},_fromProfile(i,t){let e=this.bindings[i],n=s=>Math.max(0,...(e[s]||[]).map(t));return{steer:n("right")-n("left"),gas:n("gas")>.3,brake:n("brake")>.3,drift:n("drift")>.3,item:n("item")>.3,pause:n("pause")>.5}},read(i){let t={steer:0,gas:!1,brake:!1,drift:!1,item:!1,pause:!1},e=n=>{n&&(Math.abs(n.steer)>Math.abs(t.steer)&&(t.steer=n.steer),t.gas=t.gas||n.gas,t.brake=t.brake||n.brake,t.drift=t.drift||n.drift,t.item=t.item||n.item,t.pause=t.pause||n.pause)};if(i==="any"){e(this._fromProfile("kb",np));for(let n of sr())e(this._fromProfile("pad",s=>ip(n,s)));e(this.readTouch())}else if(i==="kb1"||i==="kb2"||i==="kb")e(this._fromProfile(i,np));else if(i&&i.startsWith("gp")){let n=gv(+i.slice(2));n&&e(this._fromProfile("pad",s=>ip(n,s)))}else i==="touch"&&e(this.readTouch());return t.steer=Math.max(-1,Math.min(1,t.steer)),this.autoGas&&i==="any"&&!t.brake&&(t.gas=!0),t},readTouch(){let i=ln.steer;return ln.left&&(i=-1),ln.right&&(i=1),ln.left&&ln.right&&(i=0),{steer:i,gas:ln.gas,brake:ln.brake,drift:ln.drift,item:ln.item,pause:!1}},pollJoin(){let i=[];for(let t of["kb1","kb2"]){let e=this.bindings[t];[...e.drift,...e.item].some(n=>_i.has(n))&&i.push(t)}for(let t of sr()){let e=t.buttons[0]&&t.buttons[0].pressed,n="gp"+t.index;e&&!this._padPrev[n]&&i.push(n),this._padPrev[n]=e}return i},joinHint(i){let t=this.bindings[i];return qr(t.drift[0]||t.item[0])},_padPrev:{},pollEdge(i){let t=this.read(i),e=this._edge[i]||{},n={left:t.steer<-.5&&!(e.steer<-.5),right:t.steer>.5&&!(e.steer>.5),ok:(t.drift||t.gas)&&!(e.drift||e.gas),back:t.brake&&!e.brake,pause:t.pause&&!e.pause};return this._edge[i]=t,n},_edge:{},pressed(i){return _i.has(i)},endFrame(){_i.clear()},hasPads(){return sr().length>0},padList(){return sr().map(i=>"gp"+i.index)},capture(i,t){Nn=t,rr=i,ah=performance.now(),tp=sr().map(e=>({axes:e.axes.slice(),buttons:e.buttons.map(n=>n.pressed)}))},cancelCapture(){Nn&&Bi(null)},get capturing(){return!!Nn},pollCapture(){!Nn||rr!=="pad"||performance.now()-ah<200||sr().forEach((i,t)=>{if(!Nn)return;let e=tp[t]||{axes:[],buttons:[]};for(let n=0;n<i.buttons.length;n++){if(i.buttons[n].pressed&&!e.buttons[n]){Bi("B"+n);return}i.buttons[n].pressed||(e.buttons[n]=!1)}for(let n=0;n<i.axes.length;n++){let s=i.axes[n]-(e.axes[n]||0);if(Math.abs(s)>.65&&Math.abs(i.axes[n])>.6){Bi("A"+n+(i.axes[n]>0?"+":"-"));return}}})}};var kt=null,Uo,Yn,zi,Yr,No=new Map,Oo=new Map,hh={};function xv(i){let t=atob(i.slice(i.indexOf(",")+1)),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer}var _v={click:["klick",.6],select:["klick",.8],boom:["explosion",1],bombe:["bombe",1],rocket:["abschuss",.8],throw:["abschuss",.6,1.25],shieldbreak:["funke",1],drift3:["funke",.45,1.2],box:["itembox",.55],star:["itembox",.8,1.2],drop:["oel",.9],lose:["verloren",.8]},Fo=null,ne={volSfx:.8,volMusic:.5,init(){if(kt){kt.state==="suspended"&&kt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;kt=new i,Uo=kt.createGain(),Uo.gain.value=.9,Uo.connect(kt.destination);let t=kt.createDynamicsCompressor();t.connect(Uo),Yn=kt.createGain(),Yn.gain.value=this.volSfx,Yn.connect(t),zi=kt.createGain(),zi.gain.value=this.volMusic*.5,zi.connect(t);let e=window.RACER_SOUNDS||{};for(let s in e)try{kt.decodeAudioData(xv(e[s]),r=>{hh[s]=r},()=>{})}catch{}Yr=kt.createBuffer(1,kt.sampleRate*1.5,kt.sampleRate);let n=Yr.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1},setVolumes(i,t){this.volSfx=i,this.volMusic=t,Yn&&(Yn.gain.value=i),zi&&(zi.gain.value=t*.5)},get ready(){return!!kt},tone(i,t,e="square",n=.2,s=0,r=0){if(!kt)return;let a=kt.currentTime+r,o=kt.createOscillator(),c=kt.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i+s),a+t),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(c),c.connect(Yn),o.start(a),o.stop(a+t+.02)},noise(i,t=.3,e=2e3,n=300,s=0,r="lowpass"){if(!kt)return;let a=kt.currentTime+s,o=kt.createBufferSource();o.buffer=Yr;let c=kt.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),a+i);let l=kt.createGain();l.gain.setValueAtTime(t,a),l.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(c),c.connect(l),l.connect(Yn),o.start(a),o.stop(a+i+.05)},sample(i,t,e=1){let n=kt.createBufferSource();n.buffer=i,n.playbackRate.value=e*(.96+Math.random()*.08);let s=kt.createGain();s.gain.value=t,n.connect(s),s.connect(Yn),n.start()},play(i,t=1){if(!kt)return;let e=_v[i];if(e&&hh[e[0]]){this.sample(hh[e[0]],t*e[1],e[2]||1);return}let n=t;switch(i){case"click":this.tone(880,.06,"square",.08*n);break;case"select":this.tone(660,.07,"square",.08*n),this.tone(990,.1,"square",.08*n,0,.06);break;case"beep":this.tone(440,.25,"square",.2*n);break;case"go":this.tone(880,.6,"square",.22*n),this.tone(1320,.6,"sine",.12*n);break;case"box":[523,659,784,1047].forEach((s,r)=>this.tone(s,.12,"triangle",.14*n,0,r*.05));break;case"item":this.tone(1200,.08,"square",.1*n);break;case"boost":this.noise(.6,.35*n,400,4e3,0,"bandpass"),this.tone(200,.5,"sawtooth",.12*n,500);break;case"spin":this.tone(600,.6,"square",.15*n,-450),this.noise(.4,.2*n,3e3,400);break;case"boom":case"bombe":this.noise(1,.7*n,1200,60),this.tone(90,.7,"sine",.5*n,-60);break;case"land":this.tone(180,.15,"sine",.2*n,-80),this.noise(.15,.25*n,900,200);break;case"trick":this.noise(.35,.25*n,500,3500,0,"bandpass"),this.tone(600,.25,"triangle",.12*n,600);break;case"shield":[880,1175,1568].forEach((s,r)=>this.tone(s,.3,"sine",.1*n,0,r*.06));break;case"shieldbreak":this.noise(.3,.3*n,6e3,1500,0,"highpass");break;case"star":[523,659,784,1047,1319,1568].forEach((s,r)=>this.tone(s,.1,"square",.1*n,0,r*.04));break;case"drift1":this.tone(1400,.1,"sine",.12*n);break;case"drift2":this.tone(1700,.1,"sine",.12*n);break;case"drift3":this.tone(2100,.14,"sine",.14*n);break;case"wall":this.noise(.18,.4*n,800,100);break;case"rocket":this.noise(.8,.3*n,600,3e3,0,"bandpass");break;case"drop":this.tone(300,.12,"sine",.15*n,-150);break;case"throw":this.tone(500,.2,"triangle",.15*n,300);break;case"lap":this.tone(784,.15,"square",.15*n),this.tone(1047,.25,"square",.15*n,0,.15);break;case"final":[659,784,1047,1319].forEach((s,r)=>this.tone(s,.18,"square",.15*n,0,r*.12));break;case"finish":[523,659,784,1047,784,1047,1319].forEach((s,r)=>this.tone(s,.22,"square",.14*n,0,r*.13));break;case"lose":[392,370,349,330].forEach((s,r)=>this.tone(s,.3,"triangle",.15*n,0,r*.2));break}},engine(i,t,e,n=1){if(!kt)return;let s=No.get(i);if(!s){let o=kt.createOscillator(),c=kt.createOscillator();o.type="sawtooth",c.type="square";let l=kt.createBiquadFilter();l.type="lowpass",l.frequency.value=800;let h=kt.createGain();h.gain.value=0,o.connect(l),c.connect(l),l.connect(h),h.connect(Yn),o.start(),c.start(),s={o1:o,o2:c,f:l,g:h},No.set(i,s)}let r=kt.currentTime,a=55+Math.abs(t)*5.2+(e?40:0);s.o1.frequency.setTargetAtTime(a,r,.05),s.o2.frequency.setTargetAtTime(a*.502,r,.05),s.f.frequency.setTargetAtTime(500+Math.abs(t)*40,r,.05),s.g.gain.setTargetAtTime(.045*n,r,.08)},squeal(i,t){if(!kt)return;let e=Oo.get(i);if(!e){if(t<=0)return;let s=kt.createBufferSource();s.buffer=Yr,s.loop=!0;let r=kt.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=5;let a=kt.createBiquadFilter();a.type="peaking",a.frequency.value=2600,a.gain.value=8;let o=kt.createGain();o.gain.value=0,s.connect(r),r.connect(a),a.connect(o),o.connect(Yn),s.start(),e={s,f:r,g:o},Oo.set(i,e)}let n=kt.currentTime;e.g.gain.setTargetAtTime(.16*t,n,.06),e.f.frequency.setTargetAtTime(1500+t*500+Math.random()*120,n,.05)},stopEngines(){for(let i of Oo.values())try{i.s.stop(),i.g.disconnect()}catch{}Oo.clear();for(let i of No.values())try{i.o1.stop(),i.o2.stop(),i.g.disconnect()}catch{}No.clear()},startMusic(i="race",t=140){if(!kt)return;this.stopMusic();let e={meadow:[[48,0],[53,0],[55,0],[52,1]],desert:[[50,1],[50,1],[55,0],[53,0]],snow:[[45,1],[53,0],[48,0],[52,1]],city:[[45,1],[41,0],[48,0],[43,0]],menu:[[48,0],[45,1],[53,0],[55,0]],beach:[[53,0],[50,1],[46,0],[48,0]],jungle:[[45,1],[48,0],[43,0],[45,1]],volcano:[[40,1],[43,0],[38,0],[41,1]],space:[[44,1],[49,0],[46,0],[51,0]]}[i]||[[48,0],[53,0],[55,0],[52,1]],n=u=>440*Math.pow(2,(u-69)/12),s=60/t/4,r=0,a=kt.currentTime+.1,o=(u,d,f,g,x)=>{let m=kt.createOscillator(),p=kt.createGain();m.type=g,m.frequency.value=u,p.gain.setValueAtTime(x,d),p.gain.exponentialRampToValueAtTime(.001,d+f),m.connect(p),p.connect(zi),m.start(d),m.stop(d+f+.02)},c=(u,d)=>{let f=kt.createBufferSource();f.buffer=Yr;let g=kt.createBiquadFilter();g.type="highpass",g.frequency.value=7e3;let x=kt.createGain();x.gain.setValueAtTime(d,u),x.gain.exponentialRampToValueAtTime(.001,u+.05),f.connect(g),g.connect(x),x.connect(zi),f.start(u,Math.random()),f.stop(u+.06)},l=u=>{let d=kt.createOscillator(),f=kt.createGain();d.frequency.setValueAtTime(150,u),d.frequency.exponentialRampToValueAtTime(40,u+.15),f.gain.setValueAtTime(.5,u),f.gain.exponentialRampToValueAtTime(.001,u+.2),d.connect(f),f.connect(zi),d.start(u),d.stop(u+.22)},h=()=>{for(;a<kt.currentTime+.12;){let u=Math.floor(r/16)%4,d=r%16,[f,g]=e[u],x=g?3:4;d%4===0&&l(a),d%2===1&&c(a,.05),d%2===0&&o(n(f-12+(d%8===6?12:0)),a,s*1.6,"triangle",.22);let m=[0,x,7,12,7,x,0,7];(i!=="menu"||d%2===0)&&o(n(f+12+m[d%8]),a,s*.9,"square",.035),(d===0||d===10)&&o(n(f+24+(d?7:x)),a,s*5,"sine",.05),a+=s,r++}};Fo=setInterval(h,30),h()},stopMusic(){Fo&&clearInterval(Fo),Fo=null}};var sp={cup:'<path d="M6 3h12v3h3v2a5 5 0 0 1-5 5h-.3A6 6 0 0 1 13 15.7V18h3v3H8v-3h3v-2.3A6 6 0 0 1 8.3 13H8a5 5 0 0 1-5-5V6h3V3zm0 5V6H5v2a3 3 0 0 0 1 2.2zm12 0v2.2A3 3 0 0 0 19 8V6h-1z"/>',flag:'<path d="M5 2h2v20H5z"/><path d="M8 3h13v10H8z" opacity=".25"/><path d="M8 3h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 5.5h3.25V8h-3.25zm6.5 0H21V8h-3.25zM8 8h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 10.5h3.25V13h-3.25zm6.5 0H21V13h-3.25z"/>',watch:'<path d="M9 1h6v2H9z"/><path d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6z"/><path d="M11 8h2v5.2l3.4 2-1 1.7L11 14.3z"/><path d="M18.6 4.4l1.4-1.4 1.4 1.4L20 5.8z"/>',pad:'<path d="M7 6h10a5 5 0 0 1 4.9 4l1 5.4a3 3 0 0 1-5.2 2.5L15.6 16H8.4l-2.1 1.9a3 3 0 0 1-5.2-2.5L2.1 10A5 5 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9zm9.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-2 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>',globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.2-4 8 8 0 0 1 4.2 4zM12 4.1c.8 1 1.5 2.4 1.9 3.9h-3.8c.4-1.5 1.1-2.9 1.9-3.9zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.2 4 8 8 0 0 1-4.2-4zm3-8h-3a8 8 0 0 1 4.2-4 15 15 0 0 0-1.2 4zM12 19.9c-.8-1-1.5-2.4-1.9-3.9h3.8c-.4 1.5-1.1 2.9-1.9 3.9zM14.3 14H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.4 6a15 15 0 0 0 1.2-4h3a8 8 0 0 1-4.2 4zm1.6-6a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/>',wrench:'<path d="M21.6 6.3l-3.4 3.4-2.9-.9-.9-2.9 3.4-3.4A6 6 0 0 0 10.4 10L2.6 17.8a2.3 2.3 0 0 0 3.3 3.3l7.8-7.8a6 6 0 0 0 7.9-7z"/>',gear:'<path d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7c.1.6.1 1.3 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-2.9 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" transform="translate(0 1)"/>',full:'<path d="M3 3h7v2.5H5.5V10H3zm11 0h7v7h-2.5V5.5H14zM3 14h2.5v4.5H10V21H3zm15.5 0H21v7h-7v-2.5h4.5z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',back:'<path d="M10 5L3 12l7 7 1.8-1.8L7.6 13.3H21v-2.6H7.6l4.2-3.9z"/>',check:'<path d="M9.5 16.2L5 11.7l-1.8 1.8 6.3 6.3L21 8.3l-1.8-1.8z"/>',dice:'<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.5 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',reset:'<path d="M12 4a8 8 0 1 1-7.7 10h2.6A5.5 5.5 0 1 0 12 6.5V9L7.5 5.3 12 1.5z"/>',home:'<path d="M12 3l10 8.5-1.6 1.9L19 12.2V21h-5.5v-6h-3v6H5v-8.8l-1.4 1.2L2 11.5z"/>',close:'<path d="M6.2 4.4L12 10.2l5.8-5.8 1.8 1.8-5.8 5.8 5.8 5.8-1.8 1.8-5.8-5.8-5.8 5.8-1.8-1.8 5.8-5.8-5.8-5.8z"/>',plus:'<path d="M10.7 4h2.6v6.7H20v2.6h-6.7V20h-2.6v-6.7H4v-2.6h6.7z"/>',copy:'<path d="M8 2h11a2 2 0 0 1 2 2v13h-2.5V4.5H8zM5 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm.5 2.5v11h9v-11z"/>',arrowL:'<path d="M15.5 4L7.5 12l8 8 1.8-1.8L11.1 12l6.2-6.2z"/>',arrowR:'<path d="M8.5 4l8 8-8 8-1.8-1.8 6.2-6.2-6.2-6.2z"/>',turbo:'<path d="M13 2s1 3.5-1.6 6.2C9.3 10.4 7 12 7 15.5A5 5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.6c0-2.7-1.4-4-2-6.4-.4 1.7-1 2.5-2 3 .7-3.4-.2-7-.5-10z" fill="#ff7a1a"/><path d="M12.2 12.5c.3 1.4 1.7 2.2 1.7 3.9a2.1 2.1 0 0 1-4.2.1c0-1.6 1.6-2.5 2.5-4z" fill="#ffe14a"/>',oil:'<path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" fill="#15131c" stroke="#fff" stroke-width="1.2"/><path d="M9 14.5c0 1.6 1 2.8 2.4 3.2" fill="none" stroke="#7d6bff" stroke-width="1.6" stroke-linecap="round"/>',rocket:'<path d="M20.5 3.5s-5.6-.6-9.6 3.4L8 9.8 4 10.5 2.5 12l4.1 1.5 3.9 3.9L12 21.5l1.5-1.5.7-4 2.9-2.9c4-4 3.4-9.6 3.4-9.6z" fill="#f2f2f2"/><circle cx="15.2" cy="8.8" r="2" fill="#2f6bff"/><path d="M6.6 13.5l3.9 3.9-1.6 1.6c-1.6 1.6-5.4 2.5-5.4 2.5s.9-3.8 2.5-5.4z" fill="#ff7a1a"/><path d="M20.5 3.5l-2.6.2 2.4 2.4z" fill="#e23b2e"/>',bomb:'<circle cx="10.5" cy="13.5" r="7.5" fill="#1d1f25" stroke="#fff" stroke-width="1"/><path d="M14.8 6.5l2-2 2.2 2.2-2 2z" fill="#888"/><path d="M18 5.2c.6-1.4 1.8-2 3-1.7" fill="none" stroke="#c8a060" stroke-width="1.4"/><circle cx="21.2" cy="3.4" r="1.4" fill="#ffd23a"/><circle cx="8" cy="11" r="1.8" fill="#fff" opacity=".35"/>',shield:'<path d="M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z" fill="#3ae0ff"/><path d="M12 4.6l5.6 2.1V11c0 3.7-2.3 6.9-5.6 8.4z" fill="#1b8fb8"/>',star:'<path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z" fill="#ffd23a" stroke="#b37a00" stroke-width="1"/><circle cx="9.6" cy="11" r="1" fill="#3a2a00"/><circle cx="14.4" cy="11" r="1" fill="#3a2a00"/>'};function Rt(i,t=""){let e=/fill=/.test(sp[i]);return`<svg class="ic ${t}" viewBox="0 0 24 24" ${e?"":'fill="currentColor"'} aria-hidden="true">${sp[i]||""}</svg>`}var uh={turbo:"turbo",turbo3:"turbo",oil:"oil",rocket:"rocket",bomb:"bomb",shield:"shield",star:"star"};var rp=Object.keys(bf),Bo=class{constructor(t,e){var r;this.game=t,this.opts=e,this.mode=e.mode,this.def=Dn.find(a=>a.id===e.trackId),this.theme=js[this.def.theme],this.cc=e.cc||100,this.itemsOn=!!e.items&&e.mode!=="tt",this.ccSpeed=Oi[this.cc].speed,this.laps=this.def.closed===!1?1:e.laps||this.def.laps,this.net=e.net||null,this.time=0,this.clock=0,this.phase="intro",this.phaseT=0,this.started=!1,this.paused=!1,this.ended=!1;let n=this.scene=new li;n.fog=this.retro&&!this.theme.night?new is(this.theme.sky[2],this.theme.fogNear*.22,this.theme.fogFar*.34):new is(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.retro=t.settings.style!=="modern",this.track=new Eo(this.def,t.settings.quality,this.retro),n.add(this.track.group),this.particles=new Ao(n,t.settings.quality),this.skids=new Ro(n,t.settings.quality==="niedrig"?700:1800),this.karts=[],this.locals=[];let s=[];if(this.mode==="online")e.onlineKarts.forEach((a,o)=>{let c=ee.find(f=>f.id===a.char)||ee[0],l=a.owner===e.myPid,h=a.owner==="ai",u=l||h&&this.net.isHost,d=new Gr(c,{id:a.kid,name:a.name,ai:h,local:u,number:o+1,playerIndex:l?0:-1,cfg:a.cfg});d.human=!h,this.karts.push(d),l&&this.locals.push({kart:d,device:"any",idx:0}),h&&u&&(d.driver=new hs(d,Oi[this.cc].ai),d.pace=1.03-o%7*.013)});else{let a=e.players,o=this.mode==="tt"?0:(r=e.aiCount)!=null?r:Math.max(0,8-a.length),c=new Set(a.map(d=>d.char)),l=ee.filter(d=>!c.has(d.id)),h=[],u=Array.from({length:o},(d,f)=>1.04-(o>1?f/(o-1):0)*.12+(Math.random()-.5)*.012).sort(()=>Math.random()-.5);for(let d=0;d<o;d++)h.push({ai:!0,ch:l[d%l.length],cfg:yo(),pace:u[d]});if(a.forEach((d,f)=>h.push({ai:!1,ch:ee.find(g=>g.id===d.char)||ee[0],p:d,i:f})),this.mode==="vs"&&a.length===1&&h.length>3){let d=h.pop();h.splice(2+Math.floor(Math.random()*(h.length-1)),0,d)}e.gridOrder&&h.sort((d,f)=>e.gridOrder.indexOf(d.ch.id)-e.gridOrder.indexOf(f.ch.id)),h.forEach((d,f)=>{let g=new Gr(d.ch,{ai:d.ai,name:d.ai?d.ch.name:d.p.name||d.ch.name,number:f+1,playerIndex:d.ai?-1:d.i,cfg:d.ai?d.cfg:d.p.cfg});d.ai&&(g.driver=new hs(g,Oi[this.cc].ai*(.94+Math.random()*.08))),d.ai?g.pace=d.pace:this.locals.push({kart:g,device:d.p.device,idx:d.i}),this.karts.push(g)}),this.locals.sort((d,f)=>d.idx-f.idx)}if(this.karts.forEach((a,o)=>{a.place(this.track,this.track.gridSlot(o)),n.add(a.obj),a.onHit=c=>{this.sfx("spin",c),this.particles.burst(c.pos.x,c.pos.y+1,c.pos.z,16769354)},a.onShieldBreak=c=>this.sfx("shieldbreak",c),a.night=!!this.theme.night,a.onRing=(c,l)=>{let h=this.track.point(l.i,l.lat);for(let u=0;u<24;u++){let d=u/24*Math.PI*2;this.particles.fire(h.x,h.y+2.3,h.z,Math.cos(d)*6,Math.sin(d)*6,0,u%2?5232895:16777215,.6,.4)}if(c.local&&c.human){ne.play("box",.7);let u=this.locals.findIndex(d=>d.kart===c);u>=0&&this.msg(u,"+1 NITRO",.9)}},a.onBoost=c=>this.sfx("boost",c,null,.6),a.onDriftStage=(c,l)=>this.sfx("drift"+l,c),a.onTrick=c=>this.sfx("trick",c),a.onLand=(c,l)=>{l>6&&this.sfx("land",c,null,Math.min(1,l/14));let h=this.theme.ground==="snow"?16777215:this.theme.ground==="sand"?14266490:10132122;for(let u=0;u<14;u++){let d=Math.random()*Math.PI*2;this.particles.dust(c.pos.x+Math.cos(d),c.pos.y+.2,c.pos.z+Math.sin(d),Math.cos(d)*4,1,Math.sin(d)*4,h,1.1,.8)}},a.onWall=(c,l)=>{l>.25&&this.sfx("wall",c,null,l);for(let h=0;h<10;h++)this.particles.spark(c.pos.x,c.pos.y+.5,c.pos.z,(Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8,16765562,.3,.4)}}),this.items=new To(this),this.mode==="tt")for(let a of this.locals)a.kart.nitro=1;if(this.cams=this.locals.map(a=>({cam:new Le(70,1,.3,3500),kart:a.kart,yaw:a.kart.yaw,pos:new I,look:new I,fov:70,shake:0})),!this.cams.length){let a=new Le(70,1,.3,3500);this.cams.push({cam:a,kart:this.karts[0],yaw:0,pos:new I,look:new I,fov:70,shake:0})}this.mode==="tt"&&this._setupGhost(),this._buildHUD(),this.updateRanks(),this.retro&&(us(n),us(this.items.rocketProto),us(this.items.bombProto),this.ghost&&this.ghost.root.traverse(a=>a.material&&(a.material.transparent=!0))),this.netAcc=0,ne.startMusic(this.def.theme,{city:150,space:156,volcano:148,beach:138}[this.def.theme]||142)}_setupGhost(){let t=this.locals[0].kart;this.ghostRec=[],this.ghostRecT=0;let e=tn("racer.ghost2."+this.def.id+"."+this.cc,null);if(this.ghostData=e,e&&e.frames&&e.frames.length){let n=ee.find(r=>r.id===e.char)||t.ch,s=er(n,0,e.cfg);s.root.traverse(r=>{r.material&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.35,r.material.depthWrite=!1),r.castShadow=!1}),this.ghost=s,this.scene.add(s.root)}}_updateGhost(t){if(!this.started)return;let e=this.locals[0].kart;if(e.finished||(this.ghostRecT+=t,this.ghostRecT>=.05&&(this.ghostRecT-=.05,this.ghostRec.push([+e.pos.x.toFixed(2),+e.pos.y.toFixed(2),+e.pos.z.toFixed(2),+e.yaw.toFixed(3)]))),this.ghost){let n=this.ghostData.frames,s=this.time/.05,r=Math.min(n.length-2,Math.floor(s)),a=n[Math.max(0,r)],o=n[Math.max(0,r+1)]||a,c=Pt(s-r,0,1);if(!a)return;this.ghost.root.position.set(a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c,a[2]+(o[2]-a[2])*c),this.ghost.root.rotation.y=a[3]+he(o[3]-a[3])*c,this.ghost.root.visible=s<n.length}}_buildHUD(){let t=this.hudRoot=document.createElement("div");t.className="hud-root",document.getElementById("hud").appendChild(t),this.huds=this.cams.map((e,n)=>{let s=document.createElement("div");s.className="hud"+(this.cams.length>1?" split":"")+(this.game.touchMode&&this.cams.length===1?" touch":""),s.innerHTML=`
        <div class="h-pos"><span class="h-posn">1</span><span class="h-poss">.</span></div>
        <div class="h-lap"></div>
        <div class="h-time"></div>
        <div class="h-item"><div class="h-itemicon"></div><div class="h-itemcount"></div></div>
        <div class="h-board"></div>
        <canvas class="h-map" width="180" height="180"></canvas>
        <div class="h-speed"><div class="h-spdbar"><i></i></div><span></span></div>
        <div class="h-nitro"><em>NITRO</em><b><i></i></b><b><i></i></b><b><i></i></b></div>
        <div class="h-draft">WINDSCHATTEN</div>
        <div class="h-msg"></div>
        <div class="h-sub"></div>
        <div class="h-wrong">FALSCHE RICHTUNG</div>`,t.appendChild(s);let r=a=>s.querySelector(a);return{el:s,pos:r(".h-posn"),posS:r(".h-poss"),lap:r(".h-lap"),time:r(".h-time"),item:r(".h-itemicon"),itemBox:r(".h-item"),itemCount:r(".h-itemcount"),board:r(".h-board"),map:r(".h-map"),spd:r(".h-spdbar i"),nitro:[...s.querySelectorAll(".h-nitro i")],nitroBox:r(".h-nitro"),draft:r(".h-draft"),spdTxt:r(".h-speed span"),msg:r(".h-msg"),sub:r(".h-sub"),wrong:r(".h-wrong"),msgT:0,last:{}}}),this._buildMinimap()}_buildMinimap(){let t=this.track,e=t.bounds,n=180,r=(n-14*2)/Math.max(e.maxX-e.minX,e.maxZ-e.minZ),a=(n-(e.maxX-e.minX)*r)/2,o=(n-(e.maxZ-e.minZ)*r)/2;this.mapTf=(f,g)=>[a+(f-e.minX)*r,n-(o+(g-e.minZ)*r)];let c=document.createElement("canvas");c.width=c.height=n;let l=c.getContext("2d");l.lineJoin="round",l.lineCap="round";let h=()=>{l.beginPath();let f=t.closed?t.N:t.N-1;for(let g=0;g<=f;g+=2){let[x,m]=this.mapTf(t.px[g%t.N],t.pz[g%t.N]);g?l.lineTo(x,m):l.moveTo(x,m)}t.closed&&l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=11,h(),l.stroke(),l.strokeStyle="#f4f4f8",l.lineWidth=6,h(),l.stroke(),l.strokeStyle="#5a5e6e",l.lineWidth=3.5,h(),l.stroke();let[u,d]=this.mapTf(t.px[t.startIdx],t.pz[t.startIdx]);if(l.fillStyle="#fff",l.fillRect(u-4,d-4,8,8),!t.closed){let[f,g]=this.mapTf(t.px[t.finishIdx],t.pz[t.finishIdx]);for(let x=0;x<3;x++)for(let m=0;m<3;m++)l.fillStyle=(x+m)%2?"#111":"#fff",l.fillRect(f-6+x*4,g-6+m*4,4,4)}this.mapBase=c}_drawMap(t,e){let n=t.map.getContext("2d");n.clearRect(0,0,180,180),n.drawImage(this.mapBase,0,0);let s=this.karts.slice().sort((r,a)=>a.rank-r.rank);for(let r of s){let[a,o]=this.mapTf(r.pos.x,r.pos.z),c=r===e;n.fillStyle=r.ch.color,n.strokeStyle=c?"#fff":"#111",n.lineWidth=c?3:1.5,n.beginPath(),n.arc(a,o,c?7:5,0,Math.PI*2),n.fill(),n.stroke()}for(let r of this.items.rockets){let[a,o]=this.mapTf(r.pos.x,r.pos.z);n.fillStyle="#ff3030",n.fillRect(a-2,o-2,4,4)}if(this.ghost&&this.ghost.root.visible){let r=this.ghost.root.position,[a,o]=this.mapTf(r.x,r.z);n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.stroke()}}msg(t,e,n=1.5,s=""){let r=this.huds[t];r&&(r.msg.textContent=e,r.msg.className="h-msg show "+s,r.msgT=n)}msgAll(t,e,n){this.huds.forEach((s,r)=>this.msg(r,t,e,n))}_updateHUD(t){this.hudTick=(this.hudTick||0)+1,this.cams.forEach((e,n)=>{let s=this.huds[n],r=e.kart,a=this.phase==="intro"?"hud-intro":"";s.last.intro!==a&&(s.last.intro=a,s.el.classList.toggle("intro",!!a)),s.msgT>0&&(s.msgT-=t,s.msgT<=0&&(s.msg.className="h-msg"));let o=(d,f,g,x="textContent")=>{s.last[d]!==g&&(s.last[d]=g,f[x]=g)};o("pos",s.pos,String(r.rank)),o("poscol",s.pos.parentNode,"h-pos r"+Math.min(r.rank,4),"className"),this.track.closed?o("lap",s.lap,`RUNDE ${r.lap}/${this.laps}`):o("lap",s.lap,r.finished?"ZIEL":`NOCH ${Math.max(0,Math.round((this.track.raceLen-r.progress)/10)*10)} M`),o("time",s.time,yn(r.finished?r.finishTime:this.time));let c="",l="";r.roulette>0?c=Rt(uh[rp[Math.floor(this.clock*14)%rp.length]]):r.item&&(c=Rt(uh[r.item]),l=r.itemCount>1?"\xD7"+r.itemCount:""),o("item",s.item,c,"innerHTML"),o("itemc",s.itemCount,l),o("itemr",s.itemBox,"h-item"+(r.roulette>0?" spin":r.item?" full":""),"className"),!this.itemsOn&&!r.item?o("itemhide",s.itemBox.style,"none","display"):o("itemhide",s.itemBox.style,"","display");let h=Math.floor(r.nitro*20)/20;s.last.nitro!==h&&(s.last.nitro=h,s.nitro.forEach((d,f)=>{d.style.width=Pt(h-f,0,1)*100+"%",d.parentNode.className=h>=f+1?"full":""})),o("nitrob",s.nitroBox,"h-nitro"+(r.nitroT>0?" on":""),"className"),r.draft>.5&&!s.draftOn&&this.time>6?(s.draftOn=!0,s.draftT=1.4):r.draft<.1&&(s.draftOn=!1),s.draftT>0&&(s.draftT-=t),o("draft",s.draft,"h-draft"+(s.draftT>0?" show":""),"className"),o("nitrod",s.nitroBox.style,r.draft>.5?"0 0 10px #7fe6ff":"","boxShadow");let u=Math.max(0,Math.round(Math.abs(r.spd)*3.6));if(o("spd",s.spdTxt,u+" km/h"),s.spd.style.width=Pt(Math.abs(r.spd)/(this.ccSpeed*1.4),0,1)*100+"%",s.spd.style.background=r.boostT>0?"#ff9a1a":r.drifting?"#"+tr[r.driftStage].toString(16).padStart(6,"0"):"",o("wrong",s.wrong,r.wrongWay>1&&!r.finished?"h-wrong show":"h-wrong","className"),this.hudTick%3===n%3&&(this._drawMap(s,r),this.cams.length===1&&this.karts.length>1)){let f=this.karts.slice().sort((g,x)=>g.rank-x.rank).map(g=>`<div class="${g===r?"me":""}"><b>${g.rank}</b><i style="background:${g.ch.color}"></i>${dh(g.name)}</div>`).join("");o("board",s.board,f,"innerHTML")}if(this.mode==="tt"){let d=this.ghostData?"Rekord "+yn(this.ghostData.time):"Noch kein Rekord",f=r.lapTimes.map((g,x)=>`R${x+1} ${yn(g)}`).join("  ");o("sub",s.sub,d+(f?"  \xB7  "+f:""))}})}kartAhead(t){return this.karts.find(e=>e.rank===t.rank-1)||null}kartBehind(t){return this.karts.find(e=>e.rank===t.rank+1)||null}autopilot(t){return Yf(t,this.track)}updateRanks(){this.karts.slice().sort((e,n)=>e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>e.rank=n+1)}sfx(t,e,n,s=1){if(e&&e.local&&e.human){ne.play(t,s);return}let r=n||e&&e.pos;if(!r)return;let a=this.cams[0].kart.pos,o=r.distanceTo?r.distanceTo(a):999;o<70&&ne.play(t,s*(1-o/70)*.7)}explosion(t,e="boom"){this.particles.explode(t.x,t.y,t.z),this.sfx(e,null,t);for(let n of this.cams){let s=n.kart.pos.distanceTo(t);s<30&&(n.shake=Math.max(n.shake,(1-s/30)*.8))}}netEvent(t){this.net&&this.net.send({t:"ev",...t})}onNet(t){if(t.t==="st")for(let[e,n]of t.k){let s=this.karts.find(r=>r.id===e);s&&!s.local&&s.setState(n)}else if(t.t==="ev"){if(t.e==="use"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&((t.kind==="turbo"||t.kind==="turbo3")&&this.sfx("boost",e),["oil","rocket","bomb"].includes(t.kind)&&this.items.spawn(t))}else if(t.e==="box")this.items.takeBox(t.k);else if(t.e==="rm")this.items.remove(t.pid,!!t.x);else if(t.e==="fin"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&!e.finished&&(e.finished=!0,e.finishTime=t.time,this.updateRanks())}}else if(t.t==="left"){let e=this.karts.find(n=>n.id===t.kid);e&&(this.scene.remove(e.obj),this.karts.splice(this.karts.indexOf(e),1))}}onLap(t,e){let n=this.locals.findIndex(s=>s.kart===t);n<0||(e===this.laps?(this.msg(n,"LETZTE RUNDE!",2,"big"),ne.play("final")):(this.msg(n,`RUNDE ${e}`,1.4),ne.play("lap")))}onFinish(t){this.updateRanks(),t.local&&this.net&&this.netEvent({e:"fin",kid:t.id,time:t.finishTime});let e=this.locals.findIndex(n=>n.kart===t);if(e>=0){if(this.mode==="tt"){let n=this.ghostData,s=!n||t.finishTime<n.time;this.msg(e,s?"NEUER REKORD!":"ZIEL!",4,"big"),s&&Xn("racer.ghost2."+this.def.id+"."+this.cc,{time:t.finishTime,char:t.ch.id,cfg:t.cfg,frames:this.ghostRec}),this.ttResult={time:t.finishTime,laps:t.lapTimes.slice(),record:s,prev:n?n.time:null,trackId:this.def.id,raceLen:this.track.raceLen},ne.play(s?"finish":"lap")}else this.msg(e,t.rank<=3?`${t.rank}. PLATZ!`:`ZIEL \xB7 ${t.rank}.`,4,"big"),ne.play(t.rank<=3?"finish":"lose");this.firstHumanFinish||(this.firstHumanFinish=this.time)}t.human&&!this.firstAnyHumanFinish&&(this.firstAnyHumanFinish=this.time)}results(){let t=this.track.closed?this.laps*this.track.L:this.track.raceLen,e=this.karts.map(n=>{let s=n.finishTime,r=!1;if(!n.finished){let a=Math.max(0,t-n.progress);s=this.time+a/(this.ccSpeed*.85)+Math.random()*.2,r=!0}return{kart:n,id:n.id,char:n.ch.id,cfg:n.cfg,name:n.name,human:n.human,local:n.local&&n.human,time:s,est:r,color:n.ch.color,playerIndex:n.playerIndex}});return e.sort((n,s)=>n.time-s.time),e.forEach((n,s)=>n.rank=s+1),e}update(t){if(this.ended)return;this.clock+=t;let e=this.track;if(this.phaseT+=t,this.phase==="intro")(this.phaseT>2.6||this.skipIntro)&&(this.phase="count",this.phaseT=0,this.countN=0,e.setStartLights(0));else if(this.phase==="count"){this.mode==="online"&&!this.goReceived&&(this.phaseT=0);let n=Math.floor(this.phaseT);if(n>this.countN-1&&n<3&&this.countN<=n&&(this.countN=n+1,e.setStartLights(this.countN),this.msgAll(String(3-n),.9,"count"),ne.play("beep")),this.phaseT>=3){this.phase="race",this.started=!0,this.phaseT=0,e.setStartLights(3,!0),this.msgAll("LOS!",.9,"count go"),ne.play("go");for(let s of this.karts){if(!s.local)continue;let r=s.isAI?Math.random()<.5?.4:0:s.startCharge||0;r>.15&&r<1.2&&s.boost(1,1.35)}}}this.started&&(this.time+=t);for(let n of this.karts){if(!n.local){n.netUpdate(t,e);continue}let s;if(n.driver)s=n.driver.think(t,this);else{let r=this.locals.find(a=>a.kart===n);s=oe.read(r?r.device:"any"),this.paused&&(s={steer:0,gas:!1,brake:!1,drift:!1,item:!1})}if(this.phase==="count"||this.phase==="intro"){n.driver||(this.phase==="count"&&this.phaseT>2&&s.gas?n.startCharge=(n.startCharge||0)+t:s.gas&&this.phase==="count"&&this.phaseT<=2&&(n.startCharge=5)),n.syncObj(e,t);continue}n.update(t,s,this)}if(this._collide(),this._draft(t),this.started?this.items.update(t,this.clock):this.items.update(0,this.clock),this.updateRanks(),this._rubberBand(),this._effects(t),this.mode==="tt"&&this._updateGhost(t),e.update(this.clock,t,this.cams[0].kart.pos),this.particles.update(t),this.skids.update(),this.locals.forEach((n,s)=>{let r=n.kart,a=this.locals.length>1?.6:1;ne.engine(r.id,r.spd,r.boostT>0,a);let o=!r.offroad&&r.hopT<=0&&Math.abs(r.spd)>6?r.drifting?.6+Math.abs(r.driftSteer||0)*.4:Pt((Math.abs(r.slip||0)-.2)*3,0,1):0;ne.squeal(r.id,o*a)}),this.net&&this.started&&(this.netAcc+=t,this.netAcc>1/12)){this.netAcc=0;let s=(this.net.isHost?this.karts:this.karts.filter(r=>r.local)).map(r=>[r.id,r.getState()]);s.length&&this.net.send({t:"st",k:s})}if(this.started&&!this.endTimer){let n=this.karts.filter(a=>a.human),s=this.locals.every(a=>a.kart.finished),r=!1;if(this.mode==="online"){let a=n.every(o=>o.finished);r=s&&(a||this.firstAnyHumanFinish!=null&&this.time-this.firstAnyHumanFinish>25)}else r=s;r&&(this.endTimer=this.mode==="tt"?3.5:3.2)}this.endTimer&&(this.endTimer-=t,this.endTimer<=0&&(this.ended=!0,this.opts.onEnd&&this.opts.onEnd(this.mode==="tt"?this.ttResult:this.results())))}_rubberBand(){let t=this.karts.filter(s=>s.human);if(!t.length)return;let e=Math.max(...t.map(s=>s.progress)),n=Oi[this.cc].ai;for(let s of this.karts){if(!s.driver)continue;let r=e-s.progress;s.aiSpeedMul=n*(s.pace||1)*(1+Pt(r/500,-.03,.045))}}_draft(t){for(let e of this.karts){if(!e.local)continue;let n=!1;if(this.started&&!e.air&&e.spd>14){let s=Math.sin(e.yaw),r=Math.cos(e.yaw);for(let a of this.karts){if(a===e)continue;let o=a.pos.x-e.pos.x,c=a.pos.z-e.pos.z,l=o*s+c*r,h=Math.abs(o*r-c*s);if(l>4&&l<22&&h<2.4){n=!0;break}}}e.draftT=n?Math.min(1.2,e.draftT+t):Math.max(0,e.draftT-t*2),e.draft=Pt((e.draftT-.4)/.8,0,1)}}_collide(){let t=this.karts;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(!s.local&&!r.local)continue;let a=r.pos.x-s.pos.x,o=r.pos.z-s.pos.z,c=a*a+o*o,l=s.radius+r.radius;if(c>l*l||c<1e-6||Math.abs(s.pos.y-r.pos.y)>2)continue;let h=Math.sqrt(c),u=a/h,d=o/h,f=l-h,g=s.local?r.local?r.weight/(s.weight+r.weight):1:0,x=r.local?s.local?s.weight/(s.weight+r.weight):1:0;s.pos.x-=u*f*g,s.pos.z-=d*f*g,r.pos.x+=u*f*x,r.pos.z+=d*f*x;let m=5;s.local&&(s.push.x-=u*m*g*2,s.push.z-=d*m*g*2),r.local&&(r.push.x+=u*m*x*2,r.push.z+=d*m*x*2),s.starT>0&&r.local&&r.hit("spin"),r.starT>0&&s.local&&s.hit("spin"),(!this._bumpCD||this.clock-this._bumpCD>.2)&&(this._bumpCD=this.clock,(s.local&&s.human||r.local&&r.human)&&ne.play("wall",.5))}}_effects(t){let e=this.particles,n=this.theme,s=n.ground==="sand"?14266490:n.ground==="snow"?16777215:n.ground==="city"?8947882:9071162;for(let r of this.karts){let a=Math.sin(r.yaw),o=Math.cos(r.yaw),c=-o,l=a,h=r.model.rearX||.8,u=r.model.rearWZ||-.85,d=(g,x=u)=>[r.pos.x+a*x+c*g*h,r.pos.y+.2,r.pos.z+o*x+l*g*h];if(r.zone&&Math.abs(r.spd)>6&&Math.random()<.7){let g={mud:5914406,sand:14463088,water:12577270,ice:15267583,lava:16742938}[r.zone];for(let x of[-1,1]){let[m,p,v]=d(x);r.zone==="lava"?e.spark(m,p,v,-a*3+(Math.random()-.5)*4,3+Math.random()*3,-o*3+(Math.random()-.5)*4,g,.4,.4):e.dust(m,p,v,-a*2.5+(Math.random()-.5)*2,1.5+Math.random(),-o*2.5,g,.6,.5)}}if((r._acc||0)>5&&Math.abs(r.spd)<16&&!r.air&&Math.random()<.5){let[g,x,m]=d(.25,r.model.rearZ-.1);e.dust(g,x+.15,m,-a*2.5,.8,-o*2.5,10132122,.45,.5)}let f=!r.offroad&&Math.abs(r.spd)>4&&(r.drifting||r.spinT>0||Math.abs(r.slip||0)>.22);for(let g of[-1,1]){let x=r.id+g;if(f&&r.hopT<=0){let[m,p,v]=d(g);this.skids.add(x,m,r.pos.y,v,r.drifting?.42+r.driftStage*.06:.3)}else this.skids.cut(x)}if(r.drifting&&Math.abs(r.spd)>5&&r.hopT<=0){let g=tr[r.driftStage],x=r.driftStage?3:1;for(let m=-1;m<=1;m+=2)for(let p=0;p<x;p++){let[v,y,M]=d(m),E=-r.driftDir*(2+Math.random()*4);e.spark(v,y,M,-a*(2+Math.random()*3)+c*E,1.5+Math.random()*3.5,-o*(2+Math.random()*3)+l*E,g,r.driftStage?.5+r.driftStage*.08:.22,r.driftStage?.32:.18)}if(Math.random()<.3){let[m,p,v]=d(-r.driftDir);e.dust(m,p,v,-a*1.5-c*r.driftDir,.6,-o*1.5-l*r.driftDir,14211288,.5,.6)}}if(r.miniTurbo){let g=tr[r.miniTurbo];for(let m=0;m<26;m++)e.fire(r.pos.x-a*1.8,r.pos.y+.6,r.pos.z-o*1.8,-a*(6+Math.random()*8)+(Math.random()-.5)*4,Math.random()*3,-o*(6+Math.random()*8)+(Math.random()-.5)*4,m%2?g:16777215,.9,.35);let x=this.cams.find(m=>m.kart===r);x&&(x.kick=1),r.miniTurbo=0}if(r.offroad&&Math.abs(r.spd)>4&&Math.random()<.6){let[g,x,m]=d((Math.random()-.5)*2);e.dust(g,x,m,-a*2+(Math.random()-.5)*2,1+Math.random(),-o*2,s,.6,.6)}if(r.boostT>0||r.starT>0)for(let g of[-.3,.3])e.fire(r.pos.x-a*1.9+c*g,r.pos.y+.62,r.pos.z-o*1.9+l*g,-a*6,.5,-o*6,r.starT>0?16769354:16742938,.7,.18);r.starT>0&&Math.random()<.7&&e.spark(r.pos.x+(Math.random()-.5)*2,r.pos.y+Math.random()*1.5,r.pos.z+(Math.random()-.5)*2,0,2,0,new ot().setHSL(Math.random(),1,.6),.4,.5)}}layout(t,e){let n=this.cams.length;return n===1?[[0,0,t,e]]:n===2?[[0,e/2,t,e/2],[0,0,t,e/2]]:[[0,e/2,t/2,e/2],[t/2,e/2,t/2,e/2],[0,0,t/2,e/2],[t/2,0,t/2,e/2]].slice(0,n)}updateCameras(t){let e=this.game.settings.camDist||6.2;this.cams.forEach((n,s)=>{let r=n.kart;if(this.phase==="intro"){let d=this.phaseT*.5+s,f=this.track.point(this.track.startIdx-Math.round(10/this.track.spacing),0),x=this.track.yawAt(this.track.startIdx)+Math.PI*.75-d*.9;n.cam.position.set(f.x+Math.sin(x)*26,f.y+9-this.phaseT,f.z+Math.cos(x)*26),n.cam.lookAt(f.x,f.y+1,f.z),n.yaw=r.yaw,n.pos.set(0,0,0);return}r.spinT<=0&&(n.yaw=n.yaw+he(r.yaw-(r.slip||0)*.65-n.yaw)*Math.min(1,t*3.6));let a=Math.sin(n.yaw),o=Math.cos(n.yaw),c=r.pos.x-a*e,l=r.pos.z-o*e,h=r.pos.y+2.5;n.pos.lengthSq()===0&&n.pos.set(c,h,l),n.pos.x=Pe(n.pos.x,c,10,t),n.pos.z=Pe(n.pos.z,l,10,t),n.pos.y=Pe(n.pos.y,h,5,t),n.cam.position.copy(n.pos),n.shake>0&&(n.shake-=t*1.5,n.cam.position.x+=(Math.random()-.5)*n.shake,n.cam.position.y+=(Math.random()-.5)*n.shake),n.look.set(r.pos.x+a*4,r.pos.y+1.1,r.pos.z+o*4),n.cam.lookAt(n.look),n.kick&&(n.kick=Math.max(0,n.kick-t*2.5));let u=68+Pt(Math.abs(r.spd)/this.ccSpeed,0,1.4)*6+(r.boostT>0?8:0)+(n.kick||0)*7;n.fov=Pe(n.fov,u,4,t),Math.abs(n.cam.fov-n.fov)>.05&&(n.cam.fov=n.fov,n.cam.updateProjectionMatrix())})}_post(t,e,n){if(this.cams.length!==1)return null;if(this.retro){if(!this.composer){let a=new We(e,n,{type:un}),o=new Wr(t,a);this.renderPass=new Xr(this.scene,this.cams[0].cam),o.addPass(this.renderPass),o.addPass(new $r),this.bitPass=Qf(),o.addPass(this.bitPass),this.composer=o,this.postSize=""}let r=e+"x"+n+"x"+t.getPixelRatio();return this.postSize!==r&&(this.postSize=r,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,n),this.bitPass.uniforms.res.value.set(e*t.getPixelRatio(),n*t.getPixelRatio())),this.composer}if(this.game.settings.quality!=="hoch")return null;if(!this.composer){let r=new We(e,n,{type:un,samples:4}),a=new Wr(t,r);this.renderPass=new Xr(this.scene,this.cams[0].cam),a.addPass(this.renderPass);let o=this.theme.night;this.bloom=new ir(new _t(e,n),o?.5:.18,.4,o?.75:1.05),a.addPass(this.bloom),a.addPass(new $r),this.composer=a,this.postSize=""}let s=e+"x"+n+"x"+t.getPixelRatio();return this.postSize!==s&&(this.postSize=s,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,n)),this.composer}render(t,e){this.updateCameras(e);let n=t.getSize(new _t),s=n.x,r=n.y,a=this._post(t,s,r);if(a){let c=this.cams[0];Math.abs(c.cam.aspect-s/r)>.001&&(c.cam.aspect=s/r,c.cam.updateProjectionMatrix()),t.setScissorTest(!1),t.setViewport(0,0,s,r),this.particles.setScale(r),this.track.sky&&this.track.sky.position.copy(c.cam.position),this.renderPass.camera=c.cam,a.render(e);let l=this.huds[0].el,h="left:0;top:0;width:100%;height:100%";l._css!==h&&(l._css=h,l.style.cssText=h),this._updateHUD(e);return}let o=this.layout(s,r);t.setScissorTest(!0),this.cams.length===3&&(t.setViewport(s/2,0,s/2,r/2),t.setScissor(s/2,0,s/2,r/2),t.setClearColor(1052696),t.clear()),this.cams.forEach((c,l)=>{let[h,u,d,f]=o[l];t.setViewport(h,u,d,f),t.setScissor(h,u,d,f);let g=d/f;Math.abs(c.cam.aspect-g)>.001&&(c.cam.aspect=g,c.cam.updateProjectionMatrix()),this.particles.setScale(f),this.track.sky&&this.track.sky.position.copy(c.cam.position),t.render(this.scene,c.cam);let x=this.huds[l].el,m=`left:${h/s*100}%;top:${(r-u-f)/r*100}%;width:${d/s*100}%;height:${f/r*100}%`;x._css!==m&&(x._css=m,x.style.cssText=m)}),t.setScissorTest(!1),this._updateHUD(e)}dispose(){ne.stopEngines(),this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.bloom&&this.bloom.dispose(),this.composer=null),this.items.clear(),this.hudRoot.remove(),this.track.dispose();let t=new Set;this.scene.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let s of n){for(let r of["map","emissiveMap"])s[r]&&t.add(s[r]);s.uniforms&&s.uniforms.map&&s.uniforms.map.value&&t.add(s.uniforms.map.value),s.dispose()}}),t.forEach(e=>e.dispose())}};function dh(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function yv(){let i=tn("racer.cups",{}),t=tn("racer.medals",{});return{best:s=>Math.min(99,...Object.keys(i).filter(r=>r.startsWith(s)).map(r=>i[r])),med:s=>Object.values(t).filter(r=>r>=s).length,all:!!tn("racer.unlockAll",!1)}}var fh={"cup:sterne":[i=>i.best("sonne")<=3,"Sonnen-Cup auf dem Podest beenden"],"chassis:formel":[i=>i.best("sonne")===1,"Sonnen-Cup gewinnen"],"chassis:sport":[i=>i.med(1)>=3,"3 Medaillen im Zeitfahren"],"chassis:luxus":[i=>i.med(2)>=4,"4 Silbermedaillen im Zeitfahren"],"chassis:panzer":[i=>i.best("sterne")<=3,"Sternen-Cup auf dem Podest beenden"],"chassis:rakete":[i=>i.best("sterne")===1,"Sternen-Cup gewinnen"],"wheels:slicks":[i=>i.med(3)>=1,"1 Goldmedaille im Zeitfahren"]};function Hi(i,t){let e=fh[i+":"+t];if(!e)return!0;let n=yv();return n.all||e[0](n)}function zo(i,t){let e=fh[i+":"+t];return e?e[1]:""}function ap(i){let t=cs.find(e=>e.tracks.includes(i));return!t||Hi("cup",t.id)}function ph(i){let t={...i||{}};for(let e of["chassis","wheels"])t[e]&&!Hi(e,t[e])&&(t[e]="standard");return t}function Ho(){let i=Object.keys(fh).filter(e=>{let[n,s]=e.split(":");return Hi(n,s)}),t=tn("racer.unlocked",null);return Xn("racer.unlocked",i),t?i.filter(e=>!t.includes(e)).map(e=>{let[n,s]=e.split(":");if(n==="cup")return cs.find(a=>a.id===s).name+" und seine Strecken";let r=_n[n].find(a=>a.id===s);return(n==="chassis"?"Fahrzeug ":"R\xE4der ")+(r?r.name:s)}):[]}function op(i){Xn("racer.unlockAll",!!i)}function mh(){return!!tn("racer.unlockAll",!1)}var gh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return vv(t).buffer}};function vv(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function yh(i){return new xh(i).unpack()}function vh(i){let t=new _h,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var xh=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){let e={};for(let n=0;n<t;n++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},_h=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let n=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new gh,this._textEncoder=new TextEncoder}};var lp=!0,hp=!0;function or(i,t,e){let n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Zn(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Zr("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function up(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(lp=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function dp(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(hp=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Zr(){if(typeof window=="object"){if(lp)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function cr(i,t){hp&&console.warn(i+" is deprecated, please use "+t+" instead.")}function fp(i){let t={browser:null,version:null};if(typeof i=="undefined"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){let n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(or(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(or(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(or(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=or(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function cp(i){return Object.prototype.toString.call(i)==="[object Object]"}function Mh(i){return cp(i)?Object.keys(i).reduce(function(t,e){let n=cp(i[e]),s=n?Mh(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function bh(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?bh(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{bh(i,i.get(s),e)})}))}function Sh(i,t,e){let n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&bh(i,o,s)})}),s}var Wo={};ua(Wo,{fixNegotiationNeeded:()=>Ch,shimAddTrackRemoveTrack:()=>Rh,shimAddTrackRemoveTrackWithNative:()=>mp,shimGetSendersWithDtmf:()=>wh,shimGetUserMedia:()=>Go,shimMediaStream:()=>Eh,shimOnTrack:()=>Th,shimPeerConnection:()=>Vo,shimSenderReceiverGetStats:()=>Ah});var pp=Zr;function Go(i,t){if(t.version>=64)return;let e=i&&i.navigator;if(!e.mediaDevices)return;let n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(x=>g.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),pp("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return pp("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Eh(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Th(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Zn(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function wh(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ah(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Sh(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Zn(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Sh(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function mp(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Rh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return mp(i);let e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let x=r(this,g);d[0].apply(null,[x])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Vo(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function Ch(i,t){t.version>102||Zn(i,"negotiationneeded",e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}var qo={};ua(qo,{shimAddTransceiver:()=>Nh,shimCreateAnswer:()=>Bh,shimCreateOffer:()=>Fh,shimGetDisplayMedia:()=>gp,shimGetParameters:()=>Oh,shimGetStats:()=>Ih,shimGetUserMedia:()=>Xo,shimOnTrack:()=>Ph,shimPeerConnection:()=>$o,shimRTCDataChannel:()=>Uh,shimReceiverGetStats:()=>kh,shimRemoveStream:()=>Dh,shimSenderGetStats:()=>Lh});function Xo(i,t){let e=i&&i.navigator;if(!e.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){cr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){let a=n.prototype.getSettings;n.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){let a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function gp(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function Ph(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $o(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function Ih(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function Lh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function kh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Zn(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Dh(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){cr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Uh(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Nh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Oh(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;let e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Fh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function Bh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Yo={};ua(Yo,{shimAudioContext:()=>qh,shimCallbacksAPI:()=>Gh,shimConstraints:()=>xp,shimCreateOfferLegacy:()=>$h,shimGetUserMedia:()=>Vh,shimLocalStreamsAPI:()=>zh,shimRTCIceServerUrls:()=>Wh,shimRemoteStreamsAPI:()=>Hh,shimTrackEventTransceiver:()=>Xh});function zh(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Hh(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function Gh(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let o=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){let u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function Vh(i){let t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(xp(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function xp(i){return i&&i.video!==void 0?Object.assign({},i,{video:Mh(i.video)}):i}function Wh(i){if(!i.RTCPeerConnection)return;let t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(cr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Xh(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $h(i){let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio!="undefined"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo!="undefined"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function qh(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var Jh={};ua(Jh,{removeExtmapAllowMixed:()=>jo,shimAddIceCandidateNullOrEmpty:()=>Qr,shimConnectionState:()=>Jo,shimMaxMessageSize:()=>jr,shimParameterlessSetLocalDescription:()=>ta,shimRTCIceCandidate:()=>Jr,shimRTCIceCandidateRelayProtocol:()=>Zo,shimSendThrowTypeError:()=>Kr});var lr=Mu(Zh());function Jr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new t(n),r=lr.default.parseCandidate(n.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Zn(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Zo(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Zn(i,"icecandidate",t=>{if(t.candidate){let e=lr.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function jr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let c=lr.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=lr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=lr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Kr(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return e(r,this),r},Zn(i,"datachannel",s=>(e(s.channel,s.target),s))}function Jo(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function jo(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Qr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ta(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var bv=Mu(Zh());function _p({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=Zr,n=fp(i),s={browserDetails:n,commonShim:Jh,extractVersion:or,disableLog:up,disableWarnings:dp,sdp:bv};switch(n.browser){case"chrome":if(!Wo||!Vo||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Wo,Qr(i,n),ta(i,n),Go(i,n),Eh(i,n),Vo(i,n),Th(i,n),Rh(i,n),wh(i,n),Ah(i,n),Ch(i,n),Jr(i,n),Zo(i,n),Jo(i,n),jr(i,n),Kr(i,n),jo(i,n);break;case"firefox":if(!qo||!$o||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=qo,Qr(i,n),ta(i,n),Xo(i,n),$o(i,n),Ih(i,n),Ph(i,n),Dh(i,n),Lh(i,n),kh(i,n),Uh(i,n),Nh(i,n),Oh(i,n),Fh(i,n),Bh(i,n),Jr(i,n),Jo(i,n),jr(i,n),Kr(i,n);break;case"safari":if(!Yo||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Yo,Qr(i,n),ta(i,n),Wh(i,n),$h(i,n),Gh(i,n),zh(i,n),Hh(i,n),Xh(i,n),Vh(i,n),qh(i,n),Jr(i,n),Zo(i,n),jr(i,n),Kr(i,n),jo(i,n);break;default:e("Unsupported browser!");break}return s}var Mv=_p({window:typeof window=="undefined"?void 0:window}),jh=Mv;function ps(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}var Qo=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}};function Sv(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.byteLength;return e}var Kh=jh.default||jh,ea=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Kh.browserDetails.browser}getVersion(){return Kh.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),t=Kh.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Ev=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),vp=()=>Math.random().toString(36).slice(2),yp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Qh=class extends Qo{noop(){}blobToArrayBuffer(t,e){let n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=yp,this.browser=ea.getBrowser(),this.browserVersion=ea.getVersion(),this.pack=vh,this.unpack=yh,this.supports=(function(){let e={browser:ea.isBrowserSupported(),webRTC:ea.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(yp),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!ea.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Ev,this.randomToken=vp}},pn=new Qh,Tv="PeerJS: ";var tu=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let n=[Tv,...e];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},vt=new tu,uu={},wv=Object.prototype.hasOwnProperty,hn="~";function ra(){}Object.create&&(ra.prototype=Object.create(null),new ra().__proto__||(hn=!1));function Av(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function bp(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Av(e,n||i,s),a=hn?hn+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Ko(i,t){--i._eventsCount===0?i._events=new ra:delete i._events[t]}function nn(){this._events=new ra,this._eventsCount=0}nn.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)wv.call(e,n)&&t.push(hn?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};nn.prototype.listeners=function(t){var e=hn?hn+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};nn.prototype.listenerCount=function(t){var e=hn?hn+t:t,n=this._events[e];return n?n.fn?1:n.length:0};nn.prototype.emit=function(t,e,n,s,r,a){var o=hn?hn+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};nn.prototype.on=function(t,e,n){return bp(this,t,e,n,!1)};nn.prototype.once=function(t,e,n){return bp(this,t,e,n,!0)};nn.prototype.removeListener=function(t,e,n,s){var r=hn?hn+t:t;if(!this._events[r])return this;if(!e)return Ko(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&Ko(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:Ko(this,r)}return this};nn.prototype.removeAllListeners=function(t){var e;return t?(e=hn?hn+t:t,this._events[e]&&Ko(this,e)):(this._events=new ra,this._eventsCount=0),this};nn.prototype.off=nn.prototype.removeListener;nn.prototype.addListener=nn.prototype.on;nn.prefixed=hn;nn.EventEmitter=nn;uu=nn;var ms={};ps(ms,"ConnectionType",()=>Vi);ps(ms,"PeerErrorType",()=>De);ps(ms,"BaseConnectionErrorType",()=>eu);ps(ms,"DataConnectionErrorType",()=>du);ps(ms,"SerializationType",()=>rc);ps(ms,"SocketEventType",()=>Gi);ps(ms,"ServerMessageType",()=>en);var Vi=(function(i){return i.Data="data",i.Media="media",i})({}),De=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),eu=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),du=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),rc=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Gi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),en=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Mp="1.5.5",nu=class extends uu.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;let n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Mp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),vt.log("Server message received:",r)}catch{vt.log("Invalid server message",s.data);return}this.emit(Gi.Message,r)},this._socket.onclose=s=>{this._disconnected||(vt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Gi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),vt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){vt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:en.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Gi.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},tc=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===Vi.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){vt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;vt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(vt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:en.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":vt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(eu.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":vt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(eu.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":vt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},vt.log("Listening for data channel"),t.ondatachannel=a=>{vt.log("Received data channel");let o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},vt.log("Listening for remote stream"),t.ontrack=a=>{vt.log("Received remote stream");let o=a.streams[0],c=r.getConnection(e,n);if(c.type===Vi.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){vt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createOffer(this.connection.options.constraints);vt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),vt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Vi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:en.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(De.WebRTC,s),vt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(De.WebRTC,n),vt.log("Failed to createOffer, ",n)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createAnswer();vt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),vt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:en.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(De.WebRTC,s),vt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(De.WebRTC,n),vt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let n=this.connection.peerConnection,s=this.connection.provider;vt.log("Setting remote description",e);let r=this;try{await n.setRemoteDescription(e),vt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(De.WebRTC,a),vt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){vt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),vt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(De.WebRTC,e),vt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(vt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return vt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){vt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},ec=class extends uu.EventEmitter{emitError(t,e){vt.error("Error:",e),this.emit("error",new iu(`${t}`,e))}},iu=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},nc=class extends ec{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}},ou,ia=class ia extends nc{get type(){return Vi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ia.ID_PREFIX+pn.randomToken(),this._negotiator=new tc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{vt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{vt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){vt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,n=t.payload;switch(t.type){case en.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case en.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:vt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){vt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};ou=new WeakMap,ur(ia,ou,ia.ID_PREFIX="mc_");var ic=ia,su=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Mp),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){vt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==pn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===pn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw vt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},cu,lu,fs=class fs extends nc{get type(){return Vi.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||fs.ID_PREFIX+vp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new tc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{vt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{vt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{vt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(du.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case en.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case en.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:vt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};cu=new WeakMap,lu=new WeakMap,ur(fs,cu,fs.ID_PREFIX="dc_"),ur(fs,lu,fs.MAX_BUFFERED_AMOUNT=8388608);var sc=fs,aa=class extends sc{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>sc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return vt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},na=class extends aa{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Qo,this.serialization=rc.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=yh(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];let s=Sv(n.data);this._handleDataMessage({data:s})}}_send(t,e){let n=vh(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);vt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let n of e)this.send(n,!0)}},ru=class extends aa{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=rc.None}},au=class extends aa{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let n=this.encoder.encode(this.stringify(t));if(n.byteLength>=pn.chunkedMTU){this.emitError(du.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=rc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var hu,sa=class sa extends ec{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:ru,json:au,binary:na,"binary-utf8":na,default:na},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:pn.CLOUD_HOST,port:pn.CLOUD_PORT,path:"/",key:sa.DEFAULT_KEY,token:pn.randomToken(),config:pn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==pn.CLOUD_HOST?this._options.secure=pn.isSecure():this._options.host==pn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&vt.setLogFunction(this._options.logFunction),vt.logLevel=this._options.debug||0,this._api=new su(e),this._socket=this._createServerConnection(),!pn.supports.audioVideo&&!pn.supports.data){this._delayedAbort(De.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!pn.validateId(n)){this._delayedAbort(De.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(De.ServerError,s))}_createServerConnection(){let t=new nu(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Gi.Message,e=>{this._handleMessage(e)}),t.on(Gi.Error,e=>{this._abort(De.SocketError,e)}),t.on(Gi.Disconnected,()=>{this.disconnected||(this.emitError(De.Network,"Lost connection to server."),this.disconnect())}),t.on(Gi.Close,()=>{this.disconnected||this._abort(De.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,n=t.payload,s=t.src;switch(e){case en.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case en.Error:this._abort(De.ServerError,n.msg);break;case en.IdTaken:this._abort(De.UnavailableID,`ID "${this.id}" is taken`);break;case en.InvalidKey:this._abort(De.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case en.Leave:vt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case en.Expire:this.emitError(De.PeerUnavailable,`Could not connect to peer ${s}`);break;case en.Offer:{let r=n.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),vt.warn(`Offer received for existing Connection ID:${r}`)),n.type===Vi.Media){let c=new ic(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===Vi.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{vt.warn(`Received malformed connection type:${n.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!n){vt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):vt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){vt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){vt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){vt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new ic(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){vt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let n=this._connections.get(t);if(!n)return null;for(let s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){vt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(vt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let n of e)n.close()}disconnect(){if(this.disconnected)return;let t=this.id;vt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)vt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)vt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(De.ServerError,e))}};hu=new WeakMap,ur(sa,hu,sa.DEFAULT_KEY="peerjs");var oa=sa;var Sp="edoracer-race/",Ep="edoracer-kart-",fu=(()=>{try{if(window.RACER_RELAYS)return window.RACER_RELAYS;let i=localStorage.getItem("racer_relays");if(i)return JSON.parse(i)}catch{}return["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"]})(),Rv={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.cloudflare.com:3478"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Tp=()=>Object.assign({debug:0,config:Rv},window.RACER_PEER||{});function wp(i,t,e,n){let s=new TextEncoder,r=new TextDecoder,a=null,o=new Uint8Array(0),c=!1,l=!1,h=0,u=(...m)=>{let p=0;for(let M of m)p+=M.length;let v=new Uint8Array(p),y=0;for(let M of m)v.set(M,y),y+=M.length;return v},d=m=>{let p=s.encode(m),v=new Uint8Array(p.length+2);return v[0]=p.length>>8,v[1]=p.length&255,v.set(p,2),v},f=(m,p)=>{let v=[m],y=p.length;do{let M=y%128;y=Math.floor(y/128),y>0&&(M|=128),v.push(M)}while(y>0);return u(new Uint8Array(v),p)},g=()=>{l||(l=!0,clearInterval(h),n("close"))},x={pub(m,p){if(c&&!l)try{a.send(f(48,u(d(m),s.encode(p))))}catch{}},sub(m){if(c&&!l)try{a.send(f(130,u(new Uint8Array([0,1]),d(m),new Uint8Array([0]))))}catch{}},close(){if(!l){l=!0,clearInterval(h);try{c&&a.send(new Uint8Array([224,0])),a.close()}catch{}}}};try{a=new WebSocket(i,"mqtt")}catch{return setTimeout(g,0),x}return a.binaryType="arraybuffer",a.onopen=()=>{try{a.send(f(16,u(d("MQTT"),new Uint8Array([4,2|(e?4:0),0,30]),d(t),...e?[d(e[0]),d(e[1])]:[])))}catch{g()}},a.onmessage=m=>{for(o=u(o,new Uint8Array(m.data));!(o.length<2);){let p=1,v=0,y=1,M=!1;for(;y<o.length&&y<5;y++)if(v+=(o[y]&127)*p,p*=128,!(o[y]&128)){M=!0,y++;break}if(!M||o.length<y+v)break;let E=o[0],S=o.slice(y,y+v);if(o=o.slice(y+v),E>>4===2)if(S[1]===0)c=!0,h=setInterval(()=>{try{a.send(new Uint8Array([192,0]))}catch{}},12e3),n("open");else{try{a.close()}catch{}g()}else if(E>>4===3){let T=S[0]<<8|S[1];n("msg",r.decode(S.subarray(2,2+T)),r.decode(S.subarray(2+T+(E&6?2:0))))}}},a.onclose=g,a.onerror=g,x}var ca=class{constructor(){this.handlers={},this.links=new Map,this.isHost=!1,this.pid=null,this.code=null,this.link=null,this.n=0,this.cleanup=[],this.via=""}on(t,e){(this.handlers[t]=this.handlers[t]||[]).push(e)}off(t){delete this.handlers[t]}emit(t,...e){(this.handlers[t]||[]).forEach(n=>n(...e))}host(t=0){this.isHost=!0,this.pid="h";let e=this.code=String(1e5+Math.floor(Math.random()*9e5)),n=!1,s=!1,r=0,a=0,o=u=>{let d="p"+ ++this.n;u.pid=d,this.links.set(d,u),u.onmsg=f=>this.emit("msg",f,d),u.onclose=()=>{this.links.get(d)===u&&(this.links.delete(d),this.emit("leave",d))},this.emit("join",d)},c=()=>{n||s||(a===1||r===1)&&(n=!0,this.emit("open",e))},l=Sp+e,h=[];for(let u of fu){let d={},f=wp(u,"rch"+e+Math.random().toString(36).slice(2,8),[l+"/X",JSON.stringify({bye:1})],(g,x,m)=>{if(g==="open")f.sub(l+"/H"),a=1,c();else if(g==="msg"){let p;try{p=JSON.parse(m)}catch{return}if(!p||!p.from)return;let v=d[p.from];if(p.syn){f.pub(l+"/"+p.from,JSON.stringify({ack:1}));return}if(p.bye){v&&(delete d[p.from],v.onclose());return}v||(v=d[p.from]={relay:1,send:y=>f.pub(l+"/"+p.from,JSON.stringify({d:y})),close(){f.pub(l+"/"+p.from,JSON.stringify({bye:1})),delete d[p.from]}},o(v)),p.d&&v.onmsg(p.d)}else for(let p in d){let v=d[p];delete d[p],v.onclose()}});h.push(f)}this.cleanup.push(()=>{for(let u of h)u.pub(l+"/X",JSON.stringify({bye:1})),u.close()}),setTimeout(()=>{r||(r=2,c())},3500),setTimeout(()=>{!n&&!s&&(s=!0,this.emit("error","Weder die Umleitung noch der Vermittlungsdienst sind erreichbar. Pr\xFCfe deine Internetverbindung."))},12e3);try{let u=this.peer=new oa(Ep+e,Tp());u.on("open",()=>{r=1,c()}),u.on("error",d=>{if(r!==1){if(d&&d.type==="unavailable-id"&&!n&&t<4){s=!0,this.close(!0),this.host(t+1);return}r=2,c()}}),u.on("disconnected",()=>{try{u.reconnect()}catch{}}),u.on("connection",d=>{let f={send:x=>{try{d.send(JSON.stringify(x))}catch{}},close(){try{d.close()}catch{}}},g=!1;d.on("open",()=>{g=!0,o(f)}),d.on("data",x=>{if(g)try{f.onmsg(typeof x=="string"?JSON.parse(x):x)}catch{}}),d.on("close",()=>g&&f.onclose()),d.on("error",()=>g&&f.onclose())})}catch{r=2,c()}}join(t){this.isHost=!1,this.code=t;let e=!1,n=(f,g)=>{if(e){try{f.close()}catch{}return}e=!0,this.link=f,this.via=g,f.onmsg=x=>this.emit("msg",x,"h"),f.onclose=()=>this.emit("closed"),this.emit("connected")},s=f=>{e||(e=!0,this.emit("error",f))},r=Sp+t,a="c"+Math.random().toString(36).slice(2,9),o=[],c=!1,l=0,h=()=>{if(!e){this.emit("status","Umleitung antwortet nicht, versuche die direkte Verbindung \u2026"),setTimeout(()=>s("Kein Spiel mit diesem Code gefunden \u2013 weder \xFCber die Umleitung noch direkt. Code pr\xFCfen oder ein anderes Netz versuchen."),9e3);try{let f=this.peer=new oa(Tp());f.on("error",g=>s(g&&g.type==="peer-unavailable"?"Kein Spiel mit diesem Code gefunden.":"Keine Verbindung m\xF6glich. Pr\xFCfe deine Internetverbindung.")),f.on("open",()=>{let g=f.connect(Ep+t,{reliable:!0}),x=!1,m={send:p=>{try{g.send(JSON.stringify(p))}catch{}},close(){try{g.close()}catch{}}};g.on("open",()=>{x=!0,n(m,"direkt")}),g.on("data",p=>{if(x&&m.onmsg)try{m.onmsg(typeof p=="string"?JSON.parse(p):p)}catch{}}),g.on("close",()=>{x&&m.onclose&&m.onclose()}),g.on("error",()=>{x&&m.onclose&&m.onclose()})})}catch{s("Keine Verbindung m\xF6glich.")}}},u=0,d=()=>{if(!c){c=!0,clearTimeout(u);for(let f of o)try{f.close()}catch{}h()}};fu.forEach((f,g)=>{let x=!1,m={relay:1,send:v=>p.pub(r+"/H",JSON.stringify({from:a,d:v})),close(){p.pub(r+"/H",JSON.stringify({from:a,bye:1})),p.close()}},p=wp(f,"rcc"+a+g,[r+"/H",JSON.stringify({from:a,bye:1})],(v,y,M)=>{if(v==="open"){if(c)return;p.sub(r+"/"+a),p.sub(r+"/X");let E=()=>{!x&&!c&&p.pub(r+"/H",JSON.stringify({from:a,syn:1}))};setTimeout(E,150),setTimeout(E,1200),setTimeout(E,2600),setTimeout(E,4200)}else if(v==="msg"){let E;try{E=JSON.parse(M)}catch{return}if(!E)return;if(E.ack){if(!x&&!c){x=!0,c=!0,clearTimeout(u);for(let S of o)if(S!==p)try{S.close()}catch{}n(m,"Umleitung")}return}if(!x)return;if(E.bye){p.close(),m.onclose&&m.onclose();return}E.d&&m.onmsg&&m.onmsg(E.d)}else x?m.onclose&&m.onclose():!c&&++l>=fu.length&&d()});o.push(p)}),u=setTimeout(d,6e3),this.cleanup.push(()=>{for(let f of o)try{f.close()}catch{}})}send(t){if(this.isHost)for(let e of this.links.values())e.send(t);else this.link&&this.link.send(t)}sendTo(t,e){let n=this.links.get(t);n&&n.send(e)}relay(t,e){for(let[n,s]of this.links)n!==e&&s.send(t)}close(t){try{this.link&&this.link.close()}catch{}for(let e of this.links.values())try{e.close()}catch{}for(let e of this.cleanup)try{e()}catch{}this.cleanup=[];try{this.peer&&this.peer.destroy()}catch{}this.links.clear(),this.link=null,this.peer=null,t||(this.handlers={})}};var Be=(i,t=document)=>t.querySelector(i),ze=dh,pu="kessler",mu=class{constructor(){this.touchMode=Sf(),this.settings=Object.assign({quality:this.touchMode?"mittel":"hoch",style:"retro",items:"aus",music:.5,sfx:.8,camDist:6.2,autoGas:!0,name:"",char:"kessler",kart:null,bindings:null},tn("racer.settings",{})),this.settings.char=pu,this.settings.kart=ph(this.settings.kart),Ho(),Xl(this.settings.style!=="modern"),this.settings.kart=Ze(this.settings.kart),this.settings.bindings=lh(this.settings.bindings),oe.setBindings(this.settings.bindings),ne.setVolumes(this.settings.sfx,this.settings.music);let t=Be("#c");this.renderer=new Cr({canvas:t,antialias:this.settings.quality!=="niedrig",powerPreference:"high-performance"}),this.renderer.toneMapping=Zs,this.renderer.toneMappingExposure=1.05,this.applyQuality(),Of(this.renderer),this.race=null,this.menuEl=Be("#menu"),this.acc=0,this.last=performance.now(),this._buildShowroom(),this._bindGlobal(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.title(),requestAnimationFrame(e=>this.loop(e))}applyQuality(){let t=this.settings.quality,e=window.devicePixelRatio||1,n=this.settings.style!=="modern";if(n){let s=t==="hoch"?480:t==="mittel"?400:320;this.renderer.setPixelRatio(Math.min(e,s/Math.max(240,window.innerHeight))),this.renderer.toneMapping=kr,this.renderer.toneMappingExposure=1}else this.renderer.setPixelRatio(t==="niedrig"?Math.min(e,1):t==="mittel"?Math.min(e,1.5):Math.min(e,2)),this.renderer.toneMapping=Zs,this.renderer.toneMappingExposure=1.05;this.renderer.shadowMap.enabled=t==="hoch"&&!n,this.renderer.shadowMap.type=Pl}saveSettings(){Xn("racer.settings",this.settings)}resize(){this.settings.style!=="modern"&&this.applyQuality(),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.showCam.aspect=window.innerWidth/window.innerHeight,this.showCam.updateProjectionMatrix()}_buildShowroom(){let t=this.show=new li;t.background=new ot(1053207),t.fog=new is(1053207,18,55),this.showCam=new Le(40,1,.1,200),t.add(new as(12572415,2759232,1.2));let e=new mi(16777215,2.6);e.position.set(5,8,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),t.add(e);let n=new mi(16767392,1.4);n.position.set(-6,3,-6),t.add(n);let s=new mi(12572415,1.2);s.position.set(6,2,-5),t.add(s);let r=new at(new _e(3.4,3.6,.35,48),new wt({color:2764085,metalness:.5,roughness:.35}));r.position.y=-.18,r.receiveShadow=!0,t.add(r);let a=new at(new fi(3.45,.05,8,64),new Yt({color:15212586}));a.rotation.x=Math.PI/2,a.position.y=0,t.add(a);let o=new at(new wn(60,48),new wt({color:1382172,roughness:.55,metalness:.3}));o.rotation.x=-Math.PI/2,o.position.y=-.36,o.receiveShadow=!0,t.add(o);for(let u=0;u<6;u++){let d=new at(new fe(6,.12,.5),new Yt({color:16052712}));d.position.set(-12+u%3*12,9,-6+Math.floor(u/3)*10),t.add(d)}let c=(()=>{let u=document.createElement("canvas");u.width=256,u.height=32;let d=u.getContext("2d");for(let g=0;g<32;g++)for(let x=0;x<4;x++)d.fillStyle=(g+x)%2?"#1a1c22":"#d9d9d9",d.fillRect(g*8,x*8,8,8);let f=new Ui(u);return f.wrapS=ai,f.repeat.set(6,1),f.colorSpace=Ae,f})(),l=new at(new Ce(80,1.2),new Yt({map:c}));l.position.set(0,2.2,-16),t.add(l);let h=new at(new Ce(80,20),new wt({color:1777189,roughness:.9}));h.position.set(0,8,-16.05),t.add(h),this.turn=new de,t.add(this.turn),this.setShowKart(this.settings.char)}setShowKart(t,e=this.settings.kart){let n=t+JSON.stringify(e||{});if(this.showKartId===n)return;this.showKartId=n;let s=ee.find(a=>a.id===t)||ee[0];this.turn.traverse(a=>{a.geometry&&a.geometry.dispose()}),this.turn.clear();let r=er(s,1,e);this.settings.style!=="modern"&&us(r.root),r.root.scale.setScalar(1),r.root.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),this.turn.add(r.root)}renderShowroom(t){this._drag||(this.turn.rotation.y+=t*(this.showFocus?.18:.5));let e=performance.now()*2e-4,n=this.showFocus,s=n==="wheels"?[2.4,1.4,6.8,.5]:n==="wing"?[1.6,3,8.2,.9]:n?[1.6,2.3,8.6,.7]:[Math.sin(e)*1.2,2.4,7.8,.7];this._camT=this._camT||s.slice();for(let o=0;o<4;o++)this._camT[o]+=(s[o]-this._camT[o])*Math.min(1,t*4);this.showCam.position.set(this._camT[0],this._camT[1],this._camT[2]),this.showCam.lookAt(n?this.turn.position.x*.8:0,this._camT[3],0);let r=window.innerWidth>820,a=this.menuEl.querySelector(".garage");this.turn.position.x=r?a?2.9:2.6:0,this.turn.position.z=r?0:-1.5,this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.show,this.showCam)}loop(t){requestAnimationFrame(n=>this.loop(n));let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),this.race){let n=this.race,s=oe.read("any").pause;for(let a of n.locals)a.device!=="any"&&(s=s||oe.read(a.device).pause);if(this.locals0Pause(s)&&!n.ended&&this.menuEl.style.display==="none"&&!oe.capturing&&this.togglePause(),!n.paused||n.mode==="online"){this.acc+=e;let a=1/60,o=0;for(;this.acc>=a&&o<6;)n.update(a),this.acc-=a,o++;o>=6&&(this.acc=0)}this.race&&this.race.render(this.renderer,e),this.menuNav()}else this.renderShowroom(e),oe.pollCapture(),this.menuNav(),this.joinScreen&&this.joinScreen(e);oe.endFrame()}locals0Pause(t){let e=t&&!this._pPrev;return this._pPrev=t,e}menuNav(){if(this.joinScreen)return;let t=Be("#pause"),e=t.style.display==="flex"?t:this.menuEl.style.display!=="none"?this.menuEl:null;if(!e)return;let n=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],s=0,r=0;for(let E of n){let S=T=>E.buttons[T]&&E.buttons[T].pressed;Math.abs(E.axes[0]||0)>.6&&(s=Math.sign(E.axes[0])),Math.abs(E.axes[1]||0)>.6&&(r=Math.sign(E.axes[1])),S(12)&&(r=-1),S(13)&&(r=1),S(14)&&(s=-1),S(15)&&(s=1)}let a=this._navAx||[0,0];this._navAx=[s,r];let o=oe.pressed("ArrowUp")||r<0&&a[1]>=0,c=oe.pressed("ArrowDown")||r>0&&a[1]<=0,l=oe.pressed("ArrowLeft")||s<0&&a[0]>=0,h=oe.pressed("ArrowRight")||s>0&&a[0]<=0,u=this.padButtonEdge(0),d=this.padButtonEdge(1),f=oe.pressed("Escape")&&!this.race;if(oe.capturing||performance.now()<(this.navBlock||0)||!(o||c||l||h||u||d||f)||document.activeElement&&document.activeElement.tagName==="INPUT"&&!(u||d))return;let g=Array.from(e.querySelectorAll("button:not([disabled])")).filter(E=>E.offsetParent!==null);if(!g.length)return;let x=g.indexOf(document.activeElement);if(d||f){let E=e.querySelector("[data-back]");E&&E.click();return}if(u){x>=0?g[x].click():g[0].focus();return}if(x<0){(e.querySelector("button.primary:not([disabled])")||g[0]).focus();return}let m=g[x].getBoundingClientRect(),p=m.left+m.width/2,v=m.top+m.height/2,y=-1,M=1e9;g.forEach((E,S)=>{if(S===x)return;let T=E.getBoundingClientRect(),A=T.left+T.width/2,_=T.top+T.height/2,b=A-p,P=_-v,D=!1;if(o&&(D=P<-8),c&&(D=P>8),l&&(D=b<-8),h&&(D=b>8),!D)return;let H=o||c?Math.abs(P)+Math.abs(b)*2:Math.abs(b)+Math.abs(P)*2;H<M&&(M=H,y=S)}),y>=0&&(g[y].focus(),g[y].scrollIntoView({block:"nearest"}),ne.play("click",.6))}padButtonEdge(t){let n=(navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[]).some(r=>r.buttons[t]&&r.buttons[t].pressed);this._pb=this._pb||{};let s=n&&!this._pb[t];return this._pb[t]=n,s}_bindGlobal(){let t=Be("#menu");t.addEventListener("pointerdown",s=>{s.target===t&&!this.race&&(this._drag={x:s.clientX},t.setPointerCapture&&t.setPointerCapture(s.pointerId))}),t.addEventListener("pointermove",s=>{this._drag&&(this.turn.rotation.y+=(s.clientX-this._drag.x)*.012,this._drag.x=s.clientX)});let e=()=>{this._drag=null};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),Be("#fsBtn").addEventListener("click",()=>this.toggleFullscreen());let n=()=>{ne.init(),!this.race&&!this._menuMusic&&(this._menuMusic=!0,ne.startMusic("menu",112))};window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),document.querySelectorAll("#touch [data-t]").forEach(s=>{let r=s.dataset.t,a=c=>{c.preventDefault(),ln[r]=!0,s.classList.add("on"),r==="pause"&&this.togglePause()},o=c=>{c.preventDefault(),ln[r]=!1,s.classList.remove("on")};s.addEventListener("pointerdown",c=>{s.setPointerCapture&&s.setPointerCapture(c.pointerId),a(c)}),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.race&&!this.race.paused&&this.race.mode!=="online"&&this.togglePause()})}toggleFullscreen(){let t=document;if(!t.fullscreenElement&&!t.webkitFullscreenElement){let e=t.documentElement,n=e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen&&e.webkitRequestFullscreen();n&&n.then&&n.then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}else(t.exitFullscreen||t.webkitExitFullscreen).call(t)}screen(t,e=""){this.joinScreen=null,this.menuEl.className="menu "+e,this.menuEl.innerHTML=t,this.menuEl.style.display="flex";let n=this.menuEl.querySelector("[autofocus]")||this.menuEl.querySelector("button.primary");n&&!this.touchMode&&setTimeout(()=>n.focus(),30),this.menuEl.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>ne.play("select",.8)))}unlockNote(){let t=Ho();return t.length?`<div class="unlock">${Rt("cup")}<div><small>Freigeschaltet</small><b>${t.join(" \xB7 ")}</b></div></div>`:""}on(t,e){this.menuEl.querySelectorAll(t).forEach(n=>n.addEventListener("click",s=>e(n,s)))}hideMenu(){this.menuEl.style.display="none",this.menuEl.innerHTML=""}title(){this.endRace(),this.mode=null,this.split=!1,this.gp=null,this.players=null,this.screen(`
      <div class="panel title">
        <div class="logo"><span>RACER</span><small>Arcade Grand Prix</small></div>
        <nav class="mainnav">
          <button class="nav" data-a="gp" autofocus><i>01</i><b>Grand Prix</b><small>2 Cups \xB7 8 Strecken</small></button>
          <button class="nav" data-a="vs"><i>02</i><b>Einzelrennen</b><small>Freie Streckenwahl</small></button>
          <button class="nav" data-a="tt"><i>03</i><b>Zeitfahren</b><small>Medaillen und Geist</small></button>
          <button class="nav" data-a="split"><i>04</i><b>Splitscreen</b><small>2\u20134 Spieler</small></button>
          <button class="nav" data-a="online"><i>05</i><b>Online</b><small>Spiel mit Code</small></button>
        </nav>
        <div class="subnav"><button class="btn ghost sm" data-a="garage">${Rt("wrench")}Garage</button><button class="btn ghost sm" data-a="settings">${Rt("gear")}Einstellungen</button></div>
        <div class="hint">${this.touchMode?"Tipp: Querformat + Vollbild f\xFCr das beste Erlebnis":this.keyHint("kb")}</div>
      </div>
      <div class="chip">${(()=>{let t=ee.find(n=>n.id===this.settings.char)||ee[0],e=_n.chassis.find(n=>n.id===Ze(this.settings.kart).chassis);return`<i style="background:${t.color}"></i><div><small>Fahrer \xB7 Fahrzeug</small><b>${ze(this.settings.name||"Du")} \xB7 ${e?e.name:""}</b></div>`})()}</div>
      <div class="ver">Version 1.9</div>`,"left"),this.on("[data-a]",t=>{let e=t.dataset.a;e==="gp"||e==="vs"||e==="tt"?(this.mode=e,this.players=[{char:pu,device:"any",name:this.settings.name||"Du",cfg:this.settings.kart}],e==="tt"?this.pickTrack(150):this.pickCC()):e==="garage"?this.garage(this.settings.char,this.settings.kart,n=>{this.settings.kart=n,this.saveSettings(),this.title()},()=>this.title()):e==="split"?this.splitJoin():e==="online"?this.onlineMenu():e==="settings"&&this.settingsScreen()})}pickChar(t,e="Team w\xE4hlen",n=()=>this.title()){let s=this.settings.char,r=a=>'<i class="bar"><b style="width:'+a*20+'%"></b></i>';this.screen(`
      <div class="panel wide">
        <h2>${e}</h2>
        <div class="chars">${ee.map(a=>`
          <button class="card char ${a.id===s?"sel":""}" data-c="${a.id}" style="--c:${a.color}">
            <div class="swatch"><span>${a.name[0]}</span></div>
            <div class="cn">${a.name}</div><div class="cd">${a.desc}</div>
            <div class="stats"><label>Tempo</label>${r(a.stats.speed)}<label>Beschl.</label>${r(a.stats.accel)}<label>Handling</label>${r(a.stats.handling)}<label>Gewicht</label>${r(a.stats.weight)}</div>
          </button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button><button class="btn" data-garage>${Rt("wrench")}Garage</button><button class="btn primary" data-ok>Weiter${Rt("arrowR")}</button></div>
      </div>`,"left"),this.setShowKart(s),this.on("[data-garage]",()=>{this.settings.char=s,this.saveSettings(),this.garage(s,this.settings.kart,a=>{this.settings.kart=a,this.saveSettings(),this.pickChar(t,e,n)},()=>this.pickChar(t,e,n))}),this.on(".char",a=>{s=a.dataset.c,this.setShowKart(s),this.menuEl.querySelectorAll(".char").forEach(o=>o.classList.toggle("sel",o===a))}),this.menuEl.querySelectorAll(".char").forEach(a=>a.addEventListener("focus",()=>this.setShowKart(a.dataset.c))),this.on("[data-back]",n),this.on("[data-ok]",()=>{this.settings.char=s,this.saveSettings(),t(s)}),this.menuEl.querySelectorAll(".char").forEach(a=>a.addEventListener("dblclick",()=>{this.settings.char=a.dataset.c,this.saveSettings(),t(a.dataset.c)}))}pickCC(t){this.screen(`
      <div class="panel">
        <h2>Hubraum</h2>
        <div class="col">
          ${[50,100,150].map(e=>`<button class="btn ${e===100?"primary":""}" data-cc="${e}">${Oi[e].label}<small>${e===50?"Gem\xFCtlich":e===100?"Ausgewogen":"Volle Kanne"}</small></button>`).join("")}
        </div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.split?this.splitMode():this.title()),this.on("[data-cc]",e=>{this.cc=+e.dataset.cc,t?t(this.cc):this.mode==="gp"?this.pickCup():this.pickTrack(this.cc)})}pickCup(){let t=tn("racer.cups",{});this.screen(`
      <div class="panel">
        <h2>Cup w\xE4hlen</h2>
        <div class="col">${cs.map(e=>Hi("cup",e.id)?`<button class="btn primary" data-cup="${e.id}">${Rt("cup")}${e.name}<small>${e.tracks.map(n=>Dn.find(s=>s.id===n).name).join(" \xB7 ")}${t[e.id+this.cc]?" \xB7 Bestes: "+t[e.id+this.cc]+".":""}</small></button>`:`<button class="btn locked" disabled>${Rt("cup")}${e.name}<small>Gesperrt \xB7 ${zo("cup",e.id)}</small></button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.pickCC()),this.on("[data-cup]",e=>{let n=cs.find(s=>s.id===e.dataset.cup);this.gp={cup:n,idx:0,points:{},cc:this.cc,history:[]},this.startRace({mode:"gp",trackId:n.tracks[0],cc:this.cc})})}pickTrack(t,e){this.screen(`
      <div class="panel wide">
        <h2>Strecke w\xE4hlen ${this.mode==="tt"?"\xB7 Zeitfahren 150 ccm":""}</h2>
        ${cs.map(n=>`<h3 class="cuphead">${n.name}</h3><div class="tracks">${n.tracks.map(s=>Dn.find(r=>r.id===s)).map(s=>{let r=js[s.theme],a=tn("racer.ghost2."+s.id+"."+t,null),o=this.mode==="tt"&&tn("racer.medals",{})[s.id]||0;return!this.split&&!ap(s.id)?`<button class="card track locked" disabled style="--a:${r.sky[0]};--b:${r.sky[2]}"><div class="tpic" style="background-image:url(${(window.RACER_PREVIEWS||{})[s.id]||"previews/"+s.id+".jpg"})"></div><div class="cn">${s.name}</div><div class="lk">${zo("cup",n.id)}</div></button>`:`<button class="card track" data-t="${s.id}" style="--a:${r.sky[0]};--b:${r.sky[2]}">
            <div class="tpic" style="background-image:url(${(window.RACER_PREVIEWS||{})[s.id]||"previews/"+s.id+".jpg"})"><canvas width="200" height="120" data-map="${s.id}"></canvas></div>
            <div class="cn">${s.name}</div>
            <div class="cd">${this.mode==="tt"?a?"Rekord "+yn(a.time):"Noch kein Rekord":s.closed===!1?"Von Start bis Ziel":s.laps+" Runden"}</div>
            <span class="tag">${s.closed===!1?"Etappe":"Rundkurs"}</span>
            ${o?`<span class="medal" style="--c:${["","#cd7f32","#c8ccd4","#ffd23a"][o]}"></span>`:""}
          </button>`}).join("")}</div>`).join("")}
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll("[data-map]").forEach(n=>Cv(n,Dn.find(s=>s.id===n.dataset.map))),this.on("[data-back]",()=>this.mode==="tt"?this.title():this.pickCC()),this.on("[data-t]",n=>e?e(n.dataset.t):this.startRace({mode:this.mode,trackId:n.dataset.t,cc:t}))}settingsScreen(){let t=this.settings,e=(n,s,r)=>`<div class="seg" data-key="${n}">${s.map((a,o)=>`<button class="btn sm ${t[n]===a?"on":""}" data-v="${a}">${r[o]}</button>`).join("")}</div>`;this.screen(`
      <div class="panel">
        <h2>Einstellungen</h2>
        <div class="form">
          <label>Items (Chaos-Modus)</label>${e("items",["aus","an"],["Aus","An"])}
          <label>Grafikstil</label>${e("style",["retro","modern"],["N64-Retro","Modern"])}
          <label>Grafik</label>${e("quality",["niedrig","mittel","hoch"],["Niedrig","Mittel","Hoch"])}
          <label>Kamera</label>${e("camDist",[5.2,6.2,7.6],["Nah","Normal","Weit"])}
          <label>Auto-Gas (Touch)</label>${e("autoGas",[!0,!1],["An","Aus"])}
          <label>Musik</label><input type="range" min="0" max="1" step="0.05" value="${t.music}" data-vol="music">
          <label>Effekte</label><input type="range" min="0" max="1" step="0.05" value="${t.sfx}" data-vol="sfx">
          <label>Name</label><input type="text" maxlength="14" value="${ze(t.name)}" placeholder="Dein Name" data-name>
        </div>
        <div class="keys">
          <b>Tastatur</b> ${this.keyHint("kb")}<br>
          <b>Controller</b> ${this.keyHint("pad")}<br>
          <b>Drift-Turbo</b> Drift halten + lenken \u2192 Funken blau \u2192 orange \u2192 lila, loslassen = Boost
        </div>
        <div class="row"><button class="btn ghost sm" data-unlock>${mh()?"Freischaltungen wieder sperren":"Alles freischalten"}</button><button class="btn" data-binds>${Rt("pad")}Tastenbelegung \xE4ndern</button><button class="btn primary" data-back>${Rt("check")}Fertig</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll(".seg").forEach(n=>n.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>{let r=n.dataset.key,a=s.dataset.v;a=a==="true"?!0:a==="false"?!1:isNaN(+a)?a:+a,t[r]=a,n.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===s)),(r==="quality"||r==="style")&&(r==="style"&&(Xl(a!=="modern"),Kf(),this._thumbs=null,this.showKartId=null,this.setShowKart(this.settings.char)),this.applyQuality(),this.resize()),this.saveSettings()}))),this.menuEl.querySelectorAll("[data-vol]").forEach(n=>n.addEventListener("input",()=>{t[n.dataset.vol]=+n.value,ne.setVolumes(t.sfx,t.music),this.saveSettings()})),Be("[data-name]",this.menuEl).addEventListener("input",n=>{t.name=n.target.value.trim(),this.saveSettings()}),this.on("[data-back]",()=>this.title()),this.on("[data-binds]",()=>this.bindScreen("kb",()=>this.settingsScreen())),this.on("[data-unlock]",()=>{op(!mh()),Ho(),this.settings.kart=ph(this.settings.kart),this.saveSettings(),this.settingsScreen()})}keyHint(t){let e=this.settings.bindings[t],n=s=>ze(e[s].map(qr).slice(0,2).join("/")||"\u2013");return`Gas ${n("gas")} \xB7 Bremse ${n("brake")} \xB7 Lenken ${n("left")} ${n("right")} \xB7 Drift ${n("drift")} \xB7 Nitro ${n("item")} \xB7 Pause ${n("pause")}`}bindScreen(t,e){let n=this.settings.bindings,s=t==="pad",r=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],a=s?r.length?"Erkannt: "+r.map(o=>ze(o.id.replace(/\(.*?\)/g,"").trim().slice(0,40))).join(", ")+" \xB7 gilt f\xFCr alle Controller":"Kein Controller erkannt \u2013 dr\xFCck eine Taste am Controller.":t==="kb"?"Gilt f\xFCr Einzelspieler, Online und das Men\xFC. Maustasten und Mausrad gehen auch.":"Gilt f\xFCr den Splitscreen. Beitreten mit Drift- oder Nitro-Taste.";this.screen(`
      <div class="panel wide binds">
        <h2>Tastenbelegung</h2>
        <div class="seg tabs">${ch.map(([o,c])=>`<button class="btn sm ${o===t?"on":""}" data-prof="${o}">${c}</button>`).join("")}</div>
        <p class="hint">${a}</p>
        <div class="bgrid">${oh.map(([o,c])=>{let l=n[t][o];return`<div class="brow ${l.length?"":"missing"}"><span>${c}${l.length?"":" <small>\u2013 nicht belegt!</small>"}</span>${Array.from({length:ko},(h,u)=>`<button class="btn sm bind ${l[u]?"":"empty"}" data-bind="${o}:${u}">${l[u]?ze(qr(l[u])):"+"}</button>`).join("")}</div>`}).join("")}</div>
        <p class="hint" data-msg>Feld anklicken, dann ${s?"Controller-Taste oder Stick":"Taste, Maustaste oder Mausrad"} dr\xFCcken \xB7 Esc = abbrechen \xB7 Entf = Feld leeren</p>
        <div class="row"><button class="btn ghost" data-reset>${Rt("reset")}Standard (${ze(ch.find(o=>o[0]===t)[1])})</button><button class="btn primary" data-back>${Rt("check")}Fertig</button></div>
      </div>`,"left"),this.on("[data-prof]",o=>this.bindScreen(o.dataset.prof,e)),this.on("[data-back]",()=>{oe.cancelCapture(),e()}),this.on("[data-reset]",()=>{n[t]=Do(Lo[t]),oe.setBindings(n),this.saveSettings(),this.bindScreen(t,e)}),this.on("[data-bind]",o=>{if(oe.capturing)return;let[c,l]=o.dataset.bind.split(":"),h=+l;o.textContent=s?"Controller\u2026":"Dr\xFCcken\u2026",o.classList.add("wait"),oe.capture(s?"pad":"kb",u=>{this.navBlock=performance.now()+400;let d="";if(u!==null){let g=n[t][c];if(u==="")h<g.length&&g.splice(h,1);else{for(let[m,p]of oh){if(m===c)continue;let v=n[t][m].indexOf(u);v>=0&&(n[t][m].splice(v,1),d=`${qr(u)} war bei \xAB${p}\xBB \u2013 dort entfernt.`)}let x=g.indexOf(u);x>=0&&g.splice(x,1),h<g.length?g[h]=u:g.push(u),g.length=Math.min(g.length,ko)}oe.setBindings(n),this.saveSettings()}if(this.bindScreen(t,e),d){let g=Be("[data-msg]",this.menuEl);g&&(g.textContent=d,g.classList.add("warn"))}let f=this.menuEl.querySelector(`[data-bind="${c}:${h}"]`);f&&!this.touchMode&&f.focus()})})}thumb(t,e,n){let s=t+JSON.stringify(e)+n;if(this._thumbs=this._thumbs||new Map,this._thumbs.has(s))return this._thumbs.get(s);if(!this._thumbScene){let m=this._thumbScene=new li;m.background=new ot(1382173),m.add(new as(14542591,3158844,1.4));let p=new mi(16777215,2.4);p.position.set(4,6,5),m.add(p);let v=new at(new wn(4,32),new wt({color:2369327,roughness:.6}));v.rotation.x=-Math.PI/2,m.add(v),this._thumbCam=new Le(32,16/10,.1,50)}let r=ee.find(m=>m.id===t)||ee[0],a=er(r,1,e);this.settings.style!=="modern"&&us(a.root),this._thumbScene.add(a.root);let o=this._thumbCam;n==="wheels"?(o.position.set(2.6,.9,2.1),o.lookAt(0,.4,.3)):n==="wing"?(o.position.set(-2.8,2.2,-4),o.lookAt(0,.9,-.6)):(o.position.set(2.9,1.9,3.5),o.lookAt(0,.55,0));let c=this.renderer,l=this._thumbW||256,h=this._thumbH||160,u=c.getPixelRatio();u<1&&c.setPixelRatio(1),c.setScissorTest(!1),c.setViewport(0,0,l,h),c.render(this._thumbScene,o);let d=document.createElement("canvas");d.width=l,d.height=h;let f=c.getPixelRatio(),g=c.domElement;d.getContext("2d").drawImage(g,0,g.height-h*f,l*f,h*f,0,0,l,h);let x=d.toDataURL("image/jpeg",.85);return u<1&&c.setPixelRatio(u),this._thumbScene.remove(a.root),a.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),this._thumbs.set(s,x),x}garage(t,e,n,s){let r=Ze(e),a=this._garageTab||"chassis",o=ee.find(d=>d.id===t)||ee[0],c=Ze(e),l={speed:"Tempo",accel:"Beschl.",handling:"Handling",weight:"Gewicht",offroad:"Gel\xE4nde"},h=d=>Object.keys(d).map(f=>`<em class="${d[f]>0?"up":"down"}">${l[f]} ${d[f]>0?"+":"\u2212"}${Math.abs(d[f])}</em>`).join("")||"<em>neutral</em>",u=()=>{this._garageTab=a,this.showFocus=a;let d=Dr(o,r),f=Dr(o,c),g=[["chassis","Fahrzeug"],["wheels","R\xE4der"],["paint","Farben"]],x;if(a==="paint"){let m=(p,v,y)=>`<div class="paintrow"><label>${v}</label><div class="paints">${Ks.map(M=>`<button class="paint ${M.id==="auto"?"auto":""} ${r[p]===M.id?"sel":""}" data-pk="${p}" data-pv="${M.id}" style="--c:${M.id==="auto"?y:M.id};--c2:${y}" title="${M.id==="auto"?"Standard":M.name}"></button>`).join("")}</div></div>`;x=m("paint","Lack",o.color)+m("rim","Felgen","#ff8a1a")}else x=`<div class="parts">${_n[a].map(m=>Hi(a,m.id)?`<button class="card part ${r[a]===m.id?"sel":""}" data-part="${m.id}"><img alt="" src="${this.thumb(o.id,{...r,[a]:m.id},a)}"><div class="cn">${m.name}</div><div class="dl">${h(m.d)}</div></button>`:`<button class="card part locked" disabled><img alt="" src="${this.thumb(o.id,{...r,[a]:m.id},a)}"><div class="cn">${m.name}</div><div class="lk">${zo(a,m.id)}</div></button>`).join("")}</div>`;this.screen(`
        <div class="panel wide garage">
          <h2>Garage <span class="sub">${o.id===pu?ze(this.settings.name||"Du"):o.name}</span></h2>
          <div class="seg tabs">${g.map(([m,p])=>`<button class="btn sm ${m===a?"on":""}" data-tab="${m}">${p}</button>`).join("")}</div>
          ${x}
          <div class="gstats">${Mf.map(([m,p])=>{let v=d[m]-f[m];return`<label>${p}</label><i class="bar6"><b style="width:${d[m]/6*100}%"></b>${v?`<u class="${v>0?"up":"down"}">${v>0?"+":"\u2212"}${Math.abs(v)}</u>`:""}</i>`}).join("")}</div>
          <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button><button class="btn" data-rnd>${Rt("dice")}Zufall</button><button class="btn" data-std>${Rt("reset")}Standard</button><button class="btn primary" data-ok>${Rt("check")}\xDCbernehmen</button></div>
        </div>
        <div class="garage-hint">Kart mit der Maus oder dem Finger drehen</div>`,"left"),this.setShowKart(o.id,r),this.on("[data-tab]",m=>{a=m.dataset.tab,u()}),this.on("[data-part]",m=>{r={...r,[a]:m.dataset.part},u();let p=this.menuEl.querySelector(`[data-part="${m.dataset.part}"]`);p&&!this.touchMode&&p.focus()}),this.on("[data-pk]",m=>{r={...r,[m.dataset.pk]:m.dataset.pv},u();let p=this.menuEl.querySelector(`[data-pk="${m.dataset.pk}"][data-pv="${m.dataset.pv}"]`);p&&!this.touchMode&&p.focus()}),this.on("[data-rnd]",()=>{let m=p=>p[Math.floor(Math.random()*p.length)].id;r=Ze({chassis:m(_n.chassis.filter(p=>Hi("chassis",p.id))),wheels:m(_n.wheels.filter(p=>Hi("wheels",p.id))),wing:m(_n.wing),paint:m(Ks),accent:m(Ks),rim:m(Ks)}),u()}),this.on("[data-std]",()=>{r=Ze({}),u()}),this.on("[data-back]",()=>{this.showFocus=null,this.setShowKart(o.id,this.settings.kart),s()}),this.on("[data-ok]",()=>{this.showFocus=null,n(Ze(r))})};u()}splitJoin(t=!1){this.split=!0,this._jk||(this._jk=!0,window.addEventListener("keydown",c=>{this.joinScreen&&(c.code==="Space"||c.code==="Enter")&&c.preventDefault()},!0)),document.activeElement&&document.activeElement.blur(),(!t||!this.splitSlots)&&(this.splitSlots=[]);let e=this.splitSlots,n={kb1:"Tastatur links",kb2:"Tastatur rechts"},s=c=>n[c]||"Controller "+(+c.slice(2)+1);this.screen(`
      <div class="panel wide">
        <h2>Splitscreen \xB7 Spieler beitreten</h2>
        <p class="hint">Controller: <b>A</b> dr\xFCcken \xB7 Tastatur links: <b>${ze(oe.joinHint("kb1"))}</b> \xB7 Tastatur rechts: <b>${ze(oe.joinHint("kb2"))}</b><br>Fahrer mit Lenken links/rechts wechseln, mit Drift/Gas best\xE4tigen. \u{1F527} = Garage f\xFCr diesen Spieler.</p>
        <div class="slots">${[0,1,2,3].map(c=>`<div class="slot" data-s="${c}"><div class="sn">Spieler ${c+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div></div>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button><button class="btn primary" data-ok disabled>Weiter${Rt("arrowR")}</button></div>
      </div>`,"left");let r=()=>{[0,1,2,3].forEach(l=>{let h=this.menuEl.querySelector(`[data-s="${l}"]`),u=e[l];if(!u){h.className="slot",h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div>`;return}let d=ee[u.ci];h.className="slot joined"+(u.ready?" ready":""),h.style.setProperty("--c",d.color),h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sw"><button class="arr" data-l="${l}">${Rt("arrowL")}</button><span>${d.name}</span><button class="arr" data-r="${l}">${Rt("arrowR")}</button></div><div class="sd">${s(u.device)}</div><div class="sr">${u.ready?"\u2713 BEREIT":"Best\xE4tigen = bereit"}</div><div class="srow"><button class="btn sm" data-g="${l}" title="Garage">${Rt("wrench")}</button><button class="btn sm" data-x="${l}">${u.ready?"Nicht bereit":"Bereit"}</button></div>`});let c=e.length>=1&&e.every(l=>l.ready)&&e.length>=2;Be("[data-ok]",this.menuEl).disabled=!c,this.menuEl.querySelectorAll("[data-l]").forEach(l=>l.onclick=()=>o(+l.dataset.l,-1)),this.menuEl.querySelectorAll("[data-r]").forEach(l=>l.onclick=()=>o(+l.dataset.r,1)),this.menuEl.querySelectorAll("[data-x]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.x];h.ready=!h.ready,r()}),this.menuEl.querySelectorAll("[data-g]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.g];this.garage(ee[h.ci].id,h.cfg,u=>{h.cfg=u,h.ready=!1,this.splitJoin(!0)},()=>this.splitJoin(!0))})},a=(c,l)=>e.some((h,u)=>u!==l&&h.ci===c),o=(c,l)=>{let h=e[c];if(!h||h.ready)return;let u=h.ci;do u=(u+l+ee.length)%ee.length;while(a(u,c));h.ci=u,this.setShowKart(ee[u].id,h.cfg),r(),ne.play("click")};r(),this.on("[data-back]",()=>{this.split=!1,this.title()}),this.on("[data-ok]",()=>{this.players=e.map((c,l)=>({char:ee[c.ci].id,device:c.device,name:"P"+(l+1),cfg:c.cfg})),this.splitMode()}),this.joinScreen=()=>{for(let c of oe.pollJoin()){if(e.find(h=>h.device===c)||e.length>=4)continue;let l=0;for(;a(l,-1);)l++;e.push({device:c,ci:l,ready:!1,wait:.25,cfg:e.length===0?Ze(this.settings.kart):Ze({})}),ne.play("select"),r()}e.forEach((c,l)=>{if(c.wait>0){c.wait-=1/60,oe.pollEdge(c.device);return}let h=oe.pollEdge(c.device);h.left&&o(l,-1),h.right&&o(l,1),h.ok&&!c.ready?(c.ready=!0,ne.play("select"),r()):h.back&&c.ready&&(c.ready=!1,r())}),e.length>=2&&e.every(c=>c.ready)&&oe.pressed("Space")===!1&&this.padButtonEdge(9)&&Be("[data-ok]",this.menuEl).click()}}splitMode(){this.screen(`
      <div class="panel">
        <h2>Splitscreen \xB7 ${this.players.length} Spieler</h2>
        <div class="col">
          <button class="btn primary" data-m="gp">${Rt("cup")}Grand Prix</button>
          <button class="btn" data-m="vs">${Rt("flag")}Einzelrennen</button>
        </div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.splitJoin(!0)),this.on("[data-m]",t=>{this.mode=t.dataset.m,this.pickCC()})}startRace(t){var r;this.hideMenu(),this.endRace(),ne.init(),ne.stopMusic(),this._menuMusic=!1,oe.autoGas=this.touchMode&&this.settings.autoGas&&!this.split;let e=this.players||[{char:this.settings.char,device:"any",name:"Du",cfg:this.settings.kart}],n=null;if(t.mode==="gp"&&this.gp&&this.gp.idx>0){let a=this.gp.points;n=ee.map(o=>o.id).sort((o,c)=>(a[o]||0)-(a[c]||0))}let s=this.split&&e.length>1;this.race=new Bo(this,{mode:t.mode,trackId:t.trackId,cc:t.cc,items:(r=t.items)!=null?r:this.settings.items==="an",players:s?e:[e[0]],aiCount:t.mode==="tt"?0:8-(s?e.length:1),gridOrder:n,onEnd:a=>this.raceEnded(a),net:t.net,onlineKarts:t.onlineKarts,myPid:t.myPid}),this.lastRace=t,Be("#touch").style.display=this.touchMode&&!s?"block":"none",Be("#touch").classList.toggle("autogas",oe.autoGas),Be("#fsBtn").classList.add("inrace"),document.body.classList.add("racing")}endRace(){this.race&&(this.race.dispose(),this.race=null),Be("#touch").style.display="none",Be("#pause").style.display="none",Be("#fsBtn").classList.remove("inrace"),document.body.classList.remove("racing"),Object.keys(ln).forEach(t=>ln[t]=typeof ln[t]=="number"?0:!1)}togglePause(){let t=this.race;if(!t||t.ended)return;t.paused=!t.paused;let e=Be("#pause");if(!t.paused){e.style.display="none";return}e.style.display="flex";let n=t.mode==="online";e.innerHTML=`<div class="panel">
      <h2>Pause</h2>
      <div class="col">
        <button class="btn primary" data-p="go">${Rt("play")}Weiter</button>
        ${n?"":`<button class="btn" data-p="restart">${Rt("reset")}Neustart</button>`}
        <button class="btn" data-p="fs">${Rt("full")}Vollbild</button>
        <button class="btn ghost" data-p="menu">${n?Rt("close")+"Rennen verlassen":Rt("home")+"Hauptmen\xFC"}</button>
      </div>
      ${n?'<p class="hint">Online l\xE4uft das Rennen weiter.</p>':""}</div>`,setTimeout(()=>{let s=e.querySelector(".primary");s&&!this.touchMode&&s.focus()},30),e.querySelectorAll("[data-p]").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.p;if(ne.play("select"),r==="go")this.togglePause();else if(r==="fs")this.toggleFullscreen();else if(r==="restart"){let a=this.lastRace;this.startRace(a)}else r==="menu"&&(n?this.leaveOnline():(this.gp=null,this.split=!1,this.players=null,this.title()))}))}raceEnded(t){let e=this.race;Be("#touch").style.display="none",e.hudRoot.style.display="none",document.body.classList.remove("racing"),ne.stopEngines();let n=e.mode;if(n==="tt")return this.ttResults(t,e);if(n==="online")return this.onlineResults(t,e);n==="gp"&&t.forEach((o,c)=>{this.gp.points[o.char]=(this.gp.points[o.char]||0)+Vl[c],o.pts=Vl[c]});let s=t.map(o=>`<tr class="${o.local?"me":""}"><td class="rk r${Math.min(o.rank,4)}">${o.rank}.</td><td><i class="dot" style="background:${o.color}"></i>${ze(o.name)}${o.local&&this.split?" <small>("+ze(this.players[o.playerIndex].name)+")</small>":""}</td><td>${o.est?"~":""}${yn(o.time)}</td>${n==="gp"?`<td class="pts">+${o.pts}</td>`:""}</tr>`),r=n==="gp",a=r&&this.gp.idx>=this.gp.cup.tracks.length-1;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        ${this.unlockNote()}
        <div class="pods">${[1,0,2].filter(o=>t[o]).map(o=>{let c=t[o];return`<div class="pod p${o+1} ${c.local?"me":""}"><img alt="" src="${this.thumb(c.char,c.cfg,"podium")}"><b>${o+1}.</b><span>${ze(c.name)}</span><small>${c.est?"~":""}${yn(c.time)}</small></div>`}).join("")}</div>
        <table class="res">${s.slice(3).join("")}</table>
        <div class="row">
          ${r?`<button class="btn primary" data-a="next">${a?Rt("cup")+"Siegerehrung":"Gesamtwertung"+Rt("arrowR")}</button>`:`<button class="btn primary" data-a="again">${Rt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button>`}
          <button class="btn ghost" data-a="menu">${Rt("home")}Men\xFC</button>
        </div>
      </div>`,"center"),this.on("[data-a]",o=>{let c=o.dataset.a;c==="again"?this.startRace(this.lastRace):c==="track"?(this.endRace(),this.pickTrack(this.cc)):c==="next"?this.gpStandings():(this.gp=null,this.split=!1,this.players=null,this.title())})}gpStandings(){let t=this.gp,e=t.idx>=t.cup.tracks.length-1,n=new Set((this.players||[]).map(a=>a.char)),s=ee.map(a=>({c:a,p:t.points[a.id]||0})).sort((a,o)=>o.p-a.p),r=s.map((a,o)=>`<tr class="${n.has(a.c.id)?"me":""}"><td class="rk r${Math.min(o+1,4)}">${o+1}.</td><td><i class="dot" style="background:${a.c.color}"></i>${n.has(a.c.id)?ze(((this.players||[]).find(c=>c.char===a.c.id)||{}).name||a.c.name):a.c.name}</td><td class="pts">${a.p}</td></tr>`).join("");if(e){let a=Math.min(...s.map((h,u)=>n.has(h.c.id)?u+1:99)),o=tn("racer.cups",{}),c=t.cup.id+t.cc;(!o[c]||a<o[c])&&(o[c]=a,Xn("racer.cups",o)),this.endRace(),this.setShowKart(s[0].c.id);let l=`<div class="podium p${Math.min(a,4)}">${Rt(a<=3?"cup":"flag")}<b>${a<=3?a+".":""}</b></div>`;ne.play(a<=3?"finish":"lose"),this.screen(`
        <div class="panel wide results">
          ${l}
          <h2>${t.cup.name} \xB7 ${Oi[t.cc].label}</h2>
          ${this.unlockNote()}
          <p class="big">${a<=3?`Du hast den ${a}. Platz geholt!`:`Platz ${a} \u2013 n\xE4chstes Mal klappt's!`}</p>
          <table class="res">${r}</table>
          <div class="row"><button class="btn primary" data-a="menu">${Rt("home")}Hauptmen\xFC</button></div>
        </div>`,"left"),this.on("[data-a]",()=>{this.gp=null,this.split=!1,this.players=null,this.title()});return}this.screen(`
      <div class="panel wide results">
        <h2>Gesamtwertung \xB7 Rennen ${t.idx+1}/${t.cup.tracks.length}</h2>
        <table class="res">${r}</table>
        <div class="row"><button class="btn primary" data-a="next">N\xE4chstes Rennen: ${Dn.find(a=>a.id===t.cup.tracks[t.idx+1]).name}${Rt("arrowR")}</button><button class="btn ghost" data-a="menu">${Rt("close")}Aufgeben</button></div>
      </div>`,"center"),this.on("[data-a]",a=>{a.dataset.a==="next"?(t.idx++,this.startRace({mode:"gp",trackId:t.cup.tracks[t.idx],cc:t.cc})):(this.gp=null,this.split=!1,this.players=null,this.title())})}ttResults(t,e){let n=Dn.find(d=>d.id===t.trackId),s=n&&n.medal?n.medal:[35,32.5,29.5].map(d=>t.raceLen/d),r=t.time<=s[0]?3:t.time<=s[1]?2:t.time<=s[2]?1:0,a=tn("racer.medals",{}),o=tn("racer.medalLims",{});o[t.trackId]=s,Xn("racer.medalLims",o),r>(a[t.trackId]||0)&&(a[t.trackId]=r,Xn("racer.medals",a));let c=["","Bronze","Silber","Gold"],l=["","#cd7f32","#c8ccd4","#ffd23a"],h=`<div class="medals">${[3,2,1].map(d=>`<span class="${r>=d?"got":""}" style="--c:${l[d]}"><i></i>${c[d]} ${yn(s[3-d])}</span>`).join("")}</div>`,u=(t.laps||[]).map((d,f)=>`<tr><td>Runde ${f+1}</td><td>${yn(d)}</td></tr>`).join("");this.screen(`
      <div class="panel results">
        <h2>${t.record?"Neuer Rekord!":"Zeitfahren beendet"}</h2>
        ${this.unlockNote()}
        <p class="big">${yn(t.time)}</p>
        ${t.prev?`<p class="hint">Bisher: ${yn(t.prev)} (${t.time<t.prev?"\u2212":"+"}${Math.abs(t.time-t.prev).toFixed(3)} s)</p>`:""}
        ${h}
        <table class="res">${u}</table>
        <p class="hint">${r?c[r]+"-Medaille geholt! ":""}${t.record?"Dein Geist f\xE4hrt beim n\xE4chsten Versuch mit.":"Fahr gegen deinen Geist!"}</p>
        <div class="row"><button class="btn primary" data-a="again">${Rt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button><button class="btn ghost" data-a="menu">${Rt("home")}Men\xFC</button></div>
      </div>`,"center"),this.on("[data-a]",d=>{let f=d.dataset.a;f==="again"?this.startRace(this.lastRace):f==="track"?(this.endRace(),this.pickTrack(150)):this.title()})}onlineMenu(t){this.split=!1;let e=this.settings,n=ee.find(o=>o.id===e.char)||ee[0];this.setShowKart(n.id),this.screen(`
      <div class="panel">
        <h2>Online mit Code</h2>
        ${t?`<p class="err">${ze(t)}</p>`:""}
        <div class="form">
          <label>Dein Name</label><input type="text" maxlength="14" value="${ze(e.name)}" placeholder="Name" data-name>
          <label>Fahrer</label><button class="btn sm" data-char style="--c:${n.color}">${n.name} \xE4ndern</button>
        </div>
        <div class="col">
          <button class="btn primary" data-a="host">${Rt("plus")}Spiel erstellen</button>
          <div class="join"><input type="text" inputmode="numeric" maxlength="6" placeholder="6-stelliger Code" data-code><button class="btn" data-a="join">Beitreten</button></div>
        </div>
        <p class="hint">Bis zu 8 Fahrer. Freie Pl\xE4tze f\xFCllt der Host mit KI auf. Braucht Internet.</p>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left");let s=Be("[data-name]",this.menuEl);s.addEventListener("input",()=>{e.name=s.value.trim(),this.saveSettings()}),this.on("[data-char]",()=>this.pickChar(()=>this.onlineMenu(),"Team w\xE4hlen",()=>this.onlineMenu())),this.on("[data-back]",()=>this.title());let r=()=>e.name||"Fahrer"+Math.floor(Math.random()*90+10);this.on('[data-a="host"]',()=>this.onlineHost(r()));let a=Be("[data-code]",this.menuEl);a.addEventListener("keydown",o=>{o.key==="Enter"&&this.menuEl.querySelector('[data-a="join"]').click()}),this.on('[data-a="join"]',()=>{let o=a.value.replace(/\D/g,"");if(o.length!==6){a.classList.add("bad");return}this.onlineJoin(o,r())})}_netCommon(t){t.on("error",e=>{this.leaveOnline(e)})}onlineHost(t){let e=this.net=new ca;this.lobby={players:[{pid:"h",name:t,char:this.settings.char,cfg:this.settings.kart}],track:Dn[0].id,cc:100,fill:!0,inRace:!1},this.myPid="h",this._netCommon(e),this.screen('<div class="panel"><h2>Spiel wird erstellt\u2026</h2><p class="hint">Verbinde mit dem Online-Server</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>',"left"),this.on("[data-back]",()=>this.leaveOnline()),e.on("open",()=>this.lobbyScreen()),e.on("msg",(n,s)=>{if(n.t==="hello"){if(this.lobby.inRace){e.sendTo(s,{t:"busy"});return}if(this.lobby.players.length>=8){e.sendTo(s,{t:"full"});return}let r=n.char;this.lobby.players.some(a=>a.char===r)&&(r=(ee.find(a=>!this.lobby.players.some(o=>o.char===a.id))||ee[0]).id),this.lobby.players.push({pid:s,name:String(n.name).slice(0,14),char:r,cfg:Ze(n.cfg)}),e.sendTo(s,{t:"welcome",pid:s}),this.broadcastLobby()}else if(n.t==="char"){let r=this.lobby.players.find(a=>a.pid===s);r&&!this.lobby.players.some(a=>a.char===n.char&&a!==r)&&(r.char=n.char),r&&n.cfg&&(r.cfg=Ze(n.cfg)),this.broadcastLobby()}else n.t==="ready"?(this.readySet&&this.readySet.add(s),this.checkGo()):n.t==="st"?this.race&&this.race.onNet(n):n.t==="ev"&&(e.relay(n,s),this.race&&this.race.onNet(n))}),e.on("leave",n=>{let s=this.lobby.players.find(r=>r.pid===n);if(this.lobby.players=this.lobby.players.filter(r=>r.pid!==n),this.race&&this.race.mode==="online"&&s){let r={t:"left",kid:"k_"+n};this.race.onNet(r),e.send(r),this.readySet&&(this.readySet.delete(n),this.checkGo())}this.broadcastLobby()}),e.host()}broadcastLobby(){!this.net||!this.net.isHost||(this.net.send({t:"lobby",lobby:this.lobby}),!this.race&&this.inLobby&&this.lobbyScreen())}onlineJoin(t,e){let n=this.net=new ca;this.lobby=null,this._netCommon(n),this.screen(`<div class="panel"><h2>Verbinde mit ${ze(t)}\u2026</h2><p class="hint st">Suche das Spiel \xFCber die Umleitung \u2026</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),n.on("connected",()=>n.send({t:"hello",name:e,char:this.settings.char,cfg:this.settings.kart})),n.on("status",s=>{let r=this.menuEl.querySelector(".panel .hint.st");r&&(r.textContent=s)}),n.on("closed",()=>this.leaveOnline(this.race||this.inLobby?"Verbindung zum Host verloren.":"Verbindung getrennt.")),n.on("msg",s=>{s.t==="welcome"?this.myPid=s.pid:s.t==="busy"?this.leaveOnline("Das Rennen l\xE4uft schon. Warte, bis es vorbei ist."):s.t==="full"?this.leaveOnline("Das Spiel ist voll (8 Fahrer)."):s.t==="lobby"?(this.lobby=s.lobby,this.race||this.lobbyScreen()):s.t==="start"?this.onlineStartRace(s):s.t==="go"?this.race&&(this.race.goReceived=!0):s.t==="back"?(this.endRace(),this.lobbyScreen()):this.race&&this.race.onNet(s)}),n.join(t)}lobbyScreen(){this.endRace(),this.inLobby=!0;let t=this.lobby,e=this.net.isHost,n=t.players.find(r=>r.pid===this.myPid);n&&this.setShowKart(n.char,n.cfg||this.settings.kart);let s=t.fill?Math.max(0,8-t.players.length):0;this.screen(`
      <div class="panel wide">
        <h2>Lobby</h2>
        <div class="code">Code <b>${ze(this.net.code)}</b> <button class="btn sm" data-copy>${Rt("copy")}Kopieren</button></div>
        <div class="lobby">
          <div class="plist">${t.players.map(r=>{let a=ee.find(o=>o.id===r.char)||ee[0];return`<div class="pl ${r.pid===this.myPid?"me":""}"><i class="dot" style="background:${a.color}"></i>${ze(r.name)} <small>${a.name}${r.pid==="h"?" \xB7 Host":""}</small></div>`}).join("")}
            ${s?`<div class="pl ai">+ ${s} KI-Fahrer</div>`:""}</div>
          <div class="lset">
            <label>Strecke</label>
            <div class="seg">${Dn.map(r=>`<button class="btn sm ${t.track===r.id?"on":""}" data-tr="${r.id}" ${e?"":"disabled"}>${r.name}</button>`).join("")}</div>
            <label>Hubraum</label>
            <div class="seg">${[50,100,150].map(r=>`<button class="btn sm ${t.cc===r?"on":""}" data-cc="${r}" ${e?"":"disabled"}>${r} ccm</button>`).join("")}</div>
            <label>KI auff\xFCllen</label>
            <div class="seg"><button class="btn sm ${t.fill?"on":""}" data-fill="1" ${e?"":"disabled"}>An</button><button class="btn sm ${t.fill?"":"on"}" data-fill="0" ${e?"":"disabled"}>Aus</button></div>
            <button class="btn sm" data-mychar>Fahrer \xE4ndern</button>
          </div>
        </div>
        <div class="row">
          <button class="btn ghost" data-back>${Rt("close")}Verlassen</button>
          ${e?`<button class="btn primary" data-start ${t.players.length+s<2?"disabled":""}>${Rt("flag")}Rennen starten</button>`:'<span class="hint">Warte auf den Host\u2026</span>'}
        </div>
      </div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),this.on("[data-copy]",()=>{try{navigator.clipboard.writeText(this.net.code)}catch{}}),e&&(this.on("[data-tr]",r=>{t.track=r.dataset.tr,this.broadcastLobby()}),this.on("[data-cc]",r=>{t.cc=+r.dataset.cc,this.broadcastLobby()}),this.on("[data-fill]",r=>{t.fill=r.dataset.fill==="1",this.broadcastLobby()}),this.on("[data-start]",()=>this.hostStartRace())),this.on("[data-mychar]",()=>{this.inLobby=!1,this.pickChar(r=>{if(e){let a=t.players.find(o=>o.pid==="h");t.players.some(o=>o.char===r&&o!==a)||(a.char=r),a.cfg=this.settings.kart,this.inLobby=!0,this.broadcastLobby(),this.lobbyScreen()}else this.net.send({t:"char",char:r,cfg:this.settings.kart}),this.inLobby=!0,this.lobbyScreen()},"Team w\xE4hlen",()=>{this.inLobby=!0,this.lobbyScreen()})})}hostStartRace(){let t=this.lobby,e=t.players.map(o=>({kid:"k_"+o.pid,char:o.char,name:o.name,owner:o.pid,cfg:Ze(o.cfg)}));if(t.fill){let o=new Set(e.map(c=>c.char));ee.filter(c=>!o.has(c.id)).slice(0,8-e.length).forEach((c,l)=>e.push({kid:"ai"+l,char:c.id,name:c.name,owner:"ai",cfg:yo()}))}let n=e.filter(o=>o.owner==="ai"),s=e.filter(o=>o.owner!=="ai").sort(()=>Math.random()-.5),r=n.concat(s),a={t:"start",track:t.track,cc:t.cc,karts:r,items:this.settings.items==="an"};t.inRace=!0,this.net.send(a),this.readySet=new Set,this.onlineStartRace(a),clearTimeout(this.goTimer),this.goTimer=setTimeout(()=>this.sendGo(),9e3),this.checkGo()}checkGo(){if(!this.net||!this.net.isHost||!this.readySet||!this.race)return;this.lobby.players.filter(e=>e.pid!=="h").map(e=>e.pid).every(e=>this.readySet.has(e))&&this.sendGo()}sendGo(){clearTimeout(this.goTimer),!(!this.race||this.race.goReceived)&&(this.net.send({t:"go"}),this.race.goReceived=!0,this.readySet=null)}onlineStartRace(t){this.inLobby=!1,this.mode="online",this.startRace({mode:"online",trackId:t.track,cc:t.cc,items:!!t.items,net:this.net,onlineKarts:t.karts,myPid:this.myPid}),this.net.isHost||this.net.send({t:"ready"})}onlineResults(t,e){let n=t.map(r=>`<tr class="${r.local?"me":""}"><td class="rk r${Math.min(r.rank,4)}">${r.rank}.</td><td><i class="dot" style="background:${r.color}"></i>${ze(r.name)}${r.human?"":" <small>KI</small>"}</td><td>${r.est?"~":""}${yn(r.time)}</td></tr>`).join(""),s=this.net&&this.net.isHost;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${n}</table>
        <div class="row">${s?'<button class="btn primary" data-a="lobby">Zur\xFCck zur Lobby</button>':'<span class="hint">Warte, bis der Host zur\xFCck in die Lobby geht\u2026</span>'}<button class="btn ghost" data-a="leave">${Rt("close")}Verlassen</button></div>
      </div>`,"center"),this.on('[data-a="lobby"]',()=>{this.lobby.inRace=!1,this.net.send({t:"back"}),this.lobbyScreen(),this.broadcastLobby()}),this.on('[data-a="leave"]',()=>this.leaveOnline())}leaveOnline(t){if(this._leaving)return;this._leaving=!0;let e=this.net;this.net=null,this.inLobby=!1,e&&e.close(),this.endRace(),this._leaving=!1,t?this.onlineMenu(t):this.title()}};function Cv(i,t){let e=i.getContext("2d"),n=t.points,s=n.map(M=>M[0]),r=n.map(M=>M[1]),a=Math.min(...s),o=Math.max(...s),c=Math.min(...r),l=Math.max(...r),h=Math.min(170/(o-a),95/(l-c)),u=(200-(o-a)*h)/2,d=(120-(l-c)*h)/2,f=M=>[u+(M[0]-a)*h,120-(d+(M[1]-c)*h)],g=n.length,x=t.closed!==!1,m=M=>n[x?(M+g)%g:Math.max(0,Math.min(g-1,M))];e.lineJoin="round",e.lineCap="round";let p=()=>{e.beginPath();let M=x?g:g-1;for(let E=0;E<=M*8;E++){let S=Math.floor(E/8),T=E%8/8,A=m(S-1),_=m(S),b=m(S+1),P=m(S+2),D=(L,U,z,G)=>.5*(2*U+(-L+z)*T+(2*L-5*U+4*z-G)*T*T+(-L+3*U-3*z+G)*T*T*T),[H,k]=f([D(A[0],_[0],b[0],P[0]),D(A[1],_[1],b[1],P[1])]);E?e.lineTo(H,k):e.moveTo(H,k)}x&&e.closePath()};e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=9,p(),e.stroke(),e.strokeStyle="#fff",e.lineWidth=5,p(),e.stroke();let[v,y]=f(n[0]);if(e.fillStyle="#e8202a",e.beginPath(),e.arc(v,y,5,0,Math.PI*2),e.fill(),!x){let[M,E]=f(n[g-1]);for(let S=0;S<2;S++)for(let T=0;T<2;T++)e.fillStyle=(S+T)%2?"#111":"#fff",e.fillRect(M-5+S*5,E-5+T*5,5,5)}}window.addEventListener("DOMContentLoaded",()=>{try{document.fonts&&document.fonts.load('40px "Russo One"')}catch{}window.__AIDriver=hs,window.__Input=oe,window.__Audio=ne;try{window.__game=new mu}catch(i){document.body.innerHTML='<div style="color:#fff;padding:30px;font-family:sans-serif">WebGL konnte nicht gestartet werden: '+i.message+"</div>",console.error(i)}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
