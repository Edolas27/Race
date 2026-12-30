(()=>{var em=Object.create;var Ac=Object.defineProperty;var nm=Object.getOwnPropertyDescriptor;var im=Object.getOwnPropertyNames;var sm=Object.getPrototypeOf,rm=Object.prototype.hasOwnProperty;var om=i=>{throw TypeError(i)};var am=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},So=(i,t)=>{for(var e in t)Ac(i,e,{get:t[e],enumerable:!0})},cm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of im(t))!rm.call(i,s)&&s!==e&&Ac(i,s,{get:()=>t[s],enumerable:!(n=nm(t,s))||n.enumerable});return i};var Ou=(i,t,e)=>(e=i!=null?em(sm(i)):{},cm(t||!i||!i.__esModule?Ac(e,"default",{value:i,enumerable:!0}):e,i));var lr=(i,t,e)=>t.has(i)?om("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);var uu=am((EM,hu)=>{"use strict";var ot={};ot.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ot.localCName=ot.generateIdentifier();ot.splitLines=function(i){return i.trim().split(`
`).map(t=>t.trim())};ot.splitSections=function(i){return i.split(`
m=`).map((e,n)=>(n>0?"m="+e:e).trim()+`\r
`)};ot.getDescription=function(i){let t=ot.splitSections(i);return t&&t[0]};ot.getMediaSections=function(i){let t=ot.splitSections(i);return t.shift(),t};ot.matchPrefix=function(i,t){return ot.splitLines(i).filter(e=>e.indexOf(t)===0)};ot.parseCandidate=function(i){let t;i.indexOf("a=candidate:")===0?t=i.substring(12).split(" "):t=i.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let n=8;n<t.length;n+=2)switch(t[n]){case"raddr":e.relatedAddress=t[n+1];break;case"rport":e.relatedPort=parseInt(t[n+1],10);break;case"tcptype":e.tcpType=t[n+1];break;case"ufrag":e.ufrag=t[n+1],e.usernameFragment=t[n+1];break;default:e[t[n]]===void 0&&(e[t[n]]=t[n+1]);break}return e};ot.writeCandidate=function(i){let t=[];t.push(i.foundation);let e=i.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(i.protocol.toUpperCase()),t.push(i.priority),t.push(i.address||i.ip),t.push(i.port);let n=i.type;return t.push("typ"),t.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(t.push("raddr"),t.push(i.relatedAddress),t.push("rport"),t.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(t.push("ufrag"),t.push(i.usernameFragment||i.ufrag)),"candidate:"+t.join(" ")};ot.parseIceOptions=function(i){return i.substring(14).split(" ")};ot.parseRtpMap=function(i){let t=i.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};ot.writeRtpMap=function(i){let t=i.payloadType;i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType);let e=i.channels||i.numChannels||1;return"a=rtpmap:"+t+" "+i.name+"/"+i.clockRate+(e!==1?"/"+e:"")+`\r
`};ot.parseExtmap=function(i){let t=i.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};ot.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};ot.parseFmtp=function(i){let t={},e=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<e.length;n++){let[s,...r]=e[n].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};ot.writeFmtp=function(i){let t="",e=i.payloadType;if(i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),t+="a=fmtp:"+e+" "+n.join(";")+`\r
`}return t};ot.parseRtcpFb=function(i){let t=i.substring(i.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};ot.writeRtcpFb=function(i){let t="",e=i.payloadType;return i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{t+="a=rtcp-fb:"+e+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),t};ot.parseSsrcMedia=function(i){let t=i.indexOf(" "),e={ssrc:parseInt(i.substring(7,t),10)},n=i.indexOf(":",t);return n>-1?(e.attribute=i.substring(t+1,n),e.value=i.substring(n+1)):e.attribute=i.substring(t+1),e};ot.parseSsrcGroup=function(i){let t=i.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};ot.getMid=function(i){let t=ot.matchPrefix(i,"a=mid:")[0];if(t)return t.substring(6)};ot.parseFingerprint=function(i){let t=i.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};ot.getDtlsParameters=function(i,t){return{role:"auto",fingerprints:ot.matchPrefix(i+t,"a=fingerprint:").map(ot.parseFingerprint)}};ot.writeDtlsParameters=function(i,t){let e="a=setup:"+t+`\r
`;return i.fingerprints.forEach(n=>{e+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),e};ot.parseCryptoLine=function(i){let t=i.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};ot.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?ot.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};ot.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let t=i.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};ot.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};ot.getCryptoParameters=function(i,t){return ot.matchPrefix(i+t,"a=crypto:").map(ot.parseCryptoLine)};ot.getIceParameters=function(i,t){let e=ot.matchPrefix(i+t,"a=ice-ufrag:")[0],n=ot.matchPrefix(i+t,"a=ice-pwd:")[0];return e&&n?{usernameFragment:e.substring(12),password:n.substring(10)}:null};ot.writeIceParameters=function(i){let t="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(t+=`a=ice-lite\r
`),t};ot.parseRtpParameters=function(i){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=ot.splitLines(i)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=ot.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=ot.parseRtpMap(a),l=ot.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ot.parseFmtp(l[0]):{},c.rtcpFeedback=ot.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(ot.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ot.matchPrefix(i,"a=extmap:").forEach(r=>{t.headerExtensions.push(ot.parseExtmap(r))});let s=ot.matchPrefix(i,"a=rtcp-fb:* ").map(ot.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),t};ot.writeRtpDescription=function(i,t){let e="";e+="m="+i+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=ot.writeRtpMap(s),e+=ot.writeFmtp(s),e+=ot.writeRtcpFb(s)});let n=0;return t.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(e+="a=maxptime:"+n+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=ot.writeExtmap(s)}),e};ot.parseRtpEncodingParameters=function(i){let t=[],e=ot.parseRtpParameters(i),n=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=ot.matchPrefix(i,"a=ssrc:").map(h=>ot.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=ot.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),t.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&o&&t.push({ssrc:o});let l=ot.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};ot.parseRtcpParameters=function(i){let t={},e=ot.matchPrefix(i,"a=ssrc:").map(r=>ot.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let n=ot.matchPrefix(i,"a=rtcp-rsize");t.reducedSize=n.length>0,t.compound=n.length===0;let s=ot.matchPrefix(i,"a=rtcp-mux");return t.mux=s.length>0,t};ot.writeRtcpParameters=function(i){let t="";return i.reducedSize&&(t+=`a=rtcp-rsize\r
`),i.mux&&(t+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(t+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),t};ot.parseMsid=function(i){let t,e=ot.matchPrefix(i,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let n=ot.matchPrefix(i,"a=ssrc:").map(s=>ot.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return t=n[0].value.split(" "),{stream:t[0],track:t[1]}};ot.parseSctpDescription=function(i){let t=ot.parseMLine(i),e=ot.matchPrefix(i,"a=max-message-size:"),n;e.length>0&&(n=parseInt(e[0].substring(19),10)),isNaN(n)&&(n=65536);let s=ot.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:n};let r=ot.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};ot.writeSctpDescription=function(i,t){let e=[];return i.protocol!=="DTLS/SCTP"?e=["m="+i.kind+" 9 "+i.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+i.kind+" 9 "+i.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};ot.generateSessionId=function(){return Math.random().toString().substr(2,22)};ot.writeSessionBoilerplate=function(i,t,e){let n,s=t!==void 0?t:2;return i?n=i:n=ot.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ot.getDirection=function(i,t){let e=ot.splitLines(i);for(let n=0;n<e.length;n++)switch(e[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[n].substring(2);default:}return t?ot.getDirection(t):"sendrecv"};ot.getKind=function(i){return ot.splitLines(i)[0].split(" ")[0].substring(2)};ot.isRejected=function(i){return i.split(" ",2)[1]==="0"};ot.parseMLine=function(i){let e=ot.splitLines(i)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};ot.parseOLine=function(i){let e=ot.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};ot.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let t=ot.splitLines(i);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof hu=="object"&&(hu.exports=ot)});var lm=0,Fu=1,hm=2;var Ed=1,nh=2,jn=3,Ei=0,De=1,Me=2;var Bn=0,bi=1,ei=2,Bu=3,zu=4,um=5,Hi=100,fm=101,dm=102,Hu=103,Gu=104,pm=200,mm=201,gm=202,ym=203,hl=204,ul=205,xm=206,_m=207,vm=208,bm=209,Mm=210,Sm=211,Em=212,Tm=213,wm=214,Am=0,Rm=1,Cm=2,ia=3,Pm=4,Im=5,Lm=6,Dm=7,ih=0,Um=1,km=2,Mi=0,$r=1,sh=2,rh=3,$s=4,Nm=5,oh=6;var Td=300,Ns=301,Os=302,fl=303,dl=304,Ua=306,ni=1e3,Cn=1001,pl=1002,on=1003,Vu=1004;var Rc=1005;var Mn=1006,Om=1007;var Ar=1008;var Si=1009,Fm=1010,Bm=1011,ah=1012,wd=1013,_i=1014,vi=1015,un=1016,Ad=1017,Rd=1018,Wi=1020,zm=1021,Pn=1023,Hm=1024,Gm=1025,Xi=1026,Fs=1027,Vm=1028,Cd=1029,Wm=1030,Pd=1031,Id=1033,Cc=33776,Pc=33777,Ic=33778,Lc=33779,Wu=35840,Xu=35841,$u=35842,qu=35843,Ld=36196,Yu=37492,Zu=37496,Ju=37808,Ku=37809,ju=37810,Qu=37811,tf=37812,ef=37813,nf=37814,sf=37815,rf=37816,of=37817,af=37818,cf=37819,lf=37820,hf=37821,Dc=36492,uf=36494,ff=36495,Xm=36283,df=36284,pf=36285,mf=36286;var sa=2300,ra=2301,Uc=2302,gf=2400,yf=2401,xf=2402;var Dd=3e3,$i=3001,$m=3200,qm=3201,ch=0,Ym=1,Sn="",Pe="srgb",ii="srgb-linear",lh="display-p3",ka="display-p3-linear",oa="linear",fe="srgb",aa="rec709",ca="p3";var hs=7680;var _f=519,Zm=512,Jm=513,Km=514,Ud=515,jm=516,Qm=517,t0=518,e0=519,ml=35044,ts=35048;var vf="300 es",gl=1035,ti=2e3,la=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,vr=Math.PI/180,Rr=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function n0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i0(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function s0(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function r0(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function c0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l0(i,t){return i+Math.random()*(t-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function f0(i){return i*vr}function d0(i){return i*Rr}function yl(i){return(i&i-1)===0&&i!==0}function p0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ha(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qr={DEG2RAD:vr,RAD2DEG:Rr,generateUUID:zn,clamp:Fe,euclideanModulo:hh,mapLinear:n0,inverseLerp:i0,lerp:br,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:c0,randFloat:l0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:yl,ceilPowerOfTwo:p0,floorPowerOfTwo:ha,setQuaternionFromProperEuler:m0,normalize:ue,denormalize:Fn},st=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],_=s[1],x=s[4],v=s[7],w=s[2],M=s[5],A=s[8];return r[0]=o*y+a*_+c*w,r[3]=o*p+a*x+c*M,r[6]=o*m+a*v+c*A,r[1]=l*y+h*_+u*w,r[4]=l*p+h*x+u*M,r[7]=l*m+h*v+u*A,r[2]=f*y+d*_+g*w,r[5]=f*p+d*x+g*M,r[8]=f*m+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new Qt;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g0(){let i=ua("canvas");return i.style.display="block",i}var Mf={};function Mr(i){i in Mf||(Mf[i]=!0,console.warn(i))}var Sf=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ef=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Eo={[ii]:{transfer:oa,primaries:aa,toReference:i=>i,fromReference:i=>i},[Pe]:{transfer:fe,primaries:aa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:oa,primaries:ca,toReference:i=>i.applyMatrix3(Ef),fromReference:i=>i.applyMatrix3(Sf)},[lh]:{transfer:fe,primaries:ca,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ef),fromReference:i=>i.applyMatrix3(Sf).convertLinearToSRGB()}},y0=new Set([ii,ka]),oe={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!y0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Eo[t].toReference,s=Eo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Eo[i].primaries},getTransfer:function(i){return i===Sn?oa:Eo[i].transfer}};function Us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=ua("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Us(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Us(e[n]/255)*255):e[n]=Us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=zn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _0=0,En=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Mn,o=Ar,a=Pn,c=Si,l=i.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=zn(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===$i?Pe:Sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pe?$i:Dd}set encoding(t){Mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===$i?Pe:Sn}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Td;En.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(d+1)/2,w=(m+1)/2,M=(h+f)/4,A=(u+y)/4,L=(g+p)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===$i?Pe:Sn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new da(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pa=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _l=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*y,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let w=Math.sqrt(x),M=Math.atan2(w,m*_);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w}let v=a*_;if(c=c*p+f*v,l=l*p+d*v,h=h*p+g*v,u=u*p+y*v,p===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new I,Tf=new Ue,si=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),wo.subVectors(this.max,hr),fs.subVectors(t.a,hr),ds.subVectors(t.b,hr),ps.subVectors(t.c,hr),pi.subVectors(ds,fs),mi.subVectors(ps,ds),Ni.subVectors(fs,ps);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ni.z,Ni.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ni.z,0,-Ni.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ni.y,Ni.x,0];return!Bc(e,fs,ds,ps,wo)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,fs,ds,ps,wo))?!1:(Ao.crossVectors(pi,mi),e=[Ao.x,Ao.y,Ao.z],Bc(e,fs,ds,ps,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new I,new I,new I,new I,new I,new I,new I,new I],wn=new I,To=new si,fs=new I,ds=new I,ps=new I,pi=new I,mi=new I,Ni=new I,hr=new I,wo=new I,Ao=new I,Oi=new I;function Bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var v0=new si,ur=new I,zc=new I,ri=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(zc)),this.expandByPoint(ur.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new I,Hc=new I,Ro=new I,gi=new I,Gc=new I,Co=new I,Vc=new I,Cr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=gi.dot(this.direction),c=-gi.dot(Ro),l=gi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(Ro,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Gc.subVectors(e,t),Co.subVectors(n,t),Vc.crossVectors(Gc,Co);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let c=a*this.direction.dot(Co.crossVectors(gi,Co));if(c<0)return null;let l=a*this.direction.dot(Gc.cross(gi));if(l<0||c+l>o)return null;let h=-a*gi.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,M0)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),yi.crossVectors(n,pn),yi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),yi.crossVectors(n,pn)),yi.normalize(),Po.crossVectors(pn,yi),s[0]=yi.x,s[4]=Po.x,s[8]=pn.x,s[1]=yi.y,s[5]=Po.y,s[9]=pn.y,s[2]=yi.z,s[6]=Po.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],x=n[7],v=n[11],w=n[15],M=s[0],A=s[4],L=s[8],b=s[12],E=s[1],R=s[5],k=s[9],O=s[13],C=s[2],D=s[6],N=s[10],W=s[14],B=s[3],z=s[7],$=s[11],H=s[15];return r[0]=o*M+a*E+c*C+l*B,r[4]=o*A+a*R+c*D+l*z,r[8]=o*L+a*k+c*N+l*$,r[12]=o*b+a*O+c*W+l*H,r[1]=h*M+u*E+f*C+d*B,r[5]=h*A+u*R+f*D+d*z,r[9]=h*L+u*k+f*N+d*$,r[13]=h*b+u*O+f*W+d*H,r[2]=g*M+y*E+p*C+m*B,r[6]=g*A+y*R+p*D+m*z,r[10]=g*L+y*k+p*N+m*$,r[14]=g*b+y*O+p*W+m*H,r[3]=_*M+x*E+v*C+w*B,r[7]=_*A+x*R+v*D+w*z,r[11]=_*L+x*k+v*N+w*$,r[15]=_*b+x*O+v*W+w*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],p=t[14],m=t[15],_=u*p*l-y*f*l+y*c*d-a*p*d-u*c*m+a*f*m,x=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,v=h*y*l-g*u*l+g*a*d-o*y*d-h*a*m+o*u*m,w=g*u*c-h*y*c-g*a*f+o*y*f+h*a*p-o*u*p,M=e*_+n*x+s*v+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=_*A,t[1]=(y*f*r-u*p*r-y*s*d+n*p*d+u*s*m-n*f*m)*A,t[2]=(a*p*r-y*c*r+y*s*l-n*p*l-a*s*m+n*c*m)*A,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=x*A,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*A,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=v*A,t[9]=(g*u*r-h*y*r-g*n*d+e*y*d+h*n*m-e*u*m)*A,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*A,t[12]=w*A,t[13]=(h*y*s-g*u*s+g*n*f-e*y*f-h*n*p+e*u*p)*A,t[14]=(g*a*s-o*y*s-g*n*c+e*y*c+o*n*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,p=o*u,m=a*u,_=c*l,x=c*h,v=c*u,w=n.x,M=n.y,A=n.z;return s[0]=(1-(y+m))*w,s[1]=(d+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(f+m))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(g+x)*A,s[9]=(p-_)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let l=1/r,h=1/o,u=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===ti)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===la)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,y;if(a===ti)g=(o+r)*u,y=-2*u;else if(a===la)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new I,An=new Wt,b0=new I(0,0,0),M0=new I(1,1,1),yi=new I,Po=new I,pn=new I,wf=new Wt,Af=new Ue,Bs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Af.setFromEuler(this),this.setFromQuaternion(Af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bs.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S0=0,Rf=new I,gs=new Ue,Zn=new Wt,Io=new I,fr=new I,E0=new I,T0=new Ue,Cf=new I(1,0,0),Pf=new I(0,1,0),If=new I(0,0,1),w0={type:"added"},A0={type:"removed"},qe=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Bs,n=new Ue,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Qt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(Pf,t)}rotateZ(t){return this.rotateOnAxis(If,t)}translateOnAxis(t,e){return Rf.copy(t).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(Pf,t)}translateZ(t){return this.translateOnAxis(If,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(fr,Io,this.up):Zn.lookAt(Io,fr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(Zn),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(w0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new I(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new I,Jn=new I,Wc=new I,Kn=new I,ys=new I,xs=new I,Lf=new I,Xc=new I,$c=new I,qc=new I,Lo=!1,Vi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Jn.subVectors(n,e),Wc.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Jn),c=Rn.dot(Wc),l=Jn.dot(Jn),h=Jn.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(t,e,n,s,r,o,a,c){return Lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lo=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,n),xs.subVectors(r,n),Xc.subVectors(t,n);let c=ys.dot(Xc),l=xs.dot(Xc);if(c<=0&&l<=0)return e.copy(n);$c.subVectors(t,s);let h=ys.dot($c),u=xs.dot($c);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ys,o);qc.subVectors(t,r);let d=ys.dot(qc),g=xs.dot(qc);if(g>=0&&d<=g)return e.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(xs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Lf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Lf,a);let m=1/(p+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(ys,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=hh(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yc(o,r,t+1/3),this.g=Yc(o,r,t),this.b=Yc(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=Nc(t.r),this.g=Nc(t.g),this.b=Nc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Fe(Ke.r*255,0,255))*65536+Math.round(Fe(Ke.g*255,0,255))*256+Math.round(Fe(Ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Pe){oe.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Do);let n=br(xi.h,Do.h,e),s=br(xi.s,Do.s,e),r=br(xi.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new pt;pt.NAMES=Nd;var R0=0,In=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=bi,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ne=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new I,Uo=new st,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ml&&(t.usage=this.usage),t}};var ga=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}};var C0=0,bn=new Wt,Zc=new qe,_s=new I,mn=new si,dr=new si,Xe=new I,ie=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?ya:ga)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(mn.min,dr.min),mn.expandByPoint(Xe),Xe.addVectors(mn.max,dr.max),mn.expandByPoint(Xe)):(mn.expandByPoint(dr.min),mn.expandByPoint(dr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(t,l),Xe.add(_s)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<a;E++)l[E]=new I,h[E]=new I;let u=new I,f=new I,d=new I,g=new st,y=new st,p=new st,m=new I,_=new I;function x(E,R,k){u.fromArray(s,E*3),f.fromArray(s,R*3),d.fromArray(s,k*3),g.fromArray(o,E*2),y.fromArray(o,R*2),p.fromArray(o,k*2),f.sub(u),d.sub(u),y.sub(g),p.sub(g);let O=1/(y.x*p.y-p.x*y.y);isFinite(O)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-y.y).multiplyScalar(O),_.copy(d).multiplyScalar(y.x).addScaledVector(f,-p.x).multiplyScalar(O),l[E].add(m),l[R].add(m),l[k].add(m),h[E].add(_),h[R].add(_),h[k].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let E=0,R=v.length;E<R;++E){let k=v[E],O=k.start,C=k.count;for(let D=O,N=O+C;D<N;D+=3)x(n[D+0],n[D+1],n[D+2])}let w=new I,M=new I,A=new I,L=new I;function b(E){A.fromArray(r,E*3),L.copy(A);let R=l[E];w.copy(R),w.sub(A.multiplyScalar(A.dot(R))).normalize(),M.crossVectors(L,R);let O=M.dot(h[E])<0?-1:1;c[E*4]=w.x,c[E*4+1]=w.y,c[E*4+2]=w.z,c[E*4+3]=O}for(let E=0,R=v.length;E<R;++E){let k=v[E],O=k.start,C=k.count;for(let D=O,N=O+C;D<N;D+=3)b(n[D+0]),b(n[D+1]),b(n[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Df=new Wt,Fi=new Cr,ko=new ri,Uf=new I,vs=new I,bs=new I,Ms=new I,Jc=new I,No=new I,Oo=new st,Fo=new st,Bo=new st,kf=new I,Nf=new I,Of=new I,zo=new I,Ho=new I,ht=class extends qe{constructor(t=new ie,e=new ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Jc.fromBufferAttribute(u,t),o?No.addScaledVector(Jc,h):No.addScaledVector(Jc.sub(e),h))}e.add(No)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(ko.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(ko,Uf)===null||Fi.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Df.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,w=x;v<w;v+=3){let M=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);s=Go(this,m,t,n,l,h,u,M,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);s=Go(this,o,t,n,l,h,u,_,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,w=x;v<w;v+=3){let M=v,A=v+1,L=v+2;s=Go(this,m,t,n,l,h,u,M,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=p,x=p+1,v=p+2;s=Go(this,o,t,n,l,h,u,_,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function P0(i,t,e,n,s,r,o,a){let c;if(t.side===De?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,vs),i.getVertexPosition(c,bs),i.getVertexPosition(l,Ms);let h=P0(i,t,e,n,vs,bs,Ms,zo);if(h){s&&(Oo.fromBufferAttribute(s,a),Fo.fromBufferAttribute(s,c),Bo.fromBufferAttribute(s,l),h.uv=Vi.getInterpolation(zo,vs,bs,Ms,Oo,Fo,Bo,new st)),r&&(Oo.fromBufferAttribute(r,a),Fo.fromBufferAttribute(r,c),Bo.fromBufferAttribute(r,l),h.uv1=Vi.getInterpolation(zo,vs,bs,Ms,Oo,Fo,Bo,new st),h.uv2=h.uv1),o&&(kf.fromBufferAttribute(o,a),Nf.fromBufferAttribute(o,c),Of.fromBufferAttribute(o,l),h.normal=Vi.getInterpolation(zo,vs,bs,Ms,kf,Nf,Of,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};Vi.getNormal(vs,bs,Ms,u.normal),h.face=u}return h}var te=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(y,p,m,_,x,v,w,M,A,L,b){let E=v/A,R=w/L,k=v/2,O=w/2,C=M/2,D=A+1,N=L+1,W=0,B=0,z=new I;for(let $=0;$<N;$++){let H=$*R-O;for(let q=0;q<D;q++){let V=q*E-k;z[y]=V*_,z[p]=H*x,z[m]=C,l.push(z.x,z.y,z.z),z[y]=0,z[p]=0,z[m]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(q/A),u.push(1-$/L),W+=1}}for(let $=0;$<L;$++)for(let H=0;H<A;H++){let q=f+H+D*$,V=f+H+D*($+1),J=f+(H+1)+D*($+1),rt=f+(H+1)+D*$;c.push(q,V,rt),c.push(V,J,rt),B+=6}a.addGroup(d,B,b),d+=B,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function I0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Od(i){return i.getRenderTarget()===null?i.outputColorSpace:oe.workingColorSpace}var Gn={clone:zs,merge:rn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xa=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Le=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,Es=1,vl=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Ss,Es,t,e);s.layers=this.layers,this.add(s);let r=new Le(Ss,Es,t,e);r.layers=this.layers,this.add(r);let o=new Le(Ss,Es,t,e);o.layers=this.layers,this.add(o);let a=new Le(Ss,Es,t,e);a.layers=this.layers,this.add(a);let c=new Le(Ss,Es,t,e);c.layers=this.layers,this.add(c);let l=new Le(Ss,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends En{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bl=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===$i?Pe:Sn),this.texture=new _a(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Bn});r.uniforms.tEquirect.value=e;let o=new ht(s,r),a=e.minFilter;return e.minFilter===Ar&&(e.minFilter=Mn),new vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Kc=new I,U0=new I,k0=new Qt,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kc.subVectors(n,e).cross(U0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new ri,Vo=new I,Pr=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],y=s[10],p=s[11],m=s[12],_=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,p-d,v-m).normalize(),n[1].setComponents(c+r,f+l,p+d,v+m).normalize(),n[2].setComponents(c+o,f+h,p+g,v+_).normalize(),n[3].setComponents(c-o,f-h,p-g,v-_).normalize(),n[4].setComponents(c-a,f-u,p-y,v-x).normalize(),e===ti)n[5].setComponents(c+a,f+u,p+y,v+x).normalize();else if(e===la)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];e?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var xe=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let x=0;x<l;x++){let v=x*u-r;g.push(v,-_,0),y.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let x=_+l*m,v=_+l*(m+1),w=_+1+l*(m+1),M=_+1+l*m;d.push(x,v,M),d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`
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
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Og=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,lx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:O0,alphahash_pars_fragment:F0,alphamap_fragment:B0,alphamap_pars_fragment:z0,alphatest_fragment:H0,alphatest_pars_fragment:G0,aomap_fragment:V0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:$0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,cube_uv_reflection_fragment:ag,defaultnormal_vertex:cg,displacementmap_pars_vertex:lg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:fg,colorspace_fragment:dg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:yg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:bg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Eg,lightmap_fragment:Tg,lightmap_pars_fragment:wg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ug,lights_physical_fragment:kg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Og,lights_fragment_maps:Fg,lights_fragment_end:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:$g,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:jg,morphtarget_vertex:Qg,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:cy,iridescence_pars_fragment:ly,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:by,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:wy,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Py,transmission_pars_fragment:Iy,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:Uy,worldpos_vertex:ky,background_vert:Ny,background_frag:Oy,backgroundCube_vert:Fy,backgroundCube_frag:By,cube_vert:zy,cube_frag:Hy,depth_vert:Gy,depth_frag:Vy,distanceRGBA_vert:Wy,distanceRGBA_frag:Xy,equirect_vert:$y,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:Ky,meshlambert_vert:jy,meshlambert_frag:Qy,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ox,meshphysical_frag:ax,meshtoon_vert:cx,meshtoon_frag:lx,points_vert:hx,points_frag:ux,shadow_vert:fx,shadow_frag:dx,sprite_vert:px,sprite_frag:mx},_t={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},On={basic:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:rn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:rn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:rn([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:rn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:rn([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:rn([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:rn([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:rn([_t.lights,_t.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};On.physical={uniforms:rn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Wo={r:0,b:0,g:0};function gx(i,t,e,n,s,r,o){let a=new pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(p,m){let _=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?y(a,c):x&&x.isColor&&(y(x,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ua)?(h===void 0&&(h=new ht(new te(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:zs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new xe(2,2),new Ae({name:"BackgroundMaterial",uniforms:zs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,m){p.getRGB(Wo,Od(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,y(a,c)},render:g}}function yx(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(C,D,N,W,B){let z=!1;if(o){let $=y(W,N,D);l!==$&&(l=$,d(l.object)),z=m(C,W,N,B),z&&_(C,W,N,B)}else{let $=D.wireframe===!0;(l.geometry!==W.id||l.program!==N.id||l.wireframe!==$)&&(l.geometry=W.id,l.program=N.id,l.wireframe=$,z=!0)}B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,L(C,D,N,W),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(C){return n.isWebGL2?i.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return n.isWebGL2?i.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function y(C,D,N){let W=N.wireframe===!0,B=a[C.id];B===void 0&&(B={},a[C.id]=B);let z=B[D.id];z===void 0&&(z={},B[D.id]=z);let $=z[W];return $===void 0&&($=p(f()),z[W]=$),$}function p(C){let D=[],N=[],W=[];for(let B=0;B<s;B++)D[B]=0,N[B]=0,W[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:W,object:C,attributes:{},index:null}}function m(C,D,N,W){let B=l.attributes,z=D.attributes,$=0,H=N.getAttributes();for(let q in H)if(H[q].location>=0){let J=B[q],rt=z[q];if(rt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor)),J===void 0||J.attribute!==rt||rt&&J.data!==rt.data)return!0;$++}return l.attributesNum!==$||l.index!==W}function _(C,D,N,W){let B={},z=D.attributes,$=0,H=N.getAttributes();for(let q in H)if(H[q].location>=0){let J=z[q];J===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let rt={};rt.attribute=J,J&&J.data&&(rt.data=J.data),B[q]=rt,$++}l.attributes=B,l.attributesNum=$,l.index=W}function x(){let C=l.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function v(C){w(C,0)}function w(C,D){let N=l.newAttributes,W=l.enabledAttributes,B=l.attributeDivisors;N[C]=1,W[C]===0&&(i.enableVertexAttribArray(C),W[C]=1),B[C]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,D),B[C]=D)}function M(){let C=l.newAttributes,D=l.enabledAttributes;for(let N=0,W=D.length;N<W;N++)D[N]!==C[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function A(C,D,N,W,B,z,$){$===!0?i.vertexAttribIPointer(C,D,N,B,z):i.vertexAttribPointer(C,D,N,W,B,z)}function L(C,D,N,W){if(n.isWebGL2===!1&&(C.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let B=W.attributes,z=N.getAttributes(),$=D.defaultAttributeValues;for(let H in z){let q=z[H];if(q.location>=0){let V=B[H];if(V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let J=V.normalized,rt=V.itemSize,ft=e.get(V);if(ft===void 0)continue;let dt=ft.buffer,Et=ft.type,vt=ft.bytesPerElement,mt=n.isWebGL2===!0&&(Et===i.INT||Et===i.UNSIGNED_INT||V.gpuType===wd);if(V.isInterleavedBufferAttribute){let St=V.data,U=St.stride,ut=V.offset;if(St.isInstancedInterleavedBuffer){for(let Q=0;Q<q.locationSize;Q++)w(q.location+Q,St.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Q=0;Q<q.locationSize;Q++)v(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Q=0;Q<q.locationSize;Q++)A(q.location+Q,rt/q.locationSize,Et,J,U*vt,(ut+rt/q.locationSize*Q)*vt,mt)}else{if(V.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)w(q.location+St,V.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let St=0;St<q.locationSize;St++)v(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let St=0;St<q.locationSize;St++)A(q.location+St,rt/q.locationSize,Et,J,rt*vt,rt/q.locationSize*St*vt,mt)}}else if($!==void 0){let J=$[H];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(q.location,J);break;case 3:i.vertexAttrib3fv(q.location,J);break;case 4:i.vertexAttrib4fv(q.location,J);break;default:i.vertexAttrib1fv(q.location,J)}}}}M()}function b(){k();for(let C in a){let D=a[C];for(let N in D){let W=D[N];for(let B in W)g(W[B].object),delete W[B];delete D[N]}delete a[C]}}function E(C){if(a[C.id]===void 0)return;let D=a[C.id];for(let N in D){let W=D[N];for(let B in W)g(W[B].object),delete W[B];delete D[N]}delete a[C.id]}function R(C){for(let D in a){let N=a[D];if(N[C.id]===void 0)continue;let W=N[C.id];for(let B in W)g(W[B].object),delete W[B];delete N[C.id]}}function k(){O(),h=!0,l!==c&&(l=c,d(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:k,resetDefaultState:O,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:v,disableUnusedAttributes:M}}function xx(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function _x(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,v=o||t.has("OES_texture_float"),w=x&&v,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:w,maxSamples:M}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,x=_*4,v=m.clippingState||null;c.value=v,v=h(g,f,x,d);for(let w=0;w!==x;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,v=d;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function bx(i){let t=new WeakMap;function e(o,a){return a===fl?o.mapping=Ns:a===dl&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fl||a===dl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bl(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hs=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,Ff=[.125,.215,.35,.446,.526,.582],Gi=20,jc=new Hs,Bf=new pt,Qc=null,tl=0,el=0,zi=(1+Math.sqrt(5))/2,Ts=1/zi,zf=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,zi,Ts),new I(0,zi,-Ts),new I(Ts,0,zi),new I(-Ts,0,zi),new I(zi,Ts,0),new I(-zi,Ts,0)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qc,tl,el),t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:un,format:Pn,colorSpace:ii,depthBuffer:!1},s=Hf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(r)),this._blurMaterial=Sx(r,t,e)}return s}_compileMaterial(t){let e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,jc)}_sceneToCubeUV(t,e,n,s){let a=new Le(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bf),h.toneMapping=Mi,h.autoClear=!1;let d=new ne({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ht(new te,d),y=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,y=!0):(d.color.copy(Bf),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let x=this._cubeSize;Xo(s,_*x,m>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ns||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,jc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zf[(s-1)%zf.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);let m=[],_=0;for(let A=0;A<Gi;++A){let L=A/y,b=Math.exp(-L*L/2);m.push(b),A===0?_+=b:A<p&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let v=this._sizeLods[s],w=3*v*(s>x-Is?s-x+Is:0),M=4*(this._cubeSize-v);Xo(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(u,jc)}};function Mx(i){let t=[],e=[],n=[],s=i,r=i-Is+1+Ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Is?c=Ff[o-i+Is-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,p=2,m=1,_=new Float32Array(y*g*d),x=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,L=M>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];_.set(b,y*g*M),x.set(f,p*g*M);let E=[M,M,M,M,M,M];v.set(E,m*g*M)}let w=new ie;w.setAttribute("position",new se(_,y)),w.setAttribute("uv",new se(x,p)),w.setAttribute("faceIndex",new se(v,m)),t.push(w),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hf(i,t,e){let n=new $e(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sx(i,t,e){let n=new Float32Array(Gi),s=new I(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Gf(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Vf(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Ex(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fl||c===dl,h=c===Ns||c===Os;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Gs(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Gs(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let p=0,m=y.length;p<m;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let x=0,v=_.length;x<v;x+=3){let w=_[x+0],M=_[x+1],A=_[x+2];f.push(w,M,M,A,A,w)}}else if(g!==void 0){let _=g.array;y=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let w=x+0,M=x+1,A=x+2;f.push(w,M,M,A,A,w)}}else return;let p=new(kd(f)?ya:ga)(f,1);p.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ax(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*c),e.update(g,r,1)}function u(d,g,y){if(y===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,d*c,y),e.update(g,r,y)}function f(d,g,y){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(d[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,y);let m=0;for(let _=0;_<y;_++)m+=g[_];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t){return i[0]-t[0]}function Px(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Ix(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ve,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,y=r.get(h);if(y===void 0||y.count!==g){let C=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",C)};y!==void 0&&y.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],L=0;_===!0&&(L=1),x===!0&&(L=2),v===!0&&(L=3);let b=h.attributes.position.count*L,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*E*4*g),k=new pa(R,b,E,g);k.type=vi,k.needsUpdate=!0;let O=L*4;for(let D=0;D<g;D++){let N=w[D],W=M[D],B=A[D],z=b*E*4*D;for(let $=0;$<N.count;$++){let H=$*O;_===!0&&(o.fromBufferAttribute(N,$),R[z+H+0]=o.x,R[z+H+1]=o.y,R[z+H+2]=o.z,R[z+H+3]=0),x===!0&&(o.fromBufferAttribute(W,$),R[z+H+4]=o.x,R[z+H+5]=o.y,R[z+H+6]=o.z,R[z+H+7]=0),v===!0&&(o.fromBufferAttribute(B,$),R[z+H+8]=o.x,R[z+H+9]=o.y,R[z+H+10]=o.z,R[z+H+11]=B.itemSize===4?o.w:1)}}y={count:g,texture:k,size:new st(b,E)},r.set(h,y),h.addEventListener("dispose",C)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let v=g[x];v[0]=x,v[1]=f[x]}g.sort(Px);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Cx);let y=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let v=a[x],w=v[0],M=v[1];w!==Number.MAX_SAFE_INTEGER&&M?(y&&h.getAttribute("morphTarget"+x)!==y[w]&&h.setAttribute("morphTarget"+x,y[w]),p&&h.getAttribute("morphNormal"+x)!==p[w]&&h.setAttribute("morphNormal"+x,p[w]),s[x]=M,m+=M):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Lx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var va=class extends En{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Xi,h!==Xi&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=_i),n===void 0&&h===Fs&&(n=Wi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bd=new En,zd=new va(1,1);zd.compareFunction=Ud;var Hd=new pa,Gd=new _l,Vd=new _a,Wf=[],Xf=[],$f=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),ze(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),ze(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),ze(e,n)}}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?zd:Bd;e.setTexture2D(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vd,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hd,s)}function jx(i){switch(i){case 5126:return Dx;case 35664:return Ux;case 35665:return kx;case 35666:return Nx;case 35674:return Ox;case 35675:return Fx;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return $x;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o_(i,t){i.uniform1iv(this.addr,t)}function a_(i,t){i.uniform2iv(this.addr,t)}function c_(i,t){i.uniform3iv(this.addr,t)}function l_(i,t){i.uniform4iv(this.addr,t)}function h_(i,t){i.uniform1uiv(this.addr,t)}function u_(i,t){i.uniform2uiv(this.addr,t)}function f_(i,t){i.uniform3uiv(this.addr,t)}function d_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bd,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gd,r[o])}function g_(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vd,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function x_(i){switch(i){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return y_}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function __(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),o=nl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(e,l===void 0?new Ml(a,i,t):new Sl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new El(a),Zf(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);__(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v_=37297,b_=0;function M_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function S_(i){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(i),n;switch(t===e?n="":t===ca&&e===aa?n="LinearDisplayP3ToLinearSRGB":t===aa&&e===ca&&(n="LinearSRGBToLinearDisplayP3"),i){case ii:case ka:return[n,"LinearTransferOETF"];case Pe:case lh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+M_(i.getShaderSource(t),o)}else return s}function E_(i,t){let e=S_(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function T_(i,t){let e;switch(t){case $r:e="Linear";break;case sh:e="Reinhard";break;case rh:e="OptimizedCineon";break;case $s:e="ACESFilmic";break;case oh:e="AgX";break;case Nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function w_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ls).join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ls).join(`
`)}function R_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ls(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(P_,L_)}var I_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L_(i,t){let e=Yt[t];if(e===void 0){let n=I_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(D_,U_)}function U_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function k_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function N_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function F_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ih:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case km:t="ENVMAP_BLENDING_ADD";break}return t}function B_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=k_(e),l=N_(e),h=O_(e),u=F_(e),f=B_(e),d=e.isWebGL2?"":w_(e),g=A_(e),y=R_(r),p=s.createProgram(),m,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ls).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ls).join(`
`),_.length>0&&(_+=`
`)):(m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),_=[d,ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Tl(o),o=jf(o,e),o=Qf(o,e),a=Tl(a),a=jf(a,e),a=Qf(a,e),o=td(o),a=td(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=x+m+o,w=x+_+a,M=Jf(s,s.VERTEX_SHADER,v),A=Jf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(k){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(M).trim(),D=s.getShaderInfoLog(A).trim(),N=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let B=Kf(s,M,"vertex"),z=Kf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+B+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||D==="")&&(W=!1);W&&(k.diagnostics={runnable:N,programLog:O,vertexShader:{log:C,prefix:m},fragmentShader:{log:D,prefix:_}})}s.deleteShader(M),s.deleteShader(A),b=new ks(s,p),E=C_(s,p)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,v_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var H_=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function G_(i,t,e,n,s,r,o){let a=new ma,c=new wl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function p(b,E,R,k,O){let C=k.fog,D=O.geometry,N=b.isMeshStandardMaterial?k.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),B=W&&W.mapping===Ua?W.image.height:null,z=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=$!==void 0?$.length:0,q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let V,J,rt,ft;if(z){let en=On[z];V=en.vertexShader,J=en.fragmentShader}else V=b.vertexShader,J=b.fragmentShader,c.update(b),rt=c.getVertexShaderID(b),ft=c.getFragmentShaderID(b);let dt=i.getRenderTarget(),Et=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,mt=!!b.map,St=!!b.matcap,U=!!W,ut=!!b.aoMap,Q=!!b.lightMap,at=!!b.bumpMap,tt=!!b.normalMap,At=!!b.displacementMap,j=!!b.emissiveMap,T=!!b.metalnessMap,S=!!b.roughnessMap,G=b.anisotropy>0,it=b.clearcoat>0,nt=b.iridescence>0,et=b.sheen>0,gt=b.transmission>0,lt=G&&!!b.anisotropyMap,yt=it&&!!b.clearcoatMap,Pt=it&&!!b.clearcoatNormalMap,Bt=it&&!!b.clearcoatRoughnessMap,ct=nt&&!!b.iridescenceMap,re=nt&&!!b.iridescenceThicknessMap,ee=et&&!!b.sheenColorMap,Gt=et&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,Ct=!!b.specularColorMap,qt=!!b.specularIntensityMap,ce=gt&&!!b.transmissionMap,Te=gt&&!!b.thicknessMap,Kt=!!b.gradientMap,xt=!!b.alphaMap,F=b.alphaTest>0,bt=!!b.alphaHash,Mt=!!b.extensions,zt=!!D.attributes.uv1,Ut=!!D.attributes.uv2,me=!!D.attributes.uv3,ge=Mi;return b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:h,shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:J,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:ft,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:vt,instancing:Et,instancingColor:Et&&O.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ii,map:mt,matcap:St,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:B,aoMap:ut,lightMap:Q,bumpMap:at,normalMap:tt,displacementMap:f&&At,emissiveMap:j,normalMapObjectSpace:tt&&b.normalMapType===Ym,normalMapTangentSpace:tt&&b.normalMapType===ch,metalnessMap:T,roughnessMap:S,anisotropy:G,anisotropyMap:lt,clearcoat:it,clearcoatMap:yt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Bt,iridescence:nt,iridescenceMap:ct,iridescenceThicknessMap:re,sheen:et,sheenColorMap:ee,sheenRoughnessMap:Gt,specularMap:Dt,specularColorMap:Ct,specularIntensityMap:qt,transmission:gt,transmissionMap:ce,thicknessMap:Te,gradientMap:Kt,opaque:b.transparent===!1&&b.blending===bi,alphaMap:xt,alphaTest:F,alphaHash:bt,combine:b.combine,mapUv:mt&&y(b.map.channel),aoMapUv:ut&&y(b.aoMap.channel),lightMapUv:Q&&y(b.lightMap.channel),bumpMapUv:at&&y(b.bumpMap.channel),normalMapUv:tt&&y(b.normalMap.channel),displacementMapUv:At&&y(b.displacementMap.channel),emissiveMapUv:j&&y(b.emissiveMap.channel),metalnessMapUv:T&&y(b.metalnessMap.channel),roughnessMapUv:S&&y(b.roughnessMap.channel),anisotropyMapUv:lt&&y(b.anisotropyMap.channel),clearcoatMapUv:yt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&y(b.sheenRoughnessMap.channel),specularMapUv:Dt&&y(b.specularMap.channel),specularColorMapUv:Ct&&y(b.specularColorMap.channel),specularIntensityMapUv:qt&&y(b.specularIntensityMap.channel),transmissionMapUv:ce&&y(b.transmissionMap.channel),thicknessMapUv:Te&&y(b.thicknessMap.channel),alphaMapUv:xt&&y(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(tt||G),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:zt,vertexUv2s:Ut,vertexUv3s:me,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(mt||xt),fog:!!C,useFog:b.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Me,flipSided:b.side===De,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Mt&&b.extensions.derivatives===!0,extensionFragDepth:Mt&&b.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(E,b),x(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function v(b){let E=g[b.type],R;if(E){let k=On[E];R=Gn.clone(k.uniforms)}else R=b.uniforms;return R}function w(b,E){let R;for(let k=0,O=l.length;k<O;k++){let C=l[k];if(C.cacheKey===E){R=C,++R.usedTimes;break}}return R===void 0&&(R=new z_(i,E,b,r),l.push(R)),R}function M(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),b.destroy()}}function A(b){c.remove(b)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:L}}function V_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function W_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,y,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),t++,m}function a(u,f,d,g,y,p){let m=o(u,f,d,g,y,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,y,p){let m=o(u,f,d,g,y,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||W_),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new id,i.set(n,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new pt};break;case"SpotLight":e={position:new I,direction:new I,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function Z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J_(i,t){let e=new $_,n=q_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new Wt,a=new Wt;function c(h,u){let f=0,d=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let y=0,p=0,m=0,_=0,x=0,v=0,w=0,M=0,A=0,L=0,b=0;h.sort(Z_);let E=u===!0?Math.PI:1;for(let k=0,O=h.length;k<O;k++){let C=h[k],D=C.color,N=C.intensity,W=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=D.r*N*E,d+=D.g*N*E,g+=D.b*N*E;else if(C.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(C.sh.coefficients[z],N);b++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){let $=C.shadow,H=n.get(C);H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,s.directionalShadow[y]=H,s.directionalShadowMap[y]=B,s.directionalShadowMatrix[y]=C.shadow.matrix,v++}s.directional[y]=z,y++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(N*E),z.distance=W,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,s.spot[m]=z;let $=C.shadow;if(C.map&&(s.spotLightMap[A]=C.map,A++,$.updateMatrices(C),C.castShadow&&L++),s.spotLightMatrix[m]=$.matrix,C.castShadow){let H=n.get(C);H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,s.spotShadow[m]=H,s.spotShadowMap[m]=B,M++}m++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),s.rectArea[_]=z,_++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity*E),z.distance=C.distance,z.decay=C.decay,C.castShadow){let $=C.shadow,H=n.get(C);H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,s.pointShadow[p]=H,s.pointShadowMap[p]=B,s.pointShadowMatrix[p]=C.shadow.matrix,w++}s.point[p]=z,p++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(N*E),z.groundColor.copy(C.groundColor).multiplyScalar(N*E),s.hemi[x]=z,x++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let R=s.hash;(R.directionalLength!==y||R.pointLength!==p||R.spotLength!==m||R.rectAreaLength!==_||R.hemiLength!==x||R.numDirectionalShadows!==v||R.numPointShadows!==w||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=M+A-L,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=b,R.directionalLength=y,R.pointLength=p,R.spotLength=m,R.rectAreaLength=_,R.hemiLength=x,R.numDirectionalShadows=v,R.numPointShadows=w,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=b,s.version=Y_++)}function l(h,u){let f=0,d=0,g=0,y=0,p=0,m=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let v=h[_];if(v.isDirectionalLight){let w=s.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=s.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let w=s.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=s.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=s.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function sd(i,t){let e=new J_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function K_(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new sd(i,t),e.set(r,[c])):o>=a.length?(c=new sd(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Rl=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new Pr,s=new st,r=new st,o=new ve,a=new Rl({depthPacking:qm}),c=new Cl,l={},h=e.maxTextureSize,u={[Ei]:De,[De]:Ei,[Me]:Me},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:j_,fragmentShader:Q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let m=this.type;this.render=function(M,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Bn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=m!==jn&&this.type===jn,C=m===jn&&this.type!==jn;for(let D=0,N=M.length;D<N;D++){let W=M[D],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();if(s.multiply(z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||O===!0||C===!0){let H=this.type!==jn?{minFilter:on,magFilter:on}:{};B.map!==null&&B.map.dispose(),B.map=new $e(s.x,s.y,H),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let $=B.getViewportCount();for(let H=0;H<$;H++){let q=B.getViewport(H);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(o),B.updateMatrices(W,H),n=B.getFrustum(),v(A,L,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===jn&&_(B,L),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,E,R)};function _(M,A){let L=t.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $e(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,L,d,y,null)}function x(M,A,L,b){let E=null,R=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)E=R;else if(E=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=E.uuid,O=A.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let D=C[O];D===void 0&&(D=E.clone(),C[O]=D,A.addEventListener("dispose",w)),E=D}if(E.visible=A.visible,E.wireframe=A.wireframe,b===jn?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=L}return E}function v(M,A,L,b,E){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===jn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let O=t.update(M),C=M.material;if(Array.isArray(C)){let D=O.groups;for(let N=0,W=D.length;N<W;N++){let B=D[N],z=C[B.materialIndex];if(z&&z.visible){let $=x(M,z,b,E);M.onBeforeShadow(i,M,A,L,O,$,B),i.renderBufferDirect(L,null,O,$,M,B),M.onAfterShadow(i,M,A,L,O,$,B)}}}else if(C.visible){let D=x(M,C,b,E);M.onBeforeShadow(i,M,A,L,O,D,null),i.renderBufferDirect(L,null,O,D,M,null),M.onAfterShadow(i,M,A,L,O,D,null)}}let k=M.children;for(let O=0,C=k.length;O<C;O++)v(k[O],A,L,b,E)}function w(M){M.target.removeEventListener("dispose",w);for(let L in l){let b=l[L],E=M.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function ev(i,t,e){let n=e.isWebGL2;function s(){let F=!1,bt=new ve,Mt=null,zt=new ve(0,0,0,0);return{setMask:function(Ut){Mt!==Ut&&!F&&(i.colorMask(Ut,Ut,Ut,Ut),Mt=Ut)},setLocked:function(Ut){F=Ut},setClear:function(Ut,me,ge,Ve,en){en===!0&&(Ut*=Ve,me*=Ve,ge*=Ve),bt.set(Ut,me,ge,Ve),zt.equals(bt)===!1&&(i.clearColor(Ut,me,ge,Ve),zt.copy(bt))},reset:function(){F=!1,Mt=null,zt.set(-1,0,0,0)}}}function r(){let F=!1,bt=null,Mt=null,zt=null;return{setTest:function(Ut){Ut?vt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Ut){bt!==Ut&&!F&&(i.depthMask(Ut),bt=Ut)},setFunc:function(Ut){if(Mt!==Ut){switch(Ut){case Am:i.depthFunc(i.NEVER);break;case Rm:i.depthFunc(i.ALWAYS);break;case Cm:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case Pm:i.depthFunc(i.EQUAL);break;case Im:i.depthFunc(i.GEQUAL);break;case Lm:i.depthFunc(i.GREATER);break;case Dm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){zt!==Ut&&(i.clearDepth(Ut),zt=Ut)},reset:function(){F=!1,bt=null,Mt=null,zt=null}}}function o(){let F=!1,bt=null,Mt=null,zt=null,Ut=null,me=null,ge=null,Ve=null,en=null;return{setTest:function(ye){F||(ye?vt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ye){bt!==ye&&!F&&(i.stencilMask(ye),bt=ye)},setFunc:function(ye,nn,Nn){(Mt!==ye||zt!==nn||Ut!==Nn)&&(i.stencilFunc(ye,nn,Nn),Mt=ye,zt=nn,Ut=Nn)},setOp:function(ye,nn,Nn){(me!==ye||ge!==nn||Ve!==Nn)&&(i.stencilOp(ye,nn,Nn),me=ye,ge=nn,Ve=Nn)},setLocked:function(ye){F=ye},setClear:function(ye){en!==ye&&(i.clearStencil(ye),en=ye)},reset:function(){F=!1,bt=null,Mt=null,zt=null,Ut=null,me=null,ge=null,Ve=null,en=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,y=[],p=null,m=!1,_=null,x=null,v=null,w=null,M=null,A=null,L=null,b=new pt(0,0,0),E=0,R=!1,k=null,O=null,C=null,D=null,N=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),B=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=z>=2);let H=null,q={},V=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),rt=new ve().fromArray(V),ft=new ve().fromArray(J);function dt(F,bt,Mt,zt){let Ut=new Uint8Array(4),me=i.createTexture();i.bindTexture(F,me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<Mt;ge++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(bt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(bt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return me}let Et={};Et[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),vt(i.DEPTH_TEST),c.setFunc(ia),j(!1),T(Fu),vt(i.CULL_FACE),tt(Bn);function vt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function mt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function St(F,bt){return d[F]!==bt?(i.bindFramebuffer(F,bt),d[F]=bt,n&&(F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt)),!0):!1}function U(F,bt){let Mt=y,zt=!1;if(F)if(Mt=g.get(bt),Mt===void 0&&(Mt=[],g.set(bt,Mt)),F.isWebGLMultipleRenderTargets){let Ut=F.texture;if(Mt.length!==Ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ge=Ut.length;me<ge;me++)Mt[me]=i.COLOR_ATTACHMENT0+me;Mt.length=Ut.length,zt=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,zt=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,zt=!0);zt&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function ut(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let Q={[Hi]:i.FUNC_ADD,[fm]:i.FUNC_SUBTRACT,[dm]:i.FUNC_REVERSE_SUBTRACT};if(n)Q[Hu]=i.MIN,Q[Gu]=i.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(Q[Hu]=F.MIN_EXT,Q[Gu]=F.MAX_EXT)}let at={[pm]:i.ZERO,[mm]:i.ONE,[gm]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[Mm]:i.SRC_ALPHA_SATURATE,[vm]:i.DST_COLOR,[xm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[bm]:i.ONE_MINUS_DST_COLOR,[_m]:i.ONE_MINUS_DST_ALPHA,[Sm]:i.CONSTANT_COLOR,[Em]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[wm]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(F,bt,Mt,zt,Ut,me,ge,Ve,en,ye){if(F===Bn){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),F!==um){if(F!==_||ye!==R){if((x!==Hi||M!==Hi)&&(i.blendEquation(i.FUNC_ADD),x=Hi,M=Hi),ye)switch(F){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,w=null,A=null,L=null,b.set(0,0,0),E=0,_=F,R=ye}return}Ut=Ut||bt,me=me||Mt,ge=ge||zt,(bt!==x||Ut!==M)&&(i.blendEquationSeparate(Q[bt],Q[Ut]),x=bt,M=Ut),(Mt!==v||zt!==w||me!==A||ge!==L)&&(i.blendFuncSeparate(at[Mt],at[zt],at[me],at[ge]),v=Mt,w=zt,A=me,L=ge),(Ve.equals(b)===!1||en!==E)&&(i.blendColor(Ve.r,Ve.g,Ve.b,en),b.copy(Ve),E=en),_=F,R=!1}function At(F,bt){F.side===Me?mt(i.CULL_FACE):vt(i.CULL_FACE);let Mt=F.side===De;bt&&(Mt=!Mt),j(Mt),F.blending===bi&&F.transparent===!1?tt(Bn):tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let zt=F.stencilWrite;l.setTest(zt),zt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),G(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){k!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),k=F)}function T(F){F!==lm?(vt(i.CULL_FACE),F!==O&&(F===Fu?i.cullFace(i.BACK):F===hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),O=F}function S(F){F!==C&&(B&&i.lineWidth(F),C=F)}function G(F,bt,Mt){F?(vt(i.POLYGON_OFFSET_FILL),(D!==bt||N!==Mt)&&(i.polygonOffset(bt,Mt),D=bt,N=Mt)):mt(i.POLYGON_OFFSET_FILL)}function it(F){F?vt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function nt(F){F===void 0&&(F=i.TEXTURE0+W-1),H!==F&&(i.activeTexture(F),H=F)}function et(F,bt,Mt){Mt===void 0&&(H===null?Mt=i.TEXTURE0+W-1:Mt=H);let zt=q[Mt];zt===void 0&&(zt={type:void 0,texture:void 0},q[Mt]=zt),(zt.type!==F||zt.texture!==bt)&&(H!==Mt&&(i.activeTexture(Mt),H=Mt),i.bindTexture(F,bt||Et[F]),zt.type=F,zt.texture=bt)}function gt(){let F=q[H];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(F){rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function ce(F){ft.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function Te(F,bt){let Mt=u.get(bt);Mt===void 0&&(Mt=new WeakMap,u.set(bt,Mt));let zt=Mt.get(F);zt===void 0&&(zt=i.getUniformBlockIndex(bt,F.name),Mt.set(F,zt))}function Kt(F,bt){let zt=u.get(bt).get(F);h.get(bt)!==zt&&(i.uniformBlockBinding(bt,zt,F.__bindingPointIndex),h.set(bt,zt))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},H=null,q={},d={},g=new WeakMap,y=[],p=null,m=!1,_=null,x=null,v=null,w=null,M=null,A=null,L=null,b=new pt(0,0,0),E=0,R=!1,k=null,O=null,C=null,D=null,N=null,rt.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:vt,disable:mt,bindFramebuffer:St,drawBuffers:U,useProgram:ut,setBlending:tt,setMaterial:At,setFlipSided:j,setCullFace:T,setLineWidth:S,setPolygonOffset:G,setScissorTest:it,activeTexture:nt,bindTexture:et,unbindTexture:gt,compressedTexImage2D:lt,compressedTexImage3D:yt,texImage2D:Dt,texImage3D:Ct,updateUBOMapping:Te,uniformBlockBinding:Kt,texStorage2D:ee,texStorage3D:Gt,texSubImage2D:Pt,texSubImage3D:Bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:re,scissor:qt,viewport:ce,reset:xt}}function nv(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return d?new OffscreenCanvas(T,S):ua("canvas")}function y(T,S,G,it){let nt=1;if((T.width>it||T.height>it)&&(nt=it/Math.max(T.width,T.height)),nt<1||S===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let et=S?ha:Math.floor,gt=et(nt*T.width),lt=et(nt*T.height);u===void 0&&(u=g(gt,lt));let yt=G?g(gt,lt):u;return yt.width=gt,yt.height=lt,yt.getContext("2d").drawImage(T,0,0,gt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+gt+"x"+lt+")."),yt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return yl(T.width)&&yl(T.height)}function m(T){return a?!1:T.wrapS!==Cn||T.wrapT!==Cn||T.minFilter!==on&&T.minFilter!==Mn}function _(T,S){return T.generateMipmaps&&S&&T.minFilter!==on&&T.minFilter!==Mn}function x(T){i.generateMipmap(T)}function v(T,S,G,it,nt=!1){if(a===!1)return S;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let et=S;if(S===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),S===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8)),S===i.RGBA){let gt=nt?oa:oe.getTransfer(it);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=gt===fe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function w(T,S,G){return _(T,G)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function M(T){return T===on||T===Vu||T===Rc?i.NEAREST:i.LINEAR}function A(T){let S=T.target;S.removeEventListener("dispose",A),b(S),S.isVideoTexture&&h.delete(S)}function L(T){let S=T.target;S.removeEventListener("dispose",L),R(S)}function b(T){let S=n.get(T);if(S.__webglInit===void 0)return;let G=T.source,it=f.get(G);if(it){let nt=it[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(T),Object.keys(it).length===0&&f.delete(G)}n.remove(T)}function E(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let G=T.source,it=f.get(G);delete it[S.__cacheKey],o.memory.textures--}function R(T){let S=T.texture,G=n.get(T),it=n.get(S);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(G.__webglFramebuffer[nt]))for(let et=0;et<G.__webglFramebuffer[nt].length;et++)i.deleteFramebuffer(G.__webglFramebuffer[nt][et]);else i.deleteFramebuffer(G.__webglFramebuffer[nt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[nt])}else{if(Array.isArray(G.__webglFramebuffer))for(let nt=0;nt<G.__webglFramebuffer.length;nt++)i.deleteFramebuffer(G.__webglFramebuffer[nt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let nt=0;nt<G.__webglColorRenderbuffer.length;nt++)G.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[nt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let nt=0,et=S.length;nt<et;nt++){let gt=n.get(S[nt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(S[nt])}n.remove(S),n.remove(T)}let k=0;function O(){k=0}function C(){let T=k;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function D(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function N(T,S){let G=n.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){let it=T.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(G,T,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function W(T,S){let G=n.get(T);if(T.version>0&&G.__version!==T.version){rt(G,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function B(T,S){let G=n.get(T);if(T.version>0&&G.__version!==T.version){rt(G,T,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(T,S){let G=n.get(T);if(T.version>0&&G.__version!==T.version){ft(G,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let $={[ni]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},H={[on]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Om]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},q={[Zm]:i.NEVER,[e0]:i.ALWAYS,[Jm]:i.LESS,[Ud]:i.LEQUAL,[Km]:i.EQUAL,[t0]:i.GEQUAL,[jm]:i.GREATER,[Qm]:i.NOTEQUAL};function V(T,S,G){if(G?(i.texParameteri(T,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,$[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,H[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,H[S.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==Cn||S.wrapT!==Cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,M(S.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==on&&S.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===on||S.minFilter!==Rc&&S.minFilter!==Ar||S.type===vi&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===un&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function J(T,S){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",A));let it=S.source,nt=f.get(it);nt===void 0&&(nt={},f.set(it,nt));let et=D(S);if(et!==T.__cacheKey){nt[et]===void 0&&(nt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[et].usedTimes++;let gt=nt[T.__cacheKey];gt!==void 0&&(nt[T.__cacheKey].usedTimes--,gt.usedTimes===0&&E(S)),T.__cacheKey=et,T.__webglTexture=nt[et].texture}return G}function rt(T,S,G){let it=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=i.TEXTURE_3D);let nt=J(T,S),et=S.source;e.bindTexture(it,T.__webglTexture,i.TEXTURE0+G);let gt=n.get(et);if(et.version!==gt.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let lt=oe.getPrimaries(oe.workingColorSpace),yt=S.colorSpace===Sn?null:oe.getPrimaries(S.colorSpace),Pt=S.colorSpace===Sn||lt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Bt=m(S)&&p(S.image)===!1,ct=y(S.image,Bt,!1,s.maxTextureSize);ct=j(S,ct);let re=p(ct)||a,ee=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),Dt=v(S.internalFormat,ee,Gt,S.colorSpace,S.isVideoTexture);V(it,S,re);let Ct,qt=S.mipmaps,ce=a&&S.isVideoTexture!==!0&&Dt!==Ld,Te=gt.__version===void 0||nt===!0,Kt=w(S,ct,re);if(S.isDepthTexture)Dt=i.DEPTH_COMPONENT,a?S.type===vi?Dt=i.DEPTH_COMPONENT32F:S.type===_i?Dt=i.DEPTH_COMPONENT24:S.type===Wi?Dt=i.DEPTH24_STENCIL8:Dt=i.DEPTH_COMPONENT16:S.type===vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Xi&&Dt===i.DEPTH_COMPONENT&&S.type!==ah&&S.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=_i,Gt=r.convert(S.type)),S.format===Fs&&Dt===i.DEPTH_COMPONENT&&(Dt=i.DEPTH_STENCIL,S.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Wi,Gt=r.convert(S.type))),Te&&(ce?e.texStorage2D(i.TEXTURE_2D,1,Dt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,ee,Gt,null));else if(S.isDataTexture)if(qt.length>0&&re){ce&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Dt,qt[0].width,qt[0].height);for(let xt=0,F=qt.length;xt<F;xt++)Ct=qt[xt],ce?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,ee,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,xt,Dt,Ct.width,Ct.height,0,ee,Gt,Ct.data);S.generateMipmaps=!1}else ce?(Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Dt,ct.width,ct.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,ee,Gt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,ee,Gt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ce&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Dt,qt[0].width,qt[0].height,ct.depth);for(let xt=0,F=qt.length;xt<F;xt++)Ct=qt[xt],S.format!==Pn?ee!==null?ce?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,ct.depth,ee,Ct.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Dt,Ct.width,Ct.height,ct.depth,0,Ct.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,ct.depth,ee,Gt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Dt,Ct.width,Ct.height,ct.depth,0,ee,Gt,Ct.data)}else{ce&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Dt,qt[0].width,qt[0].height);for(let xt=0,F=qt.length;xt<F;xt++)Ct=qt[xt],S.format!==Pn?ee!==null?ce?e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,ee,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Dt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,ee,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,xt,Dt,Ct.width,Ct.height,0,ee,Gt,Ct.data)}else if(S.isDataArrayTexture)ce?(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Dt,ct.width,ct.height,ct.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,ee,Gt,ct.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ct.width,ct.height,ct.depth,0,ee,Gt,ct.data);else if(S.isData3DTexture)ce?(Te&&e.texStorage3D(i.TEXTURE_3D,Kt,Dt,ct.width,ct.height,ct.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,ee,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ct.width,ct.height,ct.depth,0,ee,Gt,ct.data);else if(S.isFramebufferTexture){if(Te)if(ce)e.texStorage2D(i.TEXTURE_2D,Kt,Dt,ct.width,ct.height);else{let xt=ct.width,F=ct.height;for(let bt=0;bt<Kt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Dt,xt,F,0,ee,Gt,null),xt>>=1,F>>=1}}else if(qt.length>0&&re){ce&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Dt,qt[0].width,qt[0].height);for(let xt=0,F=qt.length;xt<F;xt++)Ct=qt[xt],ce?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ee,Gt,Ct):e.texImage2D(i.TEXTURE_2D,xt,Dt,ee,Gt,Ct);S.generateMipmaps=!1}else ce?(Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Dt,ct.width,ct.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,Gt,ct)):e.texImage2D(i.TEXTURE_2D,0,Dt,ee,Gt,ct);_(S,re)&&x(it),gt.__version=et.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ft(T,S,G){if(S.image.length!==6)return;let it=J(T,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);let et=n.get(nt);if(nt.version!==et.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let gt=oe.getPrimaries(oe.workingColorSpace),lt=S.colorSpace===Sn?null:oe.getPrimaries(S.colorSpace),yt=S.colorSpace===Sn||gt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,ct=[];for(let xt=0;xt<6;xt++)!Pt&&!Bt?ct[xt]=y(S.image[xt],!1,!0,s.maxCubemapSize):ct[xt]=Bt?S.image[xt].image:S.image[xt],ct[xt]=j(S,ct[xt]);let re=ct[0],ee=p(re)||a,Gt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),Ct=v(S.internalFormat,Gt,Dt,S.colorSpace),qt=a&&S.isVideoTexture!==!0,ce=et.__version===void 0||it===!0,Te=w(S,re,ee);V(i.TEXTURE_CUBE_MAP,S,ee);let Kt;if(Pt){qt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ct,re.width,re.height);for(let xt=0;xt<6;xt++){Kt=ct[xt].mipmaps;for(let F=0;F<Kt.length;F++){let bt=Kt[F];S.format!==Pn?Gt!==null?qt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F,0,0,bt.width,bt.height,Gt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F,Ct,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F,0,0,bt.width,bt.height,Gt,Dt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F,Ct,bt.width,bt.height,0,Gt,Dt,bt.data)}}}else{Kt=S.mipmaps,qt&&ce&&(Kt.length>0&&Te++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ct,ct[0].width,ct[0].height));for(let xt=0;xt<6;xt++)if(Bt){qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ct[xt].width,ct[xt].height,Gt,Dt,ct[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Ct,ct[xt].width,ct[xt].height,0,Gt,Dt,ct[xt].data);for(let F=0;F<Kt.length;F++){let Mt=Kt[F].image[xt].image;qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F+1,0,0,Mt.width,Mt.height,Gt,Dt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F+1,Ct,Mt.width,Mt.height,0,Gt,Dt,Mt.data)}}else{qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Gt,Dt,ct[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Ct,Gt,Dt,ct[xt]);for(let F=0;F<Kt.length;F++){let bt=Kt[F];qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F+1,0,0,Gt,Dt,bt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,F+1,Ct,Gt,Dt,bt.image[xt])}}}_(S,ee)&&x(i.TEXTURE_CUBE_MAP),et.__version=nt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function dt(T,S,G,it,nt,et){let gt=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),yt=v(G.internalFormat,gt,lt,G.colorSpace);if(!n.get(S).__hasExternalTextures){let Bt=Math.max(1,S.width>>et),ct=Math.max(1,S.height>>et);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,et,yt,Bt,ct,S.depth,0,gt,lt,null):e.texImage2D(nt,et,yt,Bt,ct,0,gt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),tt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,n.get(G).__webglTexture,0,at(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,n.get(G).__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(T,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let it=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(G||tt(S)){let nt=S.depthTexture;nt&&nt.isDepthTexture&&(nt.type===vi?it=i.DEPTH_COMPONENT32F:nt.type===_i&&(it=i.DEPTH_COMPONENT24));let et=at(S);tt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,it,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,et,it,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let it=at(S);G&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,S.width,S.height):tt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let it=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let nt=0;nt<it.length;nt++){let et=it[nt],gt=r.convert(et.format,et.colorSpace),lt=r.convert(et.type),yt=v(et.internalFormat,gt,lt,et.colorSpace),Pt=at(S);G&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,yt,S.width,S.height):tt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let it=n.get(S.depthTexture).__webglTexture,nt=at(S);if(S.depthTexture.format===Xi)tt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===Fs)tt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function mt(T){let S=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");vt(S.__webglFramebuffer,T)}else if(G){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]=i.createRenderbuffer(),Et(S.__webglDepthbuffer[it],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Et(S.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(T,S,G){let it=n.get(T);S!==void 0&&dt(it.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&mt(T)}function U(T){let S=T.texture,G=n.get(T),it=n.get(S);T.addEventListener("dispose",L),T.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=S.version,o.memory.textures++);let nt=T.isWebGLCubeRenderTarget===!0,et=T.isWebGLMultipleRenderTargets===!0,gt=p(T)||a;if(nt){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)G.__webglFramebuffer[lt][yt]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(et)if(s.drawBuffers){let lt=T.texture;for(let yt=0,Pt=lt.length;yt<Pt;yt++){let Bt=n.get(lt[yt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&tt(T)===!1){let lt=et?S:[S];G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<lt.length;yt++){let Pt=lt[yt];G.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);let Bt=r.convert(Pt.format,Pt.colorSpace),ct=r.convert(Pt.type),re=v(Pt.internalFormat,Bt,ct,Pt.colorSpace,T.isXRRenderTarget===!0),ee=at(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),V(i.TEXTURE_CUBE_MAP,S,gt);for(let lt=0;lt<6;lt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)dt(G.__webglFramebuffer[lt][yt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt);else dt(G.__webglFramebuffer[lt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);_(S,gt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){let lt=T.texture;for(let yt=0,Pt=lt.length;yt<Pt;yt++){let Bt=lt[yt],ct=n.get(Bt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),V(i.TEXTURE_2D,Bt,gt),dt(G.__webglFramebuffer,T,Bt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),_(Bt,gt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,it.__webglTexture),V(lt,S,gt),a&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)dt(G.__webglFramebuffer[yt],T,S,i.COLOR_ATTACHMENT0,lt,yt);else dt(G.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,lt,0);_(S,gt)&&x(lt),e.unbindTexture()}T.depthBuffer&&mt(T)}function ut(T){let S=p(T)||a,G=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let it=0,nt=G.length;it<nt;it++){let et=G[it];if(_(et,S)){let gt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,lt=n.get(et).__webglTexture;e.bindTexture(gt,lt),x(gt),e.unbindTexture()}}}function Q(T){if(a&&T.samples>0&&tt(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],G=T.width,it=T.height,nt=i.COLOR_BUFFER_BIT,et=[],gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(T),yt=T.isWebGLMultipleRenderTargets===!0;if(yt)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){et.push(i.COLOR_ATTACHMENT0+Pt),T.depthBuffer&&et.push(gt);let Bt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Bt===!1&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Pt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[gt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[gt])),yt){let ct=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,nt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Pt]);let Bt=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function at(T){return Math.min(s.maxSamples,T.samples)}function tt(T){let S=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function j(T,S){let G=T.colorSpace,it=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===gl||G!==ii&&G!==Sn&&(oe.getTransfer(G)===fe?a===!1?t.has("EXT_sRGB")===!0&&it===Pn?(T.format=gl,T.minFilter=Mn,T.generateMipmaps=!1):S=fa.sRGBToLinear(S):(it!==Pn||nt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=N,this.setTexture2DArray=W,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=St,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=tt}function iv(i,t,e){let n=e.isWebGL2;function s(r,o=Sn){let a,c=oe.getTransfer(o);if(r===Si)return i.UNSIGNED_BYTE;if(r===Ad)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Rd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Fm)return i.BYTE;if(r===Bm)return i.SHORT;if(r===ah)return i.UNSIGNED_SHORT;if(r===wd)return i.INT;if(r===_i)return i.UNSIGNED_INT;if(r===vi)return i.FLOAT;if(r===un)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===zm)return i.ALPHA;if(r===Pn)return i.RGBA;if(r===Hm)return i.LUMINANCE;if(r===Gm)return i.LUMINANCE_ALPHA;if(r===Xi)return i.DEPTH_COMPONENT;if(r===Fs)return i.DEPTH_STENCIL;if(r===gl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Vm)return i.RED;if(r===Cd)return i.RED_INTEGER;if(r===Wm)return i.RG;if(r===Pd)return i.RG_INTEGER;if(r===Id)return i.RGBA_INTEGER;if(r===Cc||r===Pc||r===Ic||r===Lc)if(c===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ic)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Pc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ic)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wu||r===Xu||r===$u||r===qu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Wu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$u)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ld)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Yu||r===Zu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Yu)return c===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Zu)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ju||r===Ku||r===ju||r===Qu||r===tf||r===ef||r===nf||r===sf||r===rf||r===of||r===af||r===cf||r===lf||r===hf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ju)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ku)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ju)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Qu)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===tf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ef)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===rf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===of)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===af)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===hf)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Dc||r===uf||r===ff)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Dc)return c===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===uf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ff)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xm||r===df||r===pf||r===mf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Dc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===df)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===pf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===mf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Wi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Pl=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Il=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=e.getContextAttributes(),p=null,m=null,_=[],x=[],v=new st,w=null,M=new Le;M.layers.enable(1),M.viewport=new ve;let A=new Le;A.layers.enable(2),A.viewport=new ve;let L=[M,A],b=new Pl;b.layers.enable(1),b.layers.enable(2);let E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=_[V];return J===void 0&&(J=new Sr,_[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=_[V];return J===void 0&&(J=new Sr,_[V]=J),J.getGripSpace()},this.getHand=function(V){let J=_[V];return J===void 0&&(J=new Sr,_[V]=J),J.getHandSpace()};function k(V){let J=x.indexOf(V.inputSource);if(J===-1)return;let rt=_[J];rt!==void 0&&(rt.update(V.inputSource,V.frame,l||o),rt.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",C);for(let V=0;V<_.length;V++){let J=x[V];J!==null&&(x[V]=null,_[V].disconnect(J))}E=null,R=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",C),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new $e(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let J=null,rt=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Fs:Xi,rt=y.stencil?Wi:_i);let dt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new $e(f.textureWidth,f.textureHeight,{format:Pn,type:Si,depthTexture:new va(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Et=t.properties.get(m);Et.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(V){for(let J=0;J<V.removed.length;J++){let rt=V.removed[J],ft=x.indexOf(rt);ft>=0&&(x[ft]=null,_[ft].disconnect(rt))}for(let J=0;J<V.added.length;J++){let rt=V.added[J],ft=x.indexOf(rt);if(ft===-1){for(let Et=0;Et<_.length;Et++)if(Et>=x.length){x.push(rt),ft=Et;break}else if(x[Et]===null){x[Et]=rt,ft=Et;break}if(ft===-1)break}let dt=_[ft];dt&&dt.connect(rt)}}let D=new I,N=new I;function W(V,J,rt){D.setFromMatrixPosition(J.matrixWorld),N.setFromMatrixPosition(rt.matrixWorld);let ft=D.distanceTo(N),dt=J.projectionMatrix.elements,Et=rt.projectionMatrix.elements,vt=dt[14]/(dt[10]-1),mt=dt[14]/(dt[10]+1),St=(dt[9]+1)/dt[5],U=(dt[9]-1)/dt[5],ut=(dt[8]-1)/dt[0],Q=(Et[8]+1)/Et[0],at=vt*ut,tt=vt*Q,At=ft/(-ut+Q),j=At*-ut;J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(j),V.translateZ(At),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let T=vt+At,S=mt+At,G=at-j,it=tt+(ft-j),nt=St*mt/S*T,et=U*mt/S*T;V.projectionMatrix.makePerspective(G,it,nt,et,T,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function B(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;b.near=A.near=M.near=V.near,b.far=A.far=M.far=V.far,(E!==b.near||R!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,R=b.far);let J=V.parent,rt=b.cameras;B(b,J);for(let ft=0;ft<rt.length;ft++)B(rt[ft],J);rt.length===2?W(b,M,A):b.projectionMatrix.copy(M.projectionMatrix),z(V,b,J)};function z(V,J,rt){rt===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(rt.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Rr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)};let $=null;function H(V,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let ft=!1;rt.length!==b.cameras.length&&(b.cameras.length=0,ft=!0);for(let dt=0;dt<rt.length;dt++){let Et=rt[dt],vt=null;if(d!==null)vt=d.getViewport(Et);else{let St=u.getViewSubImage(f,Et);vt=St.viewport,dt===0&&(t.setRenderTargetTextures(m,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(m))}let mt=L[dt];mt===void 0&&(mt=new Le,mt.layers.enable(dt),mt.viewport=new ve,L[dt]=mt),mt.matrix.fromArray(Et.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Et.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(vt.x,vt.y,vt.width,vt.height),dt===0&&(b.matrix.copy(mt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ft===!0&&b.cameras.push(mt)}}for(let rt=0;rt<_.length;rt++){let ft=x[rt],dt=_[rt];ft!==null&&dt!==void 0&&dt.update(ft,J,l||o)}$&&$(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let q=new Fd;q.setAnimationLoop(H),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}};function rv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Od(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===De&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===De&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*x,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===De&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,x){let v=x.program;n.uniformBlockBinding(_,v)}function l(_,x){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",p));let w=x.program;n.updateUBOMapping(_,w);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let x=u();_.__bindingPointIndex=x;let v=i.createBuffer(),w=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,A=v.length;M<A;M++){let L=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,E=L.length;b<E;b++){let R=L[b];if(d(R,M,b,w)===!0){let k=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],C=0;for(let D=0;D<O.length;D++){let N=O[D],W=y(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+C,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,v,w){let M=_.value,A=x+"_"+v;if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:w[A]=M.clone(),!0;{let L=w[A];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return w[A]=M,!0}else if(L.equals(M)===!1)return L.copy(M),!0}return!1}function g(_){let x=_.uniforms,v=0,w=16;for(let A=0,L=x.length;A<L;A++){let b=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,R=b.length;E<R;E++){let k=b[E],O=Array.isArray(k.value)?k.value:[k.value];for(let C=0,D=O.length;C<D;C++){let N=O[C],W=y(N),B=v%w;B!==0&&w-B<W.boundary&&(v+=w-B),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=W.storage}}}let M=v%w;return M>0&&(v+=w-M),_.__size=v,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){let x=_.target;x.removeEventListener("dispose",p);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ir=class{constructor(t={}){let{canvas:e=g0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let x=this,v=!1,w=0,M=0,A=null,L=-1,b=null,E=new ve,R=new ve,k=null,O=new pt(0),C=0,D=e.width,N=e.height,W=1,B=null,z=null,$=new ve(0,0,D,N),H=new ve(0,0,D,N),q=!1,V=new Pr,J=!1,rt=!1,ft=null,dt=new Wt,Et=new st,vt=new I,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return A===null?W:1}let U=n;function ut(P,X){for(let Z=0;Z<P.length;Z++){let K=P[Z],Y=e.getContext(K,X);if(Y!==null)return Y}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let X=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&X.shift(),U=ut(X,P),U===null)throw ut(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,at,tt,At,j,T,S,G,it,nt,et,gt,lt,yt,Pt,Bt,ct,re,ee,Gt,Dt,Ct,qt,ce;function Te(){Q=new Tx(U),at=new _x(U,Q,t),Q.init(at),Ct=new iv(U,Q,at),tt=new ev(U,Q,at),At=new Rx(U),j=new V_,T=new nv(U,Q,tt,j,at,Ct,At),S=new bx(x),G=new Ex(x),it=new N0(U,at),qt=new yx(U,Q,it,at),nt=new wx(U,it,At,qt),et=new Lx(U,nt,it,At),ee=new Ix(U,at,T),Bt=new vx(j),gt=new G_(x,S,G,Q,at,qt,Bt),lt=new rv(x,j),yt=new X_,Pt=new K_(Q,at),re=new gx(x,S,G,tt,et,f,c),ct=new tv(x,et,at),ce=new ov(U,At,at,tt),Gt=new xx(U,Q,At,at),Dt=new Ax(U,Q,At,at),At.programs=gt.programs,x.capabilities=at,x.extensions=Q,x.properties=j,x.renderLists=yt,x.shadowMap=ct,x.state=tt,x.info=At}Te();let Kt=new Il(x,U);this.xr=Kt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(P){P!==void 0&&(W=P,this.setSize(D,N,!1))},this.getSize=function(P){return P.set(D,N)},this.setSize=function(P,X,Z=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,N=X,e.width=Math.floor(P*W),e.height=Math.floor(X*W),Z===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(D*W,N*W).floor()},this.setDrawingBufferSize=function(P,X,Z){D=P,N=X,W=Z,e.width=Math.floor(P*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,X,Z,K){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,X,Z,K),tt.viewport(E.copy($).multiplyScalar(W).floor())},this.getScissor=function(P){return P.copy(H)},this.setScissor=function(P,X,Z,K){P.isVector4?H.set(P.x,P.y,P.z,P.w):H.set(P,X,Z,K),tt.scissor(R.copy(H).multiplyScalar(W).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(P){tt.setScissorTest(q=P)},this.setOpaqueSort=function(P){B=P},this.setTransparentSort=function(P){z=P},this.getClearColor=function(P){return P.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(P=!0,X=!0,Z=!0){let K=0;if(P){let Y=!1;if(A!==null){let Tt=A.texture.format;Y=Tt===Id||Tt===Pd||Tt===Cd}if(Y){let Tt=A.texture.type,It=Tt===Si||Tt===_i||Tt===ah||Tt===Wi||Tt===Ad||Tt===Rd,Ot=re.getClearColor(),Ht=re.getClearAlpha(),Jt=Ot.r,Vt=Ot.g,$t=Ot.b;It?(d[0]=Jt,d[1]=Vt,d[2]=$t,d[3]=Ht,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=Jt,g[1]=Vt,g[2]=$t,g[3]=Ht,U.clearBufferiv(U.COLOR,0,g))}else K|=U.COLOR_BUFFER_BIT}X&&(K|=U.DEPTH_BUFFER_BIT),Z&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),yt.dispose(),Pt.dispose(),j.dispose(),S.dispose(),G.dispose(),et.dispose(),qt.dispose(),ce.dispose(),gt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",en),Kt.removeEventListener("sessionend",ye),ft&&(ft.dispose(),ft=null),nn.stop()};function xt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let P=At.autoReset,X=ct.enabled,Z=ct.autoUpdate,K=ct.needsUpdate,Y=ct.type;Te(),At.autoReset=P,ct.enabled=X,ct.autoUpdate=Z,ct.needsUpdate=K,ct.type=Y}function bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Mt(P){let X=P.target;X.removeEventListener("dispose",Mt),zt(X)}function zt(P){Ut(P),j.remove(P)}function Ut(P){let X=j.get(P).programs;X!==void 0&&(X.forEach(function(Z){gt.releaseProgram(Z)}),P.isShaderMaterial&&gt.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,Z,K,Y,Tt){X===null&&(X=mt);let It=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=Kp(P,X,Z,K,Y);tt.setMaterial(K,It);let Ht=Z.index,Jt=1;if(K.wireframe===!0){if(Ht=nt.getWireframeAttribute(Z),Ht===void 0)return;Jt=2}let Vt=Z.drawRange,$t=Z.attributes.position,Ce=Vt.start*Jt,dn=(Vt.start+Vt.count)*Jt;Tt!==null&&(Ce=Math.max(Ce,Tt.start*Jt),dn=Math.min(dn,(Tt.start+Tt.count)*Jt)),Ht!==null?(Ce=Math.max(Ce,0),dn=Math.min(dn,Ht.count)):$t!=null&&(Ce=Math.max(Ce,0),dn=Math.min(dn,$t.count));let We=dn-Ce;if(We<0||We===1/0)return;qt.setup(Y,K,Ot,Z,Ht);let $n,be=Gt;if(Ht!==null&&($n=it.get(Ht),be=Dt,be.setIndex($n)),Y.isMesh)K.wireframe===!0?(tt.setLineWidth(K.wireframeLinewidth*St()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(Y.isLine){let jt=K.linewidth;jt===void 0&&(jt=1),tt.setLineWidth(jt*St()),Y.isLineSegments?be.setMode(U.LINES):Y.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else Y.isPoints?be.setMode(U.POINTS):Y.isSprite&&be.setMode(U.TRIANGLES);if(Y.isBatchedMesh)be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)be.renderInstances(Ce,We,Y.count);else if(Z.isInstancedBufferGeometry){let jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Sc=Math.min(Z.instanceCount,jt);be.renderInstances(Ce,We,Sc)}else be.render(Ce,We)};function me(P,X,Z){P.transparent===!0&&P.side===Me&&P.forceSinglePass===!1?(P.side=De,P.needsUpdate=!0,Mo(P,X,Z),P.side=Ei,P.needsUpdate=!0,Mo(P,X,Z),P.side=Me):Mo(P,X,Z)}this.compile=function(P,X,Z=null){Z===null&&(Z=P),p=Pt.get(Z),p.init(),_.push(p),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==Z&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(x._useLegacyLights);let K=new Set;return P.traverse(function(Y){let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Ot=Tt[It];me(Ot,Z,Y),K.add(Ot)}else me(Tt,Z,Y),K.add(Tt)}),_.pop(),p=null,K},this.compileAsync=function(P,X,Z=null){let K=this.compile(P,X,Z);return new Promise(Y=>{function Tt(){if(K.forEach(function(It){j.get(It).currentProgram.isReady()&&K.delete(It)}),K.size===0){Y(P);return}setTimeout(Tt,10)}Q.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ge=null;function Ve(P){ge&&ge(P)}function en(){nn.stop()}function ye(){nn.start()}let nn=new Fd;nn.setAnimationLoop(Ve),typeof self!="undefined"&&nn.setContext(self),this.setAnimationLoop=function(P){ge=P,Kt.setAnimationLoop(P),P===null?nn.stop():nn.start()},Kt.addEventListener("sessionstart",en),Kt.addEventListener("sessionend",ye),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(X),X=Kt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,X,A),p=Pt.get(P,_.length),p.init(),_.push(p),dt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V.setFromProjectionMatrix(dt),rt=this.localClippingEnabled,J=Bt.init(this.clippingPlanes,rt),y=yt.get(P,m.length),y.init(),m.push(y),Nn(P,X,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(B,z),this.info.render.frame++,J===!0&&Bt.beginShadows();let Z=p.state.shadowsArray;if(ct.render(Z,P,X),J===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(y,P),p.setupLights(x._useLegacyLights),X.isArrayCamera){let K=X.cameras;for(let Y=0,Tt=K.length;Y<Tt;Y++){let It=K[Y];Iu(y,P,It,It.viewport)}}else Iu(y,P,X);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(x,P,X),qt.resetDefaultState(),L=-1,b=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Nn(P,X,Z,K){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){K&&vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(dt);let It=et.update(P),Ot=P.material;Ot.visible&&y.push(P,It,Ot,Z,vt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){let It=et.update(P),Ot=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),vt.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),vt.copy(It.boundingSphere.center)),vt.applyMatrix4(P.matrixWorld).applyMatrix4(dt)),Array.isArray(Ot)){let Ht=It.groups;for(let Jt=0,Vt=Ht.length;Jt<Vt;Jt++){let $t=Ht[Jt],Ce=Ot[$t.materialIndex];Ce&&Ce.visible&&y.push(P,It,Ce,Z,vt.z,$t)}}else Ot.visible&&y.push(P,It,Ot,Z,vt.z,null)}}let Tt=P.children;for(let It=0,Ot=Tt.length;It<Ot;It++)Nn(Tt[It],X,Z,K)}function Iu(P,X,Z,K){let Y=P.opaque,Tt=P.transmissive,It=P.transparent;p.setupLightsView(Z),J===!0&&Bt.setGlobalState(x.clippingPlanes,Z),Tt.length>0&&Jp(Y,Tt,X,Z),K&&tt.viewport(E.copy(K)),Y.length>0&&bo(Y,X,Z),Tt.length>0&&bo(Tt,X,Z),It.length>0&&bo(It,X,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Jp(P,X,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Tt=at.isWebGL2;ft===null&&(ft=new $e(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?un:Si,minFilter:Ar,samples:Tt?4:0})),x.getDrawingBufferSize(Et),Tt?ft.setSize(Et.x,Et.y):ft.setSize(ha(Et.x),ha(Et.y));let It=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(O),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let Ot=x.toneMapping;x.toneMapping=Mi,bo(P,Z,K),T.updateMultisampleRenderTarget(ft),T.updateRenderTargetMipmap(ft);let Ht=!1;for(let Jt=0,Vt=X.length;Jt<Vt;Jt++){let $t=X[Jt],Ce=$t.object,dn=$t.geometry,We=$t.material,$n=$t.group;if(We.side===Me&&Ce.layers.test(K.layers)){let be=We.side;We.side=De,We.needsUpdate=!0,Lu(Ce,Z,K,dn,We,$n),We.side=be,We.needsUpdate=!0,Ht=!0}}Ht===!0&&(T.updateMultisampleRenderTarget(ft),T.updateRenderTargetMipmap(ft)),x.setRenderTarget(It),x.setClearColor(O,C),x.toneMapping=Ot}function bo(P,X,Z){let K=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Tt=P.length;Y<Tt;Y++){let It=P[Y],Ot=It.object,Ht=It.geometry,Jt=K===null?It.material:K,Vt=It.group;Ot.layers.test(Z.layers)&&Lu(Ot,X,Z,Ht,Jt,Vt)}}function Lu(P,X,Z,K,Y,Tt){P.onBeforeRender(x,X,Z,K,Y,Tt),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(x,X,Z,K,P,Tt),Y.transparent===!0&&Y.side===Me&&Y.forceSinglePass===!1?(Y.side=De,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,K,Y,P,Tt),Y.side=Ei,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,K,Y,P,Tt),Y.side=Me):x.renderBufferDirect(Z,X,K,Y,P,Tt),P.onAfterRender(x,X,Z,K,Y,Tt)}function Mo(P,X,Z){X.isScene!==!0&&(X=mt);let K=j.get(P),Y=p.state.lights,Tt=p.state.shadowsArray,It=Y.state.version,Ot=gt.getParameters(P,Y.state,Tt,X,Z),Ht=gt.getProgramCacheKey(Ot),Jt=K.programs;K.environment=P.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(P.isMeshStandardMaterial?G:S).get(P.envMap||K.environment),Jt===void 0&&(P.addEventListener("dispose",Mt),Jt=new Map,K.programs=Jt);let Vt=Jt.get(Ht);if(Vt!==void 0){if(K.currentProgram===Vt&&K.lightsStateVersion===It)return Uu(P,Ot),Vt}else Ot.uniforms=gt.getUniforms(P),P.onBuild(Z,Ot,x),P.onBeforeCompile(Ot,x),Vt=gt.acquireProgram(Ot,Ht),Jt.set(Ht,Vt),K.uniforms=Ot.uniforms;let $t=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($t.clippingPlanes=Bt.uniform),Uu(P,Ot),K.needsLights=Qp(P),K.lightsStateVersion=It,K.needsLights&&($t.ambientLightColor.value=Y.state.ambient,$t.lightProbe.value=Y.state.probe,$t.directionalLights.value=Y.state.directional,$t.directionalLightShadows.value=Y.state.directionalShadow,$t.spotLights.value=Y.state.spot,$t.spotLightShadows.value=Y.state.spotShadow,$t.rectAreaLights.value=Y.state.rectArea,$t.ltc_1.value=Y.state.rectAreaLTC1,$t.ltc_2.value=Y.state.rectAreaLTC2,$t.pointLights.value=Y.state.point,$t.pointLightShadows.value=Y.state.pointShadow,$t.hemisphereLights.value=Y.state.hemi,$t.directionalShadowMap.value=Y.state.directionalShadowMap,$t.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$t.spotShadowMap.value=Y.state.spotShadowMap,$t.spotLightMatrix.value=Y.state.spotLightMatrix,$t.spotLightMap.value=Y.state.spotLightMap,$t.pointShadowMap.value=Y.state.pointShadowMap,$t.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Vt,K.uniformsList=null,Vt}function Du(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=ks.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Uu(P,X){let Z=j.get(P);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Kp(P,X,Z,K,Y){X.isScene!==!0&&(X=mt),T.resetTextureUnits();let Tt=X.fog,It=K.isMeshStandardMaterial?X.environment:null,Ot=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ii,Ht=(K.isMeshStandardMaterial?G:S).get(K.envMap||It),Jt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$t=!!Z.morphAttributes.position,Ce=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,We=Mi;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(We=x.toneMapping);let $n=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=$n!==void 0?$n.length:0,jt=j.get(K),Sc=p.state.lights;if(J===!0&&(rt===!0||P!==b)){let vn=P===b&&K.id===L;Bt.setState(K,P,vn)}let we=!1;K.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Sc.state.version||jt.outputColorSpace!==Ot||Y.isBatchedMesh&&jt.batching===!1||!Y.isBatchedMesh&&jt.batching===!0||Y.isInstancedMesh&&jt.instancing===!1||!Y.isInstancedMesh&&jt.instancing===!0||Y.isSkinnedMesh&&jt.skinning===!1||!Y.isSkinnedMesh&&jt.skinning===!0||Y.isInstancedMesh&&jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&jt.instancingColor===!1&&Y.instanceColor!==null||jt.envMap!==Ht||K.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Bt.numPlanes||jt.numIntersection!==Bt.numIntersection)||jt.vertexAlphas!==Jt||jt.vertexTangents!==Vt||jt.morphTargets!==$t||jt.morphNormals!==Ce||jt.morphColors!==dn||jt.toneMapping!==We||at.isWebGL2===!0&&jt.morphTargetsCount!==be)&&(we=!0):(we=!0,jt.__version=K.version);let Ui=jt.currentProgram;we===!0&&(Ui=Mo(K,X,Y));let ku=!1,cr=!1,Ec=!1,Ze=Ui.getUniforms(),ki=jt.uniforms;if(tt.useProgram(Ui.program)&&(ku=!0,cr=!0,Ec=!0),K.id!==L&&(L=K.id,cr=!0),ku||b!==P){Ze.setValue(U,"projectionMatrix",P.projectionMatrix),Ze.setValue(U,"viewMatrix",P.matrixWorldInverse);let vn=Ze.map.cameraPosition;vn!==void 0&&vn.setValue(U,vt.setFromMatrixPosition(P.matrixWorld)),at.logarithmicDepthBuffer&&Ze.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ze.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,cr=!0,Ec=!0)}if(Y.isSkinnedMesh){Ze.setOptional(U,Y,"bindMatrix"),Ze.setOptional(U,Y,"bindMatrixInverse");let vn=Y.skeleton;vn&&(at.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),Ze.setValue(U,"boneTexture",vn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ze.setOptional(U,Y,"batchingTexture"),Ze.setValue(U,"batchingTexture",Y._matricesTexture,T));let Tc=Z.morphAttributes;if((Tc.position!==void 0||Tc.normal!==void 0||Tc.color!==void 0&&at.isWebGL2===!0)&&ee.update(Y,Z,Ui),(cr||jt.receiveShadow!==Y.receiveShadow)&&(jt.receiveShadow=Y.receiveShadow,Ze.setValue(U,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ki.envMap.value=Ht,ki.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),cr&&(Ze.setValue(U,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&jp(ki,Ec),Tt&&K.fog===!0&&lt.refreshFogUniforms(ki,Tt),lt.refreshMaterialUniforms(ki,K,W,N,ft),ks.upload(U,Du(jt),ki,T)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ks.upload(U,Du(jt),ki,T),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ze.setValue(U,"center",Y.center),Ze.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Ze.setValue(U,"normalMatrix",Y.normalMatrix),Ze.setValue(U,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let vn=K.uniformsGroups;for(let wc=0,tm=vn.length;wc<tm;wc++)if(at.isWebGL2){let Nu=vn[wc];ce.update(Nu,Ui),ce.bind(Nu,Ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ui}function jp(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Qp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,X,Z){j.get(P.texture).__webglTexture=X,j.get(P.depthTexture).__webglTexture=Z;let K=j.get(P);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,X){let Z=j.get(P);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,Z=0){A=P,w=X,M=Z;let K=!0,Y=null,Tt=!1,It=!1;if(P){let Ht=j.get(P);Ht.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(U.FRAMEBUFFER,null),K=!1):Ht.__webglFramebuffer===void 0?T.setupRenderTarget(P):Ht.__hasExternalTextures&&T.rebindTextures(P,j.get(P.texture).__webglTexture,j.get(P.depthTexture).__webglTexture);let Jt=P.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(It=!0);let Vt=j.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[X])?Y=Vt[X][Z]:Y=Vt[X],Tt=!0):at.isWebGL2&&P.samples>0&&T.useMultisampledRTT(P)===!1?Y=j.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[Z]:Y=Vt,E.copy(P.viewport),R.copy(P.scissor),k=P.scissorTest}else E.copy($).multiplyScalar(W).floor(),R.copy(H).multiplyScalar(W).floor(),k=q;if(tt.bindFramebuffer(U.FRAMEBUFFER,Y)&&at.drawBuffers&&K&&tt.drawBuffers(P,Y),tt.viewport(E),tt.scissor(R),tt.setScissorTest(k),Tt){let Ht=j.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ht.__webglTexture,Z)}else if(It){let Ht=j.get(P.texture),Jt=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,Z||0,Jt)}L=-1},this.readRenderTargetPixels=function(P,X,Z,K,Y,Tt,It){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){tt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let Ht=P.texture,Jt=Ht.format,Vt=Ht.type;if(Jt!==Pn&&Ct.convert(Jt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=Vt===un&&(Q.has("EXT_color_buffer_half_float")||at.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Vt!==Si&&Ct.convert(Vt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===vi&&(at.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-K&&Z>=0&&Z<=P.height-Y&&U.readPixels(X,Z,K,Y,Ct.convert(Jt),Ct.convert(Vt),Tt)}finally{let Ht=A!==null?j.get(A).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(P,X,Z=0){let K=Math.pow(2,-Z),Y=Math.floor(X.image.width*K),Tt=Math.floor(X.image.height*K);T.setTexture2D(X,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,P.x,P.y,Y,Tt),tt.unbindTexture()},this.copyTextureToTexture=function(P,X,Z,K=0){let Y=X.image.width,Tt=X.image.height,It=Ct.convert(Z.format),Ot=Ct.convert(Z.type);T.setTexture2D(Z,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment),X.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,P.x,P.y,Y,Tt,It,Ot,X.image.data):X.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,P.x,P.y,X.mipmaps[0].width,X.mipmaps[0].height,It,X.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,K,P.x,P.y,It,Ot,X.image),K===0&&Z.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(P,X,Z,K,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=P.max.x-P.min.x+1,It=P.max.y-P.min.y+1,Ot=P.max.z-P.min.z+1,Ht=Ct.convert(K.format),Jt=Ct.convert(K.type),Vt;if(K.isData3DTexture)T.setTexture3D(K,0),Vt=U.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)T.setTexture2DArray(K,0),Vt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let $t=U.getParameter(U.UNPACK_ROW_LENGTH),Ce=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),We=U.getParameter(U.UNPACK_SKIP_ROWS),$n=U.getParameter(U.UNPACK_SKIP_IMAGES),be=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,P.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,P.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,P.min.z),Z.isDataTexture||Z.isData3DTexture?U.texSubImage3D(Vt,Y,X.x,X.y,X.z,Tt,It,Ot,Ht,Jt,be.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Vt,Y,X.x,X.y,X.z,Tt,It,Ot,Ht,be.data)):U.texSubImage3D(Vt,Y,X.x,X.y,X.z,Tt,It,Ot,Ht,Jt,be),U.pixelStorei(U.UNPACK_ROW_LENGTH,$t),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$n),Y===0&&K.generateMipmaps&&U.generateMipmap(Vt),tt.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?T.setTextureCube(P,0):P.isData3DTexture?T.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?T.setTexture2DArray(P,0):T.setTexture2D(P,0),tt.unbindTexture()},this.resetState=function(){w=0,M=0,A=null,tt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===lh?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===ka?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pe?$i:Dd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===$i?Pe:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ll=class extends Ir{};Ll.prototype.isWebGL1Renderer=!0;var qi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oi=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new I,Lr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Dr=class extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ws,pr=new I,As=new I,Rs=new I,Cs=new st,mr=new st,Wd=new Wt,$o=new I,gr=new I,qo=new I,rd=new st,il=new st,od=new st,Ma=class extends qe{constructor(t=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ba(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Lr(n,3,0,!1)),ws.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=ws,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Yo($o.set(-.5,-.5,0),Rs,o,As,s,r),Yo(gr.set(.5,-.5,0),Rs,o,As,s,r),Yo(qo.set(.5,.5,0),Rs,o,As,s,r),rd.set(0,0),il.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle($o,gr,qo,!1,pr);if(a===null&&(Yo(gr.set(-.5,.5,0),Rs,o,As,s,r),il.set(0,1),a=t.ray.intersectTriangle($o,qo,gr,!1,pr),a===null))return;let c=t.ray.origin.distanceTo(pr);c<t.near||c>t.far||e.push({distance:c,point:pr.clone(),uv:Vi.getInterpolation(pr,$o,gr,qo,rd,il,od,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yo(i,t,e,n,s,r){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Cs.x-s*Cs.y,mr.y=s*Cs.x+r*Cs.y):mr.copy(Cs),i.copy(t),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(Wd)}var Ur=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new Wt,ad=new Wt,Zo=[],cd=new si,av=new Wt,yr=new ht,xr=new ri,Hn=class extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,av)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),cd.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),xr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),ad.multiplyMatrices(n,Ps),yr.matrixWorld=ad,yr.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){let c=Zo[o];c.instanceId=r,c.object=this,e.push(c)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var kr=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ld=new I,hd=new I,ud=new Wt,sl=new Cr,Jo=new ri,Dl=class extends qe{constructor(t=new ie,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ld.fromBufferAttribute(e,s-1),hd.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ld.distanceTo(hd);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;ud.copy(s).invert(),sl.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new I,h=new I,u=new I,f=new I,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=m,v=_-1;x<v;x+=d){let w=g.getX(x),M=g.getX(x+1);if(l.fromBufferAttribute(p,w),h.fromBufferAttribute(p,M),sl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(f);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let x=m,v=_-1;x<v;x+=d){if(l.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),sl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},fd=new I,dd=new I,Sa=class extends Dl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)fd.fromBufferAttribute(e,s),dd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fd.distanceTo(dd);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vs=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pd=new Wt,Ul=new Cr,Ko=new ri,jo=new I,Yi=class extends qe{constructor(t=new ie,e=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;pd.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let p=l.getX(g);jo.fromBufferAttribute(u,p),md(jo,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)jo.fromBufferAttribute(u,g),md(jo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function md(i,t,e,n,s,r,o){let a=Ul.distanceSqToPoint(i);if(a<e){let c=new I;Ul.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ws=class extends En{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new st:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new Wt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new st,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qo=new I,rl=new fh,ol=new fh,al=new fh,Or=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),l=Qo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),rl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,p),ol.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,p),al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ol.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(rl.calc(c),ol.calc(c),al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function cv(i,t){let e=1-i;return e*e*t}function lv(i,t){return 2*(1-i)*i*t}function hv(i,t){return i*i*t}function Er(i,t,e,n){return cv(i,t)+lv(i,e)+hv(i,n)}function uv(i,t){let e=1-i;return e*e*e*t}function fv(i,t){let e=1-i;return 3*e*e*i*t}function dv(i,t){return 3*(1-i)*i*i*t}function pv(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return uv(i,t)+fv(i,e)+dv(i,n)+pv(i,s)}var Ea=class extends Tn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Tn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Tn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Tn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Tn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Tn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gd(a,c.x,l.x,h.x,u.x),gd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Or,CubicBezierCurve:Ea,CubicBezierCurve3:Nl,EllipseCurve:Nr,LineCurve:Ta,LineCurve3:Ol,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Fl,SplineCurve:Aa}),zl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Fr=class extends zl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ta(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wa(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Nr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hl=class i extends ie{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new st,d=new I,g=new I,y=new I,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*s,v=Math.sin(x),w=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*w,o.push(u.x,u.y,u.z),f.x=_/e,f.y=M/(t.length-1),a.push(f.x,f.y);let A=c[3*M+0]*v,L=c[3*M+1],b=c[3*M+0]*w;l.push(A,L,b)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let v=x+_*t.length,w=v,M=v+t.length,A=v+t.length+1,L=v+1;r.push(w,M,L),r.push(A,L,M)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ai=class i extends Hl{constructor(t=1,e=1,n=4,s=8){let r=new Fr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},gn=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new st;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zt=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],p=n/2,m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function _(){let v=new I,w=new I,M=0,A=(e-t)/n;for(let L=0;L<=r;L++){let b=[],E=L/r,R=E*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,C=O*c+a,D=Math.sin(C),N=Math.cos(C);w.x=R*D,w.y=-E*n+p,w.z=R*N,u.push(w.x,w.y,w.z),v.set(D,A,N).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-E),b.push(g++)}y.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let E=y[b][L],R=y[b+1][L],k=y[b+1][L+1],O=y[b][L+1];h.push(E,R,O),h.push(R,k,O),M+=6}l.addGroup(m,M,0),m+=M}function x(v){let w=g,M=new st,A=new I,L=0,b=v===!0?t:e,E=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),g++;let R=g;for(let k=0;k<=s;k++){let C=k/s*c+a,D=Math.cos(C),N=Math.sin(C);A.x=b*N,A.y=p*E,A.z=b*D,u.push(A.x,A.y,A.z),f.push(0,E,0),M.x=D*.5+.5,M.y=N*.5*E+.5,d.push(M.x,M.y),g++}for(let k=0;k<s;k++){let O=w+k,C=R+k;v===!0?h.push(C,C+1,O):h.push(C+1,C,O),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Re=class i extends Zt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new I,v=new I,w=new I;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],v),d(e[M+2],w),c(x,v,w,_)}function c(_,x,v,w){let M=w+1,A=[];for(let L=0;L<=M;L++){A[L]=[];let b=_.clone().lerp(v,L/M),E=x.clone().lerp(v,L/M),R=M-L;for(let k=0;k<=R;k++)k===0&&L===M?A[L][k]=b:A[L][k]=b.clone().lerp(E,k/R)}for(let L=0;L<M;L++)for(let b=0;b<2*(M-L)-1;b++){let E=Math.floor(b/2);b%2===0?(f(A[L][E+1]),f(A[L+1][E]),f(A[L][E])):(f(A[L][E+1]),f(A[L+1][E+1]),f(A[L+1][E]))}}function l(_){let x=new I;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let _=new I;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let v=p(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],v=o[_+2],w=o[_+4],M=Math.max(x,v,w),A=Math.min(x,v,w);M>.9&&A<.1&&(x<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){let v=_*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let _=new I,x=new I,v=new I,w=new I,M=new st,A=new st,L=new st;for(let b=0,E=0;b<r.length;b+=9,E+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),M.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),L.set(o[E+4],o[E+5]),w.copy(_).add(x).add(v).divideScalar(3);let R=p(w);y(M,E+0,_,R),y(A,E+2,x,R),y(L,E+4,v,R)}}function y(_,x,v,w){w<0&&_.x===1&&(o[x]=_.x-1),v.x===0&&v.z===0&&(o[x]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Zi=class i extends Br{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class extends Fr{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fr().fromJSON(s))}return this}},mv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=vv(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return zr(r,o,e,a,c,d,0),o}};function Xd(i,t,e,n,s){let r,o;if(s===Iv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=yd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=yd(r,i[r],i[r+1],o);return o&&Oa(o,o.next)&&(Gr(o),o=o.next),o}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||Se(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?yv(i,n,s,r):gv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xv(Ji(i),t,e),zr(i,t,e,n,s,r,2)):o===2&&_v(i,t,e,n,s,r):zr(Ji(i),t,e,n,s,r,1);break}}}function gv(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ds(s,a,r,c,o,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,y=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=Gl(d,g,t,e,n),_=Gl(y,p,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ds(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ds(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ds(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ds(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Oa(s,r)&&$d(s,n,n.next,r)&&Hr(s,r)&&Hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Gr(n),Gr(n.next),n=i=r),n=n.next}while(n!==i);return Ji(n)}function _v(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rv(o,a)){let c=qd(o,a);o=Ji(o,o.next),c=Ji(c,c.next),zr(o,t,e,n,s,r,0),zr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vv(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Av(l));for(s.sort(bv),r=0;r<s.length;r++)e=Mv(s[r],e);return e}function bv(i,t){return i.x-t.x}function Mv(i,t){let e=Sv(i,t);if(!e)return t;let n=qd(e,i);return Ji(n,n.next),Ji(e,e.next)}function Sv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ds(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ev(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ev(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Tv(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wv(s)}function wv(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Av(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ds(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Rv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cv(i,t)&&(Hr(i,t)&&Hr(t,i)&&Pv(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Oa(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oa(i,t){return i.x===t.x&&i.y===t.y}function $d(i,t,e,n){let s=ea(Se(i,t,e)),r=ea(Se(i,t,n)),o=ea(Se(e,n,i)),a=ea(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&ta(i,e,t)||r===0&&ta(i,n,t)||o===0&&ta(e,i,n)||a===0&&ta(e,t,n))}function ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ea(i){return i>0?1:i<0?-1:0}function Cv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Pv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qd(i,t){let e=new Vl(i.i,i.x,i.y),n=new Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yd(i,t,e,n){let s=new Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Iv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xd(t),_d(n,t);let o=t.length;e.forEach(xd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_d(n,e[c]);let a=mv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _d(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wi=class i extends ie{constructor(t=new ci([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Lv,x,v=!1,w,M,A,L;m&&(x=m.getSpacedPoints(h),v=!0,f=!1,w=m.computeFrenetFrames(h,!1),M=new I,A=new I,L=new I),f||(p=0,d=0,g=0,y=0);let b=a.extractPoints(l),E=b.shape,R=b.holes;if(!wr.isClockWise(E)){E=E.reverse();for(let U=0,ut=R.length;U<ut;U++){let Q=R[U];wr.isClockWise(Q)&&(R[U]=Q.reverse())}}let O=wr.triangulateShape(E,R),C=E;for(let U=0,ut=R.length;U<ut;U++){let Q=R[U];E=E.concat(Q)}function D(U,ut,Q){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(ut,Q)}let N=E.length,W=O.length;function B(U,ut,Q){let at,tt,At,j=U.x-ut.x,T=U.y-ut.y,S=Q.x-U.x,G=Q.y-U.y,it=j*j+T*T,nt=j*G-T*S;if(Math.abs(nt)>Number.EPSILON){let et=Math.sqrt(it),gt=Math.sqrt(S*S+G*G),lt=ut.x-T/et,yt=ut.y+j/et,Pt=Q.x-G/gt,Bt=Q.y+S/gt,ct=((Pt-lt)*G-(Bt-yt)*S)/(j*G-T*S);at=lt+j*ct-U.x,tt=yt+T*ct-U.y;let re=at*at+tt*tt;if(re<=2)return new st(at,tt);At=Math.sqrt(re/2)}else{let et=!1;j>Number.EPSILON?S>Number.EPSILON&&(et=!0):j<-Number.EPSILON?S<-Number.EPSILON&&(et=!0):Math.sign(T)===Math.sign(G)&&(et=!0),et?(at=-T,tt=j,At=Math.sqrt(it)):(at=j,tt=T,At=Math.sqrt(it/2))}return new st(at/At,tt/At)}let z=[];for(let U=0,ut=C.length,Q=ut-1,at=U+1;U<ut;U++,Q++,at++)Q===ut&&(Q=0),at===ut&&(at=0),z[U]=B(C[U],C[Q],C[at]);let $=[],H,q=z.concat();for(let U=0,ut=R.length;U<ut;U++){let Q=R[U];H=[];for(let at=0,tt=Q.length,At=tt-1,j=at+1;at<tt;at++,At++,j++)At===tt&&(At=0),j===tt&&(j=0),H[at]=B(Q[at],Q[At],Q[j]);$.push(H),q=q.concat(H)}for(let U=0;U<p;U++){let ut=U/p,Q=d*Math.cos(ut*Math.PI/2),at=g*Math.sin(ut*Math.PI/2)+y;for(let tt=0,At=C.length;tt<At;tt++){let j=D(C[tt],z[tt],at);dt(j.x,j.y,-Q)}for(let tt=0,At=R.length;tt<At;tt++){let j=R[tt];H=$[tt];for(let T=0,S=j.length;T<S;T++){let G=D(j[T],H[T],at);dt(G.x,G.y,-Q)}}}let V=g+y;for(let U=0;U<N;U++){let ut=f?D(E[U],q[U],V):E[U];v?(A.copy(w.normals[0]).multiplyScalar(ut.x),M.copy(w.binormals[0]).multiplyScalar(ut.y),L.copy(x[0]).add(A).add(M),dt(L.x,L.y,L.z)):dt(ut.x,ut.y,0)}for(let U=1;U<=h;U++)for(let ut=0;ut<N;ut++){let Q=f?D(E[ut],q[ut],V):E[ut];v?(A.copy(w.normals[U]).multiplyScalar(Q.x),M.copy(w.binormals[U]).multiplyScalar(Q.y),L.copy(x[U]).add(A).add(M),dt(L.x,L.y,L.z)):dt(Q.x,Q.y,u/h*U)}for(let U=p-1;U>=0;U--){let ut=U/p,Q=d*Math.cos(ut*Math.PI/2),at=g*Math.sin(ut*Math.PI/2)+y;for(let tt=0,At=C.length;tt<At;tt++){let j=D(C[tt],z[tt],at);dt(j.x,j.y,u+Q)}for(let tt=0,At=R.length;tt<At;tt++){let j=R[tt];H=$[tt];for(let T=0,S=j.length;T<S;T++){let G=D(j[T],H[T],at);v?dt(G.x,G.y+x[h-1].y,x[h-1].x+Q):dt(G.x,G.y,u+Q)}}}J(),rt();function J(){let U=s.length/3;if(f){let ut=0,Q=N*ut;for(let at=0;at<W;at++){let tt=O[at];Et(tt[2]+Q,tt[1]+Q,tt[0]+Q)}ut=h+p*2,Q=N*ut;for(let at=0;at<W;at++){let tt=O[at];Et(tt[0]+Q,tt[1]+Q,tt[2]+Q)}}else{for(let ut=0;ut<W;ut++){let Q=O[ut];Et(Q[2],Q[1],Q[0])}for(let ut=0;ut<W;ut++){let Q=O[ut];Et(Q[0]+N*h,Q[1]+N*h,Q[2]+N*h)}}n.addGroup(U,s.length/3-U,0)}function rt(){let U=s.length/3,ut=0;ft(C,ut),ut+=C.length;for(let Q=0,at=R.length;Q<at;Q++){let tt=R[Q];ft(tt,ut),ut+=tt.length}n.addGroup(U,s.length/3-U,1)}function ft(U,ut){let Q=U.length;for(;--Q>=0;){let at=Q,tt=Q-1;tt<0&&(tt=U.length-1);for(let At=0,j=h+p*2;At<j;At++){let T=N*At,S=N*(At+1),G=ut+at+T,it=ut+tt+T,nt=ut+tt+S,et=ut+at+S;vt(G,it,nt,et)}}}function dt(U,ut,Q){c.push(U),c.push(ut),c.push(Q)}function Et(U,ut,Q){mt(U),mt(ut),mt(Q);let at=s.length/3,tt=_.generateTopUV(n,s,at-3,at-2,at-1);St(tt[0]),St(tt[1]),St(tt[2])}function vt(U,ut,Q,at){mt(U),mt(ut),mt(at),mt(ut),mt(Q),mt(at);let tt=s.length/3,At=_.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);St(At[0]),St(At[1]),St(At[3]),St(At[1]),St(At[2]),St(At[3])}function mt(U){s.push(c[U*3+0]),s.push(c[U*3+1]),s.push(c[U*3+2])}function St(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,t.options)}},Lv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,c),new st(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-u),new st(f,1-g),new st(y,1-m)]:[new st(a,1-c),new st(h,1-u),new st(d,1-g),new st(p,1-m)]}};function Dv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class i extends Br{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ra=class i extends Br{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ee=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,d=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let _=[],x=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let M=w/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(M+v,1-x),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=h[m][_+1],v=h[m][_],w=h[m+1][_],M=h[m+1][_+1];(m!==0||o>0)&&d.push(x,v,M),(m!==n-1||c<Math.PI)&&d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(y,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ca=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vr=class extends wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Pa=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function na(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-n;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,c=2*n-e;break;case xf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*y+.5*g,v=d*p-d*y;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+_*o[l+w]+x*o[c+w]+v*o[u+w];return r}},Xl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},$l=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case Uc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Uv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ra;var Ki=class extends Ln{};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=sa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Ln{};ql.prototype.ValueTypeName="color";var Yl=class extends Ln{};Yl.prototype.ValueTypeName="number";var Zl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ue.slerpFlat(r,0,o,l-a,o,l,c);return r}},Wr=class extends Ln{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.DefaultInterpolation=ra;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Ln{};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=sa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Ln{};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},kv=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:kv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Qi=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cl=new Wt,vd=new I,bd=new I,Ia=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Md=new Wt,_r=new I,ll=new I,Ql=class extends Ia{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(t.matrixWorld),n.position.copy(_r),ll.copy(n.position),ll.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ll),n.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}},La=class extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},th=class extends Ia{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},li=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Da=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Sd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Sd(){return(typeof performance=="undefined"?Date:performance).now()}var dh="\\[\\]\\.:\\/",Nv=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Ov="[^"+dh.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",ph),Bv=/(WCOD+)?/.source.replace("WCOD",Ov),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Gv=new RegExp("^"+Fv+Bv+zv+Hv+"$"),Vv=["material","materials","bones","map"],eh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Gv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=eh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var le=[{id:"rocco",name:"Rocco",color:"#e23b2e",accent:"#ffd23a",skin:"#f1c27d",stats:{speed:3,accel:3,handling:3,weight:3},desc:"Allrounder"},{id:"lina",name:"Lina",color:"#ff5fb4",accent:"#ffffff",skin:"#ffdbac",stats:{speed:2,accel:5,handling:4,weight:1},desc:"Blitzstart"},{id:"bruno",name:"Bruno",color:"#8a5a2b",accent:"#ffb347",skin:"#c68642",stats:{speed:5,accel:1,handling:2,weight:5},desc:"Schwergewicht"},{id:"kiki",name:"Kiki",color:"#ffd400",accent:"#222222",skin:"#ffe0bd",stats:{speed:2,accel:4,handling:5,weight:1},desc:"Kurvenk\xF6nigin"},{id:"max",name:"Max",color:"#2f6bff",accent:"#ffffff",skin:"#e0ac69",stats:{speed:4,accel:3,handling:2,weight:3},desc:"Raser"},{id:"yuki",name:"Yuki",color:"#3fd8e8",accent:"#1d3a8a",skin:"#ffe0bd",stats:{speed:3,accel:4,handling:4,weight:2},desc:"Techniker"},{id:"tank",name:"Tank",color:"#3d8f3a",accent:"#c7c7c7",skin:"#8d5524",stats:{speed:4,accel:2,handling:2,weight:5},desc:"Panzer"},{id:"nova",name:"Nova",color:"#8a4bff",accent:"#3affc8",skin:"#f1c27d",stats:{speed:5,accel:2,handling:3,weight:2},desc:"Topspeed"}],Ri={50:{label:"50 ccm",speed:23,ai:.86},100:{label:"100 ccm",speed:28,ai:.94},150:{label:"150 ccm",speed:33,ai:1}},Ys={meadow:{sky:["#3d8be0","#9fd2ff","#e9f6ff"],fog:"#b9d3ea",fogNear:260,fogFar:1300,ground:"grass",asphalt:"#3b3f47",line:"#ffffff",curb:["#e5322d","#ffffff"],barrier:["#e5322d","#f4f4f4"],post:"#9aa0a8",sun:"#fff1d6",sunI:2.3,hemi:["#cfe2f5","#52704a"],hemiI:1,mountains:["#6f8a7e","#8a9cb2"],sunSky:{elev:38,az:130,turb:6,ray:1.6},decor:[["tree",420],["bush",220],["rock",70],["flower",300]]},desert:{sky:["#2f7fd6","#f7c58a","#ffe7c2"],fog:"#e6c7a2",fogNear:240,fogFar:1200,ground:"sand",asphalt:"#4a4440",line:"#fff4dc",curb:["#ff8a1c","#ffffff"],barrier:["#ff8a1c","#3a2a1c"],post:"#7a5a3a",sun:"#ffe2b0",sunI:3,hemi:["#ffe6c4","#b5703a"],hemiI:1,mountains:["#c0683a","#d98c55"],sunSky:{elev:16,az:230,turb:10,ray:2.4},decor:[["cactus",260],["rock",260],["mesa",26],["bush",90]]},snow:{sky:["#5a7fb4","#bcd2ec","#f2f7ff"],fog:"#c3d3e6",fogNear:200,fogFar:1100,ground:"snow",asphalt:"#3c4350",line:"#dff3ff",curb:["#2f6bff","#ffffff"],barrier:["#2f6bff","#ffffff"],post:"#6f7f99",sun:"#fff6ea",sunI:2,hemi:["#dbe8fa","#7d8fa8"],hemiI:.95,mountains:["#ffffff","#9fb5d4"],sunSky:{elev:26,az:160,turb:3,ray:1.2},decor:[["pine",520],["rock",120],["snowman",12]],snowfall:!0},city:{sky:["#05030f","#1b0f3d","#3a1760"],fog:"#1a0f33",fogNear:120,fogFar:650,ground:"city",asphalt:"#22242e",line:"#47f0ff",curb:["#ff2bd6","#2b2b40"],barrier:["#ff2bd6","#141428"],post:"#3a3a58",sun:"#c4bcff",sunI:1.7,hemi:["#9a90ff","#2a2050"],hemiI:1.9,mountains:["#160c2e","#2a1550"],decor:[["building",120],["lamp",0]],night:!0,neon:"#47f0ff"}},hi=[{id:"sonnental",name:"Sonnental-Ring",theme:"meadow",width:15,shoulder:7,laps:2,closed:!0,points:[[0,0,0],[130,0,0],[215,-12,2],[280,25,5],[292,95,7],[255,140,7],[200,130,5],[165,92,4],[112,106,3],[92,165,4],[135,222,7],[215,240,9],[285,236,8],[330,282,6],[305,342,4],[220,362,2],[120,340,1],[40,298,0],[-35,322,2],[-115,300,4],[-150,232,3],[-110,170,1],[-160,108,0],[-150,38,0],[-85,0,0]],items:[.1,.3,.52,.74,.9],pads:[[.04,-.35],[.45,.35],[.82,0]],jumps:[[.36,1.7,9],[.66,1.4,8]]},{id:"canyon",name:"Kaktus-Canyon",theme:"desert",width:15,shoulder:7,laps:1,closed:!1,points:[[0,0,0],[150,10,0],[250,60,2],[282,150,4],[232,228,3],[250,318,1],[340,368,0],[440,338,2],[520,378,5],[540,468,3],[470,540,0],[380,580,0],[330,660,2],[380,740,4],[480,762,2],[580,722,0],[680,760,1],[760,840,0],[805,930,2],[765,1012,0],[665,1040,1],[580,1105,3],[560,1200,0]],items:[.08,.24,.42,.6,.78],pads:[[.15,.3],[.5,-.3],[.88,0]],jumps:[[.2,1.8,9],[.47,2.2,10],[.7,1.6,8],[.93,2,9]]},{id:"gletscher",name:"Gletscher-Pass",theme:"snow",width:15,shoulder:7,laps:1,closed:!1,points:[[0,0,92],[200,0,81.5],[262,3,79.1],[302,8,77.7],[326,22,76.9],[332,36,76.5],[326,50,76.2],[302,64,75.5],[262,68,74.7],[200,66,73.5],[80,60,71],[18,72,69.2],[-2,108,67.9],[24,140,66.2],[120,134,61.7],[250,138,54.5],[330,162,49.8],[352,222,46.5],[302,282,43.2],[200,292,39.9],[100,302,37.6],[0,330,35.7],[-60,390,33.7],[-20,452,31.5],[80,472,27.2],[200,472,20.9],[300,482,15.2],[385,520,10.2],[405,590,7],[360,645,4.4],[270,660,2],[170,655,0]],items:[.1,.27,.45,.63,.82],pads:[[.2,.3],[.58,-.3]],jumps:[[.34,1.6,8],[.56,2,9],[.76,1.8,9],[.92,1.5,8]]},{id:"neon",name:"Neon-City",theme:"city",width:15,shoulder:6,laps:3,closed:!0,points:[[0,0,0],[170,0,0],[215,18,0],[228,62,0],[228,120,0],[250,158,0],[300,168,0],[340,195,0],[345,250,0],[315,290,0],[255,298,0],[205,282,0],[150,290,0],[110,318,0],[55,322,0],[20,295,0],[15,245,0],[-15,210,0],[-70,205,0],[-102,175,0],[-105,120,0],[-90,85,0],[-98,45,0],[-80,8,0]],items:[.1,.3,.5,.7,.88],pads:[[.04,0],[.38,.35],[.62,-.35]],jumps:[[.22,1.5,8],[.8,1.5,8]]}],mh=[{id:"alpen",name:"Alpen-Cup",tracks:["sonnental","canyon","gletscher","neon"]}],gh=[15,12,10,8,6,4,2,1],Yd={turbo:{icon:"\u{1F344}",name:"Turbo"},turbo3:{icon:"\u{1F344}",name:"3\xD7 Turbo"},oil:{icon:"\u{1F6E2}\uFE0F",name:"\xD6lfleck"},rocket:{icon:"\u{1F680}",name:"Rakete"},bomb:{icon:"\u{1F4A3}",name:"Bombe"},shield:{icon:"\u{1F6E1}\uFE0F",name:"Schild"},star:{icon:"\u2B50",name:"Stern"}},Vn={chassis:[{id:"standard",name:"Standard-Kart",desc:"Ausgewogen",d:{}},{id:"rakete",name:"Rakete",desc:"Lang, flach, schnell",d:{speed:1,accel:-1,handling:-1}},{id:"buggy",name:"Buggy",desc:"\xDCberrollb\xFCgel, mag Gel\xE4nde",d:{offroad:2,speed:-1,weight:1}},{id:"flitzer",name:"Flitzer",desc:"Klein und wendig",d:{accel:1,handling:1,speed:-1,weight:-1}},{id:"panzer",name:"Panzer",desc:"Schwer gepanzert",d:{weight:2,speed:1,accel:-2,handling:-1}},{id:"formel",name:"Formel",desc:"Zigarrenform wie fr\xFCher",d:{speed:1,handling:1,accel:-1,offroad:-1}},{id:"kaefer",name:"K\xE4fer",desc:"Rundes Panzerkleid",d:{accel:1,weight:1,speed:-1}}],wheels:[{id:"standard",name:"Standard",desc:"Allrounder",d:{}},{id:"slicks",name:"Slicks",desc:"Breit, f\xFCr Asphalt",d:{speed:1,offroad:-1}},{id:"monster",name:"Monster",desc:"Riesig, rollt \xFCber alles",d:{offroad:2,weight:1,accel:-1,handling:-1}},{id:"mini",name:"Mini",desc:"Klein, schneller Antritt",d:{accel:1,speed:-1,handling:1}},{id:"retro",name:"Weisswand",desc:"Retro mit Speichen",d:{handling:1,offroad:-1}},{id:"stollen",name:"Stollen",desc:"Grobes Profil",d:{offroad:1,accel:1,speed:-1}},{id:"neon",name:"Neon",desc:"Leuchtende Felgen",d:{accel:1,weight:-1}}],wing:[{id:"standard",name:"Heckfl\xFCgel",desc:"Standard",d:{}},{id:"keiner",name:"Ohne",desc:"Leicht, wenig Abtrieb",d:{accel:1,handling:-1}},{id:"doppel",name:"Doppeldecker",desc:"Viel Abtrieb",d:{handling:1,speed:-1}},{id:"flosse",name:"Haifischflosse",desc:"Aerodynamisch",d:{speed:1,handling:-1}},{id:"gt",name:"GT-Fl\xFCgel",desc:"Hoch und breit",d:{handling:1,weight:1,speed:-1}},{id:"jet",name:"D\xFCsen",desc:"Zwei Strahltriebwerke",d:{speed:1,accel:1,handling:-1,weight:1}}]},Zs=[{id:"auto",name:"Fahrerfarbe"},{id:"#e23b2e",name:"Rot"},{id:"#ff8a1a",name:"Orange"},{id:"#ffd400",name:"Gelb"},{id:"#3dbb3a",name:"Gr\xFCn"},{id:"#2f6bff",name:"Blau"},{id:"#8a4bff",name:"Lila"},{id:"#ff5fb4",name:"Pink"},{id:"#f2f2f2",name:"Weiss"},{id:"#1d1f25",name:"Schwarz"},{id:"#c9a227",name:"Gold"}],Zd=[["speed","Tempo"],["accel","Beschleunigung"],["handling","Handling"],["weight","Gewicht"],["offroad","Gel\xE4nde"]],Wv={chassis:"standard",wheels:"standard",wing:"standard",paint:"auto",accent:"auto",rim:"auto"};function je(i){let t=Object.assign({},Wv,i||{});for(let e of["chassis","wheels","wing"])Vn[e].some(n=>n.id===t[e])||(t[e]="standard");for(let e of["paint","accent","rim"])Zs.some(n=>n.id===t[e])||(t[e]="auto");return t}function Yr(i,t){t=je(t);let e={speed:i.stats.speed,accel:i.stats.accel,handling:i.stats.handling,weight:i.stats.weight,offroad:3};for(let n of["chassis","wheels","wing"]){let s=Vn[n].find(r=>r.id===t[n]);for(let r in s.d)e[r]+=s.d[r]}for(let n in e)e[n]=Math.max(1,Math.min(6,e[n]));return e}function Fa(i=Math.random){let t=e=>e[Math.floor(i()*e.length)].id;return{chassis:t(Vn.chassis),wheels:t(Vn.wheels),wing:t(Vn.wing),paint:"auto",accent:"auto",rim:"auto"}}var Xt=(i,t,e)=>i<t?t:i>e?e:i,Xv=(i,t,e)=>i+(t-i)*e,yn=(i,t,e,n)=>Xv(i,t,1-Math.exp(-e*n));function pe(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function ui(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Un(i){if(i==null||!isFinite(i))return"--:--.---";let t=Math.floor(i/60),e=i-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}var Jd=()=>"ontouchstart"in window||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;function es(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Zr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function ke(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var yh=!1;function xh(i){if(yh!==i){yh=i;for(let t in Ba)delete Ba[t]}}function $v(i,t){if(i.width<=t&&i.height<=t)return i;let e=t/Math.max(i.width,i.height),n=document.createElement("canvas");n.width=Math.max(4,Math.round(i.width*e)),n.height=Math.max(4,Math.round(i.height*e));let s=n.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(i,0,0,n.width,n.height),n}function Ne(i,t=!0,e=!0){yh&&(i=$v(i,t?64:160));let n=new Ws(i);return t&&(n.wrapS=n.wrapT=ni),e&&(n.colorSpace=Pe),n.anisotropy=4,n}function Kd(i,t,e,n,s,r=.12){let o=ui(s);for(let a=0;a<n;a++){let c=Math.floor(o()*255);i.fillStyle=`rgba(${c},${c},${c},${r*o()})`;let l=1+o()*3;i.fillRect(o()*t,o()*e,l,l)}}var Ba={};function He(i,t){return Ba[i]||(Ba[i]=t())}function jd(i="#3a3d44",t="#f2f2f2",e=!1){return He("asphalt"+i+t,()=>{let[s,r]=ke(1024,1024);r.fillStyle=i,r.fillRect(0,0,1024,1024);let o=ui(7);for(let l=0;l<60;l++){let h=o()<.5?0:255;r.fillStyle=`rgba(${h},${h},${h},${.015+o()*.03})`,r.beginPath(),r.ellipse(o()*1024,o()*1024,30+o()*120,30+o()*160,o()*3,0,Math.PI*2),r.fill()}let a=r.createLinearGradient(0,0,1024,0);a.addColorStop(.18,"rgba(0,0,0,0)"),a.addColorStop(.32,"rgba(0,0,0,0.10)"),a.addColorStop(.5,"rgba(0,0,0,0.04)"),a.addColorStop(.68,"rgba(0,0,0,0.10)"),a.addColorStop(.82,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,1024,1024);for(let l=0;l<7e4;l++){let h=Math.floor(o()*255);r.fillStyle=`rgba(${h},${h},${h},${.05+o()*.12})`,r.fillRect(o()*1024,o()*1024,1,1)}for(let l=0;l<6e3;l++){let h=120+Math.floor(o()*135);r.fillStyle=`rgba(${h},${h},${h},${.04+o()*.08})`,r.fillRect(o()*1024,o()*1024,2,2)}r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=1.2;for(let l=0;l<10;l++){let h=o()*1024,u=o()*1024;r.beginPath(),r.moveTo(h,u);for(let f=0;f<8;f++)h+=(o()-.5)*40,u+=o()*30,r.lineTo(h,u);r.stroke()}r.fillStyle=t,r.fillRect(26,0,18,1024),r.fillRect(980,0,18,1024),r.fillStyle="rgba(60,60,60,0.35)";for(let l=0;l<400;l++)r.fillRect(26+o()*18,o()*1024,2,2),r.fillRect(980+o()*18,o()*1024,2,2);r.fillStyle=e?"#ffd23a":"rgba(255,255,255,0.7)",r.fillRect(1024/2-7,0,14,1024*.42);let c=Ne(s);return c.anisotropy=8,c})}function Qd(){return He("ramp",()=>{let[i,t]=ke(256,256);t.fillStyle="#1b1c22",t.fillRect(0,0,256,256);for(let n=-4;n<8;n++)t.fillStyle="#ffc21a",t.beginPath(),t.moveTo(0,n*40),t.lineTo(128,n*40-50),t.lineTo(256,n*40),t.lineTo(256,n*40+18),t.lineTo(128,n*40-32),t.lineTo(0,n*40+18),t.closePath(),t.fill();return t.fillStyle="#e8e8e8",t.fillRect(0,0,10,256),t.fillRect(246,0,10,256),Kd(t,256,256,2e3,4,.15),Ne(i)})}function tp(i){return He("nb"+i,()=>{let[t,e]=ke(128,96);return e.fillStyle="#ffffff",e.fillRect(0,0,128,96),e.strokeStyle="#14151c",e.lineWidth=6,e.strokeRect(3,3,122,90),e.fillStyle="#14151c",e.font='700 54px "Russo One", Arial Black, Arial',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),64,52),Ne(t,!1)})}function Jr(i){return He("flag"+i,()=>{let[t,e]=ke(128,80);if(i==="ch")e.fillStyle="#d52b1e",e.fillRect(0,0,128,80),e.fillStyle="#fff",e.fillRect(56,18,16,44),e.fillRect(42,32,44,16);else if(i==="check")for(let n=0;n<8;n++)for(let s=0;s<5;s++)e.fillStyle=(n+s)%2?"#111":"#fff",e.fillRect(n*16,s*16,16,16);else e.fillStyle=i==="red"?"#e8202a":"#ffc21a",e.fillRect(0,0,128,80),e.fillStyle="rgba(255,255,255,0.85)",e.font='700 28px "Russo One", Arial',e.textAlign="center",e.fillText("RACER",64,50);return Ne(t,!1)})}function ep(){return He("garage",()=>{let[i,t]=ke(512,64);t.fillStyle="#e9ecf1",t.fillRect(0,0,512,64);for(let e=0;e<8;e++){let n=8+e*63;t.fillStyle="#1d2028",t.fillRect(n,6,54,58),t.fillStyle="rgba(255,255,255,0.07)";for(let s=10;s<64;s+=6)t.fillRect(n,s,54,2);t.fillStyle=["#e8202a","#2f6bff","#ffc21a","#3dbb3a"][e%4],t.fillRect(n,0,54,5)}return Ne(i,!1)})}function np(){return He("fence",()=>{let[i,t]=ke(64,64);t.clearRect(0,0,64,64),t.strokeStyle="rgba(200,205,212,1)",t.lineWidth=2;for(let n=-64;n<128;n+=12)t.beginPath(),t.moveTo(n,0),t.lineTo(n+64,64),t.stroke(),t.beginPath(),t.moveTo(n+64,0),t.lineTo(n,64),t.stroke();return t.fillStyle="#8a9099",t.fillRect(0,0,4,64),Ne(i)})}function ip(){return He("cloud",()=>{let[i,t]=ke(256,128),e=ui(21);for(let s=0;s<26;s++){let r=40+e()*176,o=50+e()*40,a=18+e()*34,c=t.createRadialGradient(r,o,0,r,o,a);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,o,a,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-atop";let n=t.createLinearGradient(0,40,0,128);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,135,160,0.45)"),t.fillStyle=n,t.fillRect(0,0,256,128),Ne(i,!1)})}function ns(i,t,e,n=""){return He("ad"+i+t+e,()=>{let[s,r]=ke(512,128);return r.fillStyle=t,r.fillRect(0,0,512,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,0,512,10),r.fillRect(0,118,512,10),r.font='italic 900 70px "Russo One", "Arial Black", Arial',r.textAlign="center",r.textBaseline="middle",r.fillStyle=e,r.fillText(i,256,n?56:68),n&&(r.font="600 22px Arial",r.globalAlpha=.8,r.fillText(n,256,104),r.globalAlpha=1),Ne(s,!1)})}function sp(){return He("crowd",()=>{let[i,t]=ke(256,128);t.fillStyle="#2a2a33",t.fillRect(0,0,256,128);let e=ui(5),n=["#e23b2e","#2f6bff","#ffd400","#ffffff","#3dbb3a","#ff8a1a","#ff5fb4","#8a4bff","#1d1f25"];for(let s=0;s<8;s++)for(let r=0;r<26;r++){let o=r*10+s%2*5+e()*2,a=s*16+4;t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(o,a+5,7,9),t.fillStyle=["#f1c27d","#e0ac69","#c68642","#8d5524","#ffdbac"][Math.floor(e()*5)],t.beginPath(),t.arc(o+3.5,a+3,3,0,Math.PI*2),t.fill()}return Ne(i)})}function za(i){return He("ground"+i,()=>{let[t,e]=ke(256,256),n={grass:["#56863f",["#628f47","#46733a","#6f9a4c"]],sand:["#d9a764",["#e3b574","#c8945a","#eac08a"]],snow:["#dde6ef",["#eef3f8","#cbd7e4","#bccbdc"]],city:["#2a2d3a",["#30344a","#23263a","#383c52"]]}[i];e.fillStyle=n[0],e.fillRect(0,0,256,256);let s=ui(i.length*31);for(let r=0;r<2600;r++){e.fillStyle=n[1][Math.floor(s()*3)];let o=i==="grass"?2:3;i==="grass"?e.fillRect(s()*256,s()*256,1+s(),2+s()*4):e.fillRect(s()*256,s()*256,o,o)}if(i==="city"){e.strokeStyle="rgba(120,130,170,0.25)",e.lineWidth=2;for(let r=0;r<=256;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}return Ne(t)})}function _h(i,t,e=2,n=!1){return He("stripe"+i+t+e+n,()=>{let[s,r]=ke(64,64),o=64/e;for(let a=0;a<e;a++)r.fillStyle=a%2?t:i,n?r.fillRect(a*o,0,o,64):r.fillRect(0,a*o,64,o);return Kd(r,64,64,200,11,.1),Ne(s)})}function rp(){return He("checker",()=>{let[i,t]=ke(128,32);for(let e=0;e<16;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#111":"#fafafa",t.fillRect(e*8,n*8,8,8);return Ne(i,!1)})}function op(){return He("itembox",()=>{let[i,t]=ke(128,128),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#ff6ad5"),e.addColorStop(.35,"#ffd23a"),e.addColorStop(.7,"#3ae0ff"),e.addColorStop(1,"#8a5bff"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(6,6,116,116),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=6,t.strokeRect(6,6,116,116),t.font="bold 86px Arial Black, Arial",t.textAlign="center",t.textBaseline="middle",t.lineWidth=8,t.strokeStyle="#2b1a55",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70),Ne(i,!1)})}function ap(){return He("boostpad",()=>{let[i,t]=ke(128,256);t.fillStyle="#1c1030",t.fillRect(0,0,128,256);for(let e=0;e<3;e++){let n=30+e*75,s=t.createLinearGradient(0,n,0,n+60);s.addColorStop(0,"#fff7a8"),s.addColorStop(1,"#ff8a00"),t.fillStyle=s,t.beginPath(),t.moveTo(64,n),t.lineTo(118,n+55),t.lineTo(90,n+55),t.lineTo(64,n+28),t.lineTo(38,n+55),t.lineTo(10,n+55),t.closePath(),t.fill()}return t.strokeStyle="#ffb300",t.lineWidth=8,t.strokeRect(4,4,120,248),Ne(i,!1)})}function vh(i=1){return He("windows"+i,()=>{let[t,e]=ke(128,256);e.fillStyle="#0d0f1c",e.fillRect(0,0,128,256);let n=ui(i*97),s=["#ffd27a","#9fe8ff","#ff9ad8","#fff3c4"];for(let r=8;r<256;r+=16)for(let o=6;o<128;o+=16)n()<.32&&(e.fillStyle=s[Math.floor(n()*4)],e.globalAlpha=.35+n()*.45,e.fillRect(o,r,9,10));return e.globalAlpha=1,Ne(t)})}function bh(i,t="#d6202a",e="#ffffff"){return He("banner"+i+t,()=>{let[n,s]=ke(1024,128);return s.fillStyle=t,s.fillRect(0,0,1024,128),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(0,0,1024,40),s.font="bold 84px Arial Black, Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(i,512,70),Ne(n,!1)})}function cp(i,t){return He("num"+i+t,()=>{let[e,n]=ke(64,64);return n.fillStyle="#ffffff",n.beginPath(),n.arc(32,32,30,0,Math.PI*2),n.fill(),n.strokeStyle=t,n.lineWidth=5,n.stroke(),n.font="bold 36px Arial Black, Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#111",n.fillText(String(i),32,35),Ne(e,!1)})}function lp(i,t,e){let[n,s]=ke(16,256),r=s.createLinearGradient(0,0,0,256);return r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,16,256),Ne(n,!1)}function hp(){return He("glow",()=>{let[i,t]=ke(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ne(i,!1,!1)})}function up(){return He("blob",()=>{let[i,t]=ke(64,64),e=t.createRadialGradient(32,32,4,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ne(i,!1,!1)})}var Ha=class extends oi{constructor(t=null){super();let e=new te;e.deleteAttribute("uv");let n=new wt({side:De}),s=new wt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new La(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new ht(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new ht(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new ht(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new ht(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new ht(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new ht(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new ht(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new ht(e,Js(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let y=new ht(e,Js(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let p=new ht(e,Js(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new ht(e,Js(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new ht(e,Js(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new ht(e,Js(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Js(i){let t=new ne;return t.color.setScalar(i),t}var Kr=null;function dp(i){if(Kr)return Kr;let t=new Gs(i);return Kr=t.fromScene(new Ha(i),.04).texture,t.dispose(),Kr}function is(){return Kr}var qv=new I(0,1,0);function Ye(i){let t=[],e=[],n=[],s=[],r=0,o=new pt;for(let[c,l]of i){let h=(c.index,c);h.attributes.normal||h.computeVertexNormals();let u=h.attributes.position.array,f=h.attributes.normal.array;o.set(l);for(let d=0;d<u.length;d++)t.push(u[d]),e.push(f[d]);for(let d=0;d<u.length/3;d++)n.push(o.r,o.g,o.b);if(h.index)for(let d of h.index.array)s.push(d+r);else for(let d=0;d<u.length/3;d++)s.push(d+r);r+=u.length/3}let a=new ie;return a.setAttribute("position",new kt(t,3)),a.setAttribute("normal",new kt(e,3)),a.setAttribute("color",new kt(n,3)),a.setIndex(s),a}var Nt=(i,t,e,n=0,s=0,r=0)=>new te(i,t,e).translate(n,s,r),xn=(i,t,e,n,s=0,r=0,o=0)=>new Zt(i,t,e,n).translate(s,r,o);function mp(i,t,e,n=0,s=0,r=0){let o=new ci;o.moveTo(-i/2,0),o.lineTo(i/2,0),o.lineTo(0,t),o.lineTo(-i/2,0);let a=new wi(o,{depth:e,bevelEnabled:!1});return a.translate(n,s,r-e/2),a.toNonIndexed()}function pp(i){let t=i?16054267:5911588;return Ye([[Nt(8,3,10,0,1.5,0),15854818],[Nt(8.1,2.6,10.1,0,4.3,0),10119742],[mp(10.5,3.2,12.4,0,5.6,0),t],[Nt(8.6,.25,2.2,0,3.1,5.9),7227946],[Nt(8.6,.6,.12,0,3.55,6.95),8016432],[Nt(1.4,2.1,.12,0,1.05,5.06),4861984],...[-2.8,2.8].map(e=>[Nt(1.3,1.2,.12,e,1.8,5.06),2831168]),...[-2.5,0,2.5].map(e=>[Nt(1.1,1,.12,e,4.4,5.12),2831168]),...[-3,0,3].map(e=>[Nt(.12,1.1,1.3,4.06,4.4,e),2831168]),[Nt(.8,1.8,.8,2.2,7.4,-2),11577504]])}function Yv(){return Ye([[Nt(10,6,16,0,3,0),11027247],[mp(11,4,16.6,0,6,0),4869458],[Nt(4,4.4,.15,0,2.2,8.02),15262422],[Nt(3.6,4,.16,0,2.2,8.04),5909022]])}function Zv(){return Ye([[xn(.85,.85,1.3,14).rotateZ(Math.PI/2).translate(0,.85,0),14267482],[xn(.86,.86,.2,14).rotateZ(Math.PI/2).translate(.56,.85,0),12884542],[xn(.86,.86,.2,14).rotateZ(Math.PI/2).translate(-.56,.85,0),12884542]])}function Jv(){return Ye([[Nt(.8,.8,1.7,0,1.15,0),16777215],[Nt(.82,.5,.6,0,1.25,-.2),2761760],[Nt(.5,.5,.6,0,1.4,1.05),16777215],[Nt(.42,.28,.2,0,1.25,1.38),15250600],...[[-.28,.65],[.28,.65],[-.28,-.65],[.28,-.65]].map(([i,t])=>[Nt(.18,.8,.18,i,.4,t),2761760]),[Nt(.7,.08,.08,0,1.72,1),15261904],[xn(.12,.08,.15,6,0,.75,.35),15777968]])}function Kv(){return Ye([[Nt(.14,1.2,.14,-2,.6,0),8018490],[Nt(.14,1.2,.14,2,.6,0),8018490],[Nt(4.1,.1,.06,0,.95,0),9071176],[Nt(4.1,.1,.06,0,.55,0),9071176]])}function jv(){return Ye([[xn(.18,.25,3,6,0,1.5,0),7035464],[new Ee(1.6,8,6).scale(1,3.2,1).translate(0,6.5,0),5209396]])}function Qv(){let i=new an(9,2.6,6,14,Math.PI).scale(1,1.2,.8);return Ye([[i,12611646],[Nt(6,3,5,-9,1.5,0),11559482],[Nt(6,3,5,9,1.5,0),11559482]])}function tb(){return Ye([[xn(1.6,2.4,6,7,0,3,0),13138502],[xn(1.2,1.6,4,7,0,8,0),14191186],[xn(2.2,1.4,1.2,7,0,10.6,0),10113586]])}function eb(){return Ye([...[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]].map(([i,t])=>[Nt(.3,9,.3,i,4.5,t),7229496]),[xn(2.6,2.6,3.4,14,0,10.7,0),9070148],[new Re(2.9,1.6,14).translate(0,13.2,0),5915186],[Nt(3.4,.2,.2,0,6,1.6),7229496],[Nt(.2,.2,3.4,1.6,6,0),7229496]])}function nb(){let i=(t,e,n,s)=>xn(.08,.16,t,5).translate(0,t/2,0).rotateZ(e).rotateY(n).translate(0,s,0);return Ye([[xn(.2,.35,4,6,0,2,0),6179386],[i(2.2,.8,0,3),6179386],[i(1.8,-.9,1.2,3.4),6179386],[i(1.5,.7,2.6,3.8),6179386]])}function ib(){return Ye([[Nt(5,3,4,0,1.5,0),9071178],[Nt(5.6,.2,4.8,0,3.15,.2).rotateX(-.12),6975092],[Nt(1,2,.1,.8,1,2.02),3811870]])}function sb(){return Ye([[Nt(.5,11,.5,0,5.5,0),8028816],[Nt(5,.35,.35,0,11,0),8028816],[new Zt(.3,.3,.2,10).rotateZ(Math.PI/2).translate(-2.3,10.8,0),2764342],[new Zt(.3,.3,.2,10).rotateZ(Math.PI/2).translate(2.3,10.8,0),2764342]])}function rb(){return Ye([[Nt(.06,2.2,.06,0,-1.1,0),4211788],[Nt(1.6,.12,.7,0,-2.2,0),3107839],[Nt(1.6,.7,.1,0,-1.85,-.32),3107839]])}function ob(){return Ye([[Nt(1.9,.7,4.3,0,.65,0),16777215],[Nt(1.7,.6,2.2,0,1.3,-.2),16777215],[Nt(1.72,.45,2,0,1.32,-.2),1712176],...[[-.9,1.3],[.9,1.3],[-.9,-1.3],[.9,-1.3]].map(([i,t])=>[new Zt(.35,.35,.25,10).rotateZ(Math.PI/2).translate(i,.35,t),1579035]),[Nt(1.5,.15,.05,0,.75,2.16),16774080],[Nt(1.5,.15,.05,0,.75,-2.16),16724016]])}function ab(){return Ye([[Nt(2,1.2,2,0,.6,0),7238784],[Nt(1.2,.8,1.2,3,.4,1),5922922],[xn(.06,.06,4,5,-2,2,-1.5),11580604],[xn(.8,.8,1.6,10,2.5,.8,-2),9071178]])}function cb(){return Ye([[Nt(2.2,2.4,2.2,0,1.2,0),15921906],[Nt(2.6,.2,2.6,0,2.5,0),16742938],[Nt(1.6,.8,.1,0,1.7,1.12),2831168],[Nt(2.22,.3,2.22,0,2.2,0),16742938]])}function lb(){return Ye([[Nt(.1,1.3,.1,-2,.65,0),6969928],[Nt(.1,1.3,.1,2,.65,0),6969928],[Nt(4,1,.04,0,.7,0),16738842]])}function gp(i,t,e){let n=i.theme,s=i.group,r=e==="niedrig",o=e==="hoch",a=r?.5:o?1.2:1,c=is(),l=(R={})=>new wt({vertexColors:!0,roughness:.85,...R}),h=[],u=(R,k,O)=>{for(let C of h)if((C[0]-R)**2+(C[1]-k)**2<(C[2]+O)**2)return!1;return!0},f=(R,k)=>i.terrainH(R,k),d=(R,k)=>{let O=i.nearestGrid(R,k).i;return O<0?t()*6:Math.atan2(i.px[O]-R,i.pz[O]-k)},g=i.bounds,y=(R,k,O,C,D)=>{let N=0,W=0;for(;N<R&&W<R*40;){W++;let B=g.minX-120+t()*(g.maxX-g.minX+240),z=g.minZ-120+t()*(g.maxZ-g.minZ+240),$=i.distToTrack(B,z);$<k||$>O||!u(B,z,C)||(h.push([B,z,C]),D(B,z,$),N++)}},p=(R,k,O,C,D=!0)=>{if(!O.length)return null;let N=new Hn(R,k,O.length);return O.forEach((W,B)=>{N.setMatrixAt(B,W),C&&N.setColorAt(B,C[B])}),N.castShadow=D&&o,N.receiveShadow=!0,s.add(N),N},m=(R,k,O,C=0,D=1,N=D)=>new Wt().compose(new I(R,k,O),new Ue().setFromAxisAngle(qv,C),new I(D,N,D)),_=i.hw+i.shoulder+6,x=R=>Math.round(R*a);if(n.ground==="grass"){let R=[],k=[];for(let B=0;B<x(5);B++)y(1,_+25,70,30,(z,$)=>{let H=3+Math.floor(t()*4);for(let q=0;q<H;q++){let V=z+(t()-.5)*50,J=$+(t()-.5)*50;i.distToTrack(V,J)<_+12||(t()<.25?k:R).push(m(V,f(V,J)-.2,J,d(V,J)+(t()-.5)*.5,.9+t()*.3))}});p(pp(!1),l(),R),p(Yv(),l(),k);let O=[],C=[],D=[];for(let B=0;B<x(10);B++)y(1,_+6,60,22,(z,$)=>{let H=24+t()*16,q=18+t()*14,V=t()*Math.PI,J=Math.cos(V),rt=Math.sin(V),ft=(vt,mt)=>[z+vt*J+mt*rt,$-vt*rt+mt*J];for(let[vt,mt,St,U]of[[-H/2,-q/2,H/2,-q/2],[H/2,-q/2,H/2,q/2],[H/2,q/2,-H/2,q/2],[-H/2,q/2,-H/2,-q/2]]){let ut=Math.hypot(St-vt,U-mt),Q=Math.floor(ut/4);for(let at=0;at<Q;at++){let tt=(at+.5)/Q,[At,j]=ft(vt+(St-vt)*tt,mt+(U-mt)*tt);if(i.distToTrack(At,j)<_)continue;let T=Math.atan2(-(U-mt),St-vt)+V;O.push(m(At,f(At,j),j,T))}}let dt=Math.floor(t()*5);for(let vt=0;vt<dt;vt++){let[mt,St]=ft((t()-.5)*H*.8,(t()-.5)*q*.8);C.push(m(mt,f(mt,St),St,t()*6))}let Et=Math.floor(t()*4);for(let vt=0;vt<Et;vt++){let[mt,St]=ft((t()-.5)*H*.8,(t()-.5)*q*.8);D.push(m(mt,f(mt,St),St,t()*6))}});p(Kv(),l(),O);let N=C.map(()=>new pt().setHSL(.07,.4*t(),.55+t()*.4));p(Jv(),l(),C,N),p(Zv(),l(),D);let W=[];y(x(60),_+4,70,2,(B,z)=>W.push(m(B,f(B,z)-.1,z,t()*6,.8+t()*.5))),p(jv(),l(),W)}else if(n.ground==="sand"){let R=[],k=[],O=[],C=[],D=[];y(x(4),_+14,70,16,(B,z)=>R.push(m(B,f(B,z)-.5,z,t()*6,.8+t()*.6))),y(x(26),_+6,72,4,(B,z)=>k.push(m(B,f(B,z)-.3,z,t()*6,.6+t()*.8,.7+t()*1.1))),y(x(3),_+10,60,6,(B,z)=>O.push(m(B,f(B,z),z,t()*6))),y(x(40),_+2,72,2,(B,z)=>C.push(m(B,f(B,z)-.1,z,t()*6,.7+t()*.6))),y(x(6),_+10,60,6,(B,z)=>D.push(m(B,f(B,z),z,d(B,z)))),p(Qv(),l({flatShading:!0}),R),p(tb(),l({flatShading:!0}),k),p(eb(),l(),O),p(nb(),l(),C),p(ib(),l(),D);let N=[];for(let B=0;B<i.N;B+=6)if(!(t()<.45))for(let z of[-1,1]){if(t()<.4)continue;let $=z*(i.hw+i.shoulder+14+t()*18),H=i.px[B]+i.rx[B]*$,q=i.pz[B]+i.rz[B]*$;if(!u(H,q,5))continue;let V=6+t()*16;N.push(new Wt().compose(new I(H,f(H,q)+V/2-1,q),new Ue().setFromEuler(new Bs(t()*.2,i.yawAt(B)+t()*.6,t()*.2)),new I(6+t()*8,V,5+t()*6)))}let W=N.map(()=>new pt().setHSL(.05+t()*.03,.5,.42+t()*.12));p(new Zi(.62,0),new wt({color:16777215,roughness:.95,flatShading:!0}),N,W)}else if(n.ground==="snow"){let R=[];for(let N=0;N<x(4);N++)y(1,_+20,70,26,(W,B)=>{for(let z=0;z<2+Math.floor(t()*4);z++){let $=W+(t()-.5)*40,H=B+(t()-.5)*40;i.distToTrack($,H)<_+10||R.push(m($,f($,H)-.2,H,d($,H)+(t()-.5)*.4,.85+t()*.3))}});p(pp(!0),l(),R);let k=[],O=[],C=[];for(let N=0;N<2;N++)y(1,_+12,60,10,(W,B)=>{let z=t()*Math.PI*2,$=140+t()*80,H=7,q=null;for(let V=0;V<H;V++){let J=W+Math.cos(z)*$*V/(H-1),rt=B+Math.sin(z)*$*V/(H-1);if(i.distToTrack(J,rt)<_){q=null;continue}let ft=f(J,rt)+6*V/(H-1)*0;k.push(m(J,ft,rt,-z+Math.PI/2));let dt=new I(J,ft+10.8,rt);for(let Et of[-2.3,2.3]){let vt=new I(Math.cos(z+Math.PI/2)*Et,0,Math.sin(z+Math.PI/2)*Et);q&&C.push(q.clone().add(vt),dt.clone().add(vt))}if(q)for(let Et=1;Et<4;Et++){let vt=Et/4,mt=Et%2?-2.3:2.3,St=q.clone().lerp(dt,vt).add(new I(Math.cos(z+Math.PI/2)*mt,-.3,Math.sin(z+Math.PI/2)*mt));O.push(m(St.x,St.y,St.z,-z+Math.PI/2))}q=dt}});if(p(sb(),l({metalness:.5}),k),p(rb(),l(),O),C.length){let N=new ie().setFromPoints(C);s.add(new Sa(N,new kr({color:3159100})))}let D=[];for(let N=0;N<i.N;N+=3)if(!(i.curbF[N]>.1||Math.floor(N/40)%3))for(let W of[-1,1]){let B=W*(i.hw+i.shoulder+3.2),z=i.px[N]+i.rx[N]*B,$=i.pz[N]+i.rz[N]*B;D.push(m(z,i.py[N],$,i.yawAt(N)+Math.PI/2))}p(lb(),l(),D),y(x(2),_+25,70,22,(N,W)=>{let B=new ht(new gn(14+t()*8,28),new wt({color:12575474,roughness:.08,metalness:.1,envMap:c,envMapIntensity:.8}));B.rotation.x=-Math.PI/2,B.scale.set(1,.6+t()*.5,1),B.position.set(N,f(N,W)+.12,W),B.receiveShadow=!0,s.add(B)})}else if(n.ground==="city"){let R=[],k=[],O=[14826286,3107839,15921906,1908517,16765952,4045626,9063423,10133672];for(let W=0;W<i.N;W+=5){if(t()<.55)continue;let B=t()<.5?-1:1,z=B*(i.hw+i.shoulder+4.5),$=i.px[W]+i.rx[W]*z,H=i.pz[W]+i.rz[W]*z;u($,H,2.5)&&(h.push([$,H,2.5]),R.push(m($,0,H,i.yawAt(W)+(t()<.5?0:Math.PI))),k.push(new pt(O[Math.floor(t()*O.length)])))}p(ob(),l({metalness:.4,roughness:.4,envMap:c,envMapIntensity:.6}),R,k);let C=[];s.traverse(W=>{if(!W.isInstancedMesh||!W.userData.building)return;let B=new Wt,z=new I,$=new Ue,H=new I;for(let q=0;q<W.count;q++)W.getMatrixAt(q,B),B.decompose(z,$,H),C.push(new Wt().compose(new I(z.x,z.y+H.y/2,z.z),$,new I(Math.min(1.4,H.x/10),1,Math.min(1.4,H.z/10))))}),p(ab(),l({metalness:.4}),C,null,!1);let D=[["KART","#ff2bd6"],["NEON","#47f0ff"],["RACE","#ffd23a"],["TURBO","#7dff6a"]],N=0;s.traverse(W=>{if(!W.isInstancedMesh||!W.userData.building||N>12)return;let B=new Wt,z=new I,$=new Ue,H=new I;for(let q=0;q<W.count&&N<=12;q+=7){W.getMatrixAt(q,B),B.decompose(z,$,H);let[V,J]=D[N++%4],rt=new ht(new xe(H.x*.9,H.x*.25),new ne({map:ns(V,"#08080f",J),side:Me}));rt.position.set(z.x,z.y+H.y/2+H.x*.16,z.z),rt.quaternion.copy($),s.add(rt)}})}let v=[];for(let R=0;R<i.N;R+=Math.round(220/i.spacing)){let k=Math.floor(R/50)%2?1:-1,O=k*(i.hw+i.shoulder+4),C=i.px[R]+i.rx[R]*O,D=i.pz[R]+i.rz[R]*O;u(C,D,2)&&v.push(m(C,i.py[R]-.05,D,i.yawAt(R)))}p(cb(),l(),v);let w=[];for(let R=30;R<i.N-30;R++){if(!(i.curbF[R]>.7&&i.curbF[R-1]<=.7))continue;let k=i.curv[R+10]>0?-1:1;[150,100,50].forEach(O=>{let C=i.wrap(R-Math.round(O/i.spacing)+8),D=k*(i.hw+i.shoulder+1);w.push([C,D,O])})}for(let[R,k,O]of w.slice(0,r?9:24)){let C=new ht(new xe(1.1,.8),new wt({map:tp(O),side:Me,roughness:.6}));C.position.set(i.px[R]+i.rx[R]*k,i.py[R]+1.3,i.pz[R]+i.rz[R]*k),C.rotation.y=i.yawAt(R)+Math.PI,s.add(C);let D=new ht(new Zt(.04,.04,1,5),new wt({color:7829367}));D.position.set(C.position.x,i.py[R]+.5,C.position.z),s.add(D)}let M=[],A=[Jr("ch"),Jr("check"),Jr("red"),Jr("yellow")],L=[];for(let R=-6;R<=6;R++)L.push(i.wrap(i.startIdx+R*4));for(let R=0;R<(r?4:10);R++)L.push(i.wrap(Math.floor(t()*i.N)));L.forEach((R,k)=>{let O=k%2?1:-1,C=O*(i.hw+i.shoulder+2.4),D=i.px[R]+i.rx[R]*C,N=i.pz[R]+i.rz[R]*C,W=new ht(new Zt(.06,.08,7,6),new wt({color:14212322,metalness:.7,roughness:.3,envMap:c}));W.position.set(D,i.py[R]+3.5,N),s.add(W);let B=new xe(2.2,1.4,10,4);B.translate(1.1,0,0);let z=new ht(B,new wt({map:A[k%4],side:Me,roughness:.8}));z.position.set(D,i.py[R]+6.2,N),z.rotation.y=t()*6,z.userData.base=B.attributes.position.array.slice(),z.userData.ph=t()*6,s.add(z),M.push(z)}),i.animated.push(R=>{for(let k of M){let O=k.geometry.attributes.position,C=k.userData.base;for(let D=0;D<O.count;D++){let N=C[D*3];O.array[D*3+2]=Math.sin(N*2.2-R*6+k.userData.ph)*.18*(N/2.2)}O.needsUpdate=!0}});{let R=i.wrap(i.startIdx+Math.round(25/i.spacing)),k=i.curv[i.startIdx]>0?1:-1,O=i.point(R,k*(i.hw+i.shoulder+9)),C=new de;C.position.copy(O),C.rotation.y=i.yawAt(R)+(k>0?Math.PI/2:-Math.PI/2);let D=54,N=new ht(new te(D,6,12),new wt({color:15330545,roughness:.7}));N.position.set(0,3,6),N.castShadow=o,N.receiveShadow=!0,C.add(N);let W=new ht(new xe(D-2,4),new wt({map:ep(),roughness:.6}));W.position.set(0,2.1,-.02),W.rotation.y=Math.PI,C.add(W);let B=new ht(new te(D+2,.4,14),new wt({color:2764085,roughness:.6}));B.position.set(0,6.2,5.5),C.add(B);let z=new ht(new te(D+2.02,.8,.2),new wt({color:new pt(n.barrier[0])}));z.position.set(0,5.6,-1.4),C.add(z);let $=new ht(new te(6,5,6),new wt({color:15330545,roughness:.6}));$.position.set(D/2-4,8.9,5),$.castShadow=o,C.add($);let H=new ht(new te(6.1,2,6.1),new wt({color:2307658,metalness:.8,roughness:.1,envMap:c,envMapIntensity:1}));H.position.set(D/2-4,9.6,5),C.add(H);let q=new ht(new xe(16,2),new ne({map:ns("BOXEN","#14151c","#ffc21a"),side:Me}));q.position.set(-D/4,7.4,-1.3),q.rotation.y=Math.PI,C.add(q),s.add(C)}{let R=np(),k=new wt({map:R,transparent:!0,alphaTest:.35,side:Me,roughness:.6,metalness:.5}),O=i.startIdx-Math.round(90/i.spacing),C=i.startIdx+Math.round(90/i.spacing);for(let D of[-1,1]){let N=[],W=[],B=[],z=0;for(let H=O;H<=C;H++){let q=i.wrap(H),V=D*(i.hw+i.shoulder+.35),J=i.px[q]+i.rx[q]*V,rt=i.pz[q]+i.rz[q]*V;if(N.push(J,i.py[q]+.85,rt,J,i.py[q]+3.6,rt),W.push((H-O)*i.spacing/2,0,(H-O)*i.spacing/2,1.4),H>O){let ft=(z-1)*2;B.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}z++}let $=new ie;$.setAttribute("position",new kt(N,3)),$.setAttribute("uv",new kt(W,2)),$.setIndex(B),$.computeVertexNormals(),s.add(new ht($,k))}}let b=[["TURBO OIL","#d6202a","#ffffff"],["ALPEN KART","#14151c","#ffc21a"],["GRIP+","#1f4fd6","#ffffff"]],E=0;for(let R of[.28,.62]){let k=i.idxAt(R);for(let V=0;V<40&&i.curbF[k]>.05;V++)k=i.wrap(k+3);let O=i.point(k,0),C=i.yawAt(k),D=new de;D.position.copy(O),D.rotation.y=C;let N=i.hw+i.shoulder-.3,W=new wt({color:10133674,metalness:.8,roughness:.35,envMap:c});for(let V of[-1,1]){let J=new ht(new te(.5,7.5,.5),W);J.position.set(V*N,3.75,0),J.castShadow=o,D.add(J)}let B=new ht(new te(N*2+.6,.6,.6),W);B.position.y=7.5,D.add(B);let[z,$,H]=b[E++%b.length],q=new ht(new xe(N*1.6,1.6),new wt({map:ns(z,$,H),side:Me,roughness:.6}));q.position.y=6.4,D.add(q),s.add(D)}}var jr=class i extends ht{constructor(){let t=i.SkyShader,e=new Ae({name:t.name,uniforms:Gn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:De,depthWrite:!1});super(new te(1,1,1),e),this.isSky=!0}};jr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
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

		}`};var hb=new I(0,1,0),Ga=class{constructor(t,e="mittel",n=!1){this.retro=n,this.def=t,this.theme=Ys[t.theme],this.quality=e,this.hw=t.width/2,this.shoulder=t.shoulder,this.curbW=1.4,this.limit=this.hw+this.shoulder-1.1,this.closed=t.closed!==!1,this.group=new de,this.animated=[],this._sample(),this._build()}_sample(){let t=this.def.points.map(f=>new I(f[0],f[2],f[1])),e=new Or(t,this.closed,"centripetal");this.curve=e;let n=e.getLength(),s=Math.round(n/2)+(this.closed?0:1),r=this.closed?s:s-1;this.N=s,this.L=n,this.spacing=n/r,this.px=new Float32Array(s),this.py=new Float32Array(s),this.pz=new Float32Array(s),this.tx=new Float32Array(s),this.ty=new Float32Array(s),this.tz=new Float32Array(s),this.rx=new Float32Array(s),this.rz=new Float32Array(s),this.curv=new Float32Array(s);let o=e.getSpacedPoints(r);for(let f=0;f<s;f++){let d=o[f],g=e.getTangentAt(Math.min(1,f/r));this.px[f]=d.x,this.py[f]=d.y,this.pz[f]=d.z,this.tx[f]=g.x,this.ty[f]=g.y,this.tz[f]=g.z;let y=Math.hypot(g.x,g.z)||1;this.rx[f]=-g.z/y,this.rz[f]=g.x/y}for(let f=0;f<3;f++){let d=this.py.slice();for(let g=0;g<s;g++)this.py[g]=(d[this.wrap(g-1)]+d[g]*2+d[this.wrap(g+1)])/4}for(let f=0;f<s;f++){let d=this.wrap(f+4),g=Math.atan2(this.tx[f],this.tz[f]),p=Math.atan2(this.tx[d],this.tz[d])-g;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.curv[f]=-p/(Math.max(1,Math.abs(d-f))*this.spacing)}let a=new Float32Array(s);for(let f=0;f<s;f++){let d=0;for(let y=-10;y<=10;y++)d=Math.max(d,Math.abs(this.curv[this.wrap(f+y)]));let g=Xt((d-.007)/.008,0,1);a[f]=g*g*(3-2*g)}this.curbF=new Float32Array(s);for(let f=0;f<s;f++){let d=0;for(let g=-6;g<=6;g++)d+=a[this.wrap(f+g)];this.curbF[f]=d/13}this.closed?(this.startIdx=0,this.finishIdx=0,this.raceLen=(this.def.laps||3)*n):(this.startIdx=Math.round(42/this.spacing),this.finishIdx=s-1-Math.round(38/this.spacing),this.raceLen=(this.finishIdx-this.startIdx)*this.spacing),this.startS=this.startIdx*this.spacing,this.ramps=(this.def.jumps||[]).map(([f,d,g])=>{let y=this.idxAt(f);return{s0:y*this.spacing,s1:y*this.spacing+g,h:d,i0:y,i1:y+Math.ceil(g/this.spacing)}}),this.cell=24,this.grid=new Map;for(let f=0;f<s;f++){let d=Math.floor(this.px[f]/this.cell)+","+Math.floor(this.pz[f]/this.cell);this.grid.has(d)||this.grid.set(d,[]),this.grid.get(d).push(f)}let c=1e9,l=-1e9,h=1e9,u=-1e9;for(let f=0;f<s;f++)c=Math.min(c,this.px[f]),l=Math.max(l,this.px[f]),h=Math.min(h,this.pz[f]),u=Math.max(u,this.pz[f]);this.bounds={minX:c,maxX:l,minZ:h,maxZ:u}}wrap(t){return this.closed?(t%=this.N,t<0?t+this.N:t):t<0?0:t>=this.N?this.N-1:t}idxAt(t){return this.closed?this.wrap(Math.round(t*this.N)):Math.round(this.startIdx+t*(this.finishIdx-this.startIdx))}rampAt(t,e){if(Math.abs(e)>this.hw+.2)return 0;for(let n of this.ramps)if(t>=n.s0&&t<n.s1)return n.h*(t-n.s0)/(n.s1-n.s0);return 0}groundAt(t,e,n){return this.heightAt(t,e)+(this.ramps.length?this.rampAt(t*this.spacing+e,n):0)}nearest(t,e,n){if(n==null||n<0)return this.nearestGlobal(t,e);let s=n,r=1e18;for(let o=-12;o<=30;o++){let a=this.wrap(n+o),c=this.px[a]-t,l=this.pz[a]-e,h=c*c+l*l;h<r&&(r=h,s=a)}return r>3600?this.nearestGlobal(t,e):s}nearestGlobal(t,e){let n=0,s=1e18;for(let r=0;r<this.N;r++){let o=this.px[r]-t,a=this.pz[r]-e,c=o*o+a*a;c<s&&(s=c,n=r)}return n}distToTrack(t,e){return this.nearestGrid(t,e).d}nearestGrid(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=1e18,o=-1;for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){let l=this.grid.get(n+a+","+(s+c));if(l)for(let h of l){let u=this.px[h]-t,f=this.pz[h]-e,d=u*u+f*f;d<r&&(r=d,o=h)}}return{d:Math.sqrt(r),i:o}}local(t,e,n){let s=e-this.px[t],r=n-this.pz[t],o=Math.hypot(this.tx[t],this.tz[t])||1;return{along:(s*this.tx[t]+r*this.tz[t])/o,lat:s*this.rx[t]+r*this.rz[t]}}heightAt(t,e){let n=e>=0?this.wrap(t+1):this.wrap(t-1),s=Xt(Math.abs(e)/this.spacing,0,1);return this.py[t]+(this.py[n]-this.py[t])*s}point(t,e=0,n=new I){return t=this.wrap(Math.round(t)),n.set(this.px[t]+this.rx[t]*e,this.py[t],this.pz[t]+this.rz[t]*e)}yawAt(t){return t=this.wrap(Math.round(t)),Math.atan2(this.tx[t],this.tz[t])}gridSlot(t){let e=Math.floor(t/2),n=t%2,s=7+e*6.5,r=this.wrap(this.startIdx-Math.round(s/this.spacing)),o=(n?1:-1)*this.hw*.42+(e%2?.8:-.8)*(n?1:-1)*.5;return{idx:r,pos:this.point(r,o),yaw:this.yawAt(r),back:s}}_strip(t,e,n,s,r,o,a={}){let c=this.N,l=new Float32Array((c+1)*2*3),h=new Float32Array((c+1)*2*2),u=[],f=this.closed?c:c-1;for(let y=0;y<=f;y++){let p=y%c,m=typeof t=="function"?t(p):t,_=typeof e=="function"?e(p):e,x=typeof n=="function"?n(p):this.py[p]+n,v=typeof s=="function"?s(p):this.py[p]+s,w=this.px[p]+this.rx[p]*m,M=this.pz[p]+this.rz[p]*m,A=this.px[p]+this.rx[p]*_,L=this.pz[p]+this.rz[p]*_;l.set([w,x,M,A,v,L],y*6);let b=y*this.spacing;if(r==="world"?h.set([w/10,M/10,A/10,L/10],y*4):r==="road"?h.set([0,b/(this.hw*2),1,b/(this.hw*2)],y*4):h.set([0,b/r,1,b/r],y*4),y<f){let E=y*2,R=E+1,k=E+2,O=E+3;a.flip?u.push(E,k,R,R,k,O):u.push(E,R,k,R,O,k)}}let d=new ie;d.setAttribute("position",new se(l,3)),d.setAttribute("uv",new se(h,2)),d.setIndex(u),d.computeVertexNormals();let g=new ht(d,o);return g.receiveShadow=!0,a.cast&&(g.castShadow=!0),this.group.add(g),g}_build(){let t=this.theme,e=this.hw,n=this.shoulder,s=this.curbW,r=ui(this.def.id.length*977+13),o=this.quality==="hoch",a=this.quality==="niedrig",c=v=>new wt({roughness:.9,metalness:0,...v}),l=new ht(new Ee(1100,32,16),new ne({map:lp(t.sky[0],t.sky[1],t.sky[2]),side:De,fog:!1,depthWrite:!1}));if(l.renderOrder=-10,this.sunDir=new I(.5,.75,.35).normalize(),t.sunSky&&!this.retro){let v=new jr;v.scale.setScalar(2800);let w=v.material.uniforms;w.turbidity.value=t.sunSky.turb,w.rayleigh.value=t.sunSky.ray,w.mieCoefficient.value=.004,w.mieDirectionalG.value=.82;let M=qr.degToRad(90-t.sunSky.elev),A=qr.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,M,A),w.sunPosition.value.copy(this.sunDir),v.renderOrder=-10,v.material.fragmentShader=v.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( pow(retColor, vec3(1.25)) * 0.78, 1.0 );"),this.group.add(v),this.sky=v,l.geometry.dispose()}else{if(t.sunSky){let v=qr.degToRad(90-t.sunSky.elev),w=qr.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,v,w)}this.group.add(l),this.sky=l}if(t.night){let w=new Float32Array(2700);for(let L=0;L<900;L++){let b=r()*Math.PI*2,E=.15+r()*1.3;w.set([Math.cos(b)*Math.cos(E)*1e3,Math.sin(E)*1e3,Math.sin(b)*Math.cos(E)*1e3],L*3)}let M=new ie;M.setAttribute("position",new se(w,3));let A=new Yi(M,new Vs({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));this.sky.add(A)}let h=new Qi(t.hemi[0],t.hemi[1],t.hemiI);this.group.add(h);let u=new li(t.sun,t.sunI);if(u.position.copy(this.sunDir).multiplyScalar(250),this.sun=u,o&&!this.retro){u.castShadow=!0,u.shadow.mapSize.set(2048,2048);let v=u.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=500,u.shadow.bias=-6e-4,u.shadow.normalBias=.6}this.group.add(u),this.group.add(u.target),this._buildTerrain(r,a);let f=jd(t.asphalt,t.line,t.night);this._strip(-e,e,.02,.02,"road",c({map:f,roughness:t.night?.5:.88,metalness:t.night?.15:0}));let d=_h(t.curb[0],t.curb[1],2),g=c({map:d,roughness:.6}),y=v=>s*this.curbF[v];this._strip(e,v=>e+y(v),.02,v=>this.py[v]+.02+.06*this.curbF[v],3.2,g),this._strip(v=>-e-y(v),-e,v=>this.py[v]+.02+.06*this.curbF[v],.02,3.2,g);let p=c({map:za(t.ground)});this._strip(v=>e+y(v),e+n,0,0,"world",p),this._strip(-e-n,v=>-e-y(v),0,0,"world",p),this._buildRamps(),this.closed||this._buildEndCaps();let m=new Wt,_=is();if(t.night){let w=c({map:_h(t.barrier[0],t.barrier[1],2,!1),side:Me,roughness:.6});this._strip(e+n,e+n,0,1.3,4,w,{flip:!0}),this._strip(-e-n,-e-n,0,1.3,4,w);let M=new ne({color:t.neon}),A=new ne({color:t.curb[0]});this._strip(e+n-.02,e+n+.02,1.3,1.3+.12,4,A),this._strip(-e-n-.02,-e-n+.02,1.3,1.3+.12,4,A),this._strip(L=>e+y(L),L=>e+y(L)+.22,.06,.06,4,M),this._strip(L=>-e-y(L)-.22,L=>-e-y(L),.06,.06,4,M)}else{let v=new wt({color:12172998,metalness:.8,roughness:.45,envMap:_,envMapIntensity:.45,side:Me});for(let O of[-1,1]){let C=O*(e+n),D=O*.09;this._strip(C,C+D,.42,.55,4,v,{cast:o}),this._strip(C+D,C,.55,.68,4,v,{cast:o}),this._strip(C,C+D,.68,.81,4,v,{cast:o})}let w=new te(.14,.85,.22),M=c({color:7172988,metalness:.7,roughness:.45,envMap:_}),A=new Hn(w,M,Math.ceil(this.N/2)*2+2),L=0;for(let O=0;O<this.N;O+=2)for(let C of[-1,1]){let D=C*(e+n+.14);m.makeRotationY(this.yawAt(O)).setPosition(this.px[O]+this.rx[O]*D,this.py[O]+.42,this.pz[O]+this.rz[O]*D),A.setMatrixAt(L++,m)}A.count=L,A.castShadow=o,this.group.add(A);let b=new an(.36,.16,6,14).rotateX(Math.PI/2),E=[],R=[],k=[new pt(t.barrier[0]),new pt(15921906),new pt(1710622)];for(let O=0;O<this.N;O+=1){if(this.curbF[O]<.6)continue;let C=this.curv[O]>0?-1:1;if(O%1===0)for(let D of[0,1]){let N=C*(e+n+.7+D*.75);for(let W=0;W<3;W++)E.push(new Wt().makeTranslation(this.px[O]+this.rx[O]*N,this.py[O]+.16+W*.31,this.pz[O]+this.rz[O]*N)),R.push(W===1?k[(O>>1)%2]:k[2])}}if(E.length){let O=new Hn(b,new wt({color:16777215,roughness:.85}),E.length);E.forEach((C,D)=>{O.setMatrixAt(D,C),O.setColorAt(D,R[D])}),O.castShadow=o,O.receiveShadow=!0,this.group.add(O)}}this._buildStart(),this.pads=[];let x=ap();for(let[v,w]of this.def.pads){let M=this.idxAt(v),A=w*e,L=new ht(new xe(4.2,7.5),new ne({map:x,transparent:!0})),b=this.point(M,A);L.position.set(b.x,b.y+.06,b.z),L.rotation.order="YXZ",L.rotation.y=this.yawAt(M)+Math.PI,L.rotation.x=-Math.PI/2,this.group.add(L),this.pads.push({idx:M,lat:A,mesh:L}),this.animated.push(E=>{x.offset.y=-(E*1.5)%1})}x.wrapT=ni,this.itemSlots=[];for(let v of this.def.items){let w=this.idxAt(v);for(let M=-2;M<=2;M++){let A=this.point(w,M*e*.3);this.itemSlots.push({x:A.x,y:A.y,z:A.z,idx:w})}}this._buildScenery(r,a,o)}_buildStart(){this.closed?this._gantry(this.startIdx,"START  \xB7  ZIEL",!0):(this._gantry(this.startIdx,"START",!0),this._gantry(this.finishIdx,"ZIEL",!1))}_gantry(t,e,n){let s=this.hw,r=this.yawAt(t),o=this.point(t,0),a=new ht(new xe(s*2,2.4),new wt({map:rp(),roughness:.8}));a.rotation.order="YXZ",a.rotation.y=r,a.rotation.x=-Math.PI/2,a.position.set(o.x,o.y+.05,o.z),a.receiveShadow=!0,this.group.add(a);let c=new de;c.position.set(o.x,o.y,o.z),c.rotation.y=r;let l=new wt({color:14672874,metalness:.7,roughness:.3,envMap:is(),envMapIntensity:.6}),h=s+this.shoulder-.4;for(let d of[-1,1]){let g=new ht(new te(.7,8,.7),l);g.position.set(d*h,4,0),g.castShadow=!0,c.add(g)}let u=new ht(new te(h*2+1,1.8,.8),new wt({color:2303020,roughness:.5}));u.position.y=8,c.add(u);let f=new ne({map:bh(e,this.theme.night?"#8a2bff":e==="ZIEL"?"#14151c":"#d6202a")});for(let d of[-1,1]){let g=new ht(new xe(h*2-1,1.5),f);g.position.set(0,8,d*.42),d<0&&(g.rotation.y=Math.PI),c.add(g)}if(n){let d=new ht(new te(4.2,1.2,.6),new wt({color:1118481}));d.position.set(0,6.4,-.5),c.add(d),this.startLights=[];for(let g=0;g<3;g++){let y=new ht(new gn(.42,16),new ne({color:3346705}));y.position.set(-1.3+g*1.3,6.4,-.82),y.rotation.y=Math.PI,c.add(y),this.startLights.push(y)}}this.group.add(c)}_buildRamps(){if(!this.ramps.length)return;let t=Qd(),e=new wt({map:t,roughness:.55,metalness:.2}),n=new wt({color:2763827,roughness:.7}),s=this.hw;for(let r of this.ramps){let o=[],a=[],c=[],l=r.i1-r.i0;for(let x=0;x<=l;x++){let v=this.wrap(r.i0+x),w=r.h*x/l;for(let M of[-s,s])o.push(this.px[v]+this.rx[v]*M,this.py[v]+.03+w,this.pz[v]+this.rz[v]*M),a.push(M<0?0:1,x/l);if(x<l){let M=x*2;c.push(M,M+1,M+2,M+1,M+3,M+2)}}let h=new ie;h.setAttribute("position",new kt(o,3)),h.setAttribute("uv",new kt(a,2)),h.setIndex(c),h.computeVertexNormals();let u=new ht(h,e);u.castShadow=!0,u.receiveShadow=!0,this.group.add(u);let f=[],d=[],g=(x,v,w,M)=>{let A=f.length/3;f.push(...x,...v,...w,...M),d.push(A,A+1,A+2,A+1,A+3,A+2)};for(let x=0;x<l;x++){let v=this.wrap(r.i0+x),w=this.wrap(r.i0+x+1);for(let M of[-s,s]){let A=(L,b)=>[this.px[L]+this.rx[L]*M,this.py[L]+b,this.pz[L]+this.rz[L]*M];g(A(v,0),A(w,0),A(v,.03+r.h*x/l),A(w,.03+r.h*(x+1)/l))}}let y=this.wrap(r.i1),p=(x,v)=>[this.px[y]+this.rx[y]*x,this.py[y]+v,this.pz[y]+this.rz[y]*x];g(p(-s,0),p(s,0),p(-s,r.h+.03),p(s,r.h+.03));let m=new ie;m.setAttribute("position",new kt(f,3)),m.setIndex(d),m.computeVertexNormals();let _=new ht(m,new wt({color:2763827,roughness:.7,side:Me}));_.castShadow=!0,this.group.add(_)}}_buildEndCaps(){let t=new wt({color:16777215,roughness:.85}),e=new an(.4,.18,6,14).rotateX(Math.PI/2),n=[],s=[],r=new pt(this.theme.barrier[0]),o=new pt(1710622);for(let c of[0,this.N-1]){let l=this.hw+this.shoulder;for(let h=-l;h<=l;h+=.95)for(let u=0;u<4;u++)n.push(new Wt().makeTranslation(this.px[c]+this.rx[c]*h,this.py[c]+.18+u*.34,this.pz[c]+this.rz[c]*h)),s.push(u%2?r:o)}let a=new Hn(e,t,n.length);n.forEach((c,l)=>{a.setMatrixAt(l,c),a.setColorAt(l,s[l])}),a.castShadow=!0,this.group.add(a)}terrainH(t,e){let n=this.tGrid;if(!n)return 0;let s=Xt((t-n.x0)/n.cs,0,n.nx-.001),r=Xt((e-n.z0)/n.cs,0,n.nz-.001),o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=n.H,u=n.nx+1,f=a*u+o;return(h[f]*(1-c)+h[f+1]*c)*(1-l)+(h[f+u]*(1-c)+h[f+u+1]*c)*l}_hills(t,e){let n={grass:7,sand:5,snow:18,city:0}[this.theme.ground]||0;return n?((Math.sin(t*.011+1.3)*Math.cos(e*.013-.7)*.6+Math.sin(t*.027+e*.019)*.3+Math.sin(t*.061-e*.047)*.1)*.5+.5)*n:0}_buildTerrain(t,e){let n=this.bounds,s=this.theme,r=260,o=n.minX-r,a=n.maxX+r,c=n.minZ-r,l=n.maxZ+r,h=e?8:5,u=Math.ceil((a-o)/h),f=Math.ceil((l-c)/h),d=u+1,g=(u+1)*(f+1),y=this.hw+this.shoulder+1.5,p=s.ground==="snow"?.3:.4,m=new Float32Array(g).fill(0),_=new Float32Array(g).fill(1e9),x=new Float32Array(g),v=190,w=Math.ceil(v/h);for(let H=0;H<this.N;H++){let q=(this.px[H]-o)/h,V=(this.pz[H]-c)/h,J=this.py[H],rt=Math.max(0,Math.floor(q-w)),ft=Math.min(u,Math.ceil(q+w)),dt=Math.max(0,Math.floor(V-w)),Et=Math.min(f,Math.ceil(V+w));for(let vt=dt;vt<=Et;vt++)for(let mt=rt;mt<=ft;mt++){let St=(mt-q)*h,U=(vt-V)*h,ut=Math.sqrt(St*St+U*U);if(ut>v)continue;let Q=vt*d+mt;ut<_[Q]&&(_[Q]=ut,x[Q]=J-.14);let at=J-.14-Math.max(0,ut-y)*p;at>m[Q]&&(m[Q]=at)}}let M=new Float32Array(g),A=new Float32Array(g*3),L=new Float32Array(g*2),b=new Float32Array(g*3);for(let H=0;H<=f;H++)for(let q=0;q<=u;q++){let V=H*d+q,J=o+q*h,rt=c+H*h,ft=_[V],dt=ft<y?x[V]:m[V]+this._hills(J,rt)*Xt((ft-y)/50,0,1);ft>=y&&ft<y+10&&(dt=Math.min(dt,x[V]+(ft-y)*.8));let Et=Math.min(q,u-q,H,f-H)/10;Et<1&&(dt=dt*Et),M[V]=dt,A.set([J,dt,rt],V*3),L.set([J/10,rt/10],V*2)}this.tGrid={H:M,x0:o,z0:c,cs:h,nx:u,nz:f};let E=new pt(16777215),R=new pt(s.ground==="snow"?11122376:s.ground==="sand"?12882016:s.ground==="city"?16777215:9417338),k=new pt(s.ground==="snow"?7831694:s.ground==="sand"?11034166:8225906),O=new pt(15127162);for(let H=0;H<=f;H++)for(let q=0;q<=u;q++){let V=H*d+q,J=M[V+(q<u?1:0)]-M[V-(q>0?1:0)],rt=M[V+(H<f?d:0)]-M[V-(H>0?d:0)],ft=Math.hypot(J,rt)/(2*h),dt=o+q*h,Et=c+H*h,vt=Math.sin(dt*.021+Math.cos(Et*.017)*2)*Math.cos(Et*.019-dt*.007),mt=Math.sin(dt*.067+Et*.053)*.5+Math.sin(dt*.13-Et*.11)*.25,St=E.clone().lerp(R,Xt(.25+vt*.35+mt*.15,0,.7));s.ground==="grass"&&vt>.55&&St.lerp(O,Xt((vt-.55)*3,0,.75)),St.lerp(k,Xt((ft-.45)*2.2,0,.85)),b.set([St.r,St.g,St.b],V*3)}let C=new Uint32Array(u*f*6),D=0;for(let H=0;H<f;H++)for(let q=0;q<u;q++){let V=H*(u+1)+q,J=V+1,rt=V+u+1,ft=rt+1;C.set([V,rt,J,J,rt,ft],D),D+=6}let N=new ie;N.setAttribute("position",new se(A,3)),N.setAttribute("uv",new se(L,2)),N.setAttribute("color",new se(b,3)),N.setIndex(new se(C,1)),N.computeVertexNormals();let W=new wt({map:za(s.ground),vertexColors:!0,roughness:.95}),B=new ht(N,W);B.receiveShadow=!0,this.group.add(B);let z=za(s.ground).clone();z.needsUpdate=!0,z.repeat.set(400,400);let $=new ht(new xe(4e3,4e3),new wt({map:z,roughness:1}));$.rotation.x=-Math.PI/2,$.position.set((o+a)/2,-.4,(c+l)/2),this.group.add($)}setStartLights(t,e){this.startLights.forEach((n,s)=>{n.material.color.set(e?2293589:s<t?16720418:3346705)})}_buildScenery(t,e,n){let s=this.theme,r=this.bounds,o=this.hw+this.shoulder+4,a=e?.45:n?1.25:1,c=_=>new wt({roughness:.85,flatShading:!0,..._}),l=(_,x,v,w)=>{let M=0,A=0;for(;M<_&&A<_*25;){A++;let L=r.minX-160+t()*(r.maxX-r.minX+320),b=r.minZ-160+t()*(r.maxZ-r.minZ+320),E=this.distToTrack(L,b);E<x||E>v||(w(L,b,E),M++)}},h=(_,x,v,w=!0)=>{if(!v.length)return;let M=new Hn(_,x,v.length);return v.forEach((A,L)=>M.setMatrixAt(L,A)),M.castShadow=w&&n,M.receiveShadow=!0,this.group.add(M),M},u=(_,x,v,w,M=0,A=w)=>new Wt().compose(new I(_,x,v),new Ue().setFromAxisAngle(new I(0,1,0),M),new I(w,A,w)),f=(_,x)=>this.terrainH(_,x);for(let[_,x]of s.decor){let v=Math.round(x*a);if(_==="tree"||_==="pine"){let w=[],M=[],A=[];if(l(v,o+2,230,(L,b)=>{let E=.8+t()*.9,R=f(L,b)-.1,k=t()*6;w.push(u(L,R,b,E,k)),M.push(u(L,R,b,E,k)),_==="pine"&&A.push(u(L,R,b,E,k))}),h(new Zt(.22,.38,3.4,6).translate(0,1.7,0),c({color:5979942}),w),_==="tree"){let L=Ks([new Ai(2.1,1).translate(0,4.8,0),new Ai(1.6,1).translate(1.2,4.1,.4),new Ai(1.5,1).translate(-1,4.3,-.6),new Ai(1.3,1).translate(.2,6,-.3)]),b=h(L,c({color:16777215,roughness:.9}),M);if(b){let E=new pt;for(let R=0;R<M.length;R++)b.setColorAt(R,E.setHSL(.24+t()*.08,.45+t()*.2,.26+t()*.12))}}else{let L=Ks([new Re(2.8,3.6,8).translate(0,3.6,0),new Re(2.2,3.2,8).translate(0,5.3,0),new Re(1.5,2.8,8).translate(0,6.9,0)]),b=h(L,c({color:16777215}),M);if(b){let E=new pt;for(let R=0;R<M.length;R++)b.setColorAt(R,E.setHSL(.38+t()*.05,.35+t()*.15,.2+t()*.08))}h(Ks([new Re(2,1.2,8).translate(0,4.6,0),new Re(1.55,1.1,8).translate(0,6.2,0),new Re(1.05,1.4,8).translate(0,7.8,0)]),c({color:15923199}),A)}}else if(_==="bush"){let w=[];l(v,o,200,(M,A)=>w.push(u(M,f(M,A),A,.7+t()*.9,t()*6))),h(new Ai(1.2,0).scale(1.3,.8,1.3).translate(0,.5,0),c({color:s.ground==="sand"?9080634:5020220}),w)}else if(_==="flower"){let w=[];l(v,this.hw+2.5,150,(A,L)=>w.push(u(A,f(A,L),L,.6+t()*.6,t()*6)));let M=h(new Re(.25,.6,5).translate(0,.3,0),c({color:16777215}),w,!1);if(M){let A=new pt,L=[16736180,16765498,16777215,16742970,11565823];for(let b=0;b<w.length;b++)M.setColorAt(b,A.set(L[b%5]))}}else if(_==="rock"){let w=[];l(v,o,240,(M,A)=>{let L=.6+t()*2.4;w.push(u(M,f(M,A)-.2,A,L,t()*6,L*(.6+t()*.5)))}),h(new Zi(1.2,0),c({color:s.ground==="sand"?11560506:s.ground==="snow"?9148328:9080726}),w)}else if(_==="cactus"){let w=[],M=[];l(v,o,220,(R,k)=>{let O=.8+t()*.8,C=t()*6,D=f(R,k);w.push(u(R,D,k,O,C)),M.push(u(R,D,k,O,C))});let A=c({color:4164154});h(new Zt(.45,.5,4.5,8).translate(0,2.25,0),A,w);let L=new Zt(.3,.3,1.8,7).translate(.9,2.7,0),b=new Zt(.3,.3,1.4,7).translate(-.9,2.2,0),E=Ks([L,b,new Zt(.28,.28,.9,7).rotateZ(Math.PI/2).translate(.45,1.85,0),new Zt(.28,.28,.9,7).rotateZ(Math.PI/2).translate(-.45,1.5,0)]);h(E,A,M)}else if(_==="mesa"){let w=[];l(v,o+30,320,(M,A)=>{let L=8+t()*14;w.push(u(M,-1,A,L,t()*6,1.4+t()*2.4))}),h(new Zt(1.6,2,10,7).translate(0,5,0),c({color:12872252}),w)}else if(_==="snowman"){let w=[];l(v,o,90,(A,L)=>w.push(u(A,f(A,L),L,1,t()*6)));let M=Ks([new Ee(1,10,8).translate(0,.9,0),new Ee(.7,10,8).translate(0,2.2,0),new Ee(.5,10,8).translate(0,3.2,0)]);h(M,new wt({color:16777215,roughness:.9}),w)}else if(_==="building"){let w=[[],[],[]];l(v,this.hw+this.shoulder+16,280,(E,R,k)=>{let O=12+t()*16,C=18+t()*(k<60?40:75),D=this.yawAt(this.nearestGlobal(E,R));w[Math.floor(t()*3)].push(new Wt().compose(new I(E,C/2,R),new Ue().setFromAxisAngle(hb,D),new I(O,C,O*(.7+t()*.6))))}),w.forEach((E,R)=>{let k=vh(R+1).clone();k.needsUpdate=!0,k.repeat.set(2,4);let O=new wt({color:[1776942,2234670,1384746][R],emissive:16777215,emissiveMap:k,emissiveIntensity:.45,roughness:.6,metalness:.3}),C=h(new te(1,1,1),O,E);C&&(C.userData.building=!0)});let M=[],A=[];for(let E=0;E<this.N;E+=14)for(let R of[-1,1]){let k=R*(this.hw+this.shoulder+1.5),O=this.px[E]+this.rx[E]*k,C=this.pz[E]+this.rz[E]*k;M.push(u(O,0,C,1)),A.push(u(O-this.rx[E]*R*1.2,7,C-this.rz[E]*R*1.2,1))}h(new Zt(.12,.16,7.2,6).translate(0,3.6,0),c({color:2763322,metalness:.6}),M),h(new te(1.8,.25,.6),new ne({color:12580607}),A,!1);let L=["#ff2bd6","#47f0ff","#ffd23a","#7dff6a"],b=["TURBO","NEON","DRIFT","GO!","KART","RACE"];for(let E=0;E<14;E++){let R=Math.floor(t()*this.N),O=(t()<.5?-1:1)*(this.hw+this.shoulder+7),C=new ht(new xe(9,2.6),new ne({map:bh(b[E%6],"#0b0b1a",L[E%4]),side:Me}));C.position.set(this.px[R]+this.rx[R]*O,9+t()*6,this.pz[R]+this.rz[R]*O),C.rotation.y=this.yawAt(R)+Math.PI/2,this.group.add(C)}}}let d=[],g=[],y=(r.minX+r.maxX)/2,p=(r.minZ+r.maxZ)/2,m=Math.max(r.maxX-r.minX,r.maxZ-r.minZ)/2+280;for(let _=0;_<40;_++){let x=_/40*Math.PI*2+t()*.1,v=m+t()*160,w=s.night?0:60+t()*130;if(!w)continue;let M=new Wt().compose(new I(y+Math.cos(x)*v,-2,p+Math.sin(x)*v),new Ue,new I(70+t()*60,w,70+t()*60));(_%2?d:g).push(M)}if(h(new Re(1,1,6).translate(0,.5,0),c({color:s.mountains[0]}),d,!1),h(new Re(1,1,5).translate(0,.5,0),c({color:s.mountains[1]}),g,!1),s.ground==="snow"||s.ground==="grass"){let _=d.concat(g).map(x=>{let v=new I,w=new Ue,M=new I;return x.decompose(v,w,M),new Wt().compose(new I(v.x,v.y+M.y*.62,v.z),w,new I(M.x*.39,M.y*.39,M.z*.39))});h(new Re(1,1,6).translate(0,.5,0),c({color:16777215}),_,!1)}if(s.night){let _=[];for(let v=0;v<90;v++){let w=t()*Math.PI*2,M=m+40+t()*200,A=40+t()*160,L=20+t()*30;_.push(new Wt().compose(new I(y+Math.cos(w)*M,A/2,p+Math.sin(w)*M),new Ue,new I(L,A,L)))}let x=vh(9).clone();x.needsUpdate=!0,x.repeat.set(3,5),h(new te(1,1,1),new wt({color:987168,emissive:16777215,emissiveMap:x,emissiveIntensity:.8}),_,!1)}if(this._buildExtras(t,e,n,f),gp(this,t,this.quality),s.snowfall&&!e){let _=n?2500:1400,x=new Float32Array(_*3);for(let M=0;M<_;M++)x.set([(t()-.5)*90,t()*40,(t()-.5)*90],M*3);let v=new ie;v.setAttribute("position",new se(x,3));let w=new Yi(v,new Vs({color:16777215,size:.22,transparent:!0,opacity:.9,depthWrite:!1}));w.frustumCulled=!1,this.group.add(w),this.snow=w}}_buildExtras(t,e,n,s){let r=this.theme,o=this.hw,a=this.shoulder,c=y=>new wt({roughness:.85,...y}),l=e?0:n?2600:1400;if(l&&r.ground!=="city"){let y=[],p=0;for(;y.length<l&&p<l*4;){p++;let w=Math.floor(t()*this.N),A=(t()<.5?-1:1)*(o+1.6+t()*(a+14));if(Math.abs(Math.abs(A)-(o+a))<.5)continue;let L=this.px[w]+this.rx[w]*A,b=this.pz[w]+this.rz[w]*A,E=Math.abs(A)<=o+a?this.py[w]:s(L,b),R=.6+t()*.9;y.push(new Wt().compose(new I(L,E,b),new Ue().setFromAxisAngle(new I(0,1,0),t()*6),new I(R,R*(.7+t()*.6),R)))}let m,_;if(r.ground==="grass"){let w=[];for(let M=0;M<5;M++){let A=new Re(.06,.55+M*.05,3);A.rotateZ((M-2)*.25),A.rotateY(M*1.3),A.translate((M-2)*.06,.27,(M*7%5-2)*.05),w.push(A)}m=Ks(w),_=[.27,.5,.3]}else r.ground==="sand"?(m=new Zi(.18,0).scale(1,.6,1),_=[.07,.35,.5]):(m=new Ee(.4,7,5,0,Math.PI*2,0,Math.PI/2).scale(1.4,.5,1),_=[.6,.15,.93]);let x=new Hn(m,c({color:16777215,flatShading:!0}),y.length),v=new pt;y.forEach((w,M)=>{x.setMatrixAt(M,w),x.setColorAt(M,v.setHSL(_[0]+(t()-.5)*.04,_[1],_[2]+(t()-.5)*.08))}),x.receiveShadow=!0,this.group.add(x)}if(!r.night){let y=ip(),p=(this.bounds.minX+this.bounds.maxX)/2,m=(this.bounds.minZ+this.bounds.maxZ)/2;for(let _=0;_<(e?8:22);_++){let x=new Ma(new Dr({map:y,transparent:!0,opacity:.75+t()*.25,fog:!1,depthWrite:!1})),v=t()*Math.PI*2,w=250+t()*550;x.position.set(p+Math.cos(v)*w,140+t()*120,m+Math.sin(v)*w);let M=140+t()*160;x.scale.set(M,M*.45,1),this.group.add(x)}}let h=this.wrap(Math.round(-30/this.spacing)),u=this.curv[0]>0?-1:1;{let y=new de,p=46,m=7,_=this.point(h,u*(o+a+3.5));y.position.copy(_),y.rotation.y=this.yawAt(h)+(u>0?-Math.PI/2:Math.PI/2);let x=c({color:12106948}),v=sp().clone();v.needsUpdate=!0,v.repeat.set(4,1);let w=c({map:v,roughness:1});for(let b=0;b<m;b++){let E=new ht(new te(p,.55*(b+1),1.2),x);E.position.set(0,.275*(b+1),b*1.2+.6),E.castShadow=n,E.receiveShadow=!0,y.add(E);let R=new ht(new xe(p-1,.8),w);R.position.set(0,.55*(b+1)+.4,b*1.2+.85),R.rotation.y=Math.PI,y.add(R)}let M=c({color:new pt(r.barrier[0]),metalness:.3,roughness:.5}),A=new ht(new te(p+2,.3,m*1.2+2.5),M);A.position.set(0,.55*m+3.4,m*.6+.4),A.rotation.x=-.08,A.castShadow=n,y.add(A);for(let b=-2;b<=2;b++){let E=new ht(new Zt(.18,.18,.55*m+3.4,8),c({color:5593699,metalness:.6}));E.position.set(b*p/4.2,(.55*m+3.4)/2,m*1.2+1.2),y.add(E)}let L=new ht(new xe(14,1.8),new ne({map:ns(this.def.name.toUpperCase(),"#14151c","#ffffff"),side:Me}));L.position.set(0,.55*m+4.6,-.6),L.rotation.y=Math.PI,y.add(L),this.group.add(y)}let f=[["TURBO OIL","#d6202a","#ffffff"],["ALPEN KART","#14151c","#ffd23a"],["SCHWYZ","#ffffff","#d6202a"],["GRIP+","#1f4fd6","#ffffff"],["FUNKEN","#ffd23a","#14151c"],["MORSCHACH","#2a8a3a","#ffffff"]],d=0,g=0;for(let y=0;y<this.N;y++){if(y<d||this.curbF[y]>.05)continue;d=y+Math.round(26/this.spacing);let p=g%2?1:-1,m=f[g++%f.length],_=p*(o+a+1.2),x=new ht(new xe(6,1.1),new wt({map:ns(m[0],m[1],m[2]),roughness:.6,side:Me}));if(x.position.set(this.px[y]+this.rx[y]*_,this.py[y]+1.15,this.pz[y]+this.rz[y]*_),x.rotation.y=this.yawAt(y)+Math.PI/2*p,this.group.add(x),g>(r.night?6:14))break}}update(t,e,n){for(let s of this.animated)s(t);if(this.snow&&n){let s=this.snow.geometry.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)-e*4,a=s.getX(r)+Math.sin(t+r)*e*.6;o<0&&(o+=40),s.setXY(r,a,o)}s.needsUpdate=!0,this.snow.position.set(n.x,n.y-8,n.z)}this.sun.castShadow&&n&&(this.sun.position.set(n.x+this.sunDir.x*200,n.y+this.sunDir.y*200,n.z+this.sunDir.z*200),this.sun.target.position.copy(n))}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.emissiveMap&&e.emissiveMap.dispose(),e.dispose()})})}};function Ks(i){let t=0,e=[],n=[],s=[];for(let o of i){let a=(o.index,o),c=a.attributes.position.array,l=a.attributes.normal.array;for(let h=0;h<c.length;h++)e.push(c[h]),n.push(l[h]);if(a.index)for(let h of a.index.array)s.push(h+t);else for(let h=0;h<c.length/3;h++)s.push(h+t);t+=c.length/3}let r=new ie;return r.setAttribute("position",new kt(e,3)),r.setAttribute("normal",new kt(n,3)),r.setIndex(s),r}function xp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ie,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=yp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function yp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<i.length;++l)o.set(i[l].array,a),a+=i[l].array.length;let c=new se(o,e,n);return s!==void 0&&(c.gpuType=s),c}function Va(i){let t=new Map;for(let e of i.children.slice()){if(!e.isMesh||e.userData.keep)continue;e.updateMatrix();let n=(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix);for(let s of Object.keys(n.attributes))["position","normal","uv"].includes(s)||n.deleteAttribute(s);n.attributes.uv||n.setAttribute("uv",new kt(new Float32Array(n.attributes.position.count*2),2)),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e),e.geometry.dispose()}for(let[e,n]of t){let s=xp(n,!1);if(n.forEach(o=>o.dispose()),!s)continue;let r=new ht(s,e);r.castShadow=!0,r.receiveShadow=!0,i.add(r)}}var js=[16773568,3842303,16751130,13655039];var ub={standard:{fr:.33,fw:.32,rr:.4,rw:.44},slicks:{fr:.32,fw:.42,rr:.39,rw:.58},monster:{fr:.52,fw:.48,rr:.58,rw:.56},mini:{fr:.25,fw:.28,rr:.29,rw:.34},retro:{fr:.34,fw:.26,rr:.42,rw:.32},stollen:{fr:.4,fw:.4,rr:.46,rw:.5},neon:{fr:.33,fw:.3,rr:.39,rw:.4}},fb={standard:{zF:.85,zR:-.85,xF:.78,xR:.82,drvZ:-.32,rear:-1},rakete:{zF:1.1,zR:-.95,xF:.74,xR:.84,drvZ:-.28,rear:-1.15},buggy:{zF:.9,zR:-.85,xF:.88,xR:.92,drvZ:-.25,rear:-1},flitzer:{zF:.7,zR:-.68,xF:.7,xR:.74,drvZ:-.2,rear:-.82},panzer:{zF:.95,zR:-.95,xF:.9,xR:.94,drvZ:-.3,rear:-1.12},formel:{zF:1.15,zR:-.9,xF:.85,xR:.88,drvZ:-.15,rear:-1.1},kaefer:{zF:.8,zR:-.8,xF:.84,xR:.88,drvZ:-.28,rear:-1}};function Qs(i,t=1,e){let n=je(e),s=new de,r=new de;s.add(r);let o=ub[n.wheels],a=fb[n.chassis],c=Math.max(0,o.rr-.4)*.9+Math.max(0,o.fr-.33)*.2-(n.wheels==="mini"?.08:0),l=new de;l.position.y=c,r.add(l);let h=n.paint==="auto"?i.color:n.paint,u=new pt(h),f=new pt(n.accent==="auto"?i.accent:n.accent),d=new pt(n.rim==="auto"?n.accent==="auto"?i.accent:n.accent:n.rim),g=is(),y=new Vr({color:u,metalness:.2,roughness:.42,clearcoat:1,clearcoatRoughness:.07,envMap:g,envMapIntensity:.3}),p=new wt({color:f,metalness:.3,roughness:.35,envMap:g,envMapIntensity:.25}),m=new wt({color:new pt(i.color),metalness:.1,roughness:.6}),_=new wt({color:1908517,metalness:.4,roughness:.55}),x=new wt({color:14278116,metalness:1,roughness:.15,envMap:g,envMapIntensity:.6}),v=new wt({color:1579035,roughness:.92}),w=new wt({color:i.skin,roughness:.7}),M=new wt({color:725024,metalness:.9,roughness:.06,envMap:g,envMapIntensity:.6}),A=new ne({color:16774064}),L=(j,T,S=0,G=0,it=0,nt=l)=>{let et=new ht(j,T);return et.position.set(S,G,it),et.castShadow=!0,nt.add(et),et},b=(j,T,S,G,it,nt,et)=>L(new te(j,T,S),G,it,nt,et),E=(j,T,S,G=.36,it=.1)=>{let nt=new ci;nt.moveTo(j[0][0],j[0][1]);for(let gt=1;gt<j.length;gt++){let lt=j[gt];lt.length===4?nt.quadraticCurveTo(lt[0],lt[1],lt[2],lt[3]):nt.lineTo(lt[0],lt[1])}let et=new wi(nt,{depth:T,bevelEnabled:!0,bevelThickness:it,bevelSize:it*.85,bevelSegments:3,curveSegments:8});return et.rotateY(-Math.PI/2),et.translate(T/2,0,0),L(et,S,0,G,0)},R=(j,T,S,G,it,nt,et=.045,gt=_)=>{let lt=new I(j,T,S),yt=new I(G,it,nt),Pt=lt.distanceTo(yt),Bt=L(new Zt(et,et,Pt,8),gt,(j+G)/2,(T+it)/2,(S+nt)/2);return Bt.quaternion.setFromUnitVectors(new I(0,1,0),yt.clone().sub(lt).normalize()),Bt},k=a.drvZ-.26,O=a.rear,C=.62,D=1.18,N=.68;if(b(1.3,.12,a.zF-a.zR+.6,_,0,.3,(a.zF+a.zR)/2),n.chassis==="standard"){E([[-1.05,0],[-1.05,.32],[-.85,.48,-.5,.42],[.15,.32],[.9,.24,1.18,.12],[1.2,0],[-1.05,0]],.9,y),b(1.5,.1,.35,p,0,.32,1.25),b(.08,.22,.4,p,.72,.38,1.22),b(.08,.22,.4,p,-.72,.38,1.22);let j=new ai(.2,.9,4,10).rotateX(Math.PI/2);L(j,p,.68,.45,-.05),L(j,p,-.68,.45,-.05)}else if(n.chassis==="rakete"){E([[-1.15,0],[-1.15,.3],[-.9,.42,-.45,.36],[.2,.24],[1.3,.16,1.62,.05],[1.62,0],[-1.15,0]],.8,y,.34,.09),L(new Re(.2,.55,12).rotateX(Math.PI/2),p,0,.42,1.88),b(1.6,.06,.4,p,0,.3,1.5);let j=new ai(.17,1.25,4,10).rotateX(Math.PI/2);L(j,p,.62,.42,.05),L(j,p,-.62,.42,.05);for(let T of[-1,1])b(.04,.12,.9,x,T*.48,.62,.5);D=1.45,N=.6}else if(n.chassis==="buggy"){E([[-.95,0],[-.95,.42],[-.6,.48],[.3,.36],[.95,.3],[1.05,.05],[-.95,0]],1,y,.3,.07);let j=.75,T=1.75;for(let S of[-.5,.5])R(S,j,-.75,S,T,-.6,.05,_),R(S,j,.3,S*.9,T-.05,-.05,.05,_),R(S,T,-.6,S*.9,T-.05,-.05,.05,_);R(-.5,T,-.6,.5,T,-.6,.05,_),R(-.45,T-.05,-.05,.45,T-.05,-.05,.05,_);for(let S of[-.25,.25]){let G=L(new Zt(.1,.1,.12,12).rotateX(Math.PI/2),A,S,T+.05,-.02);G.castShadow=!1}R(-.75,.42,1.25,.75,.42,1.25,.06,x),R(-.75,.42,1.25,-.6,.38,.95,.05,x),R(.75,.42,1.25,.6,.38,.95,.05,x),b(1,.06,.5,_,0,.22,1.1),D=1.12,N=.62}else if(n.chassis==="flitzer"){L(new Ee(.62,20,14),y,0,.5,.15).scale.set(1.05,.48,1.55),b(1.25,.08,.3,p,0,.3,.98);let T=new ai(.15,.55,4,10).rotateX(Math.PI/2);L(T,p,.58,.4,-.1),L(T,p,-.58,.4,-.1),D=1.02,N=.58}else if(n.chassis==="panzer"){b(1.35,.42,2.1,y,0,.55,0),b(1.15,.22,1.4,y,0,.86,.25);for(let S of[-1,1]){b(.12,.46,1.9,_,S*.74,.52,0);for(let G=0;G<4;G++)L(new Ee(.045,6,4),x,S*.81,.62,-.7+G*.47)}let j=new ci;j.moveTo(0,0),j.lineTo(.55,0),j.lineTo(0,.55),j.lineTo(0,0);let T=new wi(j,{depth:1.6,bevelEnabled:!1});T.rotateY(-Math.PI/2),T.translate(.8,0,0),L(T,p,0,.22,1.05);for(let S of[-.3,.3])L(new Zt(.08,.08,.7,10),x,S,1.1,-.95);C=.75,D=1.07,N=.8}else if(n.chassis==="formel"){L(new ai(.36,1.9,6,16).rotateX(Math.PI/2),y,0,.55,.2).scale.set(1,.85,1),L(new Re(.3,.6,16).rotateX(Math.PI/2),y,0,.5,1.6),b(1.7,.05,.3,p,0,.3,1.55);for(let T of[-1,1])b(.05,.2,.34,p,T*.84,.36,1.55);b(.12,.05,1.6,p,0,.86,.3),D=1.32,N=.72}else if(n.chassis==="kaefer"){L(new Ee(.85,24,14,0,Math.PI*2,0,Math.PI/2),y,0,.32,.05).scale.set(1,.62,1.45),b(1.5,.14,.3,p,0,.32,1.2);for(let T of[-1,1]){let S=L(new Ee(.12,12,8),A,T*.42,.52,1.08);S.castShadow=!1}for(let T of[-1,1])L(new Ee(.42,14,8,0,Math.PI*2,0,Math.PI/2),y,T*.8,.42,a.zF).scale.set(.6,.5,1);D=1.22,N=.62}n.chassis!=="panzer"&&(b(.62,.55,.18,_,0,.82,k).rotation.x=-.25),b(.8,.42,.5,_,0,.66,O),b(.5,.18,.38,x,0,.94,O);let W=new Zt(.075,.09,.55,10).rotateX(Math.PI/2),B=O-.35;L(W,x,.24,C,B),L(W,x,-.24,C,B);let z=L(new an(.17,.035,6,14),_,0,.95,a.drvZ+.47);z.rotation.x=-.9;let $=L(new xe(.42,.42),new ne({map:cp(t,h),transparent:!0}),0,N,D);$.rotation.x=-.5,$.castShadow=!1;let H=O-.2,q=(j,T,S,G)=>b(T,.06,S,G,0,j,H);if(n.wing==="standard")q(1.25,1.5,.42,y),b(.06,.4,.3,p,.72,1.12,H),b(.06,.4,.3,p,-.72,1.12,H),b(.06,.45,.06,_,.3,1,H+.05),b(.06,.45,.06,_,-.3,1,H+.05);else if(n.wing==="doppel"){q(1.15,1.55,.4,y),q(1.45,1.55,.36,p);for(let j of[-1,1])b(.06,.62,.44,p,j*.76,1.22,H);b(.06,.4,.06,_,.3,.95,H+.05),b(.06,.4,.06,_,-.3,.95,H+.05)}else if(n.wing==="flosse"){let j=new ci;j.moveTo(0,0),j.lineTo(.75,0),j.quadraticCurveTo(.25,.2,.05,.75),j.lineTo(0,0);let T=new wi(j,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});T.rotateY(-Math.PI/2),T.translate(.03,0,0),L(T,y,0,.9,H-.25),b(1.1,.05,.25,p,0,.92,H-.1)}else if(n.wing==="gt"){let j=b(1.8,.07,.48,y,0,1.62,H-.05);j.rotation.x=.12;for(let T of[-1,1])b(.05,.5,.56,p,T*.92,1.58,H-.05),b(.07,.85,.08,_,T*.32,1.2,H)}else if(n.wing==="jet")for(let j of[-1,1]){L(new Zt(.2,.24,.9,16).rotateX(Math.PI/2),x,j*.6,.85,H);let T=L(new gn(.17,16),new ne({color:6736127}),j*.6,.85,H-.46);T.rotation.y=Math.PI,T.castShadow=!1,b(.06,.3,.3,_,j*.45,.68,H)}else b(1.2,.12,.12,p,0,.45,H-.05);let V=new de;V.position.set(0,.78,a.drvZ),l.add(V);let J=(j,T,S,G,it)=>L(j,T,S,G,it,V);J(new ai(.26,.28,4,10),m,0,.3,0);let rt=new ai(.08,.42,3,8).rotateX(Math.PI/2-.5);J(rt,m,.25,.38,.22),J(rt,m,-.25,.38,.22),J(new Ee(.09,8,6),w,.18,.26,.45),J(new Ee(.09,8,6),w,-.18,.26,.45);let ft=new de;ft.position.set(0,.78,.02),V.add(ft);let dt=new Vr({color:new pt(i.color),metalness:.1,roughness:.35,clearcoat:1,clearcoatRoughness:.05,envMap:g,envMapIntensity:.3});L(new Ee(.31,18,14),dt,0,0,0,ft),L(new Ee(.315,18,10,Math.PI*.18,Math.PI*.64,Math.PI*.32,Math.PI*.3),M,0,0,0,ft),L(new an(.3,.035,6,20),p,0,-.05,0,ft).rotation.x=Math.PI/2,L(new te(.04,.1,.4),p,0,.3,-.04,ft);let Et=[],vt=n.wheels==="retro"?x:n.wheels==="neon"?new ne({color:d}):new wt({color:d,metalness:.5,roughness:.3,envMap:g,envMapIntensity:.4}),mt=new wt({color:16053492,roughness:.6}),St=(j,T,S,G,it)=>{let nt=new de;nt.position.set(j,S,T),r.add(nt);let et=new de;nt.add(et);let gt=(lt,yt)=>{let Pt=new ht(lt,yt);return Pt.castShadow=!0,et.add(Pt),Pt};if(gt(new Zt(S,S,G,20).rotateZ(Math.PI/2),v),n.wheels==="monster"||n.wheels==="stollen"){let lt=n.wheels==="monster"?14:12;for(let yt=0;yt<lt;yt++){let Pt=yt/lt*Math.PI*2,Bt=gt(new te(G*(yt%2?.7:1.04),.1,.14),v);Bt.position.set(0,Math.cos(Pt)*S,Math.sin(Pt)*S),Bt.rotation.x=-Pt}gt(new Zt(S*.55,S*.55,G+.02,8).rotateZ(Math.PI/2),vt)}else if(n.wheels==="neon"){gt(new an(S*.98,.03,4,18).rotateY(Math.PI/2),v),gt(new Zt(S*.66,S*.66,G+.01,16).rotateZ(Math.PI/2),_);for(let lt of[-1,1]){let yt=gt(new an(S*.6,.035,6,24).rotateY(Math.PI/2),vt);yt.position.x=lt*(G/2+.01),yt.castShadow=!1}}else if(n.wheels==="slicks")gt(new Zt(S*.72,S*.72,G+.02,12).rotateZ(Math.PI/2),x),gt(new Zt(S*.5,S*.5,G+.03,5).rotateZ(Math.PI/2),vt);else if(n.wheels==="retro"){gt(new Zt(S*.82,S*.82,G+.01,20).rotateZ(Math.PI/2),mt),gt(new Zt(S*.6,S*.6,G+.02,20).rotateZ(Math.PI/2),_);for(let lt=0;lt<6;lt++){let yt=gt(new te(G+.03,S*1.15,.035),x);yt.rotation.x=lt/6*Math.PI}}else gt(new an(S*.98,.03,4,18).rotateY(Math.PI/2),v),gt(new Zt(S*.62,S*.62,G+.02,6).rotateZ(Math.PI/2),vt);gt(new Zt(S*.22,S*.22,G+.05,8).rotateZ(Math.PI/2),x),Et.push({pivot:nt,spin:et,r:S,front:it})},U=a.xF+(o.fw-.32)/2,ut=a.xR+(o.rw-.44)/2;if(St(U,a.zF,o.fr,o.fw,!0),St(-U,a.zF,o.fr,o.fw,!0),St(ut,a.zR,o.rr,o.rw,!1),St(-ut,a.zR,o.rr,o.rw,!1),c>.12)for(let[j,T]of[[U,a.zF],[-U,a.zF],[ut,a.zR],[-ut,a.zR]])R(j*.7,.32,T,j*.95,.32-c+(T>0?o.fr:o.rr)*.9-.1,T,.04,x);let Q=[],at=new ne({color:6736127,transparent:!0,opacity:.9,blending:ei,depthWrite:!1});for(let j of[.24,-.24]){let T=new ht(new Re(.13,.8,8).rotateX(-Math.PI/2).translate(0,0,-.4),at);T.position.set(j,C,B-.27),T.visible=!1,l.add(T),Q.push(T)}let tt=new ht(new Ee(1.85,20,14),new ne({color:5627391,transparent:!0,opacity:.25,blending:ei,depthWrite:!1}));tt.position.y=.8+c,tt.visible=!1,r.add(tt);let At=new ht(new xe(2.6,3.4),new ne({map:up(),transparent:!0,depthWrite:!1}));At.rotation.x=-Math.PI/2,At.position.y=.06,At.renderOrder=1,s.add(At),Q.forEach(j=>j.userData.keep=!0),Va(l),Va(V),Va(ft);for(let j of Et)Va(j.spin);return{root:s,tilt:r,wheels:Et,flames:Q,flameMat:at,shield:tt,paint:y,accent:p,driver:V,head:ft}}var db=0,Qr=class{constructor(t,e={}){var s;this.ch=t,this.id=e.id!=null?e.id:"k"+db++,this.name=e.name||t.name,this.isAI=!!e.ai,this.human=!e.ai,this.local=e.local!==!1,this.playerIndex=(s=e.playerIndex)!=null?s:-1,this.cfg=je(e.cfg),this.model=Qs(t,e.number||1,this.cfg),this.obj=this.model.root;let n=Yr(t,this.cfg);this.stats=n,this.weight=.7+n.weight*.15,this.pos=new I,this.yaw=0,this.velYaw=0,this.spd=0,this.driftKick=0,this.driftSteer=0,this.squash=0,this.vy=0,this.air=!1,this.airT=0,this.trick=0,this.trickT=0,this.groundY=0,this.push=new I,this.idx=0,this.lat=0,this.progress=0,this.lastS=0,this.finished=!1,this.finishTime=null,this.lapTimes=[],this.lapStart=0,this.item=null,this.itemCount=0,this.roulette=0,this.rouletteItem=null,this.boostT=0,this.boostPow=1,this.drifting=!1,this.driftDir=0,this.driftCharge=0,this.driftStage=0,this.hopT=0,this.spinT=0,this.spinDur=1,this.shieldT=0,this.starT=0,this.offroad=!1,this.wallCD=0,this.wrongWay=0,this.prevDrift=!1,this.prevItem=!1,this.steerVis=0,this.slipVis=0,this.wheelRot=0,this.rank=1,this.lap=1,this.aiSpeedMul=1,this.netTarget=null}place(t,e){this.pos.copy(e.pos),this.yaw=e.yaw,this.velYaw=e.yaw,this.idx=e.idx,this.progress=-e.back,this.lastS=e.idx*t.spacing,this.groundY=this.pos.y,this.syncObj(t,0)}get driftColor(){return js[this.driftStage]}boost(t,e=1.32){this.boostT=Math.max(this.boostT,t),this.boostPow=Math.max(e,this.boostT>t?this.boostPow:e),this.onBoost&&this.onBoost(this)}hit(t="spin"){return this.starT>0?!1:this.shieldT>0?(this.shieldT=0,this.onShieldBreak&&this.onShieldBreak(this),!1):(this.spinDur=t==="boom"?1.7:1.15,this.spinT=this.spinDur,this.spd*=t==="boom"?.15:.35,this.drifting=!1,this.driftCharge=0,this.driftStage=0,this.boostT=0,this.hitKind=t,this.onHit&&this.onHit(this,t),!0)}update(t,e,n){let s=n.track,r=n.ccSpeed,o=this.stats,a=r*(.93+o.speed*.025)*this.aiSpeedMul,c=11+o.accel*2.6,l=1.75+o.handling*.13,h=Xt(e.steer||0,-1,1),u=e.gas?1:0,f=e.brake?1:0;if(!this.driver){h=Math.sign(h)*Math.pow(Math.abs(h),1.5);let E=this.steerIn||0,k=Math.abs(h)>Math.abs(E)&&Math.sign(h||E)===Math.sign(E||h)?5.5:10;this.steerIn=E+Xt(h-E,-k*t,k*t),h=this.steerIn}let d=!1,g=!!e.drift,y=!!e.item,p=g&&!this.prevDrift,m=y&&!this.prevItem;if(this.prevDrift=g,this.prevItem=y,this.finished&&(!this.isAI||!s.closed)&&(h=n.autopilot(this).steer,u=s.closed?1:0,f=!s.closed&&this.spd>1?1:0,s.closed||(d=!0)),!n.started){u?this.startCharge=(this.startCharge||0)+t:this.startCharge=0,this.spd=0,this.prevGasPre=u,this.syncObj(s,t);return}this.spinT>0&&(this.spinT-=t,h=0,u=0,f=0,this.spd*=Math.pow(.35,t)),this.hopT>0&&(this.hopT-=t),this.shieldT>0&&(this.shieldT-=t),this.starT>0&&(this.starT-=t,a*=1.18),this.wallCD>0&&(this.wallCD-=t),this.roulette>0?(this.roulette-=t,this.roulette<=0&&(this.item=this.rouletteItem,this.itemCount=this.item==="turbo3"?3:1)):m&&this.item&&this.spinT<=0&&n.items.use(this);let _=this.boostT>0;_&&(this.boostT-=t,a*=this.boostPow),this.offroad&&!_&&this.starT<=0&&(a*=.4+o.offroad*.04),this.air&&(u=0,f=0),this.air?this.spd*=Math.pow(.97,t):u&&this.spinT<=0?this.spd<a?this.spd+=c*t*Math.max(.25,1-this.spd/a)*(_?2.5:1):this.spd=Math.max(a,this.spd-(this.spd-a)*2.2*t):f?(this.spd>.5?this.spd-=32*t:this.spd=Math.max(-9,this.spd-12*t),this.drifting&&this.endDrift(!1)):(this.spd*=Math.pow(.55,t),this.spd>a&&(this.spd=Math.max(a,this.spd-(this.spd-a)*2.2*t))),_&&this.spd<a*.9&&(this.spd+=45*t),this.air&&p&&this.airT<.4&&!this.trick&&this.spinT<=0&&this.vy>1&&(this.trick=Math.random()<.5?1:-1,this.trickT=0,this.onTrick&&this.onTrick(this)),!this.air&&p&&this.hopT<=0&&this.spinT<=0&&this.spd>6&&(this.hopT=.3,this.squash=1,Math.abs(h)>.25?this.startDrift(Math.sign(h)):(this.pendingDrift=!0,this.pendingT=.45)),this.pendingDrift&&(this.pendingT-=t,Math.abs(h)>.25&&g?this.startDrift(Math.sign(h)):(this.pendingT<=0||!g)&&(this.pendingDrift=!1)),this.drifting&&(!g||this.spd<6)&&this.endDrift(!g);let x=Xt(Math.abs(this.spd)/9,0,1)*Math.sign(this.spd||1)*(1-Xt((Math.abs(this.spd)-30)/60,0,.25)),v,w;if(this.drifting){this.driftSteer=yn(this.driftSteer,h*this.driftDir,3.2,t);let E=s.wrap(this.idx+Math.round((6+Math.abs(this.spd)*.35)/s.spacing)),R=s.curv[E]*this.driftDir*Math.abs(this.spd)/Math.max(.5,l*Math.abs(x)),k=Xt(R*1.1,.22,1.4),O=Xt(this.lat*this.driftDir*.03,-.2,.3),C=Math.max(.22,.35*.6+.65*k-O+.36*this.driftSteer);v=-this.driftDir*l*C*x,this.driftKick>0&&(v-=this.driftDir*.9*(this.driftKick/.15),this.driftKick-=t),this.driftCharge+=t*(.85+.4*Math.max(0,this.driftSteer));let D=this.driftCharge>3?3:this.driftCharge>1.9?2:this.driftCharge>.9?1:0;D>this.driftStage&&(this.driftStage=D,this.onDriftStage&&this.onDriftStage(this,D)),w=4.2,this.spd-=Math.abs(this.driftSteer)*.6*t}else{let E=1-.28*Xt((Math.abs(this.spd)-12)/24,0,1);v=-h*l*E*x*(this.offroad?.85:1)*(this.air?.45:1),w=this.spinT>0?1.2:this.air?.6:this.offroad?9:15}this.yawVel=yn(this.yawVel||0,v,this.drifting?9:13,t),this.yaw=pe(this.yaw+this.yawVel*t);let M=pe(this.yaw-this.velYaw);this.spd<0&&(M=0,this.velYaw=this.yaw),this.velYaw=pe(this.velYaw+M*Math.min(1,w*t)),M=pe(this.yaw-this.velYaw);let A=this.drifting?.46:.35;Math.abs(M)>A&&(this.velYaw=pe(this.yaw-Math.sign(M)*A)),this.slip=pe(this.yaw-this.velYaw),!this.drifting&&Math.abs(this.slip)>.15&&(this.spd-=Math.abs(Math.sin(this.slip))*8*t);let L=Math.sin(this.velYaw),b=Math.cos(this.velYaw);this.pos.x+=(L*this.spd+this.push.x)*t,this.pos.z+=(b*this.spd+this.push.z)*t,this.push.multiplyScalar(Math.pow(.02,t)),this.constrain(s,t,n),this.updateProgress(s,n);for(let E of s.pads)Math.abs((this.idx-E.idx+s.N+s.N/2)%s.N-s.N/2)*s.spacing<3.6&&Math.abs(this.lat-E.lat)<2.3&&this.boost(1,1.38);this.steerVis=yn(this.steerVis,this.drifting?-this.driftDir*.35+h*.35:h,12,t),this.slipVis=yn(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.squash>0&&(this.squash=Math.max(0,this.squash-t*3)),this.syncObj(s,t)}startDrift(t){this.drifting=!0,this.driftDir=t,this.driftCharge=0,this.driftStage=0,this.pendingDrift=!1,this.driftKick=.15,this.driftSteer=0}endDrift(t){if(t&&this.driftStage>0){let e=[0,.6,1.1,1.7][this.driftStage];this.boost(e,[0,1.32,1.37,1.43][this.driftStage]),this.spd+=2+this.driftStage*1.5,this.miniTurbo=this.driftStage}this.drifting=!1,this.driftCharge=0,this.driftStage=0}constrain(t,e,n){this.idx=t.nearest(this.pos.x,this.pos.z,this.idx);let s=t.local(this.idx,this.pos.x,this.pos.z),r=s.lat,o=t.limit;if(Math.abs(r)>o){let l=Math.sign(r),h=r-l*o,u=t.rx[this.idx],f=t.rz[this.idx];this.pos.x-=u*h,this.pos.z-=f*h,r=l*o;let d=Math.sin(this.velYaw),g=Math.cos(this.velYaw),y=(d*u+g*f)*l*Math.sign(this.spd||1);if(y>.05){this.wallCD<=0&&(this.spd*=Xt(1-y*.7,.35,.95),this.wallCD=.25,this.onWall&&this.onWall(this,y),this.drifting&&y>.5&&this.endDrift(!1));let p=t.yawAt(this.idx),m=Math.cos(pe(this.yaw-p))>=0?p:pe(p+Math.PI);this.yaw=pe(this.yaw+pe(m-this.yaw)*Math.min(1,y*6*e+.08)),this.velYaw=pe(this.velYaw+pe(m-this.velYaw)*Math.min(1,y*8*e+.12)),this.push.x-=u*l*3,this.push.z-=f*l*3}}if(!t.closed){let l=t.tx[this.idx],h=t.tz[this.idx],u=Math.hypot(l,h)||1;(this.idx===0&&s.along<0||this.idx===t.N-1&&s.along>0)&&(this.pos.x-=l/u*s.along,this.pos.z-=h/u*s.along,s.along=0,this.spd>0&&this.idx>0&&(this.spd=Math.min(this.spd,2)),this.spd<0&&this.idx===0&&(this.spd=0))}this.lat=r,this.offroad=Math.abs(r)>t.hw+t.curbW*Math.max(.15,t.curbF[this.idx])*.9+.3,this.along=s.along;let a=t.groundAt(this.idx,s.along,r);this.groundY=a;let c=26;if(this.air){if(this.airT+=e,this.vy-=c*e,this.pos.y+=this.vy*e,this.trick&&(this.trickT+=e),this.pos.y<=a){let l=-this.vy;this.pos.y=a,this.air=!1,this.vy=0,this.squash=Xt(l/14,.2,1),this.trick&&(this.boost(.75,1.36),this.miniTurbo=2),this.trick=0,this.onLand&&this.onLand(this,l)}}else{let l=this.pos.y,h=l+this.vy*e-.5*c*e*e;a<h-.06&&this.vy>1.5&&Math.abs(this.spd)>8?(this.air=!0,this.airT=0,this.pos.y=h,this.vy-=c*e,this.endDrift(!0)):(this.vy=Xt((a-l)/Math.max(e,.001),-25,25),this.pos.y=a)}}updateProgress(t,e){if(!t.closed){this.progress=this.idx*t.spacing+Xt(this.along,-t.spacing,t.spacing)-t.startS;let c=t.yawAt(this.idx);Math.cos(pe(this.yaw-c))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60),this.lap=1,!this.finished&&this.progress>=t.raceLen&&(this.finished=!0,this.finishTime=e.time,this.lapTimes=[e.time],e.onFinish(this));return}let n=this.idx*t.spacing+Xt(this.along,-t.spacing,t.spacing),s=n-this.lastS;s<-t.L/2&&(s+=t.L),s>t.L/2&&(s-=t.L),this.lastS=n,this.progress+=s;let r=t.yawAt(this.idx);Math.cos(pe(this.yaw-r))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60);let o=Math.floor(this.progress/t.L)+1,a=e.laps;if(!this.finished){if(o>this.lap&&o>(this.maxLap||1)){let c=e.time;this.lapTimes.push(c-this.lapStart),this.lapStart=c,this.maxLap=o,o>a?(this.finished=!0,this.finishTime=c,this.lap=a,e.onFinish(this)):e.onLap(this,o)}this.finished||(this.lap=Xt(Math.max(o,1),1,a))}}syncObj(t,e){let n=this.obj;n.position.copy(this.pos),n.rotation.y=this.yaw;let s=this.model,r=t.ty[this.idx],o=Math.cos(pe(this.yaw-t.yawAt(this.idx))),a=-Math.asin(Xt(r,-.5,.5))*o;this.air&&(a=Xt(-this.vy*.025,-.35,.35)),s.tilt.rotation.x=yn(s.tilt.rotation.x,a,this.air?4:10,e||1);let c=this.hopT>0?Math.sin(Math.PI*(1-this.hopT/.3))*.5:0;s.tilt.position.y=c;let l=this.hopT>0?1+Math.sin(Math.PI*(1-this.hopT/.3))*.08:1-Math.sin((this.squash||0)*Math.PI)*0;s.tilt.scale.set(1/Math.sqrt(l),l,1/Math.sqrt(l));let h=0;if(this.spinT>0){let d=1-this.spinT/this.spinDur;h=d*Math.PI*(this.hitKind==="boom",4),this.hitKind==="boom"&&(s.tilt.position.y+=Math.sin(d*Math.PI)*2.2)}s.tilt.rotation.y=this.slipVis+h,s.root.children[1]&&(s.root.children[1].position.y=this.groundY-this.pos.y+.06);let u=this.drifting?this.driftDir*.07:-this.steerVis*.06;s.tilt.rotation.z=yn(s.tilt.rotation.z,u*Math.min(1,Math.abs(this.spd)/25),8,e||1),this.trick&&(s.tilt.rotation.z=this.trick*Math.min(1,this.trickT/.45)*Math.PI*2),this.wheelRot+=this.spd*(e||0)/.38;for(let d of s.wheels)d.spin.rotation.x=this.wheelRot,d.front&&(d.pivot.rotation.y=-this.steerVis*.45);s.head.rotation.y=-this.steerVis*.3,s.driver.rotation.z=-this.steerVis*.08;let f=this.boostT>0||this.starT>0;for(let d of s.flames){d.visible=f||this.driftStage>0;let g=f?1+Math.random()*.6:.45+Math.random()*.2;d.scale.set(1,1,g)}if(s.flameMat.color.set(f?this.starT>0?16769354:16747050:js[this.driftStage]),s.shield.visible=this.shieldT>0,this.shieldT>0&&s.shield.scale.setScalar(1+Math.sin(performance.now()*.01)*.03),this.starT>0){let d=performance.now()*.002%1;s.paint.emissive.setHSL(d,1,.35)}else s.paint.emissive.setRGB(0,0,0)}getState(){return[+this.pos.x.toFixed(2),+this.pos.y.toFixed(2),+this.pos.z.toFixed(2),+this.yaw.toFixed(3),+this.spd.toFixed(2),+this.progress.toFixed(1),this.idx,this.drifting?this.driftDir:0,this.driftStage,+this.boostT.toFixed(2),+this.spinT.toFixed(2),+this.shieldT.toFixed(1),+this.starT.toFixed(1),this.hopT>0?1:0,this.hitKind==="boom"?1:0,+this.steerVis.toFixed(2),this.finished?1:0,this.trick,+this.vy.toFixed(1)]}setState(t){this.netTarget=t}netUpdate(t,e){let n=this.netTarget;if(!n)return;let s=n[0]+Math.sin(n[3])*n[4]*.05,r=n[2]+Math.cos(n[3])*n[4]*.05,o=s-this.pos.x,a=r-this.pos.z;o*o+a*a>400?this.pos.set(s,n[1],r):(this.pos.x+=o*Math.min(1,t*12),this.pos.z+=a*Math.min(1,t*12),this.pos.y=n[1]),this.yaw=pe(this.yaw+pe(n[3]-this.yaw)*Math.min(1,t*14)),this.spd=n[4],this.progress=n[5],this.idx=e.nearest(this.pos.x,this.pos.z,this.idx),this.drifting=n[7]!==0,this.driftDir=n[7],this.driftStage=n[8],this.boostT=n[9],n[10]>0&&this.spinT<=0&&(this.spinDur=n[14]?1.7:1.15,this.hitKind=n[14]?"boom":"spin"),this.spinT=n[10],this.shieldT=n[11],this.starT=n[12],n[13]&&this.hopT<=0&&(this.hopT=.3),this.hopT>0&&(this.hopT-=t),this.steerVis=n[15],n[17]&&!this.trick&&(this.trickT=0),this.trick=n[17]||0,this.trick&&(this.trickT+=t),this.vy=n[18]||0,this.air=this.trick!==0||Math.abs(this.vy)>2,this.groundY=e.groundAt(this.idx,0,0),this.slipVis=yn(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.lap=Xt(Math.floor(this.progress/e.L)+1,1,99),this.syncObj(e,t)}};var Mh=[{oil:40,shield:22,bomb:16,turbo:22},{turbo:24,rocket:24,oil:14,bomb:22,shield:10,turbo3:6},{turbo3:30,rocket:26,star:20,turbo:14,bomb:10}];function pb(i,t){let e=t<=1?.5:(i-1)/(t-1),n=e<.25?Mh[0]:e<.7?Mh[1]:Mh[2],s=0;for(let o in n)s+=n[o];let r=Math.random()*s;for(let o in n)if(r-=n[o],r<=0)return o;return"turbo"}var Sh=0,Wa=class{constructor(t){this.race=t,this.scene=t.scene,this.track=t.track,this.boxes=[],this.oils=[],this.rockets=[],this.bombs=[],this.enabled=t.mode!=="tt",this.enabled&&this._makeBoxes(),this._geo()}_geo(){this.oilGeo=new gn(1.7,20).rotateX(-Math.PI/2),this.oilMat=new wt({color:789012,roughness:.05,metalness:.6,transparent:!0,opacity:.92});let t=new de,e=new ht(new Zt(.22,.22,1.3,10).rotateX(Math.PI/2),new wt({color:15658734,metalness:.5,roughness:.3})),n=new ht(new Re(.22,.5,10).rotateX(Math.PI/2).translate(0,0,.9),new wt({color:14689835})),s=new ht(new te(.8,.05,.3).translate(0,0,-.5),new wt({color:14689835})),r=s.clone();r.rotation.z=Math.PI/2,t.add(e,n,s,r),this.rocketProto=t;let o=new de;o.add(new ht(new Ee(.6,16,12),new wt({color:1381660,metalness:.5,roughness:.35})));let a=new ht(new Zt(.08,.08,.35),new wt({color:13148256}));a.position.y=.7,o.add(a),this.bombProto=o}_makeBoxes(){let t=new te(1.4,1.4,1.4),e=new wt({map:op(),transparent:!0,opacity:.92,emissive:3351125,roughness:.2,metalness:.1}),n=new ne({color:16777215,transparent:!0,opacity:.5});this.track.itemSlots.forEach((s,r)=>{let o=new de,a=new ht(t,e);a.castShadow=!0,o.add(a),o.add(new ht(new Ra(.35),n)),o.position.set(s.x,s.y+1.3,s.z),o.rotation.y=r,this.scene.add(o),this.boxes.push({g:o,x:s.x,y:s.y,z:s.z,t:0,k:r})})}takeBox(t){let e=this.boxes[t];e&&(e.t=2.6,e.g.visible=!1)}use(t){let e=t.item;if(!e)return;t.itemCount--,t.itemCount<=0&&(t.item=null,t.itemCount=0);let n=this.race,s=Math.sin(t.yaw),r=Math.cos(t.yaw),o={kind:e,kid:t.id};switch(e){case"turbo":case"turbo3":t.boost(1.25,1.42),n.sfx("boost",t);break;case"shield":t.shieldT=10,n.sfx("shield",t);break;case"star":t.starT=6.5,n.sfx("star",t);break;case"oil":o.pid=t.id+"_"+Sh++,o.p=[t.pos.x-s*3.2,t.pos.y,t.pos.z-r*3.2],this.spawn(o);break;case"rocket":{o.pid=t.id+"_"+Sh++;let a=n.kartAhead(t);o.target=a?a.id:null,o.p=[t.pos.x+s*2.2,t.pos.y+.7,t.pos.z+r*2.2],o.yaw=t.yaw,o.idx=t.idx,this.spawn(o);break}case"bomb":o.pid=t.id+"_"+Sh++,o.p=[t.pos.x+s*1.5,t.pos.y+1.4,t.pos.z+r*1.5],o.v=[s*(Math.max(t.spd,0)+16),7.5,r*(Math.max(t.spd,0)+16)],this.spawn(o);break}n.netEvent({e:"use",...o})}spawn(t){let e=this.race;if(t.kind==="oil"){let n=new ht(this.oilGeo,this.oilMat),s=this.track.nearest(t.p[0],t.p[2],-1);n.position.set(t.p[0],this.track.py[s]+.08,t.p[2]),n.scale.setScalar(.2),this.scene.add(n),this.oils.push({id:t.pid,m:n,x:t.p[0],z:t.p[2],life:45,owner:t.kid,age:0}),e.sfx("drop",null,n.position)}else if(t.kind==="rocket"){let n=this.rocketProto.clone();n.position.set(...t.p),this.scene.add(n),this.rockets.push({id:t.pid,m:n,pos:n.position,yaw:t.yaw,idx:t.idx,target:t.target,owner:t.kid,life:7,age:0}),e.sfx("rocket",null,n.position)}else if(t.kind==="bomb"){let n=this.bombProto.clone();n.position.set(...t.p),this.scene.add(n),this.bombs.push({id:t.pid,m:n,pos:n.position,vel:new I(...t.v),landed:!1,fuse:1.6,owner:t.kid,age:0}),e.sfx("throw",null,n.position)}}remove(t,e=!0){for(let n of[this.oils,this.rockets,this.bombs]){let s=n.findIndex(r=>r.id===t);if(s>=0){let r=n[s];this.scene.remove(r.m),e&&n!==this.oils&&this.race.explosion(r.m.position,n===this.bombs?"bombe":"boom"),n.splice(s,1);return}}}update(t,e){let n=this.race,s=this.track,r=n.karts;for(let a of this.boxes){if(a.t>0){a.t-=t,a.t<=0&&(a.g.visible=!0,a.g.scale.setScalar(.1));continue}a.g.rotation.y+=t*1.4,a.g.rotation.x=Math.sin(e*1.3+a.k)*.3,a.g.position.y=a.y+1.3+Math.sin(e*2+a.k)*.15,a.g.scale.x<1&&a.g.scale.setScalar(Math.min(1,a.g.scale.x+t*3));for(let c of r){if(!c.local||c.finished)continue;let l=c.pos.x-a.x,h=c.pos.z-a.z;if(l*l+h*h<2.4*2.4){this.takeBox(a.k),n.netEvent({e:"box",k:a.k}),n.particles.burst(a.x,a.y+1.3,a.z,11827967),!c.item&&c.roulette<=0&&(c.roulette=c.isAI?.5:1.1,c.rouletteItem=pb(c.rank,r.length),n.sfx("box",c));break}}}for(let a=this.oils.length-1;a>=0;a--){let c=this.oils[a];if(c.age+=t,c.life-=t,c.m.scale.x<1&&c.m.scale.setScalar(Math.min(1,c.m.scale.x+t*4)),c.life<=0){this.remove(c.id,!1);continue}for(let l of r){if(!l.local||c.owner===l.id&&c.age<.6)continue;let h=l.pos.x-c.x,u=l.pos.z-c.z;if(h*h+u*u<4){l.hit("spin"),this.remove(c.id,!1),n.netEvent({e:"rm",pid:c.id,x:0});break}}}let o=new I;for(let a=this.rockets.length-1;a>=0;a--){let c=this.rockets[a];if(c.age+=t,c.life-=t,c.life<=0){this.remove(c.id,!0);continue}c.idx=s.nearest(c.pos.x,c.pos.z,c.idx);let l=c.target?r.find(y=>y.id===c.target):null,h;if(l&&l.pos.distanceTo(c.pos)<26)h=o.copy(l.pos).setY(l.pos.y+.6);else{let y=l?Xt(l.lat,-s.hw*.7,s.hw*.7):0;h=s.point(c.idx+7,y,o),h.y+=.8}let f=Math.atan2(h.x-c.pos.x,h.z-c.pos.z);c.yaw=pe(c.yaw+Xt(pe(f-c.yaw),-6*t,6*t));let d=54;c.pos.x+=Math.sin(c.yaw)*d*t,c.pos.z+=Math.cos(c.yaw)*d*t,c.pos.y+=(s.py[c.idx]+.9-c.pos.y)*Math.min(1,t*5);let g=s.local(c.idx,c.pos.x,c.pos.z);Math.abs(g.lat)>s.limit&&(c.pos.x-=s.rx[c.idx]*(g.lat-Math.sign(g.lat)*s.limit),c.pos.z-=s.rz[c.idx]*(g.lat-Math.sign(g.lat)*s.limit)),c.m.rotation.y=c.yaw,n.particles.fire(c.pos.x-Math.sin(c.yaw),c.pos.y,c.pos.z-Math.cos(c.yaw),0,.5,0,16747050,.8,.3),n.particles.dust(c.pos.x-Math.sin(c.yaw)*1.2,c.pos.y,c.pos.z-Math.cos(c.yaw)*1.2,0,.3,0,13421772,.7,.6);for(let y of r)if(y.local&&!(y.id===c.owner&&c.age<.8)&&y.pos.distanceTo(c.pos)<2){y.hit("boom"),this.remove(c.id,!0),n.netEvent({e:"rm",pid:c.id,x:1});break}}for(let a=this.bombs.length-1;a>=0;a--){let c=this.bombs[a];if(c.age+=t,c.landed){c.fuse-=t;let h=1+(c.fuse<.6?Math.sin(c.age*40)*.15:0);c.m.scale.setScalar(h)}else{c.vel.y-=22*t,c.pos.addScaledVector(c.vel,t);let h=s.nearest(c.pos.x,c.pos.z,-1),u=s.local(h,c.pos.x,c.pos.z);Math.abs(u.lat)>s.limit&&(c.pos.x-=s.rx[h]*(u.lat-Math.sign(u.lat)*s.limit),c.pos.z-=s.rz[h]*(u.lat-Math.sign(u.lat)*s.limit));let f=s.py[h]+.6;c.pos.y<f&&(c.pos.y=f,c.landed=!0,n.sfx("land",null,c.pos))}let l=c.landed&&c.fuse<=0;if(!l&&c.age>.5){for(let h of r)if(h.pos.distanceTo(c.pos)<2.4){l=!0;break}}if(l){let h=c.pos.clone();this.remove(c.id,!0);for(let u of r)u.local&&u.pos.distanceTo(h)<7.5&&u.hit("boom")}}}clear(){for(let t of[this.oils,this.rockets,this.bombs])for(let e of t)this.scene.remove(e.m);this.oils=[],this.rockets=[],this.bombs=[]}};var ss=class{constructor(t,e=1){this.kart=t,this.skill=e,this.lane=(Math.random()-.5)*.8,this.laneT=0,this.itemHold=0,this.driftTarget=1+Math.floor(Math.random()*2+e),this.out={steer:0,gas:!0,brake:!1,drift:!1,item:!1}}think(t,e){let n=this.kart,s=e.track,r=this.out;this.laneT-=t,this.laneT<=0&&(this.laneT=2+Math.random()*3,this.lane=Xt(this.lane+(Math.random()-.5)*.7,-.6,.6));let o=this.lane*s.hw;for(let m of e.items.oils){let _=m.x-n.pos.x,x=m.z-n.pos.z;if(_*_+x*x<900){let w=s.local(n.idx,m.x,m.z);_*Math.sin(n.yaw)+x*Math.cos(n.yaw)>0&&Math.abs(w.lat-o)<3&&(o=w.lat+(w.lat>0?-4.5:4.5))}}let a=Math.round((9+Math.abs(n.spd)*.5)/s.spacing),c=s.wrap(n.idx+a),l=s.curv[s.wrap(n.idx+Math.round(a*1.4))];o=Xt(o+Xt(l*160,-1,1)*s.hw*.35*this.skill,-s.hw*.8,s.hw*.8);let h=s.px[c]+s.rx[c]*o,u=s.pz[c]+s.rz[c]*o,f=Math.atan2(h-n.pos.x,u-n.pos.z),d=pe(f-n.yaw),g=Xt(-d*2.6,-1,1);r.gas=!0,r.brake=!1,Math.abs(d)>1.4&&n.spd>8&&(r.gas=!1),Math.abs(d)>2.2&&(r.brake=!0,g=-g);let y=s.curv[s.wrap(n.idx+Math.round(6/s.spacing))],p=Math.abs(y)>.012;if(n.drifting?(r.drift=!0,g=Xt(-d*3,-1,1),n.driftDir!==Math.sign(-d||n.driftDir)&&Math.abs(d)>.35&&(r.drift=!1),(n.driftStage>=this.driftTarget||!p&&n.driftStage>=1||Math.abs(y)<.004)&&(r.drift=!1,this.driftTarget=1+Math.floor(Math.random()*(1+this.skill*2)))):(r.drift=!1,p&&n.spd>16&&Math.random()<.08*this.skill&&Math.abs(d)<.8&&(r.drift=!0,this.dDir=Math.sign(y))),r.drift&&!n.drifting&&(g=this.dDir||Math.sign(-d)),r.steer=g,r.item=!1,n.item&&n.roulette<=0){this.itemHold+=t;let m=n.item;if(this.itemHold>.6){if(m==="turbo"||m==="turbo3")(Math.abs(l)<.01&&!n.offroad||n.offroad)&&(r.item=!0);else if(m==="shield"||m==="star")r.item=!0;else if(m==="oil"){let _=e.kartBehind(n);(_&&n.progress-_.progress<25||this.itemHold>6)&&(r.item=!0)}else if(m==="rocket")(e.kartAhead(n)||this.itemHold>4)&&(r.item=!0);else if(m==="bomb"){let _=e.kartAhead(n);(_&&_.progress-n.progress<40||this.itemHold>6)&&(r.item=!0)}}r.item&&(this.itemHold=0),r.item&&n.prevItem&&(r.item=!1)}else this.itemHold=0;return r}};function _p(i,t){let e=Math.round((10+Math.abs(i.spd)*.5)/t.spacing),n=t.wrap(i.idx+e),s=Math.atan2(t.px[n]-i.pos.x,t.pz[n]-i.pos.z);return{steer:Xt(-pe(s-i.yaw)*2.4,-1,1)}}var mb=`
attribute float size;
attribute vec4 col;
varying vec4 vCol;
uniform float scale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(size * scale / max(0.5, -mv.z), scale * 0.22);
  gl_Position = projectionMatrix * mv;
}`,gb=`
uniform sampler2D map;
varying vec4 vCol;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  gl_FragColor = vec4(vCol.rgb, vCol.a * t.a);
}`,Xa=class{constructor(t,e){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.life=new Float32Array(t),this.ml=new Float32Array(t),this.sz=new Float32Array(t),this.grow=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let n=new ie;this.aPos=new se(new Float32Array(t*3),3).setUsage(ts),this.aSize=new se(new Float32Array(t),1).setUsage(ts),this.aCol=new se(new Float32Array(t*4),4).setUsage(ts),n.setAttribute("position",this.aPos),n.setAttribute("size",this.aSize),n.setAttribute("col",this.aCol),this.mat=new Ae({uniforms:{map:{value:hp()},scale:{value:400}},vertexShader:mb,fragmentShader:gb,transparent:!0,depthWrite:!1,blending:e?ei:bi}),this.points=new Yi(n,this.mat),this.points.frustumCulled=!1,this.additive=e}emit(t,e,n,s,r,o,a,c,l,h={}){if(this.n>=this.max)return;let u=this.n++;this.p.set([t,e,n],u*3),this.v.set([s,r,o],u*3);let f=typeof a=="number"?new pt(a):a;this.c.set([f.r,f.g,f.b],u*3),this.life[u]=l,this.ml[u]=l,this.sz[u]=c,this.grow[u]=h.grow||0,this.grav[u]=h.grav||0,this.drag[u]=h.drag||0}update(t){let e=0;for(let o=0;o<this.n;o++){let a=this.life[o]-t;if(a<=0)continue;let c=o*3,l=e*3,h=Math.max(0,1-this.drag[o]*t);this.v[c]*=h,this.v[c+1]=this.v[c+1]*h-this.grav[o]*t,this.v[c+2]*=h,this.p[l]=this.p[c]+this.v[c]*t,this.p[l+1]=this.p[c+1]+this.v[c+1]*t,this.p[l+2]=this.p[c+2]+this.v[c+2]*t,this.v[l]=this.v[c],this.v[l+1]=this.v[c+1],this.v[l+2]=this.v[c+2],this.c[l]=this.c[c],this.c[l+1]=this.c[c+1],this.c[l+2]=this.c[c+2],this.life[e]=a,this.ml[e]=this.ml[o],this.sz[e]=this.sz[o]+this.grow[o]*t,this.grow[e]=this.grow[o],this.grav[e]=this.grav[o],this.drag[e]=this.drag[o],e++}this.n=e;let n=this.aPos.array,s=this.aSize.array,r=this.aCol.array;for(let o=0;o<e;o++){n[o*3]=this.p[o*3],n[o*3+1]=this.p[o*3+1],n[o*3+2]=this.p[o*3+2],s[o]=this.sz[o];let a=this.life[o]/this.ml[o];r[o*4]=this.c[o*3],r[o*4+1]=this.c[o*3+1],r[o*4+2]=this.c[o*3+2],r[o*4+3]=this.additive?a:a*.42}this.points.geometry.setDrawRange(0,e),this.aPos.needsUpdate=this.aSize.needsUpdate=this.aCol.needsUpdate=!0}},$a=class{constructor(t,e){let n=e==="niedrig"?.4:1;this.glow=new Xa(Math.round(2500*n),!0),this.smoke=new Xa(Math.round(1500*n),!1),this.rate=n,t.add(this.glow.points),t.add(this.smoke.points)}setScale(t){this.glow.mat.uniforms.scale.value=t*.9,this.smoke.mat.uniforms.scale.value=t*.9}spark(t,e,n,s,r,o,a,c=.35,l=.35){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,o,a,c,l,{grav:9,drag:2})}fire(t,e,n,s,r,o,a,c=.6,l=.25){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,o,a,c,l,{grow:-1.5,drag:3})}dust(t,e,n,s,r,o,a,c=1,l=.8){Math.random()<this.rate&&this.smoke.emit(t,e,n,s,r,o,a,c,l,{grow:1.4,drag:2.5,grav:-.5})}explode(t,e,n,s=16752688){for(let r=0;r<50;r++){let o=Math.random()*Math.PI*2,a=Math.random()*Math.PI/2,c=6+Math.random()*14;this.glow.emit(t,e+.5,n,Math.cos(o)*Math.cos(a)*c,Math.sin(a)*c,Math.sin(o)*Math.cos(a)*c,r%3?s:16777130,.7+Math.random()*.6,.5+Math.random()*.3,{grav:6,drag:2.5,grow:-1})}for(let r=0;r<30;r++){let o=Math.random()*Math.PI*2,a=2+Math.random()*5;this.smoke.emit(t,e+.5,n,Math.cos(o)*a,2+Math.random()*3,Math.sin(o)*a,11579568,1.2,.9,{grow:1.8,drag:1.5,grav:-1})}}burst(t,e,n,s){for(let r=0;r<26;r++){let o=Math.random()*Math.PI*2,a=Math.random()*1.2,c=4+Math.random()*6;this.glow.emit(t,e,n,Math.cos(o)*Math.cos(a)*c,Math.sin(a)*c,Math.sin(o)*Math.cos(a)*c,r%2?s:16777215,.6+Math.random()*.4,.45,{drag:3,grow:-.8})}}update(t){this.glow.update(t),this.smoke.update(t)}};var qa=class{constructor(t,e=1600){this.max=e,this.next=0;let n=new ie;this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let s=new Uint32Array(e*6);for(let r=0;r<e;r++){let o=r*4;s.set([o,o+1,o+2,o+1,o+3,o+2],r*6)}n.setAttribute("position",new se(this.pos,3).setUsage(ts)),n.setAttribute("color",new se(this.col,4).setUsage(ts)),n.setIndex(new se(s,1)),this.mesh=new ht(n,new ne({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last=new Map,this.dirty=!1}add(t,e,n,s,r,o=1118481,a=.32){let c=this.last.get(t);if(!c){this.last.set(t,{x:e,y:n,z:s});return}let l=e-c.x,h=s-c.z,u=Math.hypot(l,h);if(u<.45)return;if(u>4){this.last.set(t,{x:e,y:n,z:s});return}let f=-h/u*a/2,d=l/u*a/2,g=this.next;this.next=(this.next+1)%this.max;let y=g*12,p=(c.y+n)/2+.035;this.pos.set([c.x-f,p,c.z-d,c.x+f,p,c.z+d,e-f,p,s-d,e+f,p,s+d],y);let m=new pt(o);for(let _=0;_<4;_++)this.col.set([m.r,m.g,m.b,r],g*16+_*4);this.last.set(t,{x:e,y:n,z:s}),this.dirty=!0}cut(t){this.last.delete(t)}update(){if(!this.dirty)return;let t=this.mesh.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,this.dirty=!1}};var Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yb=new Hs(-1,1,1,-1,0,1),Eh=class extends ie{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},xb=new Eh,Ci=class{constructor(t){this._mesh=new ht(xb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var tr=class extends _n{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ci(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var to=class extends _n{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Za=class extends _n{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var eo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tr(Ya),this.copyPass.material.blending=Bn,this.clock=new Da}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(o instanceof to?n=!0:o instanceof Za&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var no=class extends _n{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var vp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var er=class i extends _n{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new $e(r,o,{type:un});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new $e(r,o,{type:un});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=vp;this.highPassUniforms=Gn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ya;this.copyUniforms=Gn.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new ne,this.fsQuad=new Ci(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};er.BlurDirectionX=new st(1,0);er.BlurDirectionY=new st(0,1);var bp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var io=class extends _n{constructor(){super();let t=bp;this.uniforms=Gn.clone(t.uniforms),this.material=new Ca({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ci(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$r?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ja=new Map;function Mp(i){if(!i||!(i.isMeshStandardMaterial||i.isMeshPhysicalMaterial))return i;if(Ja.has(i.uuid))return Ja.get(i.uuid);let t=new Pa({color:i.color.clone().multiplyScalar(i.metalness>.6?.8:1),map:i.map,emissive:i.emissive,emissiveMap:i.emissiveMap,emissiveIntensity:i.emissiveIntensity,vertexColors:i.vertexColors,transparent:i.transparent,opacity:i.opacity,alphaTest:i.alphaTest,side:i.side,flatShading:i.flatShading,depthWrite:i.depthWrite,polygonOffset:i.polygonOffset,polygonOffsetFactor:i.polygonOffsetFactor,polygonOffsetUnits:i.polygonOffsetUnits}),e={};return t.color.getHSL(e),t.color.setHSL(e.h,Math.min(1,e.s*1.18),e.l),Ja.set(i.uuid,t),t}function rs(i){i.traverse(t=>{!t.isMesh&&!t.isInstancedMesh||(Array.isArray(t.material)?t.material=t.material.map(Mp):t.material=Mp(t.material),t.castShadow=!1)})}function Sp(){Ja.clear()}function Ep(){return new tr({uniforms:{tDiffuse:{value:null},res:{value:new st(320,240)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`})}var di=new Set,fi=new Set,kn=null,ir=null,Tp=null,Th=0;function _b(i){return i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")}window.addEventListener("keydown",i=>{if(kn){i.preventDefault(),i.stopPropagation(),i.code==="Escape"?Pi(null):i.code==="Delete"?Pi(""):ir!=="pad"&&Pi(i.code);return}_b(i)||(di.has(i.code)||fi.add(i.code),di.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&document.body.classList.contains("racing")&&i.preventDefault())},!0);window.addEventListener("keyup",i=>di.delete(i.code));window.addEventListener("blur",()=>di.clear());window.addEventListener("mousedown",i=>{let t="Mouse"+i.button;if(kn&&ir!=="pad"&&performance.now()-Th>250){i.preventDefault(),i.stopPropagation(),sr=!0,setTimeout(()=>sr=!1,350),Pi(t);return}di.has(t)||fi.add(t),di.add(t)},!0);window.addEventListener("mouseup",i=>di.delete("Mouse"+i.button));var sr=!1;window.addEventListener("click",i=>{sr&&(sr=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("auxclick",i=>{sr&&(sr=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("wheel",i=>{let t=i.deltaY<0?"WheelUp":"WheelDown";if(kn&&ir!=="pad"){Pi(t);return}fi.add(t)},{passive:!0});window.addEventListener("contextmenu",i=>{(document.body.classList.contains("racing")||kn)&&i.preventDefault()});function Pi(i){let t=kn;kn=null,ir=null,di.clear(),fi.clear(),t&&t(i)}var cn={left:!1,right:!1,drift:!1,item:!1,brake:!1,gas:!1,steer:0},wh=[["gas","Gas"],["brake","Bremse / R\xFCckw\xE4rts"],["left","Links lenken"],["right","Rechts lenken"],["drift","Drift / Springen"],["item","Item benutzen"],["pause","Pause"]],Ah=[["kb","Tastatur & Maus"],["kb1","Splitscreen links"],["kb2","Splitscreen rechts"],["pad","Controller"]],Ka={kb:{gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],drift:["Space","ShiftLeft","ShiftRight"],item:["KeyE","ControlLeft","Enter"],pause:["Escape","KeyP"]},kb1:{gas:["KeyW"],brake:["KeyS"],left:["KeyA"],right:["KeyD"],drift:["Space"],item:["KeyE","KeyQ"],pause:["Escape"]},kb2:{gas:["ArrowUp"],brake:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],drift:["ShiftRight","Minus"],item:["Enter","ControlRight"],pause:["Backspace"]},pad:{gas:["B0","B7"],brake:["B1","B6"],left:["A0-","B14"],right:["A0+","B15"],drift:["B5","B3"],item:["B4","B2"],pause:["B9"]}},ja=3;function Qa(i){return JSON.parse(JSON.stringify(i))}function Rh(i){let t=Qa(Ka);if(i&&typeof i=="object"){for(let e in t)if(i[e])for(let n in t[e])Array.isArray(i[e][n])&&(t[e][n]=i[e][n].filter(s=>typeof s=="string").slice(0,ja))}return t}var vb=["A","B","X","Y","LB","RB","LT","RT","Back","Start","L3","R3","Kreuz \u2191","Kreuz \u2193","Kreuz \u2190","Kreuz \u2192","Home"],wp={Space:"Leertaste",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Enter:"Enter",NumpadEnter:"Num-Enter",Escape:"Esc",Backspace:"R\xFCcktaste",Tab:"Tab",CapsLock:"Feststell",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Minus:"\xDF / -",Period:".",Comma:",",Slash:"- (CH)",Backquote:"\xA7",Mouse0:"Maus links",Mouse1:"Maus Mitte",Mouse2:"Maus rechts",Mouse3:"Maus Taste 4",Mouse4:"Maus Taste 5",WheelUp:"Mausrad \u2191",WheelDown:"Mausrad \u2193"};function so(i){if(!i)return"\u2013";if(wp[i])return wp[i];if(i.startsWith("Key"))return i.slice(3);if(i.startsWith("Digit"))return i.slice(5);if(i.startsWith("Numpad"))return"Num "+i.slice(6);if(/^B\d+$/.test(i))return vb[+i.slice(1)]||"Knopf "+i.slice(1);let t=/^A(\d+)([+-])$/.exec(i);if(t){let e=+t[1],n=t[2],s=e<2?"L-Stick":e<4?"R-Stick":"Achse "+e,r=e%2===0?n==="-"?"\u2190":"\u2192":n==="-"?"\u2191":"\u2193";return e<4?`${s} ${r}`:`${s} ${n}`}return i}function nr(){return(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).filter(Boolean)}function bb(i){return(navigator.getGamepads?navigator.getGamepads()[i]:null)||null}function Ap(i){return i==="WheelUp"||i==="WheelDown"?fi.has(i)?1:0:di.has(i)||fi.has(i)?1:0}function Rp(i,t){if(!i)return 0;if(t[0]==="B"){let r=i.buttons[+t.slice(1)];return r?r.pressed?Math.max(r.value,.8):r.value>.25?r.value:0:0}let e=/^A(\d+)([+-])$/.exec(t);if(!e)return 0;let n=i.axes[+e[1]]||0,s=e[2]==="+"?n:-n;return s>.2?Math.min(1,(s-.2)/.7):0}var he={autoGas:!1,bindings:Qa(Ka),setBindings(i){this.bindings=Rh(i)},_fromProfile(i,t){let e=this.bindings[i],n=s=>Math.max(0,...(e[s]||[]).map(t));return{steer:n("right")-n("left"),gas:n("gas")>.3,brake:n("brake")>.3,drift:n("drift")>.3,item:n("item")>.3,pause:n("pause")>.5}},read(i){let t={steer:0,gas:!1,brake:!1,drift:!1,item:!1,pause:!1},e=n=>{n&&(Math.abs(n.steer)>Math.abs(t.steer)&&(t.steer=n.steer),t.gas=t.gas||n.gas,t.brake=t.brake||n.brake,t.drift=t.drift||n.drift,t.item=t.item||n.item,t.pause=t.pause||n.pause)};if(i==="any"){e(this._fromProfile("kb",Ap));for(let n of nr())e(this._fromProfile("pad",s=>Rp(n,s)));e(this.readTouch())}else if(i==="kb1"||i==="kb2"||i==="kb")e(this._fromProfile(i,Ap));else if(i&&i.startsWith("gp")){let n=bb(+i.slice(2));n&&e(this._fromProfile("pad",s=>Rp(n,s)))}else i==="touch"&&e(this.readTouch());return t.steer=Math.max(-1,Math.min(1,t.steer)),this.autoGas&&i==="any"&&!t.brake&&(t.gas=!0),t},readTouch(){let i=cn.steer;return cn.left&&(i=-1),cn.right&&(i=1),cn.left&&cn.right&&(i=0),{steer:i,gas:cn.gas,brake:cn.brake,drift:cn.drift,item:cn.item,pause:!1}},pollJoin(){let i=[];for(let t of["kb1","kb2"]){let e=this.bindings[t];[...e.drift,...e.item].some(n=>fi.has(n))&&i.push(t)}for(let t of nr()){let e=t.buttons[0]&&t.buttons[0].pressed,n="gp"+t.index;e&&!this._padPrev[n]&&i.push(n),this._padPrev[n]=e}return i},joinHint(i){let t=this.bindings[i];return so(t.drift[0]||t.item[0])},_padPrev:{},pollEdge(i){let t=this.read(i),e=this._edge[i]||{},n={left:t.steer<-.5&&!(e.steer<-.5),right:t.steer>.5&&!(e.steer>.5),ok:(t.drift||t.gas)&&!(e.drift||e.gas),back:t.brake&&!e.brake,pause:t.pause&&!e.pause};return this._edge[i]=t,n},_edge:{},pressed(i){return fi.has(i)},endFrame(){fi.clear()},hasPads(){return nr().length>0},padList(){return nr().map(i=>"gp"+i.index)},capture(i,t){kn=t,ir=i,Th=performance.now(),Tp=nr().map(e=>({axes:e.axes.slice(),buttons:e.buttons.map(n=>n.pressed)}))},cancelCapture(){kn&&Pi(null)},get capturing(){return!!kn},pollCapture(){!kn||ir!=="pad"||performance.now()-Th<200||nr().forEach((i,t)=>{if(!kn)return;let e=Tp[t]||{axes:[],buttons:[]};for(let n=0;n<i.buttons.length;n++){if(i.buttons[n].pressed&&!e.buttons[n]){Pi("B"+n);return}i.buttons[n].pressed||(e.buttons[n]=!1)}for(let n=0;n<i.axes.length;n++){let s=i.axes[n]-(e.axes[n]||0);if(Math.abs(s)>.65&&Math.abs(i.axes[n])>.6){Pi("A"+n+(i.axes[n]>0?"+":"-"));return}}})}};var Ft=null,tc,Wn,Ii,ro,ec=new Map,nc=new Map,Ch={};function Mb(i){let t=atob(i.slice(i.indexOf(",")+1)),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer}var Sb={click:["klick",.6],select:["klick",.8],boom:["explosion",1],bombe:["bombe",1],rocket:["abschuss",.8],throw:["abschuss",.6,1.25],shieldbreak:["funke",1],drift3:["funke",.45,1.2],box:["itembox",.55],star:["itembox",.8,1.2],drop:["oel",.9],lose:["verloren",.8]},ic=null,ae={volSfx:.8,volMusic:.5,init(){if(Ft){Ft.state==="suspended"&&Ft.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ft=new i,tc=Ft.createGain(),tc.gain.value=.9,tc.connect(Ft.destination);let t=Ft.createDynamicsCompressor();t.connect(tc),Wn=Ft.createGain(),Wn.gain.value=this.volSfx,Wn.connect(t),Ii=Ft.createGain(),Ii.gain.value=this.volMusic*.5,Ii.connect(t);let e=window.RACER_SOUNDS||{};for(let s in e)try{Ft.decodeAudioData(Mb(e[s]),r=>{Ch[s]=r},()=>{})}catch{}ro=Ft.createBuffer(1,Ft.sampleRate*1.5,Ft.sampleRate);let n=ro.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1},setVolumes(i,t){this.volSfx=i,this.volMusic=t,Wn&&(Wn.gain.value=i),Ii&&(Ii.gain.value=t*.5)},get ready(){return!!Ft},tone(i,t,e="square",n=.2,s=0,r=0){if(!Ft)return;let o=Ft.currentTime+r,a=Ft.createOscillator(),c=Ft.createGain();a.type=e,a.frequency.setValueAtTime(i,o),s&&a.frequency.exponentialRampToValueAtTime(Math.max(20,i+s),o+t),c.gain.setValueAtTime(n,o),c.gain.exponentialRampToValueAtTime(.001,o+t),a.connect(c),c.connect(Wn),a.start(o),a.stop(o+t+.02)},noise(i,t=.3,e=2e3,n=300,s=0,r="lowpass"){if(!Ft)return;let o=Ft.currentTime+s,a=Ft.createBufferSource();a.buffer=ro;let c=Ft.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),o+i);let l=Ft.createGain();l.gain.setValueAtTime(t,o),l.gain.exponentialRampToValueAtTime(.001,o+i),a.connect(c),c.connect(l),l.connect(Wn),a.start(o),a.stop(o+i+.05)},sample(i,t,e=1){let n=Ft.createBufferSource();n.buffer=i,n.playbackRate.value=e*(.96+Math.random()*.08);let s=Ft.createGain();s.gain.value=t,n.connect(s),s.connect(Wn),n.start()},play(i,t=1){if(!Ft)return;let e=Sb[i];if(e&&Ch[e[0]]){this.sample(Ch[e[0]],t*e[1],e[2]||1);return}let n=t;switch(i){case"click":this.tone(880,.06,"square",.08*n);break;case"select":this.tone(660,.07,"square",.08*n),this.tone(990,.1,"square",.08*n,0,.06);break;case"beep":this.tone(440,.25,"square",.2*n);break;case"go":this.tone(880,.6,"square",.22*n),this.tone(1320,.6,"sine",.12*n);break;case"box":[523,659,784,1047].forEach((s,r)=>this.tone(s,.12,"triangle",.14*n,0,r*.05));break;case"item":this.tone(1200,.08,"square",.1*n);break;case"boost":this.noise(.6,.35*n,400,4e3,0,"bandpass"),this.tone(200,.5,"sawtooth",.12*n,500);break;case"spin":this.tone(600,.6,"square",.15*n,-450),this.noise(.4,.2*n,3e3,400);break;case"boom":case"bombe":this.noise(1,.7*n,1200,60),this.tone(90,.7,"sine",.5*n,-60);break;case"land":this.tone(180,.15,"sine",.2*n,-80),this.noise(.15,.25*n,900,200);break;case"trick":this.noise(.35,.25*n,500,3500,0,"bandpass"),this.tone(600,.25,"triangle",.12*n,600);break;case"shield":[880,1175,1568].forEach((s,r)=>this.tone(s,.3,"sine",.1*n,0,r*.06));break;case"shieldbreak":this.noise(.3,.3*n,6e3,1500,0,"highpass");break;case"star":[523,659,784,1047,1319,1568].forEach((s,r)=>this.tone(s,.1,"square",.1*n,0,r*.04));break;case"drift1":this.tone(1400,.1,"sine",.12*n);break;case"drift2":this.tone(1700,.1,"sine",.12*n);break;case"drift3":this.tone(2100,.14,"sine",.14*n);break;case"wall":this.noise(.18,.4*n,800,100);break;case"rocket":this.noise(.8,.3*n,600,3e3,0,"bandpass");break;case"drop":this.tone(300,.12,"sine",.15*n,-150);break;case"throw":this.tone(500,.2,"triangle",.15*n,300);break;case"lap":this.tone(784,.15,"square",.15*n),this.tone(1047,.25,"square",.15*n,0,.15);break;case"final":[659,784,1047,1319].forEach((s,r)=>this.tone(s,.18,"square",.15*n,0,r*.12));break;case"finish":[523,659,784,1047,784,1047,1319].forEach((s,r)=>this.tone(s,.22,"square",.14*n,0,r*.13));break;case"lose":[392,370,349,330].forEach((s,r)=>this.tone(s,.3,"triangle",.15*n,0,r*.2));break}},engine(i,t,e,n=1){if(!Ft)return;let s=ec.get(i);if(!s){let a=Ft.createOscillator(),c=Ft.createOscillator();a.type="sawtooth",c.type="square";let l=Ft.createBiquadFilter();l.type="lowpass",l.frequency.value=800;let h=Ft.createGain();h.gain.value=0,a.connect(l),c.connect(l),l.connect(h),h.connect(Wn),a.start(),c.start(),s={o1:a,o2:c,f:l,g:h},ec.set(i,s)}let r=Ft.currentTime,o=55+Math.abs(t)*5.2+(e?40:0);s.o1.frequency.setTargetAtTime(o,r,.05),s.o2.frequency.setTargetAtTime(o*.502,r,.05),s.f.frequency.setTargetAtTime(500+Math.abs(t)*40,r,.05),s.g.gain.setTargetAtTime(.045*n,r,.08)},squeal(i,t){if(!Ft)return;let e=nc.get(i);if(!e){if(t<=0)return;let s=Ft.createBufferSource();s.buffer=ro,s.loop=!0;let r=Ft.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=5;let o=Ft.createBiquadFilter();o.type="peaking",o.frequency.value=2600,o.gain.value=8;let a=Ft.createGain();a.gain.value=0,s.connect(r),r.connect(o),o.connect(a),a.connect(Wn),s.start(),e={s,f:r,g:a},nc.set(i,e)}let n=Ft.currentTime;e.g.gain.setTargetAtTime(.16*t,n,.06),e.f.frequency.setTargetAtTime(1500+t*500+Math.random()*120,n,.05)},stopEngines(){for(let i of nc.values())try{i.s.stop(),i.g.disconnect()}catch{}nc.clear();for(let i of ec.values())try{i.o1.stop(),i.o2.stop(),i.g.disconnect()}catch{}ec.clear()},startMusic(i="race",t=140){if(!Ft)return;this.stopMusic();let e={meadow:[[48,0],[53,0],[55,0],[52,1]],desert:[[50,1],[50,1],[55,0],[53,0]],snow:[[45,1],[53,0],[48,0],[52,1]],city:[[45,1],[41,0],[48,0],[43,0]],menu:[[48,0],[45,1],[53,0],[55,0]]}[i]||[[48,0],[53,0],[55,0],[52,1]],n=u=>440*Math.pow(2,(u-69)/12),s=60/t/4,r=0,o=Ft.currentTime+.1,a=(u,f,d,g,y)=>{let p=Ft.createOscillator(),m=Ft.createGain();p.type=g,p.frequency.value=u,m.gain.setValueAtTime(y,f),m.gain.exponentialRampToValueAtTime(.001,f+d),p.connect(m),m.connect(Ii),p.start(f),p.stop(f+d+.02)},c=(u,f)=>{let d=Ft.createBufferSource();d.buffer=ro;let g=Ft.createBiquadFilter();g.type="highpass",g.frequency.value=7e3;let y=Ft.createGain();y.gain.setValueAtTime(f,u),y.gain.exponentialRampToValueAtTime(.001,u+.05),d.connect(g),g.connect(y),y.connect(Ii),d.start(u,Math.random()),d.stop(u+.06)},l=u=>{let f=Ft.createOscillator(),d=Ft.createGain();f.frequency.setValueAtTime(150,u),f.frequency.exponentialRampToValueAtTime(40,u+.15),d.gain.setValueAtTime(.5,u),d.gain.exponentialRampToValueAtTime(.001,u+.2),f.connect(d),d.connect(Ii),f.start(u),f.stop(u+.22)},h=()=>{for(;o<Ft.currentTime+.12;){let u=Math.floor(r/16)%4,f=r%16,[d,g]=e[u],y=g?3:4;f%4===0&&l(o),f%2===1&&c(o,.05),f%2===0&&a(n(d-12+(f%8===6?12:0)),o,s*1.6,"triangle",.22);let p=[0,y,7,12,7,y,0,7];(i!=="menu"||f%2===0)&&a(n(d+12+p[f%8]),o,s*.9,"square",.035),(f===0||f===10)&&a(n(d+24+(f?7:y)),o,s*5,"sine",.05),o+=s,r++}};ic=setInterval(h,30),h()},stopMusic(){ic&&clearInterval(ic),ic=null}};var Cp={cup:'<path d="M6 3h12v3h3v2a5 5 0 0 1-5 5h-.3A6 6 0 0 1 13 15.7V18h3v3H8v-3h3v-2.3A6 6 0 0 1 8.3 13H8a5 5 0 0 1-5-5V6h3V3zm0 5V6H5v2a3 3 0 0 0 1 2.2zm12 0v2.2A3 3 0 0 0 19 8V6h-1z"/>',flag:'<path d="M5 2h2v20H5z"/><path d="M8 3h13v10H8z" opacity=".25"/><path d="M8 3h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 5.5h3.25V8h-3.25zm6.5 0H21V8h-3.25zM8 8h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 10.5h3.25V13h-3.25zm6.5 0H21V13h-3.25z"/>',watch:'<path d="M9 1h6v2H9z"/><path d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6z"/><path d="M11 8h2v5.2l3.4 2-1 1.7L11 14.3z"/><path d="M18.6 4.4l1.4-1.4 1.4 1.4L20 5.8z"/>',pad:'<path d="M7 6h10a5 5 0 0 1 4.9 4l1 5.4a3 3 0 0 1-5.2 2.5L15.6 16H8.4l-2.1 1.9a3 3 0 0 1-5.2-2.5L2.1 10A5 5 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9zm9.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-2 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>',globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.2-4 8 8 0 0 1 4.2 4zM12 4.1c.8 1 1.5 2.4 1.9 3.9h-3.8c.4-1.5 1.1-2.9 1.9-3.9zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.2 4 8 8 0 0 1-4.2-4zm3-8h-3a8 8 0 0 1 4.2-4 15 15 0 0 0-1.2 4zM12 19.9c-.8-1-1.5-2.4-1.9-3.9h3.8c-.4 1.5-1.1 2.9-1.9 3.9zM14.3 14H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.4 6a15 15 0 0 0 1.2-4h3a8 8 0 0 1-4.2 4zm1.6-6a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/>',wrench:'<path d="M21.6 6.3l-3.4 3.4-2.9-.9-.9-2.9 3.4-3.4A6 6 0 0 0 10.4 10L2.6 17.8a2.3 2.3 0 0 0 3.3 3.3l7.8-7.8a6 6 0 0 0 7.9-7z"/>',gear:'<path d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7c.1.6.1 1.3 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-2.9 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" transform="translate(0 1)"/>',full:'<path d="M3 3h7v2.5H5.5V10H3zm11 0h7v7h-2.5V5.5H14zM3 14h2.5v4.5H10V21H3zm15.5 0H21v7h-7v-2.5h4.5z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',back:'<path d="M10 5L3 12l7 7 1.8-1.8L7.6 13.3H21v-2.6H7.6l4.2-3.9z"/>',check:'<path d="M9.5 16.2L5 11.7l-1.8 1.8 6.3 6.3L21 8.3l-1.8-1.8z"/>',dice:'<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.5 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',reset:'<path d="M12 4a8 8 0 1 1-7.7 10h2.6A5.5 5.5 0 1 0 12 6.5V9L7.5 5.3 12 1.5z"/>',home:'<path d="M12 3l10 8.5-1.6 1.9L19 12.2V21h-5.5v-6h-3v6H5v-8.8l-1.4 1.2L2 11.5z"/>',close:'<path d="M6.2 4.4L12 10.2l5.8-5.8 1.8 1.8-5.8 5.8 5.8 5.8-1.8 1.8-5.8-5.8-5.8 5.8-1.8-1.8 5.8-5.8-5.8-5.8z"/>',plus:'<path d="M10.7 4h2.6v6.7H20v2.6h-6.7V20h-2.6v-6.7H4v-2.6h6.7z"/>',copy:'<path d="M8 2h11a2 2 0 0 1 2 2v13h-2.5V4.5H8zM5 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm.5 2.5v11h9v-11z"/>',arrowL:'<path d="M15.5 4L7.5 12l8 8 1.8-1.8L11.1 12l6.2-6.2z"/>',arrowR:'<path d="M8.5 4l8 8-8 8-1.8-1.8 6.2-6.2-6.2-6.2z"/>',turbo:'<path d="M13 2s1 3.5-1.6 6.2C9.3 10.4 7 12 7 15.5A5 5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.6c0-2.7-1.4-4-2-6.4-.4 1.7-1 2.5-2 3 .7-3.4-.2-7-.5-10z" fill="#ff7a1a"/><path d="M12.2 12.5c.3 1.4 1.7 2.2 1.7 3.9a2.1 2.1 0 0 1-4.2.1c0-1.6 1.6-2.5 2.5-4z" fill="#ffe14a"/>',oil:'<path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" fill="#15131c" stroke="#fff" stroke-width="1.2"/><path d="M9 14.5c0 1.6 1 2.8 2.4 3.2" fill="none" stroke="#7d6bff" stroke-width="1.6" stroke-linecap="round"/>',rocket:'<path d="M20.5 3.5s-5.6-.6-9.6 3.4L8 9.8 4 10.5 2.5 12l4.1 1.5 3.9 3.9L12 21.5l1.5-1.5.7-4 2.9-2.9c4-4 3.4-9.6 3.4-9.6z" fill="#f2f2f2"/><circle cx="15.2" cy="8.8" r="2" fill="#2f6bff"/><path d="M6.6 13.5l3.9 3.9-1.6 1.6c-1.6 1.6-5.4 2.5-5.4 2.5s.9-3.8 2.5-5.4z" fill="#ff7a1a"/><path d="M20.5 3.5l-2.6.2 2.4 2.4z" fill="#e23b2e"/>',bomb:'<circle cx="10.5" cy="13.5" r="7.5" fill="#1d1f25" stroke="#fff" stroke-width="1"/><path d="M14.8 6.5l2-2 2.2 2.2-2 2z" fill="#888"/><path d="M18 5.2c.6-1.4 1.8-2 3-1.7" fill="none" stroke="#c8a060" stroke-width="1.4"/><circle cx="21.2" cy="3.4" r="1.4" fill="#ffd23a"/><circle cx="8" cy="11" r="1.8" fill="#fff" opacity=".35"/>',shield:'<path d="M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z" fill="#3ae0ff"/><path d="M12 4.6l5.6 2.1V11c0 3.7-2.3 6.9-5.6 8.4z" fill="#1b8fb8"/>',star:'<path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z" fill="#ffd23a" stroke="#b37a00" stroke-width="1"/><circle cx="9.6" cy="11" r="1" fill="#3a2a00"/><circle cx="14.4" cy="11" r="1" fill="#3a2a00"/>'};function Lt(i,t=""){let e=/fill=/.test(Cp[i]);return`<svg class="ic ${t}" viewBox="0 0 24 24" ${e?"":'fill="currentColor"'} aria-hidden="true">${Cp[i]||""}</svg>`}var Ph={turbo:"turbo",turbo3:"turbo",oil:"oil",rocket:"rocket",bomb:"bomb",shield:"shield",star:"star"};var Pp=Object.keys(Yd),sc=class{constructor(t,e){var r;this.game=t,this.opts=e,this.mode=e.mode,this.def=hi.find(o=>o.id===e.trackId),this.theme=Ys[this.def.theme],this.cc=e.cc||100,this.ccSpeed=Ri[this.cc].speed,this.laps=this.def.closed===!1?1:e.laps||this.def.laps,this.net=e.net||null,this.time=0,this.clock=0,this.phase="intro",this.phaseT=0,this.started=!1,this.paused=!1,this.ended=!1;let n=this.scene=new oi;n.fog=this.retro&&!this.theme.night?new qi(this.theme.sky[2],this.theme.fogNear*.3,this.theme.fogFar*.42):new qi(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.retro=t.settings.style!=="modern",this.track=new Ga(this.def,t.settings.quality,this.retro),n.add(this.track.group),this.particles=new $a(n,t.settings.quality),this.skids=new qa(n,t.settings.quality==="niedrig"?700:1800),this.karts=[],this.locals=[];let s=[];if(this.mode==="online")e.onlineKarts.forEach((o,a)=>{let c=le.find(d=>d.id===o.char)||le[0],l=o.owner===e.myPid,h=o.owner==="ai",u=l||h&&this.net.isHost,f=new Qr(c,{id:o.kid,name:o.name,ai:h,local:u,number:a+1,playerIndex:l?0:-1,cfg:o.cfg});f.human=!h,this.karts.push(f),l&&this.locals.push({kart:f,device:"any",idx:0}),h&&u&&(f.driver=new ss(f,Ri[this.cc].ai))});else{let o=e.players,a=this.mode==="tt"?0:(r=e.aiCount)!=null?r:Math.max(0,8-o.length),c=new Set(o.map(u=>u.char)),l=le.filter(u=>!c.has(u.id)),h=[];for(let u=0;u<a;u++)h.push({ai:!0,ch:l[u%l.length],cfg:Fa()});o.forEach((u,f)=>h.push({ai:!1,ch:le.find(d=>d.id===u.char),p:u,i:f})),e.gridOrder&&h.sort((u,f)=>e.gridOrder.indexOf(u.ch.id)-e.gridOrder.indexOf(f.ch.id)),h.forEach((u,f)=>{let d=new Qr(u.ch,{ai:u.ai,name:u.ai?u.ch.name:u.p.name||u.ch.name,number:f+1,playerIndex:u.ai?-1:u.i,cfg:u.ai?u.cfg:u.p.cfg});u.ai?d.driver=new ss(d,Ri[this.cc].ai*(.94+Math.random()*.08)):this.locals.push({kart:d,device:u.p.device,idx:u.i}),this.karts.push(d)}),this.locals.sort((u,f)=>u.idx-f.idx)}if(this.karts.forEach((o,a)=>{o.place(this.track,this.track.gridSlot(a)),n.add(o.obj),o.onHit=c=>{this.sfx("spin",c),this.particles.burst(c.pos.x,c.pos.y+1,c.pos.z,16769354)},o.onShieldBreak=c=>this.sfx("shieldbreak",c),o.onBoost=c=>this.sfx("boost",c,null,.6),o.onDriftStage=(c,l)=>this.sfx("drift"+l,c),o.onTrick=c=>this.sfx("trick",c),o.onLand=(c,l)=>{l>6&&this.sfx("land",c,null,Math.min(1,l/14));let h=this.theme.ground==="snow"?16777215:this.theme.ground==="sand"?14266490:10132122;for(let u=0;u<14;u++){let f=Math.random()*Math.PI*2;this.particles.dust(c.pos.x+Math.cos(f),c.pos.y+.2,c.pos.z+Math.sin(f),Math.cos(f)*4,1,Math.sin(f)*4,h,1.1,.8)}},o.onWall=(c,l)=>{l>.25&&this.sfx("wall",c,null,l);for(let h=0;h<10;h++)this.particles.spark(c.pos.x,c.pos.y+.5,c.pos.z,(Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8,16765562,.3,.4)}}),this.items=new Wa(this),this.mode==="tt")for(let o of this.locals)o.kart.item="turbo3",o.kart.itemCount=3;if(this.cams=this.locals.map(o=>({cam:new Le(70,1,.3,3500),kart:o.kart,yaw:o.kart.yaw,pos:new I,look:new I,fov:70,shake:0})),!this.cams.length){let o=new Le(70,1,.3,3500);this.cams.push({cam:o,kart:this.karts[0],yaw:0,pos:new I,look:new I,fov:70,shake:0})}this.mode==="tt"&&this._setupGhost(),this._buildHUD(),this.updateRanks(),this.retro&&(rs(n),rs(this.items.rocketProto),rs(this.items.bombProto),this.ghost&&this.ghost.root.traverse(o=>o.material&&(o.material.transparent=!0))),this.netAcc=0,ae.startMusic(this.def.theme,this.def.theme==="city"?150:142)}_setupGhost(){let t=this.locals[0].kart;this.ghostRec=[],this.ghostRecT=0;let e=es("racer.ghost2."+this.def.id+"."+this.cc,null);if(this.ghostData=e,e&&e.frames&&e.frames.length){let n=le.find(r=>r.id===e.char)||t.ch,s=Qs(n,0,e.cfg);s.root.traverse(r=>{r.material&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.35,r.material.depthWrite=!1),r.castShadow=!1}),this.ghost=s,this.scene.add(s.root)}}_updateGhost(t){if(!this.started)return;let e=this.locals[0].kart;if(e.finished||(this.ghostRecT+=t,this.ghostRecT>=.05&&(this.ghostRecT-=.05,this.ghostRec.push([+e.pos.x.toFixed(2),+e.pos.y.toFixed(2),+e.pos.z.toFixed(2),+e.yaw.toFixed(3)]))),this.ghost){let n=this.ghostData.frames,s=this.time/.05,r=Math.min(n.length-2,Math.floor(s)),o=n[Math.max(0,r)],a=n[Math.max(0,r+1)]||o,c=Xt(s-r,0,1);if(!o)return;this.ghost.root.position.set(o[0]+(a[0]-o[0])*c,o[1]+(a[1]-o[1])*c,o[2]+(a[2]-o[2])*c),this.ghost.root.rotation.y=o[3]+pe(a[3]-o[3])*c,this.ghost.root.visible=s<n.length}}_buildHUD(){let t=this.hudRoot=document.createElement("div");t.className="hud-root",document.getElementById("hud").appendChild(t),this.huds=this.cams.map((e,n)=>{let s=document.createElement("div");s.className="hud"+(this.cams.length>1?" split":"")+(this.game.touchMode&&this.cams.length===1?" touch":""),s.innerHTML=`
        <div class="h-pos"><span class="h-posn">1</span><span class="h-poss">.</span></div>
        <div class="h-lap"></div>
        <div class="h-time"></div>
        <div class="h-item"><div class="h-itemicon"></div><div class="h-itemcount"></div></div>
        <div class="h-board"></div>
        <canvas class="h-map" width="180" height="180"></canvas>
        <div class="h-speed"><div class="h-spdbar"><i></i></div><span></span></div>
        <div class="h-msg"></div>
        <div class="h-sub"></div>
        <div class="h-wrong">FALSCHE RICHTUNG</div>`,t.appendChild(s);let r=o=>s.querySelector(o);return{el:s,pos:r(".h-posn"),posS:r(".h-poss"),lap:r(".h-lap"),time:r(".h-time"),item:r(".h-itemicon"),itemBox:r(".h-item"),itemCount:r(".h-itemcount"),board:r(".h-board"),map:r(".h-map"),spd:r(".h-spdbar i"),spdTxt:r(".h-speed span"),msg:r(".h-msg"),sub:r(".h-sub"),wrong:r(".h-wrong"),msgT:0,last:{}}}),this._buildMinimap()}_buildMinimap(){let t=this.track,e=t.bounds,n=180,r=(n-14*2)/Math.max(e.maxX-e.minX,e.maxZ-e.minZ),o=(n-(e.maxX-e.minX)*r)/2,a=(n-(e.maxZ-e.minZ)*r)/2;this.mapTf=(d,g)=>[o+(d-e.minX)*r,n-(a+(g-e.minZ)*r)];let c=document.createElement("canvas");c.width=c.height=n;let l=c.getContext("2d");l.lineJoin="round",l.lineCap="round";let h=()=>{l.beginPath();let d=t.closed?t.N:t.N-1;for(let g=0;g<=d;g+=2){let[y,p]=this.mapTf(t.px[g%t.N],t.pz[g%t.N]);g?l.lineTo(y,p):l.moveTo(y,p)}t.closed&&l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=11,h(),l.stroke(),l.strokeStyle="#f4f4f8",l.lineWidth=6,h(),l.stroke(),l.strokeStyle="#5a5e6e",l.lineWidth=3.5,h(),l.stroke();let[u,f]=this.mapTf(t.px[t.startIdx],t.pz[t.startIdx]);if(l.fillStyle="#fff",l.fillRect(u-4,f-4,8,8),!t.closed){let[d,g]=this.mapTf(t.px[t.finishIdx],t.pz[t.finishIdx]);for(let y=0;y<3;y++)for(let p=0;p<3;p++)l.fillStyle=(y+p)%2?"#111":"#fff",l.fillRect(d-6+y*4,g-6+p*4,4,4)}this.mapBase=c}_drawMap(t,e){let n=t.map.getContext("2d");n.clearRect(0,0,180,180),n.drawImage(this.mapBase,0,0);let s=this.karts.slice().sort((r,o)=>o.rank-r.rank);for(let r of s){let[o,a]=this.mapTf(r.pos.x,r.pos.z),c=r===e;n.fillStyle=r.ch.color,n.strokeStyle=c?"#fff":"#111",n.lineWidth=c?3:1.5,n.beginPath(),n.arc(o,a,c?7:5,0,Math.PI*2),n.fill(),n.stroke()}for(let r of this.items.rockets){let[o,a]=this.mapTf(r.pos.x,r.pos.z);n.fillStyle="#ff3030",n.fillRect(o-2,a-2,4,4)}if(this.ghost&&this.ghost.root.visible){let r=this.ghost.root.position,[o,a]=this.mapTf(r.x,r.z);n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.arc(o,a,5,0,Math.PI*2),n.stroke()}}msg(t,e,n=1.5,s=""){let r=this.huds[t];r&&(r.msg.textContent=e,r.msg.className="h-msg show "+s,r.msgT=n)}msgAll(t,e,n){this.huds.forEach((s,r)=>this.msg(r,t,e,n))}_updateHUD(t){this.hudTick=(this.hudTick||0)+1,this.cams.forEach((e,n)=>{let s=this.huds[n],r=e.kart,o=this.phase==="intro"?"hud-intro":"";s.last.intro!==o&&(s.last.intro=o,s.el.classList.toggle("intro",!!o)),s.msgT>0&&(s.msgT-=t,s.msgT<=0&&(s.msg.className="h-msg"));let a=(u,f,d,g="textContent")=>{s.last[u]!==d&&(s.last[u]=d,f[g]=d)};a("pos",s.pos,String(r.rank)),a("poscol",s.pos.parentNode,"h-pos r"+Math.min(r.rank,4),"className"),this.track.closed?a("lap",s.lap,`RUNDE ${r.lap}/${this.laps}`):a("lap",s.lap,r.finished?"ZIEL":`NOCH ${Math.max(0,Math.round((this.track.raceLen-r.progress)/10)*10)} M`),a("time",s.time,Un(r.finished?r.finishTime:this.time));let c="",l="";r.roulette>0?c=Lt(Ph[Pp[Math.floor(this.clock*14)%Pp.length]]):r.item&&(c=Lt(Ph[r.item]),l=r.itemCount>1?"\xD7"+r.itemCount:""),a("item",s.item,c,"innerHTML"),a("itemc",s.itemCount,l),a("itemr",s.itemBox,"h-item"+(r.roulette>0?" spin":r.item?" full":""),"className");let h=Math.max(0,Math.round(Math.abs(r.spd)*3.6));if(a("spd",s.spdTxt,h+" km/h"),s.spd.style.width=Xt(Math.abs(r.spd)/(this.ccSpeed*1.4),0,1)*100+"%",s.spd.style.background=r.boostT>0?"#ff9a1a":r.drifting?"#"+js[r.driftStage].toString(16).padStart(6,"0"):"",a("wrong",s.wrong,r.wrongWay>1&&!r.finished?"h-wrong show":"h-wrong","className"),this.hudTick%3===n%3&&(this._drawMap(s,r),this.cams.length===1&&this.karts.length>1)){let f=this.karts.slice().sort((d,g)=>d.rank-g.rank).map(d=>`<div class="${d===r?"me":""}"><b>${d.rank}</b><i style="background:${d.ch.color}"></i>${Ih(d.name)}</div>`).join("");a("board",s.board,f,"innerHTML")}if(this.mode==="tt"){let u=this.ghostData?"Rekord "+Un(this.ghostData.time):"Noch kein Rekord",f=r.lapTimes.map((d,g)=>`R${g+1} ${Un(d)}`).join("  ");a("sub",s.sub,u+(f?"  \xB7  "+f:""))}})}kartAhead(t){return this.karts.find(e=>e.rank===t.rank-1)||null}kartBehind(t){return this.karts.find(e=>e.rank===t.rank+1)||null}autopilot(t){return _p(t,this.track)}updateRanks(){this.karts.slice().sort((e,n)=>e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>e.rank=n+1)}sfx(t,e,n,s=1){if(e&&e.local&&e.human){ae.play(t,s);return}let r=n||e&&e.pos;if(!r)return;let o=this.cams[0].kart.pos,a=r.distanceTo?r.distanceTo(o):999;a<70&&ae.play(t,s*(1-a/70)*.7)}explosion(t,e="boom"){this.particles.explode(t.x,t.y,t.z),this.sfx(e,null,t);for(let n of this.cams){let s=n.kart.pos.distanceTo(t);s<30&&(n.shake=Math.max(n.shake,(1-s/30)*.8))}}netEvent(t){this.net&&this.net.send({t:"ev",...t})}onNet(t){if(t.t==="st")for(let[e,n]of t.k){let s=this.karts.find(r=>r.id===e);s&&!s.local&&s.setState(n)}else if(t.t==="ev"){if(t.e==="use"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&((t.kind==="turbo"||t.kind==="turbo3")&&this.sfx("boost",e),["oil","rocket","bomb"].includes(t.kind)&&this.items.spawn(t))}else if(t.e==="box")this.items.takeBox(t.k);else if(t.e==="rm")this.items.remove(t.pid,!!t.x);else if(t.e==="fin"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&!e.finished&&(e.finished=!0,e.finishTime=t.time,this.updateRanks())}}else if(t.t==="left"){let e=this.karts.find(n=>n.id===t.kid);e&&(this.scene.remove(e.obj),this.karts.splice(this.karts.indexOf(e),1))}}onLap(t,e){let n=this.locals.findIndex(s=>s.kart===t);n<0||(e===this.laps?(this.msg(n,"LETZTE RUNDE!",2,"big"),ae.play("final")):(this.msg(n,`RUNDE ${e}`,1.4),ae.play("lap")))}onFinish(t){this.updateRanks(),t.local&&this.net&&this.netEvent({e:"fin",kid:t.id,time:t.finishTime});let e=this.locals.findIndex(n=>n.kart===t);if(e>=0){if(this.mode==="tt"){let n=this.ghostData,s=!n||t.finishTime<n.time;this.msg(e,s?"NEUER REKORD!":"ZIEL!",4,"big"),s&&Zr("racer.ghost2."+this.def.id+"."+this.cc,{time:t.finishTime,char:t.ch.id,cfg:t.cfg,frames:this.ghostRec}),this.ttResult={time:t.finishTime,laps:t.lapTimes.slice(),record:s,prev:n?n.time:null},ae.play(s?"finish":"lap")}else this.msg(e,t.rank<=3?`${t.rank}. PLATZ!`:`ZIEL \xB7 ${t.rank}.`,4,"big"),ae.play(t.rank<=3?"finish":"lose");this.firstHumanFinish||(this.firstHumanFinish=this.time)}t.human&&!this.firstAnyHumanFinish&&(this.firstAnyHumanFinish=this.time)}results(){let t=this.track.closed?this.laps*this.track.L:this.track.raceLen,e=this.karts.map(n=>{let s=n.finishTime,r=!1;if(!n.finished){let o=Math.max(0,t-n.progress);s=this.time+o/(this.ccSpeed*.85)+Math.random()*.2,r=!0}return{kart:n,id:n.id,char:n.ch.id,name:n.name,human:n.human,local:n.local&&n.human,time:s,est:r,color:n.ch.color,playerIndex:n.playerIndex}});return e.sort((n,s)=>n.time-s.time),e.forEach((n,s)=>n.rank=s+1),e}update(t){if(this.ended)return;this.clock+=t;let e=this.track;if(this.phaseT+=t,this.phase==="intro")(this.phaseT>2.6||this.skipIntro)&&(this.phase="count",this.phaseT=0,this.countN=0,e.setStartLights(0));else if(this.phase==="count"){this.mode==="online"&&!this.goReceived&&(this.phaseT=0);let n=Math.floor(this.phaseT);if(n>this.countN-1&&n<3&&this.countN<=n&&(this.countN=n+1,e.setStartLights(this.countN),this.msgAll(String(3-n),.9,"count"),ae.play("beep")),this.phaseT>=3){this.phase="race",this.started=!0,this.phaseT=0,e.setStartLights(3,!0),this.msgAll("LOS!",.9,"count go"),ae.play("go");for(let s of this.karts){if(!s.local)continue;let r=s.isAI?Math.random()<.5?.4:0:s.startCharge||0;r>.15&&r<1.2&&s.boost(1,1.35)}}}this.started&&(this.time+=t);for(let n of this.karts){if(!n.local){n.netUpdate(t,e);continue}let s;if(n.driver)s=n.driver.think(t,this);else{let r=this.locals.find(o=>o.kart===n);s=he.read(r?r.device:"any"),this.paused&&(s={steer:0,gas:!1,brake:!1,drift:!1,item:!1})}if(this.phase==="count"||this.phase==="intro"){n.driver||(this.phase==="count"&&this.phaseT>2&&s.gas?n.startCharge=(n.startCharge||0)+t:s.gas&&this.phase==="count"&&this.phaseT<=2&&(n.startCharge=5)),n.syncObj(e,t);continue}n.update(t,s,this)}if(this._collide(),this.started?this.items.update(t,this.clock):this.items.update(0,this.clock),this.updateRanks(),this._rubberBand(),this._effects(t),this.mode==="tt"&&this._updateGhost(t),e.update(this.clock,t,this.cams[0].kart.pos),this.particles.update(t),this.skids.update(),this.locals.forEach((n,s)=>{let r=n.kart,o=this.locals.length>1?.6:1;ae.engine(r.id,r.spd,r.boostT>0,o);let a=!r.offroad&&r.hopT<=0&&Math.abs(r.spd)>6?r.drifting?.6+Math.abs(r.driftSteer||0)*.4:Xt((Math.abs(r.slip||0)-.2)*3,0,1):0;ae.squeal(r.id,a*o)}),this.net&&this.started&&(this.netAcc+=t,this.netAcc>1/12)){this.netAcc=0;let s=(this.net.isHost?this.karts:this.karts.filter(r=>r.local)).map(r=>[r.id,r.getState()]);s.length&&this.net.send({t:"st",k:s})}if(this.started&&!this.endTimer){let n=this.karts.filter(o=>o.human),s=this.locals.every(o=>o.kart.finished),r=!1;if(this.mode==="online"){let o=n.every(a=>a.finished);r=s&&(o||this.firstAnyHumanFinish!=null&&this.time-this.firstAnyHumanFinish>25)}else r=s;r&&(this.endTimer=this.mode==="tt"?3.5:3.2)}this.endTimer&&(this.endTimer-=t,this.endTimer<=0&&(this.ended=!0,this.opts.onEnd&&this.opts.onEnd(this.mode==="tt"?this.ttResult:this.results())))}_rubberBand(){let t=this.karts.filter(s=>s.human);if(!t.length)return;let e=Math.max(...t.map(s=>s.progress)),n=Ri[this.cc].ai;for(let s of this.karts){if(!s.driver)continue;let r=e-s.progress;s.aiSpeedMul=n*(1+Xt(r/300,-.08,.1))*(s.driver.skill/n>1,1)}}_collide(){let t=this.karts;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(!s.local&&!r.local)continue;let o=r.pos.x-s.pos.x,a=r.pos.z-s.pos.z,c=o*o+a*a,l=2.1;if(c>l*l||c<1e-6||Math.abs(s.pos.y-r.pos.y)>2)continue;let h=Math.sqrt(c),u=o/h,f=a/h,d=l-h,g=s.local?r.local?r.weight/(s.weight+r.weight):1:0,y=r.local?s.local?s.weight/(s.weight+r.weight):1:0;s.pos.x-=u*d*g,s.pos.z-=f*d*g,r.pos.x+=u*d*y,r.pos.z+=f*d*y;let p=5;s.local&&(s.push.x-=u*p*g*2,s.push.z-=f*p*g*2),r.local&&(r.push.x+=u*p*y*2,r.push.z+=f*p*y*2),s.starT>0&&r.local&&r.hit("spin"),r.starT>0&&s.local&&s.hit("spin"),(!this._bumpCD||this.clock-this._bumpCD>.2)&&(this._bumpCD=this.clock,(s.local&&s.human||r.local&&r.human)&&ae.play("wall",.5))}}_effects(t){let e=this.particles,n=this.theme,s=n.ground==="sand"?14266490:n.ground==="snow"?16777215:n.ground==="city"?8947882:9071162;for(let r of this.karts){let o=Math.sin(r.yaw),a=Math.cos(r.yaw),c=-a,l=o,h=(f,d=-.9)=>[r.pos.x+o*d+c*f*.8,r.pos.y+.2,r.pos.z+a*d+l*f*.8],u=!r.offroad&&Math.abs(r.spd)>4&&(r.drifting||r.spinT>0||Math.abs(r.slip||0)>.22);for(let f of[-1,1]){let d=r.id+f;if(u&&r.hopT<=0){let[g,y,p]=h(f,-.85);this.skids.add(d,g,r.pos.y,p,r.drifting?.42+r.driftStage*.06:.3)}else this.skids.cut(d)}if(r.drifting&&Math.abs(r.spd)>5&&r.hopT<=0){let f=js[r.driftStage],d=r.driftStage?3:1;for(let g=-1;g<=1;g+=2)for(let y=0;y<d;y++){let[p,m,_]=h(g,-.85),x=-r.driftDir*(2+Math.random()*4);e.spark(p,m,_,-o*(2+Math.random()*3)+c*x,1.5+Math.random()*3.5,-a*(2+Math.random()*3)+l*x,f,r.driftStage?.5+r.driftStage*.08:.22,r.driftStage?.32:.18)}if(Math.random()<.3){let[g,y,p]=h(-r.driftDir,-.85);e.dust(g,y,p,-o*1.5-c*r.driftDir,.6,-a*1.5-l*r.driftDir,14211288,.5,.6)}}if(r.miniTurbo){let f=js[r.miniTurbo];for(let g=0;g<26;g++)e.fire(r.pos.x-o*1.8,r.pos.y+.6,r.pos.z-a*1.8,-o*(6+Math.random()*8)+(Math.random()-.5)*4,Math.random()*3,-a*(6+Math.random()*8)+(Math.random()-.5)*4,g%2?f:16777215,.9,.35);let d=this.cams.find(g=>g.kart===r);d&&(d.kick=1),r.miniTurbo=0}if(r.offroad&&Math.abs(r.spd)>4&&Math.random()<.6){let[f,d,g]=h((Math.random()-.5)*2);e.dust(f,d,g,-o*2+(Math.random()-.5)*2,1+Math.random(),-a*2,s,.6,.6)}if(r.boostT>0||r.starT>0)for(let f of[-.3,.3])e.fire(r.pos.x-o*1.9+c*f,r.pos.y+.62,r.pos.z-a*1.9+l*f,-o*6,.5,-a*6,r.starT>0?16769354:16742938,.7,.18);r.starT>0&&Math.random()<.7&&e.spark(r.pos.x+(Math.random()-.5)*2,r.pos.y+Math.random()*1.5,r.pos.z+(Math.random()-.5)*2,0,2,0,new pt().setHSL(Math.random(),1,.6),.4,.5)}}layout(t,e){let n=this.cams.length;return n===1?[[0,0,t,e]]:n===2?[[0,e/2,t,e/2],[0,0,t,e/2]]:[[0,e/2,t/2,e/2],[t/2,e/2,t/2,e/2],[0,0,t/2,e/2],[t/2,0,t/2,e/2]].slice(0,n)}updateCameras(t){let e=this.game.settings.camDist||6.2;this.cams.forEach((n,s)=>{let r=n.kart;if(this.phase==="intro"){let f=this.phaseT*.5+s,d=this.track.point(this.track.startIdx-Math.round(10/this.track.spacing),0),y=this.track.yawAt(this.track.startIdx)+Math.PI*.75-f*.9;n.cam.position.set(d.x+Math.sin(y)*26,d.y+9-this.phaseT,d.z+Math.cos(y)*26),n.cam.lookAt(d.x,d.y+1,d.z),n.yaw=r.yaw,n.pos.set(0,0,0);return}r.spinT<=0&&(n.yaw=n.yaw+pe(r.yaw-(r.slip||0)*.65-n.yaw)*Math.min(1,t*3.6));let o=Math.sin(n.yaw),a=Math.cos(n.yaw),c=r.pos.x-o*e,l=r.pos.z-a*e,h=r.pos.y+2.5;n.pos.lengthSq()===0&&n.pos.set(c,h,l),n.pos.x=yn(n.pos.x,c,10,t),n.pos.z=yn(n.pos.z,l,10,t),n.pos.y=yn(n.pos.y,h,5,t),n.cam.position.copy(n.pos),n.shake>0&&(n.shake-=t*1.5,n.cam.position.x+=(Math.random()-.5)*n.shake,n.cam.position.y+=(Math.random()-.5)*n.shake),n.look.set(r.pos.x+o*4,r.pos.y+1.1,r.pos.z+a*4),n.cam.lookAt(n.look),n.kick&&(n.kick=Math.max(0,n.kick-t*2.5));let u=68+Xt(Math.abs(r.spd)/this.ccSpeed,0,1.4)*6+(r.boostT>0?8:0)+(n.kick||0)*7;n.fov=yn(n.fov,u,4,t),Math.abs(n.cam.fov-n.fov)>.05&&(n.cam.fov=n.fov,n.cam.updateProjectionMatrix())})}_post(t,e,n){if(this.cams.length!==1)return null;if(this.retro){if(!this.composer){let o=new $e(e,n,{type:un}),a=new eo(t,o);this.renderPass=new no(this.scene,this.cams[0].cam),a.addPass(this.renderPass),a.addPass(new io),this.bitPass=Ep(),a.addPass(this.bitPass),this.composer=a,this.postSize=""}let r=e+"x"+n+"x"+t.getPixelRatio();return this.postSize!==r&&(this.postSize=r,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,n),this.bitPass.uniforms.res.value.set(e*t.getPixelRatio(),n*t.getPixelRatio())),this.composer}if(this.game.settings.quality!=="hoch")return null;if(!this.composer){let r=new $e(e,n,{type:un,samples:4}),o=new eo(t,r);this.renderPass=new no(this.scene,this.cams[0].cam),o.addPass(this.renderPass);let a=this.theme.night;this.bloom=new er(new st(e,n),a?.5:.18,.4,a?.75:1.05),o.addPass(this.bloom),o.addPass(new io),this.composer=o,this.postSize=""}let s=e+"x"+n+"x"+t.getPixelRatio();return this.postSize!==s&&(this.postSize=s,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,n)),this.composer}render(t,e){this.updateCameras(e);let n=t.getSize(new st),s=n.x,r=n.y,o=this._post(t,s,r);if(o){let c=this.cams[0];Math.abs(c.cam.aspect-s/r)>.001&&(c.cam.aspect=s/r,c.cam.updateProjectionMatrix()),t.setScissorTest(!1),t.setViewport(0,0,s,r),this.particles.setScale(r),this.track.sky&&this.track.sky.position.copy(c.cam.position),this.renderPass.camera=c.cam,o.render(e);let l=this.huds[0].el,h="left:0;top:0;width:100%;height:100%";l._css!==h&&(l._css=h,l.style.cssText=h),this._updateHUD(e);return}let a=this.layout(s,r);t.setScissorTest(!0),this.cams.length===3&&(t.setViewport(s/2,0,s/2,r/2),t.setScissor(s/2,0,s/2,r/2),t.setClearColor(1052696),t.clear()),this.cams.forEach((c,l)=>{let[h,u,f,d]=a[l];t.setViewport(h,u,f,d),t.setScissor(h,u,f,d);let g=f/d;Math.abs(c.cam.aspect-g)>.001&&(c.cam.aspect=g,c.cam.updateProjectionMatrix()),this.particles.setScale(d),this.track.sky&&this.track.sky.position.copy(c.cam.position),t.render(this.scene,c.cam);let y=this.huds[l].el,p=`left:${h/s*100}%;top:${(r-u-d)/r*100}%;width:${f/s*100}%;height:${d/r*100}%`;y._css!==p&&(y._css=p,y.style.cssText=p)}),t.setScissorTest(!1),this._updateHUD(e)}dispose(){ae.stopEngines(),this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.bloom&&this.bloom.dispose(),this.composer=null),this.items.clear(),this.hudRoot.remove(),this.track.dispose();let t=new Set;this.scene.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let s of n){for(let r of["map","emissiveMap"])s[r]&&t.add(s[r]);s.uniforms&&s.uniforms.map&&s.uniforms.map.value&&t.add(s.uniforms.map.value),s.dispose()}}),t.forEach(e=>e.dispose())}};function Ih(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var Lh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return Eb(t).buffer}};function Eb(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function kh(i){return new Dh(i).unpack()}function Nh(i){let t=new Uh,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Dh=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),n=0,s="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){let e={};for(let n=0;n<t;n++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*o}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Uh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let n=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let o=e[r];if(t.hasOwnProperty(o)){this.pack(o);let a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Lh,this._textEncoder=new TextEncoder}};var Lp=!0,Dp=!0;function rr(i,t,e){let n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Xn(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){oo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function Up(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Lp=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function kp(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Dp=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function oo(){if(typeof window=="object"){if(Lp)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function or(i,t){Dp&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Np(i){let t={browser:null,version:null};if(typeof i=="undefined"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){let n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(rr(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(rr(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(rr(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=rr(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Ip(i){return Object.prototype.toString.call(i)==="[object Object]"}function Fh(i){return Ip(i)?Object.keys(i).reduce(function(t,e){let n=Ip(i[e]),s=n?Fh(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Oh(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Oh(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Oh(i,i.get(s),e)})}))}function Bh(i,t,e){let n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Oh(i,a,s)})}),s}var ac={};So(ac,{fixNegotiationNeeded:()=>Xh,shimAddTrackRemoveTrack:()=>Wh,shimAddTrackRemoveTrackWithNative:()=>Fp,shimGetSendersWithDtmf:()=>Gh,shimGetUserMedia:()=>rc,shimMediaStream:()=>zh,shimOnTrack:()=>Hh,shimPeerConnection:()=>oc,shimSenderReceiverGetStats:()=>Vh});var Op=oo;function rc(i,t){if(t.version>=64)return;let e=i&&i.navigator;if(!e.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(y=>g.label.toLowerCase().includes(y)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),Op("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Op("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){let a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function zh(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Hh(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Xn(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Gh(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Vh(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Bh(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Xn(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Bh(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Fp(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Wh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Fp(i);let e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new i.MediaStream([h]);this._streams[u.id]=y,this._reverseStreams[y.id]=u,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let y=r(this,g);f[0].apply(null,[y])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(y=>h.track===y)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function oc(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function Xh(i,t){t.version>102||Xn(i,"negotiationneeded",e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}var hc={};So(hc,{shimAddTransceiver:()=>jh,shimCreateAnswer:()=>eu,shimCreateOffer:()=>tu,shimGetDisplayMedia:()=>Bp,shimGetParameters:()=>Qh,shimGetStats:()=>qh,shimGetUserMedia:()=>cc,shimOnTrack:()=>$h,shimPeerConnection:()=>lc,shimRTCDataChannel:()=>Kh,shimReceiverGetStats:()=>Zh,shimRemoveStream:()=>Jh,shimSenderGetStats:()=>Yh});function cc(i,t){let e=i&&i.navigator;if(!e.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,o){or("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Bp(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function $h(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function lc(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function qh(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function Yh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Zh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Xn(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Jh(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){or("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Kh(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function jh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=e.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Qh(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;let e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function tu(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function eu(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var uc={};So(uc,{shimAudioContext:()=>lu,shimCallbacksAPI:()=>su,shimConstraints:()=>zp,shimCreateOfferLegacy:()=>cu,shimGetUserMedia:()=>ru,shimLocalStreamsAPI:()=>nu,shimRTCIceServerUrls:()=>ou,shimRemoteStreamsAPI:()=>iu,shimTrackEventTransceiver:()=>au});function nu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function iu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function su(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=e.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=a}function ru(i){let t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(zp(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function zp(i){return i&&i.video!==void 0?Object.assign({},i,{video:Fh(i.video)}):i}function ou(i){if(!i.RTCPeerConnection)return;let t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(or("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function au(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function cu(i){let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio!="undefined"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo!="undefined"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function lu(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var fu={};So(fu,{removeExtmapAllowMixed:()=>pc,shimAddIceCandidateNullOrEmpty:()=>ho,shimConnectionState:()=>dc,shimMaxMessageSize:()=>co,shimParameterlessSetLocalDescription:()=>uo,shimRTCIceCandidate:()=>ao,shimRTCIceCandidateRelayProtocol:()=>fc,shimSendThrowTypeError:()=>lo});var ar=Ou(uu());function ao(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new t(n),r=ar.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Xn(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function fc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Xn(i,"icecandidate",t=>{if(t.candidate){let e=ar.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function co(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let e=function(a){if(!a||!a.sdp)return!1;let c=ar.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=ar.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=ar.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function lo(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return e(r,this),r},Xn(i,"datachannel",s=>(e(s.channel,s.target),s))}function dc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function pc(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function ho(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function uo(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}var Tb=Ou(uu());function Hp({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=oo,n=Np(i),s={browserDetails:n,commonShim:fu,extractVersion:rr,disableLog:Up,disableWarnings:kp,sdp:Tb};switch(n.browser){case"chrome":if(!ac||!oc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=ac,ho(i,n),uo(i,n),rc(i,n),zh(i,n),oc(i,n),Hh(i,n),Wh(i,n),Gh(i,n),Vh(i,n),Xh(i,n),ao(i,n),fc(i,n),dc(i,n),co(i,n),lo(i,n),pc(i,n);break;case"firefox":if(!hc||!lc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=hc,ho(i,n),uo(i,n),cc(i,n),lc(i,n),qh(i,n),$h(i,n),Jh(i,n),Yh(i,n),Zh(i,n),Kh(i,n),jh(i,n),Qh(i,n),tu(i,n),eu(i,n),ao(i,n),dc(i,n),co(i,n),lo(i,n);break;case"safari":if(!uc||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=uc,ho(i,n),uo(i,n),ou(i,n),cu(i,n),su(i,n),nu(i,n),iu(i,n),au(i,n),ru(i,n),lu(i,n),ao(i,n),fc(i,n),co(i,n),lo(i,n),pc(i,n);break;default:e("Unsupported browser!");break}return s}var wb=Hp({window:typeof window=="undefined"?void 0:window}),du=wb;function cs(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}var gc=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),o=a,r++}return this._dataCount++,e}}};function Ab(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.byteLength;return e}var pu=du.default||du,fo=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return pu.browserDetails.browser}getVersion(){return pu.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),t=pu.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Rb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Vp=()=>Math.random().toString(36).slice(2),Gp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},mu=class extends gc{noop(){}blobToArrayBuffer(t,e){let n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Gp,this.browser=fo.getBrowser(),this.browserVersion=fo.getVersion(),this.pack=Nh,this.unpack=kh,this.supports=(function(){let e={browser:fo.isBrowserSupported(),webRTC:fo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Gp),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!fo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Rb,this.randomToken=Vp}},fn=new mu,Cb="PeerJS: ";var gu=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let n=[Cb,...e];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Rt=new gu,Au={},Pb=Object.prototype.hasOwnProperty,ln="~";function yo(){}Object.create&&(yo.prototype=Object.create(null),new yo().__proto__||(ln=!1));function Ib(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Wp(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Ib(e,n||i,s),o=ln?ln+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function mc(i,t){--i._eventsCount===0?i._events=new yo:delete i._events[t]}function tn(){this._events=new yo,this._eventsCount=0}tn.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Pb.call(e,n)&&t.push(ln?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};tn.prototype.listeners=function(t){var e=ln?ln+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};tn.prototype.listenerCount=function(t){var e=ln?ln+t:t,n=this._events[e];return n?n.fn?1:n.length:0};tn.prototype.emit=function(t,e,n,s,r,o){var a=ln?ln+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};tn.prototype.on=function(t,e,n){return Wp(this,t,e,n,!1)};tn.prototype.once=function(t,e,n){return Wp(this,t,e,n,!0)};tn.prototype.removeListener=function(t,e,n,s){var r=ln?ln+t:t;if(!this._events[r])return this;if(!e)return mc(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!s||o.once)&&(!n||o.context===n)&&mc(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:mc(this,r)}return this};tn.prototype.removeAllListeners=function(t){var e;return t?(e=ln?ln+t:t,this._events[e]&&mc(this,e)):(this._events=new yo,this._eventsCount=0),this};tn.prototype.off=tn.prototype.removeListener;tn.prototype.addListener=tn.prototype.on;tn.prefixed=ln;tn.EventEmitter=tn;Au=tn;var ls={};cs(ls,"ConnectionType",()=>Di);cs(ls,"PeerErrorType",()=>Oe);cs(ls,"BaseConnectionErrorType",()=>yu);cs(ls,"DataConnectionErrorType",()=>Ru);cs(ls,"SerializationType",()=>Mc);cs(ls,"SocketEventType",()=>Li);cs(ls,"ServerMessageType",()=>Qe);var Di=(function(i){return i.Data="data",i.Media="media",i})({}),Oe=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),yu=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Ru=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Mc=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Li=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Qe=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Xp="1.5.5",xu=class extends Au.EventEmitter{constructor(t,e,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;let n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Xp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Rt.log("Server message received:",r)}catch{Rt.log("Invalid server message",s.data);return}this.emit(Li.Message,r)},this._socket.onclose=s=>{this._disconnected||(Rt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Li.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Rt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Rt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:Qe.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Li.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},yc=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===Di.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Rt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Rt.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Rt.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Qe.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Rt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(yu.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Rt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(yu.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Rt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Rt.log("Listening for data channel"),t.ondatachannel=o=>{Rt.log("Received data channel");let a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},Rt.log("Listening for remote stream"),t.ontrack=o=>{Rt.log("Received remote stream");let a=o.streams[0],c=r.getConnection(e,n);if(c.type===Di.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Rt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createOffer(this.connection.options.constraints);Rt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Rt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Di.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Qe.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Oe.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(Oe.WebRTC,n),Rt.log("Failed to createOffer, ",n)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createAnswer();Rt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Rt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Qe.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Oe.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(Oe.WebRTC,n),Rt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let n=this.connection.peerConnection,s=this.connection.provider;Rt.log("Setting remote description",e);let r=this;try{await n.setRemoteDescription(e),Rt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Oe.WebRTC,o),Rt.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){Rt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Rt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Oe.WebRTC,e),Rt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Rt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Rt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Rt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},xc=class extends Au.EventEmitter{emitError(t,e){Rt.error("Error:",e),this.emit("error",new _u(`${t}`,e))}},_u=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},_c=class extends xc{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}},Su,mo=class mo extends _c{get type(){return Di.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||mo.ID_PREFIX+fn.randomToken(),this._negotiator=new yc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Rt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,n=t.payload;switch(t.type){case Qe.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Qe.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Rt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Rt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Su=new WeakMap,lr(mo,Su,mo.ID_PREFIX="mc_");var vc=mo,vu=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${s}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Xp),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Rt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==fn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===fn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Rt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Eu,Tu,as=class as extends _c{get type(){return Di.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||as.ID_PREFIX+Vp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new yc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Rt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Ru.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case Qe.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Qe.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Rt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Eu=new WeakMap,Tu=new WeakMap,lr(as,Eu,as.ID_PREFIX="dc_"),lr(as,Tu,as.MAX_BUFFERED_AMOUNT=8388608);var bc=as,xo=class extends bc{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>bc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Rt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},po=class extends xo{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new gc,this.serialization=Mc.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=kh(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];let s=Ab(n.data);this._handleDataMessage({data:s})}}_send(t,e){let n=Nh(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Rt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let n of e)this.send(n,!0)}},bu=class extends xo{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Mc.None}},Mu=class extends xo{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let n=this.encoder.encode(this.stringify(t));if(n.byteLength>=fn.chunkedMTU){this.emitError(Ru.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Mc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var wu,go=class go extends xc{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:bu,json:Mu,binary:po,"binary-utf8":po,default:po},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:fn.CLOUD_HOST,port:fn.CLOUD_PORT,path:"/",key:go.DEFAULT_KEY,token:fn.randomToken(),config:fn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==fn.CLOUD_HOST?this._options.secure=fn.isSecure():this._options.host==fn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Rt.setLogFunction(this._options.logFunction),Rt.logLevel=this._options.debug||0,this._api=new vu(e),this._socket=this._createServerConnection(),!fn.supports.audioVideo&&!fn.supports.data){this._delayedAbort(Oe.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!fn.validateId(n)){this._delayedAbort(Oe.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Oe.ServerError,s))}_createServerConnection(){let t=new xu(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Li.Message,e=>{this._handleMessage(e)}),t.on(Li.Error,e=>{this._abort(Oe.SocketError,e)}),t.on(Li.Disconnected,()=>{this.disconnected||(this.emitError(Oe.Network,"Lost connection to server."),this.disconnect())}),t.on(Li.Close,()=>{this.disconnected||this._abort(Oe.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,n=t.payload,s=t.src;switch(e){case Qe.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Qe.Error:this._abort(Oe.ServerError,n.msg);break;case Qe.IdTaken:this._abort(Oe.UnavailableID,`ID "${this.id}" is taken`);break;case Qe.InvalidKey:this._abort(Oe.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Qe.Leave:Rt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Qe.Expire:this.emitError(Oe.PeerUnavailable,`Could not connect to peer ${s}`);break;case Qe.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Rt.warn(`Offer received for existing Connection ID:${r}`)),n.type===Di.Media){let c=new vc(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Di.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Rt.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){Rt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):Rt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Oe.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Oe.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Rt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new vc(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Rt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let n=this._connections.get(t);if(!n)return null;for(let s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Rt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Rt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let n of e)n.close()}disconnect(){if(this.disconnected)return;let t=this.id;Rt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Rt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Rt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Oe.ServerError,e))}};wu=new WeakMap,lr(go,wu,go.DEFAULT_KEY="peerjs");var _o=go;var $p="edoracer-race/",qp="edoracer-kart-",Cu=(()=>{try{if(window.RACER_RELAYS)return window.RACER_RELAYS;let i=localStorage.getItem("racer_relays");if(i)return JSON.parse(i)}catch{}return["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"]})(),Lb={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.cloudflare.com:3478"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Yp=()=>Object.assign({debug:0,config:Lb},window.RACER_PEER||{});function Zp(i,t,e,n){let s=new TextEncoder,r=new TextDecoder,o=null,a=new Uint8Array(0),c=!1,l=!1,h=0,u=(...p)=>{let m=0;for(let v of p)m+=v.length;let _=new Uint8Array(m),x=0;for(let v of p)_.set(v,x),x+=v.length;return _},f=p=>{let m=s.encode(p),_=new Uint8Array(m.length+2);return _[0]=m.length>>8,_[1]=m.length&255,_.set(m,2),_},d=(p,m)=>{let _=[p],x=m.length;do{let v=x%128;x=Math.floor(x/128),x>0&&(v|=128),_.push(v)}while(x>0);return u(new Uint8Array(_),m)},g=()=>{l||(l=!0,clearInterval(h),n("close"))},y={pub(p,m){if(c&&!l)try{o.send(d(48,u(f(p),s.encode(m))))}catch{}},sub(p){if(c&&!l)try{o.send(d(130,u(new Uint8Array([0,1]),f(p),new Uint8Array([0]))))}catch{}},close(){if(!l){l=!0,clearInterval(h);try{c&&o.send(new Uint8Array([224,0])),o.close()}catch{}}}};try{o=new WebSocket(i,"mqtt")}catch{return setTimeout(g,0),y}return o.binaryType="arraybuffer",o.onopen=()=>{try{o.send(d(16,u(f("MQTT"),new Uint8Array([4,2|(e?4:0),0,30]),f(t),...e?[f(e[0]),f(e[1])]:[])))}catch{g()}},o.onmessage=p=>{for(a=u(a,new Uint8Array(p.data));!(a.length<2);){let m=1,_=0,x=1,v=!1;for(;x<a.length&&x<5;x++)if(_+=(a[x]&127)*m,m*=128,!(a[x]&128)){v=!0,x++;break}if(!v||a.length<x+_)break;let w=a[0],M=a.slice(x,x+_);if(a=a.slice(x+_),w>>4===2)if(M[1]===0)c=!0,h=setInterval(()=>{try{o.send(new Uint8Array([192,0]))}catch{}},12e3),n("open");else{try{o.close()}catch{}g()}else if(w>>4===3){let A=M[0]<<8|M[1];n("msg",r.decode(M.subarray(2,2+A)),r.decode(M.subarray(2+A+(w&6?2:0))))}}},o.onclose=g,o.onerror=g,y}var vo=class{constructor(){this.handlers={},this.links=new Map,this.isHost=!1,this.pid=null,this.code=null,this.link=null,this.n=0,this.cleanup=[],this.via=""}on(t,e){(this.handlers[t]=this.handlers[t]||[]).push(e)}off(t){delete this.handlers[t]}emit(t,...e){(this.handlers[t]||[]).forEach(n=>n(...e))}host(t=0){this.isHost=!0,this.pid="h";let e=this.code=String(1e5+Math.floor(Math.random()*9e5)),n=!1,s=!1,r=0,o=0,a=u=>{let f="p"+ ++this.n;u.pid=f,this.links.set(f,u),u.onmsg=d=>this.emit("msg",d,f),u.onclose=()=>{this.links.get(f)===u&&(this.links.delete(f),this.emit("leave",f))},this.emit("join",f)},c=()=>{n||s||(o===1||r===1)&&(n=!0,this.emit("open",e))},l=$p+e,h=[];for(let u of Cu){let f={},d=Zp(u,"rch"+e+Math.random().toString(36).slice(2,8),[l+"/X",JSON.stringify({bye:1})],(g,y,p)=>{if(g==="open")d.sub(l+"/H"),o=1,c();else if(g==="msg"){let m;try{m=JSON.parse(p)}catch{return}if(!m||!m.from)return;let _=f[m.from];if(m.syn){d.pub(l+"/"+m.from,JSON.stringify({ack:1}));return}if(m.bye){_&&(delete f[m.from],_.onclose());return}_||(_=f[m.from]={relay:1,send:x=>d.pub(l+"/"+m.from,JSON.stringify({d:x})),close(){d.pub(l+"/"+m.from,JSON.stringify({bye:1})),delete f[m.from]}},a(_)),m.d&&_.onmsg(m.d)}else for(let m in f){let _=f[m];delete f[m],_.onclose()}});h.push(d)}this.cleanup.push(()=>{for(let u of h)u.pub(l+"/X",JSON.stringify({bye:1})),u.close()}),setTimeout(()=>{r||(r=2,c())},3500),setTimeout(()=>{!n&&!s&&(s=!0,this.emit("error","Weder die Umleitung noch der Vermittlungsdienst sind erreichbar. Pr\xFCfe deine Internetverbindung."))},12e3);try{let u=this.peer=new _o(qp+e,Yp());u.on("open",()=>{r=1,c()}),u.on("error",f=>{if(r!==1){if(f&&f.type==="unavailable-id"&&!n&&t<4){s=!0,this.close(!0),this.host(t+1);return}r=2,c()}}),u.on("disconnected",()=>{try{u.reconnect()}catch{}}),u.on("connection",f=>{let d={send:y=>{try{f.send(JSON.stringify(y))}catch{}},close(){try{f.close()}catch{}}},g=!1;f.on("open",()=>{g=!0,a(d)}),f.on("data",y=>{if(g)try{d.onmsg(typeof y=="string"?JSON.parse(y):y)}catch{}}),f.on("close",()=>g&&d.onclose()),f.on("error",()=>g&&d.onclose())})}catch{r=2,c()}}join(t){this.isHost=!1,this.code=t;let e=!1,n=(d,g)=>{if(e){try{d.close()}catch{}return}e=!0,this.link=d,this.via=g,d.onmsg=y=>this.emit("msg",y,"h"),d.onclose=()=>this.emit("closed"),this.emit("connected")},s=d=>{e||(e=!0,this.emit("error",d))},r=$p+t,o="c"+Math.random().toString(36).slice(2,9),a=[],c=!1,l=0,h=()=>{if(!e){this.emit("status","Umleitung antwortet nicht, versuche die direkte Verbindung \u2026"),setTimeout(()=>s("Kein Spiel mit diesem Code gefunden \u2013 weder \xFCber die Umleitung noch direkt. Code pr\xFCfen oder ein anderes Netz versuchen."),9e3);try{let d=this.peer=new _o(Yp());d.on("error",g=>s(g&&g.type==="peer-unavailable"?"Kein Spiel mit diesem Code gefunden.":"Keine Verbindung m\xF6glich. Pr\xFCfe deine Internetverbindung.")),d.on("open",()=>{let g=d.connect(qp+t,{reliable:!0}),y=!1,p={send:m=>{try{g.send(JSON.stringify(m))}catch{}},close(){try{g.close()}catch{}}};g.on("open",()=>{y=!0,n(p,"direkt")}),g.on("data",m=>{if(y&&p.onmsg)try{p.onmsg(typeof m=="string"?JSON.parse(m):m)}catch{}}),g.on("close",()=>{y&&p.onclose&&p.onclose()}),g.on("error",()=>{y&&p.onclose&&p.onclose()})})}catch{s("Keine Verbindung m\xF6glich.")}}},u=0,f=()=>{if(!c){c=!0,clearTimeout(u);for(let d of a)try{d.close()}catch{}h()}};Cu.forEach((d,g)=>{let y=!1,p={relay:1,send:_=>m.pub(r+"/H",JSON.stringify({from:o,d:_})),close(){m.pub(r+"/H",JSON.stringify({from:o,bye:1})),m.close()}},m=Zp(d,"rcc"+o+g,[r+"/H",JSON.stringify({from:o,bye:1})],(_,x,v)=>{if(_==="open"){if(c)return;m.sub(r+"/"+o),m.sub(r+"/X");let w=()=>{!y&&!c&&m.pub(r+"/H",JSON.stringify({from:o,syn:1}))};setTimeout(w,150),setTimeout(w,1200),setTimeout(w,2600),setTimeout(w,4200)}else if(_==="msg"){let w;try{w=JSON.parse(v)}catch{return}if(!w)return;if(w.ack){if(!y&&!c){y=!0,c=!0,clearTimeout(u);for(let M of a)if(M!==m)try{M.close()}catch{}n(p,"Umleitung")}return}if(!y)return;if(w.bye){m.close(),p.onclose&&p.onclose();return}w.d&&p.onmsg&&p.onmsg(w.d)}else y?p.onclose&&p.onclose():!c&&++l>=Cu.length&&f()});a.push(m)}),u=setTimeout(f,6e3),this.cleanup.push(()=>{for(let d of a)try{d.close()}catch{}})}send(t){if(this.isHost)for(let e of this.links.values())e.send(t);else this.link&&this.link.send(t)}sendTo(t,e){let n=this.links.get(t);n&&n.send(e)}relay(t,e){for(let[n,s]of this.links)n!==e&&s.send(t)}close(t){try{this.link&&this.link.close()}catch{}for(let e of this.links.values())try{e.close()}catch{}for(let e of this.cleanup)try{e()}catch{}this.cleanup=[];try{this.peer&&this.peer.destroy()}catch{}this.links.clear(),this.link=null,this.peer=null,t||(this.handlers={})}};var Ge=(i,t=document)=>t.querySelector(i),hn=Ih,Pu=class{constructor(){this.touchMode=Jd(),this.settings=Object.assign({quality:this.touchMode?"mittel":"hoch",style:"retro",music:.5,sfx:.8,camDist:6.2,autoGas:!0,name:"",char:"rocco",kart:null,bindings:null},es("racer.settings",{})),xh(this.settings.style!=="modern"),this.settings.kart=je(this.settings.kart),this.settings.bindings=Rh(this.settings.bindings),he.setBindings(this.settings.bindings),ae.setVolumes(this.settings.sfx,this.settings.music);let t=Ge("#c");this.renderer=new Ir({canvas:t,antialias:this.settings.quality!=="niedrig",powerPreference:"high-performance"}),this.renderer.toneMapping=$s,this.renderer.toneMappingExposure=1.05,this.applyQuality(),dp(this.renderer),this.race=null,this.menuEl=Ge("#menu"),this.acc=0,this.last=performance.now(),this._buildShowroom(),this._bindGlobal(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.title(),requestAnimationFrame(e=>this.loop(e))}applyQuality(){let t=this.settings.quality,e=window.devicePixelRatio||1,n=this.settings.style!=="modern";if(n){let s=t==="hoch"?480:t==="mittel"?400:320;this.renderer.setPixelRatio(Math.min(e,s/Math.max(240,window.innerHeight))),this.renderer.toneMapping=$r,this.renderer.toneMappingExposure=1}else this.renderer.setPixelRatio(t==="niedrig"?Math.min(e,1):t==="mittel"?Math.min(e,1.5):Math.min(e,2)),this.renderer.toneMapping=$s,this.renderer.toneMappingExposure=1.05;this.renderer.shadowMap.enabled=t==="hoch"&&!n,this.renderer.shadowMap.type=nh}saveSettings(){Zr("racer.settings",this.settings)}resize(){this.settings.style!=="modern"&&this.applyQuality(),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.showCam.aspect=window.innerWidth/window.innerHeight,this.showCam.updateProjectionMatrix()}_buildShowroom(){let t=this.show=new oi;t.background=new pt(1053207),t.fog=new qi(1053207,18,55),this.showCam=new Le(40,1,.1,200),t.add(new Qi(12572415,2759232,1.2));let e=new li(16777215,2.6);e.position.set(5,8,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),t.add(e);let n=new li(16767392,1.4);n.position.set(-6,3,-6),t.add(n);let s=new li(12572415,1.2);s.position.set(6,2,-5),t.add(s);let r=new ht(new Zt(3.4,3.6,.35,48),new wt({color:2764085,metalness:.5,roughness:.35}));r.position.y=-.18,r.receiveShadow=!0,t.add(r);let o=new ht(new an(3.45,.05,8,64),new ne({color:15212586}));o.rotation.x=Math.PI/2,o.position.y=0,t.add(o);let a=new ht(new gn(60,48),new wt({color:1382172,roughness:.55,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.y=-.36,a.receiveShadow=!0,t.add(a);for(let u=0;u<6;u++){let f=new ht(new te(6,.12,.5),new ne({color:16052712}));f.position.set(-12+u%3*12,9,-6+Math.floor(u/3)*10),t.add(f)}let c=(()=>{let u=document.createElement("canvas");u.width=256,u.height=32;let f=u.getContext("2d");for(let g=0;g<32;g++)for(let y=0;y<4;y++)f.fillStyle=(g+y)%2?"#1a1c22":"#d9d9d9",f.fillRect(g*8,y*8,8,8);let d=new Ws(u);return d.wrapS=ni,d.repeat.set(6,1),d.colorSpace=Pe,d})(),l=new ht(new xe(80,1.2),new ne({map:c}));l.position.set(0,2.2,-16),t.add(l);let h=new ht(new xe(80,20),new wt({color:1777189,roughness:.9}));h.position.set(0,8,-16.05),t.add(h),this.turn=new de,t.add(this.turn),this.setShowKart(this.settings.char)}setShowKart(t,e=this.settings.kart){let n=t+JSON.stringify(e||{});if(this.showKartId===n)return;this.showKartId=n;let s=le.find(o=>o.id===t)||le[0];this.turn.traverse(o=>{o.geometry&&o.geometry.dispose()}),this.turn.clear();let r=Qs(s,1,e);this.settings.style!=="modern"&&rs(r.root),r.root.scale.setScalar(1.25),r.root.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),this.turn.add(r.root)}renderShowroom(t){this._drag||(this.turn.rotation.y+=t*(this.showFocus?.18:.5));let e=performance.now()*2e-4,n=this.showFocus,s=n==="wheels"?[2.4,1.4,6.8,.5]:n==="wing"?[1.6,3,8.2,.9]:n?[1.6,2.3,8.6,.7]:[Math.sin(e)*1.2,2.4,7.8,.7];this._camT=this._camT||s.slice();for(let a=0;a<4;a++)this._camT[a]+=(s[a]-this._camT[a])*Math.min(1,t*4);this.showCam.position.set(this._camT[0],this._camT[1],this._camT[2]),this.showCam.lookAt(n?this.turn.position.x*.8:0,this._camT[3],0);let r=window.innerWidth>820,o=this.menuEl.querySelector(".garage");this.turn.position.x=r?o?2.9:2.2:0,this.turn.position.z=r?0:-1.5,this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.show,this.showCam)}loop(t){requestAnimationFrame(n=>this.loop(n));let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),this.race){let n=this.race,s=he.read("any").pause;for(let o of n.locals)o.device!=="any"&&(s=s||he.read(o.device).pause);if(this.locals0Pause(s)&&!n.ended&&this.menuEl.style.display==="none"&&!he.capturing&&this.togglePause(),!n.paused||n.mode==="online"){this.acc+=e;let o=1/60,a=0;for(;this.acc>=o&&a<6;)n.update(o),this.acc-=o,a++;a>=6&&(this.acc=0)}this.race&&this.race.render(this.renderer,e),this.menuNav()}else this.renderShowroom(e),he.pollCapture(),this.menuNav(),this.joinScreen&&this.joinScreen(e);he.endFrame()}locals0Pause(t){let e=t&&!this._pPrev;return this._pPrev=t,e}menuNav(){if(this.joinScreen)return;let t=Ge("#pause"),e=t.style.display==="flex"?t:this.menuEl.style.display!=="none"?this.menuEl:null;if(!e)return;let n=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],s=0,r=0;for(let w of n){let M=A=>w.buttons[A]&&w.buttons[A].pressed;Math.abs(w.axes[0]||0)>.6&&(s=Math.sign(w.axes[0])),Math.abs(w.axes[1]||0)>.6&&(r=Math.sign(w.axes[1])),M(12)&&(r=-1),M(13)&&(r=1),M(14)&&(s=-1),M(15)&&(s=1)}let o=this._navAx||[0,0];this._navAx=[s,r];let a=he.pressed("ArrowUp")||r<0&&o[1]>=0,c=he.pressed("ArrowDown")||r>0&&o[1]<=0,l=he.pressed("ArrowLeft")||s<0&&o[0]>=0,h=he.pressed("ArrowRight")||s>0&&o[0]<=0,u=this.padButtonEdge(0),f=this.padButtonEdge(1),d=he.pressed("Escape")&&!this.race;if(he.capturing||performance.now()<(this.navBlock||0)||!(a||c||l||h||u||f||d)||document.activeElement&&document.activeElement.tagName==="INPUT"&&!(u||f))return;let g=Array.from(e.querySelectorAll("button:not([disabled])")).filter(w=>w.offsetParent!==null);if(!g.length)return;let y=g.indexOf(document.activeElement);if(f||d){let w=e.querySelector("[data-back]");w&&w.click();return}if(u){y>=0?g[y].click():g[0].focus();return}if(y<0){(e.querySelector("button.primary:not([disabled])")||g[0]).focus();return}let p=g[y].getBoundingClientRect(),m=p.left+p.width/2,_=p.top+p.height/2,x=-1,v=1e9;g.forEach((w,M)=>{if(M===y)return;let A=w.getBoundingClientRect(),L=A.left+A.width/2,b=A.top+A.height/2,E=L-m,R=b-_,k=!1;if(a&&(k=R<-8),c&&(k=R>8),l&&(k=E<-8),h&&(k=E>8),!k)return;let O=a||c?Math.abs(R)+Math.abs(E)*2:Math.abs(E)+Math.abs(R)*2;O<v&&(v=O,x=M)}),x>=0&&(g[x].focus(),g[x].scrollIntoView({block:"nearest"}),ae.play("click",.6))}padButtonEdge(t){let n=(navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[]).some(r=>r.buttons[t]&&r.buttons[t].pressed);this._pb=this._pb||{};let s=n&&!this._pb[t];return this._pb[t]=n,s}_bindGlobal(){let t=Ge("#menu");t.addEventListener("pointerdown",s=>{s.target===t&&!this.race&&(this._drag={x:s.clientX},t.setPointerCapture&&t.setPointerCapture(s.pointerId))}),t.addEventListener("pointermove",s=>{this._drag&&(this.turn.rotation.y+=(s.clientX-this._drag.x)*.012,this._drag.x=s.clientX)});let e=()=>{this._drag=null};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),Ge("#fsBtn").addEventListener("click",()=>this.toggleFullscreen());let n=()=>{ae.init(),!this.race&&!this._menuMusic&&(this._menuMusic=!0,ae.startMusic("menu",112))};window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),document.querySelectorAll("#touch [data-t]").forEach(s=>{let r=s.dataset.t,o=c=>{c.preventDefault(),cn[r]=!0,s.classList.add("on"),r==="pause"&&this.togglePause()},a=c=>{c.preventDefault(),cn[r]=!1,s.classList.remove("on")};s.addEventListener("pointerdown",c=>{s.setPointerCapture&&s.setPointerCapture(c.pointerId),o(c)}),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),s.addEventListener("lostpointercapture",a)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.race&&!this.race.paused&&this.race.mode!=="online"&&this.togglePause()})}toggleFullscreen(){let t=document;if(!t.fullscreenElement&&!t.webkitFullscreenElement){let e=t.documentElement,n=e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen&&e.webkitRequestFullscreen();n&&n.then&&n.then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}else(t.exitFullscreen||t.webkitExitFullscreen).call(t)}screen(t,e=""){this.joinScreen=null,this.menuEl.className="menu "+e,this.menuEl.innerHTML=t,this.menuEl.style.display="flex";let n=this.menuEl.querySelector("[autofocus]")||this.menuEl.querySelector("button.primary");n&&!this.touchMode&&setTimeout(()=>n.focus(),30),this.menuEl.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>ae.play("select",.8)))}on(t,e){this.menuEl.querySelectorAll(t).forEach(n=>n.addEventListener("click",s=>e(n,s)))}hideMenu(){this.menuEl.style.display="none",this.menuEl.innerHTML=""}title(){this.endRace(),this.mode=null,this.split=!1,this.gp=null,this.players=null,this.screen(`
      <div class="panel title">
        <div class="logo"><i class="lg-check"></i><span>RACER</span><small>Kart Grand Prix</small></div>
        <div class="col">
          <button class="btn primary" data-a="gp">${Lt("cup")}Grand Prix</button>
          <button class="btn" data-a="vs">${Lt("flag")}Einzelrennen</button>
          <button class="btn" data-a="tt">${Lt("watch")}Zeitfahren</button>
          <button class="btn" data-a="split">${Lt("pad")}Splitscreen<small>2\u20134 Spieler</small></button>
          <button class="btn" data-a="online">${Lt("globe")}Online mit Code</button>
          <div class="row2"><button class="btn ghost" data-a="garage">${Lt("wrench")}Garage</button><button class="btn ghost" data-a="settings">${Lt("gear")}Einstellungen</button></div>
        </div>
        <div class="hint">${this.touchMode?"Tipp: Querformat + Vollbild f\xFCr das beste Erlebnis":this.keyHint("kb")}</div>
      </div>`,"left"),this.on("[data-a]",t=>{let e=t.dataset.a;e==="gp"||e==="vs"||e==="tt"?(this.mode=e,this.pickChar(n=>{this.players=[{char:n,device:"any",name:this.settings.name||"Du",cfg:this.settings.kart}],e==="tt"?this.pickTrack(150):this.pickCC()})):e==="garage"?this.garage(this.settings.char,this.settings.kart,n=>{this.settings.kart=n,this.saveSettings(),this.title()},()=>this.title()):e==="split"?this.splitJoin():e==="online"?this.onlineMenu():e==="settings"&&this.settingsScreen()})}pickChar(t,e="Fahrer w\xE4hlen",n=()=>this.title()){let s=this.settings.char,r=o=>'<i class="bar"><b style="width:'+o*20+'%"></b></i>';this.screen(`
      <div class="panel wide">
        <h2>${e}</h2>
        <div class="chars">${le.map(o=>`
          <button class="card char ${o.id===s?"sel":""}" data-c="${o.id}" style="--c:${o.color}">
            <div class="swatch"><span>${o.name[0]}</span></div>
            <div class="cn">${o.name}</div><div class="cd">${o.desc}</div>
            <div class="stats"><label>Tempo</label>${r(o.stats.speed)}<label>Beschl.</label>${r(o.stats.accel)}<label>Handling</label>${r(o.stats.handling)}<label>Gewicht</label>${r(o.stats.weight)}</div>
          </button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn" data-garage>${Lt("wrench")}Garage</button><button class="btn primary" data-ok>Weiter${Lt("arrowR")}</button></div>
      </div>`,"left"),this.setShowKart(s),this.on("[data-garage]",()=>{this.settings.char=s,this.saveSettings(),this.garage(s,this.settings.kart,o=>{this.settings.kart=o,this.saveSettings(),this.pickChar(t,e,n)},()=>this.pickChar(t,e,n))}),this.on(".char",o=>{s=o.dataset.c,this.setShowKart(s),this.menuEl.querySelectorAll(".char").forEach(a=>a.classList.toggle("sel",a===o))}),this.menuEl.querySelectorAll(".char").forEach(o=>o.addEventListener("focus",()=>this.setShowKart(o.dataset.c))),this.on("[data-back]",n),this.on("[data-ok]",()=>{this.settings.char=s,this.saveSettings(),t(s)}),this.menuEl.querySelectorAll(".char").forEach(o=>o.addEventListener("dblclick",()=>{this.settings.char=o.dataset.c,this.saveSettings(),t(o.dataset.c)}))}pickCC(t){this.screen(`
      <div class="panel">
        <h2>Hubraum</h2>
        <div class="col">
          ${[50,100,150].map(e=>`<button class="btn ${e===100?"primary":""}" data-cc="${e}">${Ri[e].label}<small>${e===50?"Gem\xFCtlich":e===100?"Ausgewogen":"Volle Kanne"}</small></button>`).join("")}
        </div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.split?this.splitMode():this.title()),this.on("[data-cc]",e=>{this.cc=+e.dataset.cc,t?t(this.cc):this.mode==="gp"?this.pickCup():this.pickTrack(this.cc)})}pickCup(){let t=es("racer.cups",{});this.screen(`
      <div class="panel">
        <h2>Cup w\xE4hlen</h2>
        <div class="col">${mh.map(e=>`<button class="btn primary" data-cup="${e.id}">${Lt("cup")}${e.name}<small>${e.tracks.map(n=>hi.find(s=>s.id===n).name).join(" \xB7 ")}${t[e.id+this.cc]?" \xB7 Bestes: "+t[e.id+this.cc]+".":""}</small></button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.pickCC()),this.on("[data-cup]",e=>{let n=mh.find(s=>s.id===e.dataset.cup);this.gp={cup:n,idx:0,points:{},cc:this.cc,history:[]},this.startRace({mode:"gp",trackId:n.tracks[0],cc:this.cc})})}pickTrack(t,e){this.screen(`
      <div class="panel wide">
        <h2>Strecke w\xE4hlen ${this.mode==="tt"?"\xB7 Zeitfahren 150 ccm":""}</h2>
        <div class="tracks">${hi.map(n=>{let s=Ys[n.theme],r=es("racer.ghost2."+n.id+"."+t,null);return`<button class="card track" data-t="${n.id}" style="--a:${s.sky[0]};--b:${s.sky[2]}">
            <canvas width="200" height="120" data-map="${n.id}"></canvas>
            <div class="cn">${n.name}</div>
            <div class="cd">${this.mode==="tt"?r?"Rekord "+Un(r.time):"Noch kein Rekord":n.closed===!1?"Von Start bis Ziel":n.laps+" Runden"}</div>
            <span class="tag">${n.closed===!1?"Etappe":"Rundkurs"}</span>
          </button>`}).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll("[data-map]").forEach(n=>Db(n,hi.find(s=>s.id===n.dataset.map))),this.on("[data-back]",()=>this.mode==="tt"?this.title():this.pickCC()),this.on("[data-t]",n=>e?e(n.dataset.t):this.startRace({mode:this.mode,trackId:n.dataset.t,cc:t}))}settingsScreen(){let t=this.settings,e=(n,s,r)=>`<div class="seg" data-key="${n}">${s.map((o,a)=>`<button class="btn sm ${t[n]===o?"on":""}" data-v="${o}">${r[a]}</button>`).join("")}</div>`;this.screen(`
      <div class="panel">
        <h2>Einstellungen</h2>
        <div class="form">
          <label>Grafikstil</label>${e("style",["retro","modern"],["N64-Retro","Modern"])}
          <label>Grafik</label>${e("quality",["niedrig","mittel","hoch"],["Niedrig","Mittel","Hoch"])}
          <label>Kamera</label>${e("camDist",[5.2,6.2,7.6],["Nah","Normal","Weit"])}
          <label>Auto-Gas (Touch)</label>${e("autoGas",[!0,!1],["An","Aus"])}
          <label>Musik</label><input type="range" min="0" max="1" step="0.05" value="${t.music}" data-vol="music">
          <label>Effekte</label><input type="range" min="0" max="1" step="0.05" value="${t.sfx}" data-vol="sfx">
          <label>Name (Online)</label><input type="text" maxlength="14" value="${hn(t.name)}" placeholder="Dein Name" data-name>
        </div>
        <div class="keys">
          <b>Tastatur</b> ${this.keyHint("kb")}<br>
          <b>Controller</b> ${this.keyHint("pad")}<br>
          <b>Drift-Turbo</b> Drift halten + lenken \u2192 Funken blau \u2192 orange \u2192 lila, loslassen = Boost
        </div>
        <div class="row"><button class="btn" data-binds>${Lt("pad")}Tastenbelegung \xE4ndern</button><button class="btn primary" data-back>${Lt("check")}Fertig</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll(".seg").forEach(n=>n.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>{let r=n.dataset.key,o=s.dataset.v;o=o==="true"?!0:o==="false"?!1:isNaN(+o)?o:+o,t[r]=o,n.querySelectorAll("button").forEach(a=>a.classList.toggle("on",a===s)),(r==="quality"||r==="style")&&(r==="style"&&(xh(o!=="modern"),Sp(),this._thumbs=null,this.showKartId=null,this.setShowKart(this.settings.char)),this.applyQuality(),this.resize()),this.saveSettings()}))),this.menuEl.querySelectorAll("[data-vol]").forEach(n=>n.addEventListener("input",()=>{t[n.dataset.vol]=+n.value,ae.setVolumes(t.sfx,t.music),this.saveSettings()})),Ge("[data-name]",this.menuEl).addEventListener("input",n=>{t.name=n.target.value.trim(),this.saveSettings()}),this.on("[data-back]",()=>this.title()),this.on("[data-binds]",()=>this.bindScreen("kb",()=>this.settingsScreen()))}keyHint(t){let e=this.settings.bindings[t],n=s=>hn(e[s].map(so).slice(0,2).join("/")||"\u2013");return`Gas ${n("gas")} \xB7 Bremse ${n("brake")} \xB7 Lenken ${n("left")} ${n("right")} \xB7 Drift ${n("drift")} \xB7 Item ${n("item")} \xB7 Pause ${n("pause")}`}bindScreen(t,e){let n=this.settings.bindings,s=t==="pad",r=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],o=s?r.length?"Erkannt: "+r.map(a=>hn(a.id.replace(/\(.*?\)/g,"").trim().slice(0,40))).join(", ")+" \xB7 gilt f\xFCr alle Controller":"Kein Controller erkannt \u2013 dr\xFCck eine Taste am Controller.":t==="kb"?"Gilt f\xFCr Einzelspieler, Online und das Men\xFC. Maustasten und Mausrad gehen auch.":"Gilt f\xFCr den Splitscreen. Beitreten mit Drift- oder Item-Taste.";this.screen(`
      <div class="panel wide binds">
        <h2>Tastenbelegung</h2>
        <div class="seg tabs">${Ah.map(([a,c])=>`<button class="btn sm ${a===t?"on":""}" data-prof="${a}">${c}</button>`).join("")}</div>
        <p class="hint">${o}</p>
        <div class="bgrid">${wh.map(([a,c])=>{let l=n[t][a];return`<div class="brow ${l.length?"":"missing"}"><span>${c}${l.length?"":" <small>\u2013 nicht belegt!</small>"}</span>${Array.from({length:ja},(h,u)=>`<button class="btn sm bind ${l[u]?"":"empty"}" data-bind="${a}:${u}">${l[u]?hn(so(l[u])):"+"}</button>`).join("")}</div>`}).join("")}</div>
        <p class="hint" data-msg>Feld anklicken, dann ${s?"Controller-Taste oder Stick":"Taste, Maustaste oder Mausrad"} dr\xFCcken \xB7 Esc = abbrechen \xB7 Entf = Feld leeren</p>
        <div class="row"><button class="btn ghost" data-reset>${Lt("reset")}Standard (${hn(Ah.find(a=>a[0]===t)[1])})</button><button class="btn primary" data-back>${Lt("check")}Fertig</button></div>
      </div>`,"left"),this.on("[data-prof]",a=>this.bindScreen(a.dataset.prof,e)),this.on("[data-back]",()=>{he.cancelCapture(),e()}),this.on("[data-reset]",()=>{n[t]=Qa(Ka[t]),he.setBindings(n),this.saveSettings(),this.bindScreen(t,e)}),this.on("[data-bind]",a=>{if(he.capturing)return;let[c,l]=a.dataset.bind.split(":"),h=+l;a.textContent=s?"Controller\u2026":"Dr\xFCcken\u2026",a.classList.add("wait"),he.capture(s?"pad":"kb",u=>{this.navBlock=performance.now()+400;let f="";if(u!==null){let g=n[t][c];if(u==="")h<g.length&&g.splice(h,1);else{for(let[p,m]of wh){if(p===c)continue;let _=n[t][p].indexOf(u);_>=0&&(n[t][p].splice(_,1),f=`${so(u)} war bei \xAB${m}\xBB \u2013 dort entfernt.`)}let y=g.indexOf(u);y>=0&&g.splice(y,1),h<g.length?g[h]=u:g.push(u),g.length=Math.min(g.length,ja)}he.setBindings(n),this.saveSettings()}if(this.bindScreen(t,e),f){let g=Ge("[data-msg]",this.menuEl);g&&(g.textContent=f,g.classList.add("warn"))}let d=this.menuEl.querySelector(`[data-bind="${c}:${h}"]`);d&&!this.touchMode&&d.focus()})})}thumb(t,e,n){let s=t+JSON.stringify(e)+n;if(this._thumbs=this._thumbs||new Map,this._thumbs.has(s))return this._thumbs.get(s);if(!this._thumbScene){let y=this._thumbScene=new oi;y.background=new pt(1382173),y.add(new Qi(14542591,3158844,1.4));let p=new li(16777215,2.4);p.position.set(4,6,5),y.add(p);let m=new ht(new gn(4,32),new wt({color:2369327,roughness:.6}));m.rotation.x=-Math.PI/2,y.add(m),this._thumbCam=new Le(32,16/10,.1,50)}let r=le.find(y=>y.id===t)||le[0],o=Qs(r,1,e);this.settings.style!=="modern"&&rs(o.root),this._thumbScene.add(o.root);let a=this._thumbCam;n==="wheels"?(a.position.set(3.2,1.1,2.6),a.lookAt(0,.45,.35)):n==="wing"?(a.position.set(-2.8,2.2,-4),a.lookAt(0,.9,-.6)):(a.position.set(3.6,2.4,4.4),a.lookAt(0,.6,0));let c=this.renderer,l=192,h=120;c.setScissorTest(!1),c.setViewport(0,0,l,h),c.render(this._thumbScene,a);let u=document.createElement("canvas");u.width=l,u.height=h;let f=c.getPixelRatio(),d=c.domElement;u.getContext("2d").drawImage(d,0,d.height-h*f,l*f,h*f,0,0,l,h);let g=u.toDataURL("image/jpeg",.85);return this._thumbScene.remove(o.root),o.root.traverse(y=>{y.geometry&&y.geometry.dispose()}),this._thumbs.set(s,g),g}garage(t,e,n,s){let r=je(e),o=this._garageTab||"chassis",a=le.find(f=>f.id===t)||le[0],c=je(e),l={speed:"Tempo",accel:"Beschl.",handling:"Handling",weight:"Gewicht",offroad:"Gel\xE4nde"},h=f=>Object.keys(f).map(d=>`<em class="${f[d]>0?"up":"down"}">${l[d]} ${f[d]>0?"+":"\u2212"}${Math.abs(f[d])}</em>`).join("")||"<em>neutral</em>",u=()=>{this._garageTab=o,this.showFocus=o;let f=Yr(a,r),d=Yr(a,c),g=[["chassis","Chassis"],["wheels","R\xE4der"],["wing","Heck"],["paint","Farben"]],y;if(o==="paint"){let p=(m,_,x)=>`<div class="paintrow"><label>${_}</label><div class="paints">${Zs.map(v=>`<button class="paint ${v.id==="auto"?"auto":""} ${r[m]===v.id?"sel":""}" data-pk="${m}" data-pv="${v.id}" style="--c:${v.id==="auto"?x:v.id};--c2:${x}" title="${v.id==="auto"?"Standard":v.name}"></button>`).join("")}</div></div>`;y=p("paint","Lack",a.color)+p("accent","Akzent",a.accent)+p("rim","Felgen",r.accent==="auto"?a.accent:r.accent)}else y=`<div class="parts">${Vn[o].map(p=>`<button class="card part ${r[o]===p.id?"sel":""}" data-part="${p.id}"><img alt="" src="${this.thumb(a.id,{...r,[o]:p.id},o)}"><div class="cn">${p.name}</div><div class="dl">${h(p.d)}</div></button>`).join("")}</div>`;this.screen(`
        <div class="panel wide garage">
          <h2>Garage <span class="sub">${a.name}</span></h2>
          <div class="seg tabs">${g.map(([p,m])=>`<button class="btn sm ${p===o?"on":""}" data-tab="${p}">${m}</button>`).join("")}</div>
          ${y}
          <div class="gstats">${Zd.map(([p,m])=>{let _=f[p]-d[p];return`<label>${m}</label><i class="bar6"><b style="width:${f[p]/6*100}%"></b>${_?`<u class="${_>0?"up":"down"}">${_>0?"+":"\u2212"}${Math.abs(_)}</u>`:""}</i>`}).join("")}</div>
          <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn" data-rnd>${Lt("dice")}Zufall</button><button class="btn" data-std>${Lt("reset")}Standard</button><button class="btn primary" data-ok>${Lt("check")}\xDCbernehmen</button></div>
        </div>
        <div class="garage-hint">Kart mit der Maus oder dem Finger drehen</div>`,"left"),this.setShowKart(a.id,r),this.on("[data-tab]",p=>{o=p.dataset.tab,u()}),this.on("[data-part]",p=>{r={...r,[o]:p.dataset.part},u();let m=this.menuEl.querySelector(`[data-part="${p.dataset.part}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-pk]",p=>{r={...r,[p.dataset.pk]:p.dataset.pv},u();let m=this.menuEl.querySelector(`[data-pk="${p.dataset.pk}"][data-pv="${p.dataset.pv}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-rnd]",()=>{let p=m=>m[Math.floor(Math.random()*m.length)].id;r=je({chassis:p(Vn.chassis),wheels:p(Vn.wheels),wing:p(Vn.wing),paint:p(Zs),accent:p(Zs),rim:p(Zs)}),u()}),this.on("[data-std]",()=>{r=je({}),u()}),this.on("[data-back]",()=>{this.showFocus=null,this.setShowKart(a.id,this.settings.kart),s()}),this.on("[data-ok]",()=>{this.showFocus=null,n(je(r))})};u()}splitJoin(t=!1){this.split=!0,this._jk||(this._jk=!0,window.addEventListener("keydown",c=>{this.joinScreen&&(c.code==="Space"||c.code==="Enter")&&c.preventDefault()},!0)),document.activeElement&&document.activeElement.blur(),(!t||!this.splitSlots)&&(this.splitSlots=[]);let e=this.splitSlots,n={kb1:"Tastatur links",kb2:"Tastatur rechts"},s=c=>n[c]||"Controller "+(+c.slice(2)+1);this.screen(`
      <div class="panel wide">
        <h2>Splitscreen \xB7 Spieler beitreten</h2>
        <p class="hint">Controller: <b>A</b> dr\xFCcken \xB7 Tastatur links: <b>${hn(he.joinHint("kb1"))}</b> \xB7 Tastatur rechts: <b>${hn(he.joinHint("kb2"))}</b><br>Fahrer mit Lenken links/rechts wechseln, mit Drift/Gas best\xE4tigen. \u{1F527} = Garage f\xFCr diesen Spieler.</p>
        <div class="slots">${[0,1,2,3].map(c=>`<div class="slot" data-s="${c}"><div class="sn">Spieler ${c+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div></div>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn primary" data-ok disabled>Weiter${Lt("arrowR")}</button></div>
      </div>`,"left");let r=()=>{[0,1,2,3].forEach(l=>{let h=this.menuEl.querySelector(`[data-s="${l}"]`),u=e[l];if(!u){h.className="slot",h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div>`;return}let f=le[u.ci];h.className="slot joined"+(u.ready?" ready":""),h.style.setProperty("--c",f.color),h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sw"><button class="arr" data-l="${l}">${Lt("arrowL")}</button><span>${f.name}</span><button class="arr" data-r="${l}">${Lt("arrowR")}</button></div><div class="sd">${s(u.device)}</div><div class="sr">${u.ready?"\u2713 BEREIT":"Best\xE4tigen = bereit"}</div><div class="srow"><button class="btn sm" data-g="${l}" title="Garage">${Lt("wrench")}</button><button class="btn sm" data-x="${l}">${u.ready?"Nicht bereit":"Bereit"}</button></div>`});let c=e.length>=1&&e.every(l=>l.ready)&&e.length>=2;Ge("[data-ok]",this.menuEl).disabled=!c,this.menuEl.querySelectorAll("[data-l]").forEach(l=>l.onclick=()=>a(+l.dataset.l,-1)),this.menuEl.querySelectorAll("[data-r]").forEach(l=>l.onclick=()=>a(+l.dataset.r,1)),this.menuEl.querySelectorAll("[data-x]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.x];h.ready=!h.ready,r()}),this.menuEl.querySelectorAll("[data-g]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.g];this.garage(le[h.ci].id,h.cfg,u=>{h.cfg=u,h.ready=!1,this.splitJoin(!0)},()=>this.splitJoin(!0))})},o=(c,l)=>e.some((h,u)=>u!==l&&h.ci===c),a=(c,l)=>{let h=e[c];if(!h||h.ready)return;let u=h.ci;do u=(u+l+le.length)%le.length;while(o(u,c));h.ci=u,this.setShowKart(le[u].id,h.cfg),r(),ae.play("click")};r(),this.on("[data-back]",()=>{this.split=!1,this.title()}),this.on("[data-ok]",()=>{this.players=e.map((c,l)=>({char:le[c.ci].id,device:c.device,name:"P"+(l+1),cfg:c.cfg})),this.splitMode()}),this.joinScreen=()=>{for(let c of he.pollJoin()){if(e.find(h=>h.device===c)||e.length>=4)continue;let l=0;for(;o(l,-1);)l++;e.push({device:c,ci:l,ready:!1,wait:.25,cfg:e.length===0?je(this.settings.kart):je({})}),ae.play("select"),r()}e.forEach((c,l)=>{if(c.wait>0){c.wait-=1/60,he.pollEdge(c.device);return}let h=he.pollEdge(c.device);h.left&&a(l,-1),h.right&&a(l,1),h.ok&&!c.ready?(c.ready=!0,ae.play("select"),r()):h.back&&c.ready&&(c.ready=!1,r())}),e.length>=2&&e.every(c=>c.ready)&&he.pressed("Space")===!1&&this.padButtonEdge(9)&&Ge("[data-ok]",this.menuEl).click()}}splitMode(){this.screen(`
      <div class="panel">
        <h2>Splitscreen \xB7 ${this.players.length} Spieler</h2>
        <div class="col">
          <button class="btn primary" data-m="gp">${Lt("cup")}Grand Prix</button>
          <button class="btn" data-m="vs">${Lt("flag")}Einzelrennen</button>
        </div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.splitJoin(!0)),this.on("[data-m]",t=>{this.mode=t.dataset.m,this.pickCC()})}startRace(t){this.hideMenu(),this.endRace(),ae.init(),ae.stopMusic(),this._menuMusic=!1,he.autoGas=this.touchMode&&this.settings.autoGas&&!this.split;let e=this.players||[{char:this.settings.char,device:"any",name:"Du",cfg:this.settings.kart}],n=null;if(t.mode==="gp"&&this.gp&&this.gp.idx>0){let r=this.gp.points;n=le.map(o=>o.id).sort((o,a)=>(r[o]||0)-(r[a]||0))}let s=this.split&&e.length>1;this.race=new sc(this,{mode:t.mode,trackId:t.trackId,cc:t.cc,players:s?e:[e[0]],aiCount:t.mode==="tt"?0:8-(s?e.length:1),gridOrder:n,onEnd:r=>this.raceEnded(r),net:t.net,onlineKarts:t.onlineKarts,myPid:t.myPid}),this.lastRace=t,Ge("#touch").style.display=this.touchMode&&!s?"block":"none",Ge("#touch").classList.toggle("autogas",he.autoGas),Ge("#fsBtn").classList.add("inrace"),document.body.classList.add("racing")}endRace(){this.race&&(this.race.dispose(),this.race=null),Ge("#touch").style.display="none",Ge("#pause").style.display="none",Ge("#fsBtn").classList.remove("inrace"),document.body.classList.remove("racing"),Object.keys(cn).forEach(t=>cn[t]=typeof cn[t]=="number"?0:!1)}togglePause(){let t=this.race;if(!t||t.ended)return;t.paused=!t.paused;let e=Ge("#pause");if(!t.paused){e.style.display="none";return}e.style.display="flex";let n=t.mode==="online";e.innerHTML=`<div class="panel">
      <h2>Pause</h2>
      <div class="col">
        <button class="btn primary" data-p="go">${Lt("play")}Weiter</button>
        ${n?"":`<button class="btn" data-p="restart">${Lt("reset")}Neustart</button>`}
        <button class="btn" data-p="fs">${Lt("full")}Vollbild</button>
        <button class="btn ghost" data-p="menu">${n?Lt("close")+"Rennen verlassen":Lt("home")+"Hauptmen\xFC"}</button>
      </div>
      ${n?'<p class="hint">Online l\xE4uft das Rennen weiter.</p>':""}</div>`,setTimeout(()=>{let s=e.querySelector(".primary");s&&!this.touchMode&&s.focus()},30),e.querySelectorAll("[data-p]").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.p;if(ae.play("select"),r==="go")this.togglePause();else if(r==="fs")this.toggleFullscreen();else if(r==="restart"){let o=this.lastRace;this.startRace(o)}else r==="menu"&&(n?this.leaveOnline():(this.gp=null,this.split=!1,this.players=null,this.title()))}))}raceEnded(t){let e=this.race;Ge("#touch").style.display="none",e.hudRoot.style.display="none",document.body.classList.remove("racing"),ae.stopEngines();let n=e.mode;if(n==="tt")return this.ttResults(t,e);if(n==="online")return this.onlineResults(t,e);n==="gp"&&t.forEach((a,c)=>{this.gp.points[a.char]=(this.gp.points[a.char]||0)+gh[c],a.pts=gh[c]});let s=t.map(a=>`<tr class="${a.local?"me":""}"><td class="rk r${Math.min(a.rank,4)}">${a.rank}.</td><td><i class="dot" style="background:${a.color}"></i>${hn(a.name)}${a.local&&this.split?" <small>("+hn(this.players[a.playerIndex].name)+")</small>":""}</td><td>${a.est?"~":""}${Un(a.time)}</td>${n==="gp"?`<td class="pts">+${a.pts}</td>`:""}</tr>`).join(""),r=n==="gp",o=r&&this.gp.idx>=this.gp.cup.tracks.length-1;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${s}</table>
        <div class="row">
          ${r?`<button class="btn primary" data-a="next">${o?Lt("cup")+"Siegerehrung":"Gesamtwertung"+Lt("arrowR")}</button>`:`<button class="btn primary" data-a="again">${Lt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button>`}
          <button class="btn ghost" data-a="menu">${Lt("home")}Men\xFC</button>
        </div>
      </div>`,"center"),this.on("[data-a]",a=>{let c=a.dataset.a;c==="again"?this.startRace(this.lastRace):c==="track"?(this.endRace(),this.pickTrack(this.cc)):c==="next"?this.gpStandings():(this.gp=null,this.split=!1,this.players=null,this.title())})}gpStandings(){let t=this.gp,e=t.idx>=t.cup.tracks.length-1,n=new Set((this.players||[]).map(o=>o.char)),s=le.map(o=>({c:o,p:t.points[o.id]||0})).sort((o,a)=>a.p-o.p),r=s.map((o,a)=>`<tr class="${n.has(o.c.id)?"me":""}"><td class="rk r${Math.min(a+1,4)}">${a+1}.</td><td><i class="dot" style="background:${o.c.color}"></i>${o.c.name}</td><td class="pts">${o.p}</td></tr>`).join("");if(e){let o=Math.min(...s.map((h,u)=>n.has(h.c.id)?u+1:99)),a=es("racer.cups",{}),c=t.cup.id+t.cc;(!a[c]||o<a[c])&&(a[c]=o,Zr("racer.cups",a)),this.endRace(),this.setShowKart(s[0].c.id);let l=`<div class="podium p${Math.min(o,4)}">${Lt(o<=3?"cup":"flag")}<b>${o<=3?o+".":""}</b></div>`;ae.play(o<=3?"finish":"lose"),this.screen(`
        <div class="panel wide results">
          ${l}
          <h2>${t.cup.name} \xB7 ${Ri[t.cc].label}</h2>
          <p class="big">${o<=3?`Du hast den ${o}. Platz geholt!`:`Platz ${o} \u2013 n\xE4chstes Mal klappt's!`}</p>
          <table class="res">${r}</table>
          <div class="row"><button class="btn primary" data-a="menu">${Lt("home")}Hauptmen\xFC</button></div>
        </div>`,"left"),this.on("[data-a]",()=>{this.gp=null,this.split=!1,this.players=null,this.title()});return}this.screen(`
      <div class="panel wide results">
        <h2>Gesamtwertung \xB7 Rennen ${t.idx+1}/${t.cup.tracks.length}</h2>
        <table class="res">${r}</table>
        <div class="row"><button class="btn primary" data-a="next">N\xE4chstes Rennen: ${hi.find(o=>o.id===t.cup.tracks[t.idx+1]).name}${Lt("arrowR")}</button><button class="btn ghost" data-a="menu">${Lt("close")}Aufgeben</button></div>
      </div>`,"center"),this.on("[data-a]",o=>{o.dataset.a==="next"?(t.idx++,this.startRace({mode:"gp",trackId:t.cup.tracks[t.idx],cc:t.cc})):(this.gp=null,this.split=!1,this.players=null,this.title())})}ttResults(t,e){let n=(t.laps||[]).map((s,r)=>`<tr><td>Runde ${r+1}</td><td>${Un(s)}</td></tr>`).join("");this.screen(`
      <div class="panel results">
        <h2>${t.record?"Neuer Rekord!":"Zeitfahren beendet"}</h2>
        <p class="big">${Un(t.time)}</p>
        ${t.prev?`<p class="hint">Bisher: ${Un(t.prev)} (${t.time<t.prev?"\u2212":"+"}${Math.abs(t.time-t.prev).toFixed(3)} s)</p>`:""}
        <table class="res">${n}</table>
        <p class="hint">${t.record?"Dein Geist f\xE4hrt beim n\xE4chsten Versuch mit.":"Fahr gegen deinen Geist!"}</p>
        <div class="row"><button class="btn primary" data-a="again">${Lt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button><button class="btn ghost" data-a="menu">${Lt("home")}Men\xFC</button></div>
      </div>`,"center"),this.on("[data-a]",s=>{let r=s.dataset.a;r==="again"?this.startRace(this.lastRace):r==="track"?(this.endRace(),this.pickTrack(150)):this.title()})}onlineMenu(t){this.split=!1;let e=this.settings,n=le.find(a=>a.id===e.char)||le[0];this.setShowKart(n.id),this.screen(`
      <div class="panel">
        <h2>Online mit Code</h2>
        ${t?`<p class="err">${hn(t)}</p>`:""}
        <div class="form">
          <label>Dein Name</label><input type="text" maxlength="14" value="${hn(e.name)}" placeholder="Name" data-name>
          <label>Fahrer</label><button class="btn sm" data-char style="--c:${n.color}">${n.name} \xE4ndern</button>
        </div>
        <div class="col">
          <button class="btn primary" data-a="host">${Lt("plus")}Spiel erstellen</button>
          <div class="join"><input type="text" inputmode="numeric" maxlength="6" placeholder="6-stelliger Code" data-code><button class="btn" data-a="join">Beitreten</button></div>
        </div>
        <p class="hint">Bis zu 8 Fahrer. Freie Pl\xE4tze f\xFCllt der Host mit KI auf. Braucht Internet.</p>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left");let s=Ge("[data-name]",this.menuEl);s.addEventListener("input",()=>{e.name=s.value.trim(),this.saveSettings()}),this.on("[data-char]",()=>this.pickChar(()=>this.onlineMenu(),"Fahrer w\xE4hlen",()=>this.onlineMenu())),this.on("[data-back]",()=>this.title());let r=()=>e.name||"Fahrer"+Math.floor(Math.random()*90+10);this.on('[data-a="host"]',()=>this.onlineHost(r()));let o=Ge("[data-code]",this.menuEl);o.addEventListener("keydown",a=>{a.key==="Enter"&&this.menuEl.querySelector('[data-a="join"]').click()}),this.on('[data-a="join"]',()=>{let a=o.value.replace(/\D/g,"");if(a.length!==6){o.classList.add("bad");return}this.onlineJoin(a,r())})}_netCommon(t){t.on("error",e=>{this.leaveOnline(e)})}onlineHost(t){let e=this.net=new vo;this.lobby={players:[{pid:"h",name:t,char:this.settings.char,cfg:this.settings.kart}],track:hi[0].id,cc:100,fill:!0,inRace:!1},this.myPid="h",this._netCommon(e),this.screen('<div class="panel"><h2>Spiel wird erstellt\u2026</h2><p class="hint">Verbinde mit dem Online-Server</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>',"left"),this.on("[data-back]",()=>this.leaveOnline()),e.on("open",()=>this.lobbyScreen()),e.on("msg",(n,s)=>{if(n.t==="hello"){if(this.lobby.inRace){e.sendTo(s,{t:"busy"});return}if(this.lobby.players.length>=8){e.sendTo(s,{t:"full"});return}let r=n.char;this.lobby.players.some(o=>o.char===r)&&(r=(le.find(o=>!this.lobby.players.some(a=>a.char===o.id))||le[0]).id),this.lobby.players.push({pid:s,name:String(n.name).slice(0,14),char:r,cfg:je(n.cfg)}),e.sendTo(s,{t:"welcome",pid:s}),this.broadcastLobby()}else if(n.t==="char"){let r=this.lobby.players.find(o=>o.pid===s);r&&!this.lobby.players.some(o=>o.char===n.char&&o!==r)&&(r.char=n.char),r&&n.cfg&&(r.cfg=je(n.cfg)),this.broadcastLobby()}else n.t==="ready"?(this.readySet&&this.readySet.add(s),this.checkGo()):n.t==="st"?this.race&&this.race.onNet(n):n.t==="ev"&&(e.relay(n,s),this.race&&this.race.onNet(n))}),e.on("leave",n=>{let s=this.lobby.players.find(r=>r.pid===n);if(this.lobby.players=this.lobby.players.filter(r=>r.pid!==n),this.race&&this.race.mode==="online"&&s){let r={t:"left",kid:"k_"+n};this.race.onNet(r),e.send(r),this.readySet&&(this.readySet.delete(n),this.checkGo())}this.broadcastLobby()}),e.host()}broadcastLobby(){!this.net||!this.net.isHost||(this.net.send({t:"lobby",lobby:this.lobby}),!this.race&&this.inLobby&&this.lobbyScreen())}onlineJoin(t,e){let n=this.net=new vo;this.lobby=null,this._netCommon(n),this.screen(`<div class="panel"><h2>Verbinde mit ${hn(t)}\u2026</h2><p class="hint st">Suche das Spiel \xFCber die Umleitung \u2026</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),n.on("connected",()=>n.send({t:"hello",name:e,char:this.settings.char,cfg:this.settings.kart})),n.on("status",s=>{let r=this.menuEl.querySelector(".panel .hint.st");r&&(r.textContent=s)}),n.on("closed",()=>this.leaveOnline(this.race||this.inLobby?"Verbindung zum Host verloren.":"Verbindung getrennt.")),n.on("msg",s=>{s.t==="welcome"?this.myPid=s.pid:s.t==="busy"?this.leaveOnline("Das Rennen l\xE4uft schon. Warte, bis es vorbei ist."):s.t==="full"?this.leaveOnline("Das Spiel ist voll (8 Fahrer)."):s.t==="lobby"?(this.lobby=s.lobby,this.race||this.lobbyScreen()):s.t==="start"?this.onlineStartRace(s):s.t==="go"?this.race&&(this.race.goReceived=!0):s.t==="back"?(this.endRace(),this.lobbyScreen()):this.race&&this.race.onNet(s)}),n.join(t)}lobbyScreen(){this.endRace(),this.inLobby=!0;let t=this.lobby,e=this.net.isHost,n=t.players.find(r=>r.pid===this.myPid);n&&this.setShowKart(n.char,n.cfg||this.settings.kart);let s=t.fill?Math.max(0,8-t.players.length):0;this.screen(`
      <div class="panel wide">
        <h2>Lobby</h2>
        <div class="code">Code <b>${hn(this.net.code)}</b> <button class="btn sm" data-copy>${Lt("copy")}Kopieren</button></div>
        <div class="lobby">
          <div class="plist">${t.players.map(r=>{let o=le.find(a=>a.id===r.char)||le[0];return`<div class="pl ${r.pid===this.myPid?"me":""}"><i class="dot" style="background:${o.color}"></i>${hn(r.name)} <small>${o.name}${r.pid==="h"?" \xB7 Host":""}</small></div>`}).join("")}
            ${s?`<div class="pl ai">+ ${s} KI-Fahrer</div>`:""}</div>
          <div class="lset">
            <label>Strecke</label>
            <div class="seg">${hi.map(r=>`<button class="btn sm ${t.track===r.id?"on":""}" data-tr="${r.id}" ${e?"":"disabled"}>${r.name}</button>`).join("")}</div>
            <label>Hubraum</label>
            <div class="seg">${[50,100,150].map(r=>`<button class="btn sm ${t.cc===r?"on":""}" data-cc="${r}" ${e?"":"disabled"}>${r} ccm</button>`).join("")}</div>
            <label>KI auff\xFCllen</label>
            <div class="seg"><button class="btn sm ${t.fill?"on":""}" data-fill="1" ${e?"":"disabled"}>An</button><button class="btn sm ${t.fill?"":"on"}" data-fill="0" ${e?"":"disabled"}>Aus</button></div>
            <button class="btn sm" data-mychar>Fahrer \xE4ndern</button>
          </div>
        </div>
        <div class="row">
          <button class="btn ghost" data-back>${Lt("close")}Verlassen</button>
          ${e?`<button class="btn primary" data-start ${t.players.length+s<2?"disabled":""}>${Lt("flag")}Rennen starten</button>`:'<span class="hint">Warte auf den Host\u2026</span>'}
        </div>
      </div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),this.on("[data-copy]",()=>{try{navigator.clipboard.writeText(this.net.code)}catch{}}),e&&(this.on("[data-tr]",r=>{t.track=r.dataset.tr,this.broadcastLobby()}),this.on("[data-cc]",r=>{t.cc=+r.dataset.cc,this.broadcastLobby()}),this.on("[data-fill]",r=>{t.fill=r.dataset.fill==="1",this.broadcastLobby()}),this.on("[data-start]",()=>this.hostStartRace())),this.on("[data-mychar]",()=>{this.inLobby=!1,this.pickChar(r=>{if(e){let o=t.players.find(a=>a.pid==="h");t.players.some(a=>a.char===r&&a!==o)||(o.char=r),o.cfg=this.settings.kart,this.inLobby=!0,this.broadcastLobby(),this.lobbyScreen()}else this.net.send({t:"char",char:r,cfg:this.settings.kart}),this.inLobby=!0,this.lobbyScreen()},"Fahrer w\xE4hlen",()=>{this.inLobby=!0,this.lobbyScreen()})})}hostStartRace(){let t=this.lobby,e=t.players.map(a=>({kid:"k_"+a.pid,char:a.char,name:a.name,owner:a.pid,cfg:je(a.cfg)}));if(t.fill){let a=new Set(e.map(c=>c.char));le.filter(c=>!a.has(c.id)).slice(0,8-e.length).forEach((c,l)=>e.push({kid:"ai"+l,char:c.id,name:c.name,owner:"ai",cfg:Fa()}))}let n=e.filter(a=>a.owner==="ai"),s=e.filter(a=>a.owner!=="ai").sort(()=>Math.random()-.5),r=n.concat(s),o={t:"start",track:t.track,cc:t.cc,karts:r};t.inRace=!0,this.net.send(o),this.readySet=new Set,this.onlineStartRace(o),clearTimeout(this.goTimer),this.goTimer=setTimeout(()=>this.sendGo(),9e3),this.checkGo()}checkGo(){if(!this.net||!this.net.isHost||!this.readySet||!this.race)return;this.lobby.players.filter(e=>e.pid!=="h").map(e=>e.pid).every(e=>this.readySet.has(e))&&this.sendGo()}sendGo(){clearTimeout(this.goTimer),!(!this.race||this.race.goReceived)&&(this.net.send({t:"go"}),this.race.goReceived=!0,this.readySet=null)}onlineStartRace(t){this.inLobby=!1,this.mode="online",this.startRace({mode:"online",trackId:t.track,cc:t.cc,net:this.net,onlineKarts:t.karts,myPid:this.myPid}),this.net.isHost||this.net.send({t:"ready"})}onlineResults(t,e){let n=t.map(r=>`<tr class="${r.local?"me":""}"><td class="rk r${Math.min(r.rank,4)}">${r.rank}.</td><td><i class="dot" style="background:${r.color}"></i>${hn(r.name)}${r.human?"":" <small>KI</small>"}</td><td>${r.est?"~":""}${Un(r.time)}</td></tr>`).join(""),s=this.net&&this.net.isHost;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${n}</table>
        <div class="row">${s?'<button class="btn primary" data-a="lobby">Zur\xFCck zur Lobby</button>':'<span class="hint">Warte, bis der Host zur\xFCck in die Lobby geht\u2026</span>'}<button class="btn ghost" data-a="leave">${Lt("close")}Verlassen</button></div>
      </div>`,"center"),this.on('[data-a="lobby"]',()=>{this.lobby.inRace=!1,this.net.send({t:"back"}),this.lobbyScreen(),this.broadcastLobby()}),this.on('[data-a="leave"]',()=>this.leaveOnline())}leaveOnline(t){if(this._leaving)return;this._leaving=!0;let e=this.net;this.net=null,this.inLobby=!1,e&&e.close(),this.endRace(),this._leaving=!1,t?this.onlineMenu(t):this.title()}};function Db(i,t){let e=i.getContext("2d"),n=t.points,s=n.map(v=>v[0]),r=n.map(v=>v[1]),o=Math.min(...s),a=Math.max(...s),c=Math.min(...r),l=Math.max(...r),h=Math.min(170/(a-o),95/(l-c)),u=(200-(a-o)*h)/2,f=(120-(l-c)*h)/2,d=v=>[u+(v[0]-o)*h,120-(f+(v[1]-c)*h)],g=n.length,y=t.closed!==!1,p=v=>n[y?(v+g)%g:Math.max(0,Math.min(g-1,v))];e.lineJoin="round",e.lineCap="round";let m=()=>{e.beginPath();let v=y?g:g-1;for(let w=0;w<=v*8;w++){let M=Math.floor(w/8),A=w%8/8,L=p(M-1),b=p(M),E=p(M+1),R=p(M+2),k=(D,N,W,B)=>.5*(2*N+(-D+W)*A+(2*D-5*N+4*W-B)*A*A+(-D+3*N-3*W+B)*A*A*A),[O,C]=d([k(L[0],b[0],E[0],R[0]),k(L[1],b[1],E[1],R[1])]);w?e.lineTo(O,C):e.moveTo(O,C)}y&&e.closePath()};e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=9,m(),e.stroke(),e.strokeStyle="#fff",e.lineWidth=5,m(),e.stroke();let[_,x]=d(n[0]);if(e.fillStyle="#e8202a",e.beginPath(),e.arc(_,x,5,0,Math.PI*2),e.fill(),!y){let[v,w]=d(n[g-1]);for(let M=0;M<2;M++)for(let A=0;A<2;A++)e.fillStyle=(M+A)%2?"#111":"#fff",e.fillRect(v-5+M*5,w-5+A*5,5,5)}}window.addEventListener("DOMContentLoaded",()=>{try{document.fonts&&document.fonts.load('40px "Russo One"')}catch{}window.__AIDriver=ss,window.__Input=he,window.__Audio=ae;try{window.__game=new Pu}catch(i){document.body.innerHTML='<div style="color:#fff;padding:30px;font-family:sans-serif">WebGL konnte nicht gestartet werden: '+i.message+"</div>",console.error(i)}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
