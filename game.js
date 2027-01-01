(()=>{var sm=Object.create;var _a=Object.defineProperty;var rm=Object.getOwnPropertyDescriptor;var am=Object.getOwnPropertyNames;var om=Object.getPrototypeOf,cm=Object.prototype.hasOwnProperty;var lm=n=>{throw TypeError(n)};var hm=(n,t,e)=>t in n?_a(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var um=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},ya=(n,t)=>{for(var e in t)_a(n,e,{get:t[e],enumerable:!0})},dm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of am(t))!cm.call(n,s)&&s!==e&&_a(n,s,{get:()=>t[s],enumerable:!(i=rm(t,s))||i.enumerable});return n};var Fu=(n,t,e)=>(e=n!=null?sm(om(n)):{},dm(t||!n||!n.__esModule?_a(e,"default",{value:n,enumerable:!0}):e,n));var Bu=(n,t,e)=>hm(n,typeof t!="symbol"?t+"":t,e);var dr=(n,t,e)=>t.has(n)?lm("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e);var uu=um((SM,hu)=>{"use strict";var nt={};nt.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};nt.localCName=nt.generateIdentifier();nt.splitLines=function(n){return n.trim().split(`
`).map(t=>t.trim())};nt.splitSections=function(n){return n.split(`
m=`).map((e,i)=>(i>0?"m="+e:e).trim()+`\r
`)};nt.getDescription=function(n){let t=nt.splitSections(n);return t&&t[0]};nt.getMediaSections=function(n){let t=nt.splitSections(n);return t.shift(),t};nt.matchPrefix=function(n,t){return nt.splitLines(n).filter(e=>e.indexOf(t)===0)};nt.parseCandidate=function(n){let t;n.indexOf("a=candidate:")===0?t=n.substring(12).split(" "):t=n.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let i=8;i<t.length;i+=2)switch(t[i]){case"raddr":e.relatedAddress=t[i+1];break;case"rport":e.relatedPort=parseInt(t[i+1],10);break;case"tcptype":e.tcpType=t[i+1];break;case"ufrag":e.ufrag=t[i+1],e.usernameFragment=t[i+1];break;default:e[t[i]]===void 0&&(e[t[i]]=t[i+1]);break}return e};nt.writeCandidate=function(n){let t=[];t.push(n.foundation);let e=n.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(n.protocol.toUpperCase()),t.push(n.priority),t.push(n.address||n.ip),t.push(n.port);let i=n.type;return t.push("typ"),t.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(t.push("raddr"),t.push(n.relatedAddress),t.push("rport"),t.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(t.push("ufrag"),t.push(n.usernameFragment||n.ufrag)),"candidate:"+t.join(" ")};nt.parseIceOptions=function(n){return n.substring(14).split(" ")};nt.parseRtpMap=function(n){let t=n.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};nt.writeRtpMap=function(n){let t=n.payloadType;n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType);let e=n.channels||n.numChannels||1;return"a=rtpmap:"+t+" "+n.name+"/"+n.clockRate+(e!==1?"/"+e:"")+`\r
`};nt.parseExtmap=function(n){let t=n.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};nt.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};nt.parseFmtp=function(n){let t={},e=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<e.length;i++){let[s,...r]=e[i].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};nt.writeFmtp=function(n){let t="",e=n.payloadType;if(n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),t+="a=fmtp:"+e+" "+i.join(";")+`\r
`}return t};nt.parseRtcpFb=function(n){let t=n.substring(n.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};nt.writeRtcpFb=function(n){let t="",e=n.payloadType;return n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{t+="a=rtcp-fb:"+e+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),t};nt.parseSsrcMedia=function(n){let t=n.indexOf(" "),e={ssrc:parseInt(n.substring(7,t),10)},i=n.indexOf(":",t);return i>-1?(e.attribute=n.substring(t+1,i),e.value=n.substring(i+1)):e.attribute=n.substring(t+1),e};nt.parseSsrcGroup=function(n){let t=n.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};nt.getMid=function(n){let t=nt.matchPrefix(n,"a=mid:")[0];if(t)return t.substring(6)};nt.parseFingerprint=function(n){let t=n.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};nt.getDtlsParameters=function(n,t){return{role:"auto",fingerprints:nt.matchPrefix(n+t,"a=fingerprint:").map(nt.parseFingerprint)}};nt.writeDtlsParameters=function(n,t){let e="a=setup:"+t+`\r
`;return n.fingerprints.forEach(i=>{e+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),e};nt.parseCryptoLine=function(n){let t=n.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};nt.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?nt.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};nt.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let t=n.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};nt.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};nt.getCryptoParameters=function(n,t){return nt.matchPrefix(n+t,"a=crypto:").map(nt.parseCryptoLine)};nt.getIceParameters=function(n,t){let e=nt.matchPrefix(n+t,"a=ice-ufrag:")[0],i=nt.matchPrefix(n+t,"a=ice-pwd:")[0];return e&&i?{usernameFragment:e.substring(12),password:i.substring(10)}:null};nt.writeIceParameters=function(n){let t="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(t+=`a=ice-lite\r
`),t};nt.parseRtpParameters=function(n){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=nt.splitLines(n)[0].split(" ");t.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=nt.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=nt.parseRtpMap(o),l=nt.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?nt.parseFmtp(l[0]):{},c.rtcpFeedback=nt.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(nt.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}nt.matchPrefix(n,"a=extmap:").forEach(r=>{t.headerExtensions.push(nt.parseExtmap(r))});let s=nt.matchPrefix(n,"a=rtcp-fb:* ").map(nt.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};nt.writeRtpDescription=function(n,t){let e="";e+="m="+n+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=nt.writeRtpMap(s),e+=nt.writeFmtp(s),e+=nt.writeRtcpFb(s)});let i=0;return t.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(e+="a=maxptime:"+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=nt.writeExtmap(s)}),e};nt.parseRtpEncodingParameters=function(n){let t=[],e=nt.parseRtpParameters(n),i=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=nt.matchPrefix(n,"a=ssrc:").map(h=>nt.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=nt.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(u=>parseInt(u,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let d={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(d.rtx={ssrc:o}),t.push(d),i&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(d))}}),t.length===0&&a&&t.push({ssrc:a});let l=nt.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};nt.parseRtcpParameters=function(n){let t={},e=nt.matchPrefix(n,"a=ssrc:").map(r=>nt.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let i=nt.matchPrefix(n,"a=rtcp-rsize");t.reducedSize=i.length>0,t.compound=i.length===0;let s=nt.matchPrefix(n,"a=rtcp-mux");return t.mux=s.length>0,t};nt.writeRtcpParameters=function(n){let t="";return n.reducedSize&&(t+=`a=rtcp-rsize\r
`),n.mux&&(t+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(t+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),t};nt.parseMsid=function(n){let t,e=nt.matchPrefix(n,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let i=nt.matchPrefix(n,"a=ssrc:").map(s=>nt.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return t=i[0].value.split(" "),{stream:t[0],track:t[1]}};nt.parseSctpDescription=function(n){let t=nt.parseMLine(n),e=nt.matchPrefix(n,"a=max-message-size:"),i;e.length>0&&(i=parseInt(e[0].substring(19),10)),isNaN(i)&&(i=65536);let s=nt.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let r=nt.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};nt.writeSctpDescription=function(n,t){let e=[];return n.protocol!=="DTLS/SCTP"?e=["m="+n.kind+" 9 "+n.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+n.kind+" 9 "+n.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};nt.generateSessionId=function(){return Math.random().toString().substr(2,22)};nt.writeSessionBoilerplate=function(n,t,e){let i,s=t!==void 0?t:2;return n?i=n:i=nt.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};nt.getDirection=function(n,t){let e=nt.splitLines(n);for(let i=0;i<e.length;i++)switch(e[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[i].substring(2);default:}return t?nt.getDirection(t):"sendrecv"};nt.getKind=function(n){return nt.splitLines(n)[0].split(" ")[0].substring(2)};nt.isRejected=function(n){return n.split(" ",2)[1]==="0"};nt.parseMLine=function(n){let e=nt.splitLines(n)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};nt.parseOLine=function(n){let e=nt.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};nt.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let t=nt.splitLines(n);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof hu=="object"&&(hu.exports=nt)});var fm=0,zu=1,pm=2;var Mf=1,ql=2,dn=3,kn=0,we=1,ge=2;var Ji=0,In=1,fi=2,Hu=3,Gu=4,mm=5,Kn=100,gm=101,xm=102,Vu=103,Wu=104,_m=200,ym=201,vm=202,bm=203,ol=204,cl=205,Mm=206,Sm=207,Em=208,Tm=209,wm=210,Am=211,Rm=212,Cm=213,Pm=214,Im=0,Lm=1,Dm=2,Ja=3,km=4,Um=5,Nm=6,Om=7,Yl=0,Fm=1,Bm=2,Ln=0,Ur=1,Zl=2,jl=3,Ys=4,zm=5,Jl=6;var Sf=300,Hs=301,Gs=302,ll=303,hl=304,wo=306,ke=1e3,Bi=1001,ul=1002,Ge=1003,Xu=1004;var Tc=1005;var Ai=1006,Hm=1007;var Ar=1008;var Dn=1009,Gm=1010,Vm=1011,Kl=1012,Ef=1013,Cn=1014,Pn=1015,pi=1016,Tf=1017,wf=1018,es=1020,Wm=1021,zi=1023,Xm=1024,$m=1025,is=1026,Vs=1027,qm=1028,Af=1029,Ym=1030,Rf=1031,Cf=1033,wc=33776,Ac=33777,Rc=33778,Cc=33779,$u=35840,qu=35841,Yu=35842,Zu=35843,Pf=36196,ju=37492,Ju=37496,Ku=37808,Qu=37809,td=37810,ed=37811,id=37812,nd=37813,sd=37814,rd=37815,ad=37816,od=37817,cd=37818,ld=37819,hd=37820,ud=37821,Pc=36492,dd=36494,fd=36495,Zm=36283,pd=36284,md=36285,gd=36286;var Ka=2300,Qa=2301,Ic=2302,xd=2400,_d=2401,yd=2402;var If=3e3,ns=3001,jm=3200,Jm=3201,Ql=0,Km=1,Ri="",Jt="srgb",gn="srgb-linear",th="display-p3",Ao="display-p3-linear",to="linear",me="srgb",eo="rec709",io="p3";var gs=7680;var vd=519,Qm=512,t0=513,e0=514,Lf=515,i0=516,n0=517,s0=518,r0=519,dl=35044,os=35048;var bd="300 es",fl=1035,pn=2e3,no=2001,Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,Sr=Math.PI/180,Rr=180/Math.PI;function mn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function eh(n,t){return(n%t+t)%t}function a0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function o0(n,t,e){return n!==t?(e-n)/(t-n):0}function Er(n,t,e){return(1-e)*n+e*t}function c0(n,t,e,i){return Er(n,t,1-Math.exp(-e*i))}function l0(n,t=1){return t-Math.abs(eh(n,t*2)-t)}function h0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function u0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function d0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function f0(n,t){return n+Math.random()*(t-n)}function p0(n){return n*(.5-Math.random())}function m0(n){n!==void 0&&(Md=n);let t=Md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(n){return n*Sr}function x0(n){return n*Rr}function pl(n){return(n&n-1)===0&&n!==0}function _0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function so(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function y0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),p=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*x,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*x,o*l);break;case"ZYZ":n.set(c*x,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xi={DEG2RAD:Sr,RAD2DEG:Rr,generateUUID:mn,clamp:qe,euclideanModulo:eh,mapLinear:a0,inverseLerp:o0,lerp:Er,damp:c0,pingpong:l0,smoothstep:h0,smootherstep:u0,randInt:d0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:x0,isPowerOfTwo:pl,ceilPowerOfTwo:_0,floorPowerOfTwo:so,setQuaternionFromProperEuler:y0,normalize:fe,denormalize:ji},Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],x=i[8],g=s[0],f=s[3],m=s[6],y=s[1],_=s[4],v=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*g+o*y+c*E,r[3]=a*f+o*_+c*S,r[6]=a*m+o*v+c*T,r[1]=l*g+h*y+d*E,r[4]=l*f+h*_+d*S,r[7]=l*m+h*v+d*T,r[2]=u*g+p*y+x*E,r[5]=u*f+p*_+x*S,r[8]=u*m+p*v+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,x=e*d+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=d*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new ne;function Df(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function v0(){let n=ro("canvas");return n.style.display="block",n}var Sd={};function Tr(n){n in Sd||(Sd[n]=!0,console.warn(n))}var Ed=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Td=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),va={[gn]:{transfer:to,primaries:eo,toReference:n=>n,fromReference:n=>n},[Jt]:{transfer:me,primaries:eo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ao]:{transfer:to,primaries:io,toReference:n=>n.applyMatrix3(Td),fromReference:n=>n.applyMatrix3(Ed)},[th]:{transfer:me,primaries:io,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Td),fromReference:n=>n.applyMatrix3(Ed).convertLinearToSRGB()}},b0=new Set([gn,Ao]),ce={enabled:!0,_workingColorSpace:gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!b0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=va[t].toReference,s=va[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return va[n].primaries},getTransfer:function(n){return n===Ri?to:va[n].transfer}};function Bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,ao=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=ro("canvas")),xs.width=t.width,xs.height=t.height;let i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bs(e[i]/255)*255):e[i]=Bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M0=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=mn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,Ci=class n extends Un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=Ai,a=Ar,o=zi,c=Dn,l=n.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=mn(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?Jt:Ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?ns:If}set encoding(t){Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ns?Jt:Ri}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Sf;Ci.DEFAULT_ANISOTROPY=1;var be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],x=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(x+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(p+1)/2,E=(m+1)/2,S=(h+u)/4,T=(d+g)/4,C=(x+f)/4;return _>v&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=T/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((f-x)*(f-x)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-x)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((l+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Un{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ns?Jt:Ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ci(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},co=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gl=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(d!==g||c!==u||l!==p||h!==x){let f=1-o,m=c*u+l*p+h*x+d*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,m*y);f=Math.sin(f*S)/E,o=Math.sin(o*S)/E}let v=o*y;if(c=c*f+u*v,l=l*f+p*v,h=h*f+x*v,d=d*f+g*v,f===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*d+c*p-l*u,t[e+1]=c*x+h*u+l*d-o*p,t[e+2]=l*x+h*p+o*u-c*d,t[e+3]=h*x-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"YZX":this._x=u*h*d+l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d-u*p*x;break;case"XZY":this._x=u*h*d-l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new L,wd=new Ae,xn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),Ma.subVectors(this.max,fr),_s.subVectors(t.a,fr),ys.subVectors(t.b,fr),vs.subVectors(t.c,fr),En.subVectors(ys,_s),Tn.subVectors(vs,ys),qn.subVectors(_s,vs);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-qn.z,qn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,qn.z,0,-qn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-qn.y,qn.x,0];return!Nc(e,_s,ys,vs,Ma)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,_s,ys,vs,Ma))?!1:(Sa.crossVectors(En,Tn),e=[Sa.x,Sa.y,Sa.z],Nc(e,_s,ys,vs,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},on=[new L,new L,new L,new L,new L,new L,new L,new L],Ni=new L,ba=new xn,_s=new L,ys=new L,vs=new L,En=new L,Tn=new L,qn=new L,fr=new L,Ma=new L,Sa=new L,Yn=new L;function Nc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yn.fromArray(n,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),c=t.dot(Yn),l=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var E0=new xn,pr=new L,Oc=new L,_n=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Oc)),this.expandByPoint(pr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},cn=new L,Fc=new L,Ea=new L,wn=new L,Bc=new L,Ta=new L,zc=new L,Cr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=wn.dot(this.direction),c=-wn.dot(Ea),l=wn.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fc).addScaledVector(Ea,u),p}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),s=cn.dot(cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,s,r){Bc.subVectors(e,t),Ta.subVectors(i,t),zc.crossVectors(Bc,Ta);let a=this.direction.dot(zc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,t);let c=o*this.direction.dot(Ta.crossVectors(wn,Ta));if(c<0)return null;let l=o*this.direction.dot(Bc.cross(wn));if(l<0||c+l>a)return null;let h=-o*wn.dot(zc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class n{constructor(t,e,i,s,r,a,o,c,l,h,d,u,p,x,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,p,x,g,f)}set(t,e,i,s,r,a,o,c,l,h,d,u,p,x,g,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,x=o*h,g=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+x*l,e[5]=u-g*l,e[9]=-o*c,e[2]=g-u*l,e[6]=x+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,x=l*h,g=l*d;e[0]=u+g*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,x=l*h,g=l*d;e[0]=u-g*o,e[4]=-a*d,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,x=o*h,g=o*d;e[0]=c*h,e[4]=x*l-p,e[8]=u*l+g,e[1]=c*d,e[5]=g*l+u,e[9]=p*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=g-u*d,e[8]=x*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+x,e[10]=u-g*d}else if(t.order==="XZY"){let u=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+g,e[5]=a*h,e[9]=p*d-x,e[2]=x*d-p,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T0,t,w0)}lookAt(t,e,i){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),An.crossVectors(i,yi),An.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),An.crossVectors(i,yi)),An.normalize(),wa.crossVectors(yi,An),s[0]=An.x,s[4]=wa.x,s[8]=yi.x,s[1]=An.y,s[5]=wa.y,s[9]=yi.y,s[2]=An.z,s[6]=wa.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],x=i[2],g=i[6],f=i[10],m=i[14],y=i[3],_=i[7],v=i[11],E=i[15],S=s[0],T=s[4],C=s[8],b=s[12],M=s[1],A=s[5],I=s[9],O=s[13],D=s[2],k=s[6],U=s[10],F=s[14],z=s[3],X=s[7],Q=s[11],H=s[15];return r[0]=a*S+o*M+c*D+l*z,r[4]=a*T+o*A+c*k+l*X,r[8]=a*C+o*I+c*U+l*Q,r[12]=a*b+o*O+c*F+l*H,r[1]=h*S+d*M+u*D+p*z,r[5]=h*T+d*A+u*k+p*X,r[9]=h*C+d*I+u*U+p*Q,r[13]=h*b+d*O+u*F+p*H,r[2]=x*S+g*M+f*D+m*z,r[6]=x*T+g*A+f*k+m*X,r[10]=x*C+g*I+f*U+m*Q,r[14]=x*b+g*O+f*F+m*H,r[3]=y*S+_*M+v*D+E*z,r[7]=y*T+_*A+v*k+E*X,r[11]=y*C+_*I+v*U+E*Q,r[15]=y*b+_*O+v*F+E*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],x=t[3],g=t[7],f=t[11],m=t[15];return x*(+r*c*d-s*l*d-r*o*u+i*l*u+s*o*p-i*c*p)+g*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+f*(+e*l*d-e*o*p-r*a*d+i*a*p+r*o*h-i*l*h)+m*(-s*o*h-e*c*d+e*o*u+s*a*d-i*a*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],x=t[12],g=t[13],f=t[14],m=t[15],y=d*f*l-g*u*l+g*c*p-o*f*p-d*c*m+o*u*m,_=x*u*l-h*f*l-x*c*p+a*f*p+h*c*m-a*u*m,v=h*g*l-x*d*l+x*o*p-a*g*p-h*o*m+a*d*m,E=x*d*c-h*g*c-x*o*u+a*g*u+h*o*f-a*d*f,S=e*y+i*_+s*v+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(g*u*r-d*f*r-g*s*p+i*f*p+d*s*m-i*u*m)*T,t[2]=(o*f*r-g*c*r+g*s*l-i*f*l-o*s*m+i*c*m)*T,t[3]=(d*c*r-o*u*r-d*s*l+i*u*l+o*s*p-i*c*p)*T,t[4]=_*T,t[5]=(h*f*r-x*u*r+x*s*p-e*f*p-h*s*m+e*u*m)*T,t[6]=(x*c*r-a*f*r-x*s*l+e*f*l+a*s*m-e*c*m)*T,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*T,t[8]=v*T,t[9]=(x*d*r-h*g*r-x*i*p+e*g*p+h*i*m-e*d*m)*T,t[10]=(a*g*r-x*o*r+x*i*l-e*g*l-a*i*m+e*o*m)*T,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*p-e*o*p)*T,t[12]=E*T,t[13]=(h*g*s-x*d*s+x*i*u-e*g*u-h*i*f+e*d*f)*T,t[14]=(x*o*s-a*g*s-x*i*c+e*g*c+a*i*f-e*o*f)*T,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*u+e*o*u)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,x=r*d,g=a*h,f=a*d,m=o*d,y=c*l,_=c*h,v=c*d,E=i.x,S=i.y,T=i.z;return s[0]=(1-(g+m))*E,s[1]=(p+v)*E,s[2]=(x-_)*E,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(u+m))*S,s[6]=(f+y)*S,s[7]=0,s[8]=(x+_)*T,s[9]=(f-y)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oi.copy(this);let l=1/r,h=1/a,d=1/o;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,e.setFromRotationMatrix(Oi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=pn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(o===pn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===no)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=pn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*l,p=(i+s)*h,x,g;if(o===pn)x=(a+r)*d,g=-2*d;else if(o===no)x=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},bs=new L,Oi=new Vt,T0=new L(0,0,0),w0=new L(1,1,1),An=new L,wa=new L,yi=new L,Ad=new Vt,Rd=new Ae,Nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,Cd=new L,Ms=new Ae,ln=new Vt,Aa=new L,mr=new L,R0=new L,C0=new Ae,Pd=new L(1,0,0),Id=new L(0,1,0),Ld=new L(0,0,1),P0={type:"added"},I0={type:"removed"},We=class n extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Nn,i=new Ae,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ne}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Aa.copy(t):Aa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(mr,Aa,this.up):ln.lookAt(Aa,mr,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ln),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(P0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new L,hn=new L,Hc=new L,un=new L,Ss=new L,Es=new L,Dd=new L,Gc=new L,Vc=new L,Wc=new L,Ra=!1,ts=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),hn.subVectors(i,e),Hc.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(hn),c=Fi.dot(Hc),l=hn.dot(hn),h=hn.dot(Hc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getUV(t,e,i,s,r,a,o,c){return Ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ra=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,un.x),c.addScaledVector(a,un.y),c.addScaledVector(o,un.z),c)}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),hn.subVectors(t,e),Fi.cross(hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Fi.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ra=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,i),Es.subVectors(r,i),Gc.subVectors(t,i);let c=Ss.dot(Gc),l=Es.dot(Gc);if(c<=0&&l<=0)return e.copy(i);Vc.subVectors(t,s);let h=Ss.dot(Vc),d=Es.dot(Vc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ss,a);Wc.subVectors(t,r);let p=Ss.dot(Wc),x=Es.dot(Wc);if(x>=0&&p<=x)return e.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Es,o);let f=h*x-p*d;if(f<=0&&d-h>=0&&p-x>=0)return Dd.subVectors(r,s),o=(d-h)/(d-h+(p-x)),e.copy(s).addScaledVector(Dd,o);let m=1/(f+g+u);return a=g*m,o=u*m,e.copy(i).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=eh(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=Dc(t.r),this.g=Dc(t.g),this.b=Dc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return ce.fromWorkingColorSpace(Qe.copy(this),t),Math.round(qe(Qe.r*255,0,255))*65536+Math.round(qe(Qe.g*255,0,255))*256+Math.round(qe(Qe.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Jt){ce.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ca);let i=Er(Rn.h,Ca.h,e),s=Er(Rn.s,Ca.s,e),r=Er(Rn.l,Ca.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ut;ut.NAMES=kf;var L0=0,Hi=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=In,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=cl,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==In&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ol&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ja&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rt=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new L,Pa=new Et,Ft=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var ho=class extends Ft{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var uo=class extends Ft{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Ft{constructor(t,e,i){super(new Float32Array(t),e,i)}};var D0=0,wi=new Vt,$c=new We,Ts=new L,vi=new xn,gr=new xn,He=new L,Ht=class n extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?uo:ho)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(vi.min,gr.min),vi.expandByPoint(He),He.addVectors(vi.max,gr.max),vi.expandByPoint(He)):(vi.expandByPoint(gr.min),vi.expandByPoint(gr.max))}vi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(t,l),He.add(Ts)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<o;M++)l[M]=new L,h[M]=new L;let d=new L,u=new L,p=new L,x=new Et,g=new Et,f=new Et,m=new L,y=new L;function _(M,A,I){d.fromArray(s,M*3),u.fromArray(s,A*3),p.fromArray(s,I*3),x.fromArray(a,M*2),g.fromArray(a,A*2),f.fromArray(a,I*2),u.sub(d),p.sub(d),g.sub(x),f.sub(x);let O=1/(g.x*f.y-f.x*g.y);isFinite(O)&&(m.copy(u).multiplyScalar(f.y).addScaledVector(p,-g.y).multiplyScalar(O),y.copy(p).multiplyScalar(g.x).addScaledVector(u,-f.x).multiplyScalar(O),l[M].add(m),l[A].add(m),l[I].add(m),h[M].add(y),h[A].add(y),h[I].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let M=0,A=v.length;M<A;++M){let I=v[M],O=I.start,D=I.count;for(let k=O,U=O+D;k<U;k+=3)_(i[k+0],i[k+1],i[k+2])}let E=new L,S=new L,T=new L,C=new L;function b(M){T.fromArray(r,M*3),C.copy(T);let A=l[M];E.copy(A),E.sub(T.multiplyScalar(T.dot(A))).normalize(),S.crossVectors(C,A);let O=S.dot(h[M])<0?-1:1;c[M*4]=E.x,c[M*4+1]=E.y,c[M*4+2]=E.z,c[M*4+3]=O}for(let M=0,A=v.length;M<A;++M){let I=v[M],O=I.start,D=I.count;for(let k=O,U=O+D;k<U;k+=3)b(i[k+0]),b(i[k+1]),b(i[k+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),g=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,x=0;for(let g=0,f=c.length;g<f;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let m=0;m<h;m++)u[x++]=l[p++]}return new Ft(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new Vt,Zn=new Cr,Ia=new _n,Ud=new L,ws=new L,As=new L,Rs=new L,qc=new L,La=new L,Da=new Et,ka=new Et,Ua=new Et,Nd=new L,Od=new L,Fd=new L,Na=new L,Oa=new L,K=class extends We{constructor(t=new Ht,e=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(qc.fromBufferAttribute(d,t),a?La.addScaledVector(qc,h):La.addScaledVector(qc.sub(e),h))}e.add(La)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(Ia.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ia,Ud)===null||Zn.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(kd.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let f=u[x],m=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,E=_;v<E;v+=3){let S=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);s=Fa(this,m,t,i,l,h,d,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let f=x,m=g;f<m;f+=3){let y=o.getX(f),_=o.getX(f+1),v=o.getX(f+2);s=Fa(this,a,t,i,l,h,d,y,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let f=u[x],m=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,E=_;v<E;v+=3){let S=v,T=v+1,C=v+2;s=Fa(this,m,t,i,l,h,d,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let f=x,m=g;f<m;f+=3){let y=f,_=f+1,v=f+2;s=Fa(this,a,t,i,l,h,d,y,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function k0(n,t,e,i,s,r,a,o){let c;if(t.side===we?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===kn,o),c===null)return null;Oa.copy(o),Oa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Oa);return l<e.near||l>e.far?null:{distance:l,point:Oa.clone(),object:n}}function Fa(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,ws),n.getVertexPosition(c,As),n.getVertexPosition(l,Rs);let h=k0(n,t,e,i,ws,As,Rs,Na);if(h){s&&(Da.fromBufferAttribute(s,o),ka.fromBufferAttribute(s,c),Ua.fromBufferAttribute(s,l),h.uv=ts.getInterpolation(Na,ws,As,Rs,Da,ka,Ua,new Et)),r&&(Da.fromBufferAttribute(r,o),ka.fromBufferAttribute(r,c),Ua.fromBufferAttribute(r,l),h.uv1=ts.getInterpolation(Na,ws,As,Rs,Da,ka,Ua,new Et),h.uv2=h.uv1),a&&(Nd.fromBufferAttribute(a,o),Od.fromBufferAttribute(a,c),Fd.fromBufferAttribute(a,l),h.normal=ts.getInterpolation(Na,ws,As,Rs,Nd,Od,Fd,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};ts.getNormal(ws,As,Rs,d.normal),h.face=d}return h}var Se=class n extends Ht{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function x(g,f,m,y,_,v,E,S,T,C,b){let M=v/T,A=E/C,I=v/2,O=E/2,D=S/2,k=T+1,U=C+1,F=0,z=0,X=new L;for(let Q=0;Q<U;Q++){let H=Q*A-O;for(let G=0;G<k;G++){let B=G*M-I;X[g]=B*y,X[f]=H*_,X[m]=D,l.push(X.x,X.y,X.z),X[g]=0,X[f]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),d.push(G/T),d.push(1-Q/C),F+=1}}for(let Q=0;Q<C;Q++)for(let H=0;H<T;H++){let G=u+H+k*Q,B=u+H+k*(Q+1),Z=u+(H+1)+k*(Q+1),tt=u+(H+1)+k*Q;c.push(G,B,tt),c.push(B,Z,tt),z+=6}o.addGroup(p,z,b),p+=z,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ci(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function U0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uf(n){return n.getRenderTarget()===null?n.outputColorSpace:ce.workingColorSpace}var Qi={clone:Ws,merge:ci},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},fo=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Le=class extends fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,xl=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Le(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new Le(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new Le(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let c=new Le(Cs,Ps,t,e);c.layers=this.layers,this.add(c);let l=new Le(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},po=class extends Ci{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ns?Jt:Ri),this.texture=new po(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:we,blending:Ji});r.uniforms.tEquirect.value=e;let a=new K(s,r),o=e.minFilter;return e.minFilter===Ar&&(e.minFilter=Ai),new xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Yc=new L,F0=new L,B0=new ne,fn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yc.subVectors(i,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B0.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},jn=new _n,Ba=new L,Pr=class{constructor(t=new fn,e=new fn,i=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],x=s[9],g=s[10],f=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,u-l,f-p,v-m).normalize(),i[1].setComponents(c+r,u+l,f+p,v+m).normalize(),i[2].setComponents(c+a,u+h,f+x,v+y).normalize(),i[3].setComponents(c-a,u-h,f-x,v-y).normalize(),i[4].setComponents(c-o,u-d,f-g,v-_).normalize(),e===pn)i[5].setComponents(c+o,u+d,f+g,v+_).normalize();else if(e===no)i[5].setComponents(o,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z0(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,u=l.usage,p=d.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,d){let u=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(d,l),p.count===-1&&x.length===0&&n.bufferSubData(d,0,u),x.length!==0){for(let g=0,f=x.length;g<f;g++){let m=x[g];e?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(d,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(d,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:a,remove:o,update:c}}var Kt=class n extends Ht{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],x=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*u-a;for(let _=0;_<l;_++){let v=_*d-r;x.push(v,-y,0),g.push(0,0,1),f.push(_/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,v=y+l*(m+1),E=y+1+l*(m+1),S=y+1+l*m;p.push(_,v,S),p.push(v,E,S)}this.setIndex(p),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`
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
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,zg=`struct PhysicalMaterial {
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
}`,Hg=`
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,h_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,f_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:$0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:j0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:Q0,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ig,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:cg,color_vertex:lg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:vg,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:kg,envmap_vertex:Sg,fog_vertex:Eg,fog_pars_vertex:Tg,fog_fragment:wg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Ng,lights_phong_fragment:Og,lights_phong_pars_fragment:Fg,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Hg,lights_fragment_maps:Gg,lights_fragment_end:Vg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:Zg,map_particle_fragment:jg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Qg,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:ix,morphtarget_vertex:nx,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Tx,skinbase_vertex:wx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:kx,transmission_pars_fragment:Ux,uv_pars_fragment:Nx,uv_pars_vertex:Ox,uv_vertex:Fx,worldpos_vertex:Bx,background_vert:zx,background_frag:Hx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:Wx,cube_frag:Xx,depth_vert:$x,depth_frag:qx,distanceRGBA_vert:Yx,distanceRGBA_frag:Zx,equirect_vert:jx,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:Qx,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:i_,meshlambert_frag:n_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:o_,meshphong_vert:c_,meshphong_frag:l_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:x_,sprite_vert:__,sprite_frag:y_},pt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Zi={basic:{uniforms:ci([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ci([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ut(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ci([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ci([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ci([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ci([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ci([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ci([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ci([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ci([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ci([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ci([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ci([pt.lights,pt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Zi.physical={uniforms:ci([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var za={r:0,b:0,g:0};function v_(n,t,e,i,s,r,a){let o=new ut(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function x(f,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?g(o,c):_&&_.isColor&&(g(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===wo)?(h===void 0&&(h=new K(new Se(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ws(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ce.getTransfer(_.colorSpace)!==me,(d!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new K(new Kt(2,2),new Re({name:"BackgroundMaterial",uniforms:Ws(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ce.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function g(f,m){f.getRGB(za,Uf(n)),i.buffers.color.setClear(za.r,za.g,za.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),c=m,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,g(o,c)},render:x}}function b_(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=f(null),l=c,h=!1;function d(D,k,U,F,z){let X=!1;if(a){let Q=g(F,U,k);l!==Q&&(l=Q,p(l.object)),X=m(D,F,U,z),X&&y(D,F,U,z)}else{let Q=k.wireframe===!0;(l.geometry!==F.id||l.program!==U.id||l.wireframe!==Q)&&(l.geometry=F.id,l.program=U.id,l.wireframe=Q,X=!0)}z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,C(D,k,U,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function x(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function g(D,k,U){let F=U.wireframe===!0,z=o[D.id];z===void 0&&(z={},o[D.id]=z);let X=z[k.id];X===void 0&&(X={},z[k.id]=X);let Q=X[F];return Q===void 0&&(Q=f(u()),X[F]=Q),Q}function f(D){let k=[],U=[],F=[];for(let z=0;z<s;z++)k[z]=0,U[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:F,object:D,attributes:{},index:null}}function m(D,k,U,F){let z=l.attributes,X=k.attributes,Q=0,H=U.getAttributes();for(let G in H)if(H[G].location>=0){let Z=z[G],tt=X[G];if(tt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;Q++}return l.attributesNum!==Q||l.index!==F}function y(D,k,U,F){let z={},X=k.attributes,Q=0,H=U.getAttributes();for(let G in H)if(H[G].location>=0){let Z=X[G];Z===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),z[G]=tt,Q++}l.attributes=z,l.attributesNum=Q,l.index=F}function _(){let D=l.newAttributes;for(let k=0,U=D.length;k<U;k++)D[k]=0}function v(D){E(D,0)}function E(D,k){let U=l.newAttributes,F=l.enabledAttributes,z=l.attributeDivisors;U[D]=1,F[D]===0&&(n.enableVertexAttribArray(D),F[D]=1),z[D]!==k&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,k),z[D]=k)}function S(){let D=l.newAttributes,k=l.enabledAttributes;for(let U=0,F=k.length;U<F;U++)k[U]!==D[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function T(D,k,U,F,z,X,Q){Q===!0?n.vertexAttribIPointer(D,k,U,z,X):n.vertexAttribPointer(D,k,U,F,z,X)}function C(D,k,U,F){if(i.isWebGL2===!1&&(D.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let z=F.attributes,X=U.getAttributes(),Q=k.defaultAttributeValues;for(let H in X){let G=X[H];if(G.location>=0){let B=z[H];if(B===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let Z=B.normalized,tt=B.itemSize,ht=e.get(B);if(ht===void 0)continue;let J=ht.buffer,dt=ht.type,at=ht.bytesPerElement,ot=i.isWebGL2===!0&&(dt===n.INT||dt===n.UNSIGNED_INT||B.gpuType===Ef);if(B.isInterleavedBufferAttribute){let Pt=B.data,V=Pt.stride,Xt=B.offset;if(Pt.isInstancedInterleavedBuffer){for(let mt=0;mt<G.locationSize;mt++)E(G.location+mt,Pt.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let mt=0;mt<G.locationSize;mt++)v(G.location+mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let mt=0;mt<G.locationSize;mt++)T(G.location+mt,tt/G.locationSize,dt,Z,V*at,(Xt+tt/G.locationSize*mt)*at,ot)}else{if(B.isInstancedBufferAttribute){for(let Pt=0;Pt<G.locationSize;Pt++)E(G.location+Pt,B.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)v(G.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Pt=0;Pt<G.locationSize;Pt++)T(G.location+Pt,tt/G.locationSize,dt,Z,tt*at,tt/G.locationSize*Pt*at,ot)}}else if(Q!==void 0){let Z=Q[H];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}S()}function b(){I();for(let D in o){let k=o[D];for(let U in k){let F=k[U];for(let z in F)x(F[z].object),delete F[z];delete k[U]}delete o[D]}}function M(D){if(o[D.id]===void 0)return;let k=o[D.id];for(let U in k){let F=k[U];for(let z in F)x(F[z].object),delete F[z];delete k[U]}delete o[D.id]}function A(D){for(let k in o){let U=o[k];if(U[D.id]===void 0)continue;let F=U[D.id];for(let z in F)x(F[z].object),delete F[z];delete U[D.id]}}function I(){O(),h=!0,l!==c&&(l=c,p(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:I,resetDefaultState:O,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function M_(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u;x++)this.render(h[x],d[x]);else{p.multiDrawArraysWEBGL(r,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function S_(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,v=a||t.has("OES_texture_float"),E=_&&v,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:E,maxSamples:S}}function E_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new fn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,g=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let y=r?0:i,_=y*4,v=m.clippingState||null;c.value=v,v=h(x,u,_,p);for(let E=0;E!==_;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,x){let g=d!==null?d.length:0,f=null;if(g!==0){if(f=c.value,x!==!0||f===null){let m=p+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,v=p;_!==g;++_,v+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function T_(n){let t=new WeakMap;function e(a,o){return o===ll?a.mapping=Hs:o===hl&&(a.mapping=Gs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ll||o===hl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _l(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Xs=class extends fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,Bd=[.125,.215,.35,.446,.526,.582],Qn=20,Zc=new Xs,zd=new ut,jc=null,Jc=0,Kc=0,Jn=(1+Math.sqrt(5))/2,Is=1/Jn,Hd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Jn,Is),new L(0,Jn,-Is),new L(Is,0,Jn),new L(-Is,0,Jn),new L(Jn,Is,0),new L(-Jn,Is,0)],$s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){jc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,Jc,Kc),t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:pi,format:zi,colorSpace:gn,depthBuffer:!1},s=Gd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=A_(r,t,e)}return s}_compileMaterial(t){let e=new K(this._lodPlanes[0],t);this._renderer.compile(e,Zc)}_sceneToCubeUV(t,e,i,s){let o=new Le(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zd),h.toneMapping=Ln,h.autoClear=!1;let p=new Rt({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),x=new K(new Se,p),g=!1,f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,g=!0):(p.color.copy(zd),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):y===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));let _=this._cubeSize;Ha(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Hs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new K(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ha(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Zc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hd[(s-1)%Hd.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new K(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qn-1),g=r/x,f=isFinite(r)?1+Math.floor(h*g):Qn;f>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Qn}`);let m=[],y=0;for(let T=0;T<Qn;++T){let C=T/g,b=Math.exp(-C*C/2);m.push(b),T===0?y+=b:T<f&&(y+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=x,u.mipInt.value=_-i;let v=this._sizeLods[s],E=3*v*(s>_-Os?s-_+Os:0),S=4*(this._cubeSize-v);Ha(e,E,S,3*v,2*v),c.setRenderTarget(e),c.render(d,Zc)}};function w_(n){let t=[],e=[],i=[],s=n,r=n-Os+1+Bd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Os?c=Bd[a-n+Os-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,x=6,g=3,f=2,m=1,y=new Float32Array(g*x*p),_=new Float32Array(f*x*p),v=new Float32Array(m*x*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(b,g*x*S),_.set(u,f*x*S);let M=[S,S,S,S,S,S];v.set(M,m*x*S)}let E=new Ht;E.setAttribute("position",new Ft(y,g)),E.setAttribute("uv",new Ft(_,f)),E.setAttribute("faceIndex",new Ft(v,m)),t.push(E),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gd(n,t,e){let i=new Ve(n,t,e);return i.texture.mapping=wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ha(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A_(n,t,e){let i=new Float32Array(Qn),s=new L(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Vd(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Wd(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function R_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ll||c===hl,h=c===Hs||c===Gs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new $s(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new $s(n));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function C_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P_(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let g=u.morphAttributes[x];for(let f=0,m=g.length;f<m;f++)t.remove(g[f])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let x in u)t.update(u[x],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let x in p){let g=p[x];for(let f=0,m=g.length;f<m;f++)t.update(g[f],n.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,x=d.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let _=0,v=y.length;_<v;_+=3){let E=y[_+0],S=y[_+1],T=y[_+2];u.push(E,S,S,T,T,E)}}else if(x!==void 0){let y=x.array;g=x.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let E=_+0,S=_+1,T=_+2;u.push(E,S,S,T,T,E)}}else return;let f=new(Df(u)?uo:ho)(u,1);f.version=g;let m=r.get(d);m&&t.remove(m),r.set(d,f)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function I_(n,t,e,i){let s=i.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,x){n.drawElements(r,x,o,p*c),e.update(x,r,1)}function d(p,x,g){if(g===0)return;let f,m;if(s)f=n,m="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,x,o,p*c,g),e.update(x,r,g)}function u(p,x,g){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<g;m++)this.render(p[m]/c,x[m]);else{f.multiDrawElementsWEBGL(r,x,0,o,p,0,g);let m=0;for(let y=0;y<g;y++)m+=x[y];e.update(m,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function L_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D_(n,t){return n[0]-t[0]}function k_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function U_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new be,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==x){let D=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",D)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],C=0;y===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let b=h.attributes.position.count*C,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*M*4*x),I=new co(A,b,M,x);I.type=Pn,I.needsUpdate=!0;let O=C*4;for(let k=0;k<x;k++){let U=E[k],F=S[k],z=T[k],X=b*M*4*k;for(let Q=0;Q<U.count;Q++){let H=Q*O;y===!0&&(a.fromBufferAttribute(U,Q),A[X+H+0]=a.x,A[X+H+1]=a.y,A[X+H+2]=a.z,A[X+H+3]=0),_===!0&&(a.fromBufferAttribute(F,Q),A[X+H+4]=a.x,A[X+H+5]=a.y,A[X+H+6]=a.z,A[X+H+7]=0),v===!0&&(a.fromBufferAttribute(z,Q),A[X+H+8]=a.x,A[X+H+9]=a.y,A[X+H+10]=a.z,A[X+H+11]=z.itemSize===4?a.w:1)}}g={count:x,texture:I,size:new Et(b,M)},r.set(h,g),h.addEventListener("dispose",D)}let f=0;for(let y=0;y<u.length;y++)f+=u[y];let m=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let p=u===void 0?0:u.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];i[h.id]=x}for(let _=0;_<p;_++){let v=x[_];v[0]=_,v[1]=u[_]}x.sort(k_);for(let _=0;_<8;_++)_<p&&x[_][1]?(o[_][0]=x[_][0],o[_][1]=x[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(D_);let g=h.morphAttributes.position,f=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=o[_],E=v[0],S=v[1];E!==Number.MAX_SAFE_INTEGER&&S?(g&&h.getAttribute("morphTarget"+_)!==g[E]&&h.setAttribute("morphTarget"+_,g[E]),f&&h.getAttribute("morphNormal"+_)!==f[E]&&h.setAttribute("morphNormal"+_,f[E]),s[_]=S,m+=S):(g&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),f&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let y=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function N_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var mo=class extends Ci{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:is,h!==is&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===is&&(i=Cn),i===void 0&&h===Vs&&(i=es),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Of=new Ci,Ff=new mo(1,1);Ff.compareFunction=Lf;var Bf=new co,zf=new gl,Hf=new po,Xd=[],$d=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Zs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ro(n,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),Ne(e,i)}}function G_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Yd.set(i),n.uniformMatrix3fv(this.addr,!1,Yd),Ne(e,i)}}function V_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;qd.set(i),n.uniformMatrix4fv(this.addr,!1,qd),Ne(e,i)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function K_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Ff:Of;e.setTexture2D(t||r,s)}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zf,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hf,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bf,s)}function iy(n){switch(n){case 5126:return O_;case 35664:return F_;case 35665:return B_;case 35666:return z_;case 35674:return H_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return $_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return j_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function ny(n,t){n.uniform1fv(this.addr,t)}function sy(n,t){let e=Zs(t,this.size,2);n.uniform2fv(this.addr,e)}function ry(n,t){let e=Zs(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=Zs(t,this.size,4);n.uniform4fv(this.addr,e)}function oy(n,t){let e=Zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cy(n,t){let e=Zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ly(n,t){let e=Zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function fy(n,t){n.uniform4iv(this.addr,t)}function py(n,t){n.uniform1uiv(this.addr,t)}function my(n,t){n.uniform2uiv(this.addr,t)}function gy(n,t){n.uniform3uiv(this.addr,t)}function xy(n,t){n.uniform4uiv(this.addr,t)}function _y(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Of,r[a])}function yy(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function vy(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hf,r[a])}function by(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function My(n){switch(n){case 5126:return ny;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return by}}var yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iy(e.type)}},vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function jd(n,t){n.seq.push(t),n.map[t.id]=t}function Sy(n,t,e){let i=n.name,s=i.length;for(Qc.lastIndex=0;;){let r=Qc.exec(i),a=Qc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jd(e,l===void 0?new yl(o,n,t):new vl(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new bl(o),jd(e,d)),e=d}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Sy(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Jd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ey=37297,Ty=0;function wy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Ay(n){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(n),i;switch(t===e?i="":t===io&&e===eo?i="LinearDisplayP3ToLinearSRGB":t===eo&&e===io&&(i="LinearSRGBToLinearDisplayP3"),n){case gn:case Ao:return[i,"LinearTransferOETF"];case Jt:case th:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Kd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wy(n.getShaderSource(t),a)}else return s}function Ry(n,t){let e=Ay(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Cy(n,t){let e;switch(t){case Ur:e="Linear";break;case Zl:e="Reinhard";break;case jl:e="OptimizedCineon";break;case Ys:e="ACESFilmic";break;case Jl:e="AgX";break;case zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Py(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fs).join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fs).join(`
`)}function Ly(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Fs(n){return n!==""}function Qd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(ky,Ny)}var Uy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ny(n,t){let e=jt[t];if(e===void 0){let i=Uy.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(n){return n.replace(Oy,Fy)}function Fy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function By(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===dn&&(t="SHADOWMAP_TYPE_VSM"),t}function zy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function Gy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Fm:t="ENVMAP_BLENDING_MIX";break;case Bm:t="ENVMAP_BLENDING_ADD";break}return t}function Vy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=By(e),l=zy(e),h=Hy(e),d=Gy(e),u=Vy(e),p=e.isWebGL2?"":Py(e),x=Iy(e),g=Ly(r),f=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),y.length>0&&(y+=`
`)):(m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),y=[p,nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Cy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Ml(a),a=Qd(a,e),a=tf(a,e),o=Ml(o),o=Qd(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+a,E=_+y+o,S=Jd(s,s.VERTEX_SHADER,v),T=Jd(s,s.FRAGMENT_SHADER,E);s.attachShader(f,S),s.attachShader(f,T),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function C(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(f).trim(),D=s.getShaderInfoLog(S).trim(),k=s.getShaderInfoLog(T).trim(),U=!0,F=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,S,T);else{let z=Kd(s,S,"vertex"),X=Kd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+z+`
`+X)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||k==="")&&(F=!1);F&&(I.diagnostics={runnable:U,programLog:O,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:y}})}s.deleteShader(S),s.deleteShader(T),b=new zs(s,f),M=Dy(s,f)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,Ey)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ty++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=T,this}var Xy=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new El(t),e.set(t,i)),i}},El=class{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}};function $y(n,t,e,i,s,r,a){let o=new lo,c=new Sl,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return b===0?"uv":`uv${b}`}function f(b,M,A,I,O){let D=I.fog,k=O.geometry,U=b.isMeshStandardMaterial?I.environment:null,F=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),z=F&&F.mapping===wo?F.image.height:null,X=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=Q!==void 0?Q.length:0,G=0;k.morphAttributes.position!==void 0&&(G=1),k.morphAttributes.normal!==void 0&&(G=2),k.morphAttributes.color!==void 0&&(G=3);let B,Z,tt,ht;if(X){let ri=Zi[X];B=ri.vertexShader,Z=ri.fragmentShader}else B=b.vertexShader,Z=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),ht=c.getFragmentShaderID(b);let J=n.getRenderTarget(),dt=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,ot=!!b.map,Pt=!!b.matcap,V=!!F,Xt=!!b.aoMap,mt=!!b.lightMap,yt=!!b.bumpMap,ct=!!b.normalMap,$t=!!b.displacementMap,It=!!b.emissiveMap,R=!!b.metalnessMap,w=!!b.roughnessMap,$=b.anisotropy>0,it=b.clearcoat>0,et=b.iridescence>0,st=b.sheen>0,St=b.transmission>0,lt=$&&!!b.anisotropyMap,gt=it&&!!b.clearcoatMap,kt=it&&!!b.clearcoatNormalMap,Qt=it&&!!b.clearcoatRoughnessMap,rt=et&&!!b.iridescenceMap,de=et&&!!b.iridescenceThicknessMap,se=st&&!!b.sheenColorMap,Wt=st&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,wt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,le=St&&!!b.transmissionMap,Ee=St&&!!b.thicknessMap,ee=!!b.gradientMap,ft=!!b.alphaMap,N=b.alphaTest>0,xt=!!b.alphaHash,_t=!!b.extensions,Bt=!!k.attributes.uv1,Ut=!!k.attributes.uv2,xe=!!k.attributes.uv3,_e=Ln;return b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=n.toneMapping),{isWebGL2:h,shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:Z,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:at,instancing:dt,instancingColor:dt&&O.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gn,map:ot,matcap:Pt,envMap:V,envMapMode:V&&F.mapping,envMapCubeUVHeight:z,aoMap:Xt,lightMap:mt,bumpMap:yt,normalMap:ct,displacementMap:u&&$t,emissiveMap:It,normalMapObjectSpace:ct&&b.normalMapType===Km,normalMapTangentSpace:ct&&b.normalMapType===Ql,metalnessMap:R,roughnessMap:w,anisotropy:$,anisotropyMap:lt,clearcoat:it,clearcoatMap:gt,clearcoatNormalMap:kt,clearcoatRoughnessMap:Qt,iridescence:et,iridescenceMap:rt,iridescenceThicknessMap:de,sheen:st,sheenColorMap:se,sheenRoughnessMap:Wt,specularMap:Dt,specularColorMap:wt,specularIntensityMap:Zt,transmission:St,transmissionMap:le,thicknessMap:Ee,gradientMap:ee,opaque:b.transparent===!1&&b.blending===In,alphaMap:ft,alphaTest:N,alphaHash:xt,combine:b.combine,mapUv:ot&&g(b.map.channel),aoMapUv:Xt&&g(b.aoMap.channel),lightMapUv:mt&&g(b.lightMap.channel),bumpMapUv:yt&&g(b.bumpMap.channel),normalMapUv:ct&&g(b.normalMap.channel),displacementMapUv:$t&&g(b.displacementMap.channel),emissiveMapUv:It&&g(b.emissiveMap.channel),metalnessMapUv:R&&g(b.metalnessMap.channel),roughnessMapUv:w&&g(b.roughnessMap.channel),anisotropyMapUv:lt&&g(b.anisotropyMap.channel),clearcoatMapUv:gt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:kt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&g(b.sheenRoughnessMap.channel),specularMapUv:Dt&&g(b.specularMap.channel),specularColorMapUv:wt&&g(b.specularColorMap.channel),specularIntensityMapUv:Zt&&g(b.specularIntensityMap.channel),transmissionMapUv:le&&g(b.transmissionMap.channel),thicknessMapUv:Ee&&g(b.thicknessMap.channel),alphaMapUv:ft&&g(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||$),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:Ut,vertexUv3s:xe,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(ot||ft),fog:!!D,useFog:b.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:G,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ge,flipSided:b.side===we,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:_t&&b.extensions.derivatives===!0,extensionFragDepth:_t&&b.extensions.fragDepth===!0,extensionDrawBuffers:_t&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function v(b){let M=x[b.type],A;if(M){let I=Zi[M];A=Qi.clone(I.uniforms)}else A=b.uniforms;return A}function E(b,M){let A;for(let I=0,O=l.length;I<O;I++){let D=l[I];if(D.cacheKey===M){A=D,++A.usedTimes;break}}return A===void 0&&(A=new Wy(n,M,b,r),l.push(A)),A}function S(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),b.destroy()}}function T(b){c.remove(b)}function C(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:C}}function qy(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Yy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,p,x,g,f){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:p,groupOrder:x,renderOrder:d.renderOrder,z:g,group:f},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=p,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=g,m.group=f),t++,m}function o(d,u,p,x,g,f){let m=a(d,u,p,x,g,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(d,u,p,x,g,f){let m=a(d,u,p,x,g,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||Yy),i.length>1&&i.sort(u||sf),s.length>1&&s.sort(u||sf)}function h(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new rf,n.set(i,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ut};break;case"SpotLight":e={position:new L,direction:new L,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ky=0;function Qy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tv(n,t){let e=new jy,i=Jy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,a=new Vt,o=new Vt;function c(h,d){let u=0,p=0,x=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let g=0,f=0,m=0,y=0,_=0,v=0,E=0,S=0,T=0,C=0,b=0;h.sort(Qy);let M=d===!0?Math.PI:1;for(let I=0,O=h.length;I<O;I++){let D=h[I],k=D.color,U=D.intensity,F=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=k.r*U*M,p+=k.g*U*M,x+=k.b*U*M;else if(D.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(D.sh.coefficients[X],U);b++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){let Q=D.shadow,H=i.get(D);H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,s.directionalShadow[g]=H,s.directionalShadowMap[g]=z,s.directionalShadowMatrix[g]=D.shadow.matrix,v++}s.directional[g]=X,g++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(k).multiplyScalar(U*M),X.distance=F,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,s.spot[m]=X;let Q=D.shadow;if(D.map&&(s.spotLightMap[T]=D.map,T++,Q.updateMatrices(D),D.castShadow&&C++),s.spotLightMatrix[m]=Q.matrix,D.castShadow){let H=i.get(D);H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,s.spotShadow[m]=H,s.spotShadowMap[m]=z,S++}m++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(k).multiplyScalar(U),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),s.rectArea[y]=X,y++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity*M),X.distance=D.distance,X.decay=D.decay,D.castShadow){let Q=D.shadow,H=i.get(D);H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,s.pointShadow[f]=H,s.pointShadowMap[f]=z,s.pointShadowMatrix[f]=D.shadow.matrix,E++}s.point[f]=X,f++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(U*M),X.groundColor.copy(D.groundColor).multiplyScalar(U*M),s.hemi[_]=X,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==g||A.pointLength!==f||A.spotLength!==m||A.rectAreaLength!==y||A.hemiLength!==_||A.numDirectionalShadows!==v||A.numPointShadows!==E||A.numSpotShadows!==S||A.numSpotMaps!==T||A.numLightProbes!==b)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=y,s.point.length=f,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=S+T-C,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=b,A.directionalLength=g,A.pointLength=f,A.spotLength=m,A.rectAreaLength=y,A.hemiLength=_,A.numDirectionalShadows=v,A.numPointShadows=E,A.numSpotShadows=S,A.numSpotMaps=T,A.numLightProbes=b,s.version=Ky++)}function l(h,d){let u=0,p=0,x=0,g=0,f=0,m=d.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let v=h[y];if(v.isDirectionalLight){let E=s.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),u++}else if(v.isSpotLight){let E=s.spot[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),x++}else if(v.isRectAreaLight){let E=s.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),a.premultiply(m),o.extractRotation(a),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let E=s.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let E=s.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:c,setupView:l,state:s}}function af(n,t){let e=new tv(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function c(d){e.setup(i,d)}function l(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ev(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new af(n,t),e.set(r,[c])):a>=o.length?(c=new af(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Tl=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function sv(n,t,e){let i=new Pr,s=new Et,r=new Et,a=new be,o=new Tl({depthPacking:Jm}),c=new wl,l={},h=e.maxTextureSize,d={[kn]:we,[we]:kn,[ge]:ge},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:iv,fragmentShader:nv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new K(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let m=this.type;this.render=function(S,T,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ji),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=m!==dn&&this.type===dn,D=m===dn&&this.type!==dn;for(let k=0,U=S.length;k<U;k++){let F=S[k],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();if(s.multiply(X),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,z.mapSize.y=r.y)),z.map===null||O===!0||D===!0){let H=this.type!==dn?{minFilter:Ge,magFilter:Ge}:{};z.map!==null&&z.map.dispose(),z.map=new Ve(s.x,s.y,H),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let Q=z.getViewportCount();for(let H=0;H<Q;H++){let G=z.getViewport(H);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a),z.updateMatrices(F,H),i=z.getFrustum(),v(T,C,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===dn&&y(z,C),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(b,M,A)};function y(S,T){let C=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ve(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,u,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,p,g,null)}function _(S,T,C,b){let M=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=M.uuid,O=T.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let k=D[O];k===void 0&&(k=M.clone(),D[O]=k,T.addEventListener("dispose",E)),M=k}if(M.visible=T.visible,M.wireframe=T.wireframe,b===dn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=C}return M}function v(S,T,C,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===dn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=t.update(S),D=S.material;if(Array.isArray(D)){let k=O.groups;for(let U=0,F=k.length;U<F;U++){let z=k[U],X=D[z.materialIndex];if(X&&X.visible){let Q=_(S,X,b,M);S.onBeforeShadow(n,S,T,C,O,Q,z),n.renderBufferDirect(C,null,O,Q,S,z),S.onAfterShadow(n,S,T,C,O,Q,z)}}}else if(D.visible){let k=_(S,D,b,M);S.onBeforeShadow(n,S,T,C,O,k,null),n.renderBufferDirect(C,null,O,k,S,null),S.onAfterShadow(n,S,T,C,O,k,null)}}let I=S.children;for(let O=0,D=I.length;O<D;O++)v(I[O],T,C,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function rv(n,t,e){let i=e.isWebGL2;function s(){let N=!1,xt=new be,_t=null,Bt=new be(0,0,0,0);return{setMask:function(Ut){_t!==Ut&&!N&&(n.colorMask(Ut,Ut,Ut,Ut),_t=Ut)},setLocked:function(Ut){N=Ut},setClear:function(Ut,xe,_e,Be,ri){ri===!0&&(Ut*=Be,xe*=Be,_e*=Be),xt.set(Ut,xe,_e,Be),Bt.equals(xt)===!1&&(n.clearColor(Ut,xe,_e,Be),Bt.copy(xt))},reset:function(){N=!1,_t=null,Bt.set(-1,0,0,0)}}}function r(){let N=!1,xt=null,_t=null,Bt=null;return{setTest:function(Ut){Ut?at(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ut){xt!==Ut&&!N&&(n.depthMask(Ut),xt=Ut)},setFunc:function(Ut){if(_t!==Ut){switch(Ut){case Im:n.depthFunc(n.NEVER);break;case Lm:n.depthFunc(n.ALWAYS);break;case Dm:n.depthFunc(n.LESS);break;case Ja:n.depthFunc(n.LEQUAL);break;case km:n.depthFunc(n.EQUAL);break;case Um:n.depthFunc(n.GEQUAL);break;case Nm:n.depthFunc(n.GREATER);break;case Om:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Ut}},setLocked:function(Ut){N=Ut},setClear:function(Ut){Bt!==Ut&&(n.clearDepth(Ut),Bt=Ut)},reset:function(){N=!1,xt=null,_t=null,Bt=null}}}function a(){let N=!1,xt=null,_t=null,Bt=null,Ut=null,xe=null,_e=null,Be=null,ri=null;return{setTest:function(ye){N||(ye?at(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(ye){xt!==ye&&!N&&(n.stencilMask(ye),xt=ye)},setFunc:function(ye,ai,Yi){(_t!==ye||Bt!==ai||Ut!==Yi)&&(n.stencilFunc(ye,ai,Yi),_t=ye,Bt=ai,Ut=Yi)},setOp:function(ye,ai,Yi){(xe!==ye||_e!==ai||Be!==Yi)&&(n.stencilOp(ye,ai,Yi),xe=ye,_e=ai,Be=Yi)},setLocked:function(ye){N=ye},setClear:function(ye){ri!==ye&&(n.clearStencil(ye),ri=ye)},reset:function(){N=!1,xt=null,_t=null,Bt=null,Ut=null,xe=null,_e=null,Be=null,ri=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,d=new WeakMap,u={},p={},x=new WeakMap,g=[],f=null,m=!1,y=null,_=null,v=null,E=null,S=null,T=null,C=null,b=new ut(0,0,0),M=0,A=!1,I=null,O=null,D=null,k=null,U=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=X>=1):Q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=X>=2);let H=null,G={},B=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),tt=new be().fromArray(B),ht=new be().fromArray(Z);function J(N,xt,_t,Bt){let Ut=new Uint8Array(4),xe=n.createTexture();n.bindTexture(N,xe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<_t;_e++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(xt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(xt+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return xe}let dt={};dt[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(dt[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),at(n.DEPTH_TEST),c.setFunc(Ja),It(!1),R(zu),at(n.CULL_FACE),ct(Ji);function at(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ot(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Pt(N,xt){return p[N]!==xt?(n.bindFramebuffer(N,xt),p[N]=xt,i&&(N===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=xt),N===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=xt)),!0):!1}function V(N,xt){let _t=g,Bt=!1;if(N)if(_t=x.get(xt),_t===void 0&&(_t=[],x.set(xt,_t)),N.isWebGLMultipleRenderTargets){let Ut=N.texture;if(_t.length!==Ut.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,_e=Ut.length;xe<_e;xe++)_t[xe]=n.COLOR_ATTACHMENT0+xe;_t.length=Ut.length,Bt=!0}}else _t[0]!==n.COLOR_ATTACHMENT0&&(_t[0]=n.COLOR_ATTACHMENT0,Bt=!0);else _t[0]!==n.BACK&&(_t[0]=n.BACK,Bt=!0);Bt&&(e.isWebGL2?n.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function Xt(N){return f!==N?(n.useProgram(N),f=N,!0):!1}let mt={[Kn]:n.FUNC_ADD,[gm]:n.FUNC_SUBTRACT,[xm]:n.FUNC_REVERSE_SUBTRACT};if(i)mt[Vu]=n.MIN,mt[Wu]=n.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(mt[Vu]=N.MIN_EXT,mt[Wu]=N.MAX_EXT)}let yt={[_m]:n.ZERO,[ym]:n.ONE,[vm]:n.SRC_COLOR,[ol]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[Em]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[bm]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[Am]:n.CONSTANT_COLOR,[Rm]:n.ONE_MINUS_CONSTANT_COLOR,[Cm]:n.CONSTANT_ALPHA,[Pm]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(N,xt,_t,Bt,Ut,xe,_e,Be,ri,ye){if(N===Ji){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(at(n.BLEND),m=!0),N!==mm){if(N!==y||ye!==A){if((_!==Kn||S!==Kn)&&(n.blendEquation(n.FUNC_ADD),_=Kn,S=Kn),ye)switch(N){case In:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,E=null,T=null,C=null,b.set(0,0,0),M=0,y=N,A=ye}return}Ut=Ut||xt,xe=xe||_t,_e=_e||Bt,(xt!==_||Ut!==S)&&(n.blendEquationSeparate(mt[xt],mt[Ut]),_=xt,S=Ut),(_t!==v||Bt!==E||xe!==T||_e!==C)&&(n.blendFuncSeparate(yt[_t],yt[Bt],yt[xe],yt[_e]),v=_t,E=Bt,T=xe,C=_e),(Be.equals(b)===!1||ri!==M)&&(n.blendColor(Be.r,Be.g,Be.b,ri),b.copy(Be),M=ri),y=N,A=!1}function $t(N,xt){N.side===ge?ot(n.CULL_FACE):at(n.CULL_FACE);let _t=N.side===we;xt&&(_t=!_t),It(_t),N.blending===In&&N.transparent===!1?ct(Ji):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let Bt=N.stencilWrite;l.setTest(Bt),Bt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function R(N){N!==fm?(at(n.CULL_FACE),N!==O&&(N===zu?n.cullFace(n.BACK):N===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),O=N}function w(N){N!==D&&(z&&n.lineWidth(N),D=N)}function $(N,xt,_t){N?(at(n.POLYGON_OFFSET_FILL),(k!==xt||U!==_t)&&(n.polygonOffset(xt,_t),k=xt,U=_t)):ot(n.POLYGON_OFFSET_FILL)}function it(N){N?at(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function et(N){N===void 0&&(N=n.TEXTURE0+F-1),H!==N&&(n.activeTexture(N),H=N)}function st(N,xt,_t){_t===void 0&&(H===null?_t=n.TEXTURE0+F-1:_t=H);let Bt=G[_t];Bt===void 0&&(Bt={type:void 0,texture:void 0},G[_t]=Bt),(Bt.type!==N||Bt.texture!==xt)&&(H!==_t&&(n.activeTexture(_t),H=_t),n.bindTexture(N,xt||dt[N]),Bt.type=N,Bt.texture=xt)}function St(){let N=G[H];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(N){tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function le(N){ht.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function Ee(N,xt){let _t=d.get(xt);_t===void 0&&(_t=new WeakMap,d.set(xt,_t));let Bt=_t.get(N);Bt===void 0&&(Bt=n.getUniformBlockIndex(xt,N.name),_t.set(N,Bt))}function ee(N,xt){let Bt=d.get(xt).get(N);h.get(xt)!==Bt&&(n.uniformBlockBinding(xt,Bt,N.__bindingPointIndex),h.set(xt,Bt))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,G={},p={},x=new WeakMap,g=[],f=null,m=!1,y=null,_=null,v=null,E=null,S=null,T=null,C=null,b=new ut(0,0,0),M=0,A=!1,I=null,O=null,D=null,k=null,U=null,tt.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:at,disable:ot,bindFramebuffer:Pt,drawBuffers:V,useProgram:Xt,setBlending:ct,setMaterial:$t,setFlipSided:It,setCullFace:R,setLineWidth:w,setPolygonOffset:$,setScissorTest:it,activeTexture:et,bindTexture:st,unbindTexture:St,compressedTexImage2D:lt,compressedTexImage3D:gt,texImage2D:Dt,texImage3D:wt,updateUBOMapping:Ee,uniformBlockBinding:ee,texStorage2D:se,texStorage3D:Wt,texSubImage2D:kt,texSubImage3D:Qt,compressedTexSubImage2D:rt,compressedTexSubImage3D:de,scissor:Zt,viewport:le,reset:ft}}function av(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return p?new OffscreenCanvas(R,w):ro("canvas")}function g(R,w,$,it){let et=1;if((R.width>it||R.height>it)&&(et=it/Math.max(R.width,R.height)),et<1||w===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap){let st=w?so:Math.floor,St=st(et*R.width),lt=st(et*R.height);d===void 0&&(d=x(St,lt));let gt=$?x(St,lt):d;return gt.width=St,gt.height=lt,gt.getContext("2d").drawImage(R,0,0,St,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+St+"x"+lt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function f(R){return pl(R.width)&&pl(R.height)}function m(R){return o?!1:R.wrapS!==Bi||R.wrapT!==Bi||R.minFilter!==Ge&&R.minFilter!==Ai}function y(R,w){return R.generateMipmaps&&w&&R.minFilter!==Ge&&R.minFilter!==Ai}function _(R){n.generateMipmap(R)}function v(R,w,$,it,et=!1){if(o===!1)return w;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=w;if(w===n.RED&&($===n.FLOAT&&(st=n.R32F),$===n.HALF_FLOAT&&(st=n.R16F),$===n.UNSIGNED_BYTE&&(st=n.R8)),w===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.R8UI),$===n.UNSIGNED_SHORT&&(st=n.R16UI),$===n.UNSIGNED_INT&&(st=n.R32UI),$===n.BYTE&&(st=n.R8I),$===n.SHORT&&(st=n.R16I),$===n.INT&&(st=n.R32I)),w===n.RG&&($===n.FLOAT&&(st=n.RG32F),$===n.HALF_FLOAT&&(st=n.RG16F),$===n.UNSIGNED_BYTE&&(st=n.RG8)),w===n.RGBA){let St=et?to:ce.getTransfer(it);$===n.FLOAT&&(st=n.RGBA32F),$===n.HALF_FLOAT&&(st=n.RGBA16F),$===n.UNSIGNED_BYTE&&(st=St===me?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function E(R,w,$){return y(R,$)===!0||R.isFramebufferTexture&&R.minFilter!==Ge&&R.minFilter!==Ai?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){return R===Ge||R===Xu||R===Tc?n.NEAREST:n.LINEAR}function T(R){let w=R.target;w.removeEventListener("dispose",T),b(w),w.isVideoTexture&&h.delete(w)}function C(R){let w=R.target;w.removeEventListener("dispose",C),A(w)}function b(R){let w=i.get(R);if(w.__webglInit===void 0)return;let $=R.source,it=u.get($);if(it){let et=it[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(R),Object.keys(it).length===0&&u.delete($)}i.remove(R)}function M(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let $=R.source,it=u.get($);delete it[w.__cacheKey],a.memory.textures--}function A(R){let w=R.texture,$=i.get(R),it=i.get(w);if(it.__webglTexture!==void 0&&(n.deleteTexture(it.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray($.__webglFramebuffer[et]))for(let st=0;st<$.__webglFramebuffer[et].length;st++)n.deleteFramebuffer($.__webglFramebuffer[et][st]);else n.deleteFramebuffer($.__webglFramebuffer[et]);$.__webglDepthbuffer&&n.deleteRenderbuffer($.__webglDepthbuffer[et])}else{if(Array.isArray($.__webglFramebuffer))for(let et=0;et<$.__webglFramebuffer.length;et++)n.deleteFramebuffer($.__webglFramebuffer[et]);else n.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&n.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&n.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let et=0;et<$.__webglColorRenderbuffer.length;et++)$.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer($.__webglColorRenderbuffer[et]);$.__webglDepthRenderbuffer&&n.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let et=0,st=w.length;et<st;et++){let St=i.get(w[et]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(w[et])}i.remove(w),i.remove(R)}let I=0;function O(){I=0}function D(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function k(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function U(R,w){let $=i.get(R);if(R.isVideoTexture&&$t(R),R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){let it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt($,R,w);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+w)}function F(R,w){let $=i.get(R);if(R.version>0&&$.__version!==R.version){tt($,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+w)}function z(R,w){let $=i.get(R);if(R.version>0&&$.__version!==R.version){tt($,R,w);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+w)}function X(R,w){let $=i.get(R);if(R.version>0&&$.__version!==R.version){ht($,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w)}let Q={[ke]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},H={[Ge]:n.NEAREST,[Xu]:n.NEAREST_MIPMAP_NEAREST,[Tc]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[Hm]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},G={[Qm]:n.NEVER,[r0]:n.ALWAYS,[t0]:n.LESS,[Lf]:n.LEQUAL,[e0]:n.EQUAL,[s0]:n.GEQUAL,[i0]:n.GREATER,[n0]:n.NOTEQUAL};function B(R,w,$){if($?(n.texParameteri(R,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,H[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,H[w.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==Bi||w.wrapT!==Bi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,S(w.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==Ge&&w.minFilter!==Ai&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ge||w.minFilter!==Tc&&w.minFilter!==Ar||w.type===Pn&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===pi&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function Z(R,w){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));let it=w.source,et=u.get(it);et===void 0&&(et={},u.set(it,et));let st=k(w);if(st!==R.__cacheKey){et[st]===void 0&&(et[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),et[st].usedTimes++;let St=et[R.__cacheKey];St!==void 0&&(et[R.__cacheKey].usedTimes--,St.usedTimes===0&&M(w)),R.__cacheKey=st,R.__webglTexture=et[st].texture}return $}function tt(R,w,$){let it=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=n.TEXTURE_3D);let et=Z(R,w),st=w.source;e.bindTexture(it,R.__webglTexture,n.TEXTURE0+$);let St=i.get(st);if(st.version!==St.__version||et===!0){e.activeTexture(n.TEXTURE0+$);let lt=ce.getPrimaries(ce.workingColorSpace),gt=w.colorSpace===Ri?null:ce.getPrimaries(w.colorSpace),kt=w.colorSpace===Ri||lt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Qt=m(w)&&f(w.image)===!1,rt=g(w.image,Qt,!1,s.maxTextureSize);rt=It(w,rt);let de=f(rt)||o,se=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type),Dt=v(w.internalFormat,se,Wt,w.colorSpace,w.isVideoTexture);B(it,w,de);let wt,Zt=w.mipmaps,le=o&&w.isVideoTexture!==!0&&Dt!==Pf,Ee=St.__version===void 0||et===!0,ee=E(w,rt,de);if(w.isDepthTexture)Dt=n.DEPTH_COMPONENT,o?w.type===Pn?Dt=n.DEPTH_COMPONENT32F:w.type===Cn?Dt=n.DEPTH_COMPONENT24:w.type===es?Dt=n.DEPTH24_STENCIL8:Dt=n.DEPTH_COMPONENT16:w.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===is&&Dt===n.DEPTH_COMPONENT&&w.type!==Kl&&w.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Cn,Wt=r.convert(w.type)),w.format===Vs&&Dt===n.DEPTH_COMPONENT&&(Dt=n.DEPTH_STENCIL,w.type!==es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=es,Wt=r.convert(w.type))),Ee&&(le?e.texStorage2D(n.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,se,Wt,null));else if(w.isDataTexture)if(Zt.length>0&&de){le&&Ee&&e.texStorage2D(n.TEXTURE_2D,ee,Dt,Zt[0].width,Zt[0].height);for(let ft=0,N=Zt.length;ft<N;ft++)wt=Zt[ft],le?e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,se,Wt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,Dt,wt.width,wt.height,0,se,Wt,wt.data);w.generateMipmaps=!1}else le?(Ee&&e.texStorage2D(n.TEXTURE_2D,ee,Dt,rt.width,rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,se,Wt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,se,Wt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,Dt,Zt[0].width,Zt[0].height,rt.depth);for(let ft=0,N=Zt.length;ft<N;ft++)wt=Zt[ft],w.format!==zi?se!==null?le?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,rt.depth,se,wt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Dt,wt.width,wt.height,rt.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,rt.depth,se,Wt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Dt,wt.width,wt.height,rt.depth,0,se,Wt,wt.data)}else{le&&Ee&&e.texStorage2D(n.TEXTURE_2D,ee,Dt,Zt[0].width,Zt[0].height);for(let ft=0,N=Zt.length;ft<N;ft++)wt=Zt[ft],w.format!==zi?se!==null?le?e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,se,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Dt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,se,Wt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,Dt,wt.width,wt.height,0,se,Wt,wt.data)}else if(w.isDataArrayTexture)le?(Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,Dt,rt.width,rt.height,rt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,se,Wt,rt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,se,Wt,rt.data);else if(w.isData3DTexture)le?(Ee&&e.texStorage3D(n.TEXTURE_3D,ee,Dt,rt.width,rt.height,rt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,se,Wt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,se,Wt,rt.data);else if(w.isFramebufferTexture){if(Ee)if(le)e.texStorage2D(n.TEXTURE_2D,ee,Dt,rt.width,rt.height);else{let ft=rt.width,N=rt.height;for(let xt=0;xt<ee;xt++)e.texImage2D(n.TEXTURE_2D,xt,Dt,ft,N,0,se,Wt,null),ft>>=1,N>>=1}}else if(Zt.length>0&&de){le&&Ee&&e.texStorage2D(n.TEXTURE_2D,ee,Dt,Zt[0].width,Zt[0].height);for(let ft=0,N=Zt.length;ft<N;ft++)wt=Zt[ft],le?e.texSubImage2D(n.TEXTURE_2D,ft,0,0,se,Wt,wt):e.texImage2D(n.TEXTURE_2D,ft,Dt,se,Wt,wt);w.generateMipmaps=!1}else le?(Ee&&e.texStorage2D(n.TEXTURE_2D,ee,Dt,rt.width,rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,se,Wt,rt)):e.texImage2D(n.TEXTURE_2D,0,Dt,se,Wt,rt);y(w,de)&&_(it),St.__version=st.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ht(R,w,$){if(w.image.length!==6)return;let it=Z(R,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);let st=i.get(et);if(et.version!==st.__version||it===!0){e.activeTexture(n.TEXTURE0+$);let St=ce.getPrimaries(ce.workingColorSpace),lt=w.colorSpace===Ri?null:ce.getPrimaries(w.colorSpace),gt=w.colorSpace===Ri||St===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let kt=w.isCompressedTexture||w.image[0].isCompressedTexture,Qt=w.image[0]&&w.image[0].isDataTexture,rt=[];for(let ft=0;ft<6;ft++)!kt&&!Qt?rt[ft]=g(w.image[ft],!1,!0,s.maxCubemapSize):rt[ft]=Qt?w.image[ft].image:w.image[ft],rt[ft]=It(w,rt[ft]);let de=rt[0],se=f(de)||o,Wt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),wt=v(w.internalFormat,Wt,Dt,w.colorSpace),Zt=o&&w.isVideoTexture!==!0,le=st.__version===void 0||it===!0,Ee=E(w,de,se);B(n.TEXTURE_CUBE_MAP,w,se);let ee;if(kt){Zt&&le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,wt,de.width,de.height);for(let ft=0;ft<6;ft++){ee=rt[ft].mipmaps;for(let N=0;N<ee.length;N++){let xt=ee[N];w.format!==zi?Wt!==null?Zt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N,0,0,xt.width,xt.height,Wt,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N,wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N,0,0,xt.width,xt.height,Wt,Dt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N,wt,xt.width,xt.height,0,Wt,Dt,xt.data)}}}else{ee=w.mipmaps,Zt&&le&&(ee.length>0&&Ee++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,wt,rt[0].width,rt[0].height));for(let ft=0;ft<6;ft++)if(Qt){Zt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,rt[ft].width,rt[ft].height,Wt,Dt,rt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,rt[ft].width,rt[ft].height,0,Wt,Dt,rt[ft].data);for(let N=0;N<ee.length;N++){let _t=ee[N].image[ft].image;Zt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N+1,0,0,_t.width,_t.height,Wt,Dt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N+1,wt,_t.width,_t.height,0,Wt,Dt,_t.data)}}else{Zt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Wt,Dt,rt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,Wt,Dt,rt[ft]);for(let N=0;N<ee.length;N++){let xt=ee[N];Zt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N+1,0,0,Wt,Dt,xt.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,N+1,wt,Wt,Dt,xt.image[ft])}}}y(w,se)&&_(n.TEXTURE_CUBE_MAP),st.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function J(R,w,$,it,et,st){let St=r.convert($.format,$.colorSpace),lt=r.convert($.type),gt=v($.internalFormat,St,lt,$.colorSpace);if(!i.get(w).__hasExternalTextures){let Qt=Math.max(1,w.width>>st),rt=Math.max(1,w.height>>st);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,st,gt,Qt,rt,w.depth,0,St,lt,null):e.texImage2D(et,st,gt,Qt,rt,0,St,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ct(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,et,i.get($).__webglTexture,0,yt(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,et,i.get($).__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(R,w,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let it=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if($||ct(w)){let et=w.depthTexture;et&&et.isDepthTexture&&(et.type===Pn?it=n.DEPTH_COMPONENT32F:et.type===Cn&&(it=n.DEPTH_COMPONENT24));let st=yt(w);ct(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,it,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,st,it,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let it=yt(w);$&&ct(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,n.DEPTH24_STENCIL8,w.width,w.height):ct(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let it=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0;et<it.length;et++){let st=it[et],St=r.convert(st.format,st.colorSpace),lt=r.convert(st.type),gt=v(st.internalFormat,St,lt,st.colorSpace),kt=yt(w);$&&ct(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,gt,w.width,w.height):ct(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,gt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,gt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let it=i.get(w.depthTexture).__webglTexture,et=yt(w);if(w.depthTexture.format===is)ct(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(w.depthTexture.format===Vs)ct(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ot(R){let w=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");at(w.__webglFramebuffer,R)}else if($){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]=n.createRenderbuffer(),dt(w.__webglDepthbuffer[it],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),dt(w.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(R,w,$){let it=i.get(R);w!==void 0&&J(it.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ot(R)}function V(R){let w=R.texture,$=i.get(R),it=i.get(w);R.addEventListener("dispose",C),R.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=w.version,a.memory.textures++);let et=R.isWebGLCubeRenderTarget===!0,st=R.isWebGLMultipleRenderTargets===!0,St=f(R)||o;if(et){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let gt=0;gt<w.mipmaps.length;gt++)$.__webglFramebuffer[lt][gt]=n.createFramebuffer()}else $.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)$.__webglFramebuffer[lt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(st)if(s.drawBuffers){let lt=R.texture;for(let gt=0,kt=lt.length;gt<kt;gt++){let Qt=i.get(lt[gt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ct(R)===!1){let lt=st?w:[w];$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<lt.length;gt++){let kt=lt[gt];$.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);let Qt=r.convert(kt.format,kt.colorSpace),rt=r.convert(kt.type),de=v(kt.internalFormat,Qt,rt,kt.colorSpace,R.isXRRenderTarget===!0),se=yt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,de,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),dt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),B(n.TEXTURE_CUBE_MAP,w,St);for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)J($.__webglFramebuffer[lt][gt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else J($.__webglFramebuffer[lt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(w,St)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let lt=R.texture;for(let gt=0,kt=lt.length;gt<kt;gt++){let Qt=lt[gt],rt=i.get(Qt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),B(n.TEXTURE_2D,Qt,St),J($.__webglFramebuffer,R,Qt,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),y(Qt,St)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,it.__webglTexture),B(lt,w,St),o&&w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)J($.__webglFramebuffer[gt],R,w,n.COLOR_ATTACHMENT0,lt,gt);else J($.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,lt,0);y(w,St)&&_(lt),e.unbindTexture()}R.depthBuffer&&ot(R)}function Xt(R){let w=f(R)||o,$=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let it=0,et=$.length;it<et;it++){let st=$[it];if(y(st,w)){let St=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(st).__webglTexture;e.bindTexture(St,lt),_(St),e.unbindTexture()}}}function mt(R){if(o&&R.samples>0&&ct(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],$=R.width,it=R.height,et=n.COLOR_BUFFER_BIT,st=[],St=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(R),gt=R.isWebGLMultipleRenderTargets===!0;if(gt)for(let kt=0;kt<w.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let kt=0;kt<w.length;kt++){st.push(n.COLOR_ATTACHMENT0+kt),R.depthBuffer&&st.push(St);let Qt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Qt===!1&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),gt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[kt]),Qt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[St]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[St])),gt){let rt=i.get(w[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,$,it,0,0,$,it,et,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let kt=0;kt<w.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[kt]);let Qt=i.get(w[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function yt(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let w=i.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function It(R,w){let $=R.colorSpace,it=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===fl||$!==gn&&$!==Ri&&(ce.getTransfer($)===me?o===!1?t.has("EXT_sRGB")===!0&&it===zi?(R.format=fl,R.minFilter=Ai,R.generateMipmaps=!1):w=ao.sRGBToLinear(w):(it!==zi||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=X,this.rebindTextures=Pt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ct}function ov(n,t,e){let i=e.isWebGL2;function s(r,a=Ri){let o,c=ce.getTransfer(a);if(r===Dn)return n.UNSIGNED_BYTE;if(r===Tf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===wf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Gm)return n.BYTE;if(r===Vm)return n.SHORT;if(r===Kl)return n.UNSIGNED_SHORT;if(r===Ef)return n.INT;if(r===Cn)return n.UNSIGNED_INT;if(r===Pn)return n.FLOAT;if(r===pi)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Wm)return n.ALPHA;if(r===zi)return n.RGBA;if(r===Xm)return n.LUMINANCE;if(r===$m)return n.LUMINANCE_ALPHA;if(r===is)return n.DEPTH_COMPONENT;if(r===Vs)return n.DEPTH_STENCIL;if(r===fl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===qm)return n.RED;if(r===Af)return n.RED_INTEGER;if(r===Ym)return n.RG;if(r===Rf)return n.RG_INTEGER;if(r===Cf)return n.RGBA_INTEGER;if(r===wc||r===Ac||r===Rc||r===Cc)if(c===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===wc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===wc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$u||r===qu||r===Yu||r===Zu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===$u)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Zu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Pf)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ju||r===Ju)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ju)return c===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ju)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ku||r===Qu||r===td||r===ed||r===id||r===nd||r===sd||r===rd||r===ad||r===od||r===cd||r===ld||r===hd||r===ud)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ku)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===td)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ed)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===id)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===nd)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sd)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===rd)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ad)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===od)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cd)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ld)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===hd)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ud)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pc||r===dd||r===fd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Pc)return c===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zm||r===pd||r===md||r===gd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Pc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===pd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===md)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===es?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Al=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,i),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rl=class extends Un{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,x=null,g=e.getContextAttributes(),f=null,m=null,y=[],_=[],v=new Et,E=null,S=new Le;S.layers.enable(1),S.viewport=new be;let T=new Le;T.layers.enable(2),T.viewport=new be;let C=[S,T],b=new Al;b.layers.enable(1),b.layers.enable(2);let M=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=y[B];return Z===void 0&&(Z=new wr,y[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=y[B];return Z===void 0&&(Z=new wr,y[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=y[B];return Z===void 0&&(Z=new wr,y[B]=Z),Z.getHandSpace()};function I(B){let Z=_.indexOf(B.inputSource);if(Z===-1)return;let tt=y[Z];tt!==void 0&&(tt.update(B.inputSource,B.frame,l||a),tt.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",D);for(let B=0;B<y.length;B++){let Z=_[B];Z!==null&&(_[B]=null,y[B].disconnect(Z))}M=null,A=null,t.setRenderTarget(f),p=null,u=null,d=null,s=null,m=null,G.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Z={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new Ve(p.framebufferWidth,p.framebufferHeight,{format:zi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,tt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?Vs:is,tt=g.stencil?es:Cn);let J={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new Ve(u.textureWidth,u.textureHeight,{format:zi,type:Dn,depthTexture:new mo(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let dt=t.properties.get(m);dt.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(B){for(let Z=0;Z<B.removed.length;Z++){let tt=B.removed[Z],ht=_.indexOf(tt);ht>=0&&(_[ht]=null,y[ht].disconnect(tt))}for(let Z=0;Z<B.added.length;Z++){let tt=B.added[Z],ht=_.indexOf(tt);if(ht===-1){for(let dt=0;dt<y.length;dt++)if(dt>=_.length){_.push(tt),ht=dt;break}else if(_[dt]===null){_[dt]=tt,ht=dt;break}if(ht===-1)break}let J=y[ht];J&&J.connect(tt)}}let k=new L,U=new L;function F(B,Z,tt){k.setFromMatrixPosition(Z.matrixWorld),U.setFromMatrixPosition(tt.matrixWorld);let ht=k.distanceTo(U),J=Z.projectionMatrix.elements,dt=tt.projectionMatrix.elements,at=J[14]/(J[10]-1),ot=J[14]/(J[10]+1),Pt=(J[9]+1)/J[5],V=(J[9]-1)/J[5],Xt=(J[8]-1)/J[0],mt=(dt[8]+1)/dt[0],yt=at*Xt,ct=at*mt,$t=ht/(-Xt+mt),It=$t*-Xt;Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(It),B.translateZ($t),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let R=at+$t,w=ot+$t,$=yt-It,it=ct+(ht-It),et=Pt*ot/w*R,st=V*ot/w*R;B.projectionMatrix.makePerspective($,it,et,st,R,w),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function z(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;b.near=T.near=S.near=B.near,b.far=T.far=S.far=B.far,(M!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,A=b.far);let Z=B.parent,tt=b.cameras;z(b,Z);for(let ht=0;ht<tt.length;ht++)z(tt[ht],Z);tt.length===2?F(b,S,T):b.projectionMatrix.copy(S.projectionMatrix),X(B,b,Z)};function X(B,Z,tt){tt===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(tt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Rr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)};let Q=null;function H(B,Z){if(h=Z.getViewerPose(l||a),x=Z,h!==null){let tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let ht=!1;tt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let J=0;J<tt.length;J++){let dt=tt[J],at=null;if(p!==null)at=p.getViewport(dt);else{let Pt=d.getViewSubImage(u,dt);at=Pt.viewport,J===0&&(t.setRenderTargetTextures(m,Pt.colorTexture,u.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(m))}let ot=C[J];ot===void 0&&(ot=new Le,ot.layers.enable(J),ot.viewport=new be,C[J]=ot),ot.matrix.fromArray(dt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(dt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(at.x,at.y,at.width,at.height),J===0&&(b.matrix.copy(ot.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(ot)}}for(let tt=0;tt<y.length;tt++){let ht=_[tt],J=y[tt];ht!==null&&J!==void 0&&J.update(ht,Z,l||a)}Q&&Q(B,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),x=null}let G=new Nf;G.setAnimationLoop(H),this.setAnimationLoop=function(B){Q=B},this.dispose=function(){}}};function lv(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Uf(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,y,_):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===we&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===we&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),t.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===we&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){let y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hv(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(x(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",f));let E=_.program;i.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function h(y){let _=d();y.__bindingPointIndex=_;let v=n.createBuffer(),E=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,M=C.length;b<M;b++){let A=C[b];if(p(A,S,b,E)===!0){let I=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],D=0;for(let k=0;k<O.length;k++){let U=O[k],F=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,I+D,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,D),D+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,v,E){let S=y.value,T=_+"_"+v;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let C=E[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(y){let _=y.uniforms,v=0,E=16;for(let T=0,C=_.length;T<C;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,A=b.length;M<A;M++){let I=b[M],O=Array.isArray(I.value)?I.value:[I.value];for(let D=0,k=O.length;D<k;D++){let U=O[D],F=g(U),z=v%E;z!==0&&E-z<F.boundary&&(v+=E-z),I.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=F.storage}}}let S=v%E;return S>0&&(v+=E-S),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){let _=y.target;_.removeEventListener("dispose",f);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ir=class{constructor(t={}){let{canvas:e=v0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=Ln,this.toneMappingExposure=1;let _=this,v=!1,E=0,S=0,T=null,C=-1,b=null,M=new be,A=new be,I=null,O=new ut(0),D=0,k=e.width,U=e.height,F=1,z=null,X=null,Q=new be(0,0,k,U),H=new be(0,0,k,U),G=!1,B=new Pr,Z=!1,tt=!1,ht=null,J=new Vt,dt=new Et,at=new L,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return T===null?F:1}let V=i;function Xt(P,W){for(let Y=0;Y<P.length;Y++){let j=P[Y],q=e.getContext(j,W);if(q!==null)return q}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",xt,!1),V===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),V=Xt(W,P),V===null)throw Xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let mt,yt,ct,$t,It,R,w,$,it,et,st,St,lt,gt,kt,Qt,rt,de,se,Wt,Dt,wt,Zt,le;function Ee(){mt=new C_(V),yt=new S_(V,mt,t),mt.init(yt),wt=new ov(V,mt,yt),ct=new rv(V,mt,yt),$t=new L_(V),It=new qy,R=new av(V,mt,ct,It,yt,wt,$t),w=new T_(_),$=new R_(_),it=new z0(V,yt),Zt=new b_(V,mt,it,yt),et=new P_(V,it,$t,Zt),st=new N_(V,et,it,$t),se=new U_(V,yt,R),Qt=new E_(It),St=new $y(_,w,$,mt,yt,Zt,Qt),lt=new lv(_,It),gt=new Zy,kt=new ev(mt,yt),de=new v_(_,w,$,ct,st,u,c),rt=new sv(_,st,yt),le=new hv(V,$t,yt,ct),Wt=new M_(V,mt,$t,yt),Dt=new I_(V,mt,$t,yt),$t.programs=St.programs,_.capabilities=yt,_.extensions=mt,_.properties=It,_.renderLists=gt,_.shadowMap=rt,_.state=ct,_.info=$t}Ee();let ee=new Rl(_,V);this.xr=ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(k,U,!1))},this.getSize=function(P){return P.set(k,U)},this.setSize=function(P,W,Y=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,U=W,e.width=Math.floor(P*F),e.height=Math.floor(W*F),Y===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(k*F,U*F).floor()},this.setDrawingBufferSize=function(P,W,Y){k=P,U=W,F=Y,e.width=Math.floor(P*Y),e.height=Math.floor(W*Y),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,W,Y,j){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,W,Y,j),ct.viewport(M.copy(Q).multiplyScalar(F).floor())},this.getScissor=function(P){return P.copy(H)},this.setScissor=function(P,W,Y,j){P.isVector4?H.set(P.x,P.y,P.z,P.w):H.set(P,W,Y,j),ct.scissor(A.copy(H).multiplyScalar(F).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(P){ct.setScissorTest(G=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){X=P},this.getClearColor=function(P){return P.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(P=!0,W=!0,Y=!0){let j=0;if(P){let q=!1;if(T!==null){let Mt=T.texture.format;q=Mt===Cf||Mt===Rf||Mt===Af}if(q){let Mt=T.texture.type,Ct=Mt===Dn||Mt===Cn||Mt===Kl||Mt===es||Mt===Tf||Mt===wf,Nt=de.getClearColor(),Gt=de.getClearAlpha(),te=Nt.r,qt=Nt.g,Yt=Nt.b;Ct?(p[0]=te,p[1]=qt,p[2]=Yt,p[3]=Gt,V.clearBufferuiv(V.COLOR,0,p)):(x[0]=te,x[1]=qt,x[2]=Yt,x[3]=Gt,V.clearBufferiv(V.COLOR,0,x))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT),Y&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),gt.dispose(),kt.dispose(),It.dispose(),w.dispose(),$.dispose(),st.dispose(),Zt.dispose(),le.dispose(),St.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ri),ee.removeEventListener("sessionend",ye),ht&&(ht.dispose(),ht=null),ai.stop()};function ft(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let P=$t.autoReset,W=rt.enabled,Y=rt.autoUpdate,j=rt.needsUpdate,q=rt.type;Ee(),$t.autoReset=P,rt.enabled=W,rt.autoUpdate=Y,rt.needsUpdate=j,rt.type=q}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function _t(P){let W=P.target;W.removeEventListener("dispose",_t),Bt(W)}function Bt(P){Ut(P),It.remove(P)}function Ut(P){let W=It.get(P).programs;W!==void 0&&(W.forEach(function(Y){St.releaseProgram(Y)}),P.isShaderMaterial&&St.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Y,j,q,Mt){W===null&&(W=ot);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,Nt=tm(P,W,Y,j,q);ct.setMaterial(j,Ct);let Gt=Y.index,te=1;if(j.wireframe===!0){if(Gt=et.getWireframeAttribute(Y),Gt===void 0)return;te=2}let qt=Y.drawRange,Yt=Y.attributes.position,Ce=qt.start*te,_i=(qt.start+qt.count)*te;Mt!==null&&(Ce=Math.max(Ce,Mt.start*te),_i=Math.min(_i,(Mt.start+Mt.count)*te)),Gt!==null?(Ce=Math.max(Ce,0),_i=Math.min(_i,Gt.count)):Yt!=null&&(Ce=Math.max(Ce,0),_i=Math.min(_i,Yt.count));let ze=_i-Ce;if(ze<0||ze===1/0)return;Zt.setup(q,j,Nt,Y,Gt);let an,Me=Wt;if(Gt!==null&&(an=it.get(Gt),Me=Dt,Me.setIndex(an)),q.isMesh)j.wireframe===!0?(ct.setLineWidth(j.wireframeLinewidth*Pt()),Me.setMode(V.LINES)):Me.setMode(V.TRIANGLES);else if(q.isLine){let ie=j.linewidth;ie===void 0&&(ie=1),ct.setLineWidth(ie*Pt()),q.isLineSegments?Me.setMode(V.LINES):q.isLineLoop?Me.setMode(V.LINE_LOOP):Me.setMode(V.LINE_STRIP)}else q.isPoints?Me.setMode(V.POINTS):q.isSprite&&Me.setMode(V.TRIANGLES);if(q.isBatchedMesh)Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Me.renderInstances(Ce,ze,q.count);else if(Y.isInstancedBufferGeometry){let ie=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bc=Math.min(Y.instanceCount,ie);Me.renderInstances(Ce,ze,bc)}else Me.render(Ce,ze)};function xe(P,W,Y){P.transparent===!0&&P.side===ge&&P.forceSinglePass===!1?(P.side=we,P.needsUpdate=!0,xa(P,W,Y),P.side=kn,P.needsUpdate=!0,xa(P,W,Y),P.side=ge):xa(P,W,Y)}this.compile=function(P,W,Y=null){Y===null&&(Y=P),f=kt.get(Y),f.init(),y.push(f),Y.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),P!==Y&&P.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights(_._useLegacyLights);let j=new Set;return P.traverse(function(q){let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let Nt=Mt[Ct];xe(Nt,Y,q),j.add(Nt)}else xe(Mt,Y,q),j.add(Mt)}),y.pop(),f=null,j},this.compileAsync=function(P,W,Y=null){let j=this.compile(P,W,Y);return new Promise(q=>{function Mt(){if(j.forEach(function(Ct){It.get(Ct).currentProgram.isReady()&&j.delete(Ct)}),j.size===0){q(P);return}setTimeout(Mt,10)}mt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let _e=null;function Be(P){_e&&_e(P)}function ri(){ai.stop()}function ye(){ai.start()}let ai=new Nf;ai.setAnimationLoop(Be),typeof self!="undefined"&&ai.setContext(self),this.setAnimationLoop=function(P){_e=P,ee.setAnimationLoop(P),P===null?ai.stop():ai.start()},ee.addEventListener("sessionstart",ri),ee.addEventListener("sessionend",ye),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(W),W=ee.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,W,T),f=kt.get(P,y.length),f.init(),y.push(f),J.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B.setFromProjectionMatrix(J),tt=this.localClippingEnabled,Z=Qt.init(this.clippingPlanes,tt),g=gt.get(P,m.length),g.init(),m.push(g),Yi(P,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(z,X),this.info.render.frame++,Z===!0&&Qt.beginShadows();let Y=f.state.shadowsArray;if(rt.render(Y,P,W),Z===!0&&Qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),de.render(g,P),f.setupLights(_._useLegacyLights),W.isArrayCamera){let j=W.cameras;for(let q=0,Mt=j.length;q<Mt;q++){let Ct=j[q];Lu(g,P,Ct,Ct.viewport)}}else Lu(g,P,W);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(_,P,W),Zt.resetDefaultState(),C=-1,b=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Yi(P,W,Y,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||B.intersectsSprite(P)){j&&at.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);let Ct=st.update(P),Nt=P.material;Nt.visible&&g.push(P,Ct,Nt,Y,at.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||B.intersectsObject(P))){let Ct=st.update(P),Nt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),at.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),at.copy(Ct.boundingSphere.center)),at.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(Nt)){let Gt=Ct.groups;for(let te=0,qt=Gt.length;te<qt;te++){let Yt=Gt[te],Ce=Nt[Yt.materialIndex];Ce&&Ce.visible&&g.push(P,Ct,Ce,Y,at.z,Yt)}}else Nt.visible&&g.push(P,Ct,Nt,Y,at.z,null)}}let Mt=P.children;for(let Ct=0,Nt=Mt.length;Ct<Nt;Ct++)Yi(Mt[Ct],W,Y,j)}function Lu(P,W,Y,j){let q=P.opaque,Mt=P.transmissive,Ct=P.transparent;f.setupLightsView(Y),Z===!0&&Qt.setGlobalState(_.clippingPlanes,Y),Mt.length>0&&Qp(q,Mt,W,Y),j&&ct.viewport(M.copy(j)),q.length>0&&ga(q,W,Y),Mt.length>0&&ga(Mt,W,Y),Ct.length>0&&ga(Ct,W,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Qp(P,W,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Mt=yt.isWebGL2;ht===null&&(ht=new Ve(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")?pi:Dn,minFilter:Ar,samples:Mt?4:0})),_.getDrawingBufferSize(dt),Mt?ht.setSize(dt.x,dt.y):ht.setSize(so(dt.x),so(dt.y));let Ct=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(O),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear();let Nt=_.toneMapping;_.toneMapping=Ln,ga(P,Y,j),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht);let Gt=!1;for(let te=0,qt=W.length;te<qt;te++){let Yt=W[te],Ce=Yt.object,_i=Yt.geometry,ze=Yt.material,an=Yt.group;if(ze.side===ge&&Ce.layers.test(j.layers)){let Me=ze.side;ze.side=we,ze.needsUpdate=!0,Du(Ce,Y,j,_i,ze,an),ze.side=Me,ze.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht)),_.setRenderTarget(Ct),_.setClearColor(O,D),_.toneMapping=Nt}function ga(P,W,Y){let j=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Mt=P.length;q<Mt;q++){let Ct=P[q],Nt=Ct.object,Gt=Ct.geometry,te=j===null?Ct.material:j,qt=Ct.group;Nt.layers.test(Y.layers)&&Du(Nt,W,Y,Gt,te,qt)}}function Du(P,W,Y,j,q,Mt){P.onBeforeRender(_,W,Y,j,q,Mt),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(_,W,Y,j,P,Mt),q.transparent===!0&&q.side===ge&&q.forceSinglePass===!1?(q.side=we,q.needsUpdate=!0,_.renderBufferDirect(Y,W,j,q,P,Mt),q.side=kn,q.needsUpdate=!0,_.renderBufferDirect(Y,W,j,q,P,Mt),q.side=ge):_.renderBufferDirect(Y,W,j,q,P,Mt),P.onAfterRender(_,W,Y,j,q,Mt)}function xa(P,W,Y){W.isScene!==!0&&(W=ot);let j=It.get(P),q=f.state.lights,Mt=f.state.shadowsArray,Ct=q.state.version,Nt=St.getParameters(P,q.state,Mt,W,Y),Gt=St.getProgramCacheKey(Nt),te=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?$:w).get(P.envMap||j.environment),te===void 0&&(P.addEventListener("dispose",_t),te=new Map,j.programs=te);let qt=te.get(Gt);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===Ct)return Uu(P,Nt),qt}else Nt.uniforms=St.getUniforms(P),P.onBuild(Y,Nt,_),P.onBeforeCompile(Nt,_),qt=St.acquireProgram(Nt,Gt),te.set(Gt,qt),j.uniforms=Nt.uniforms;let Yt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=Qt.uniform),Uu(P,Nt),j.needsLights=im(P),j.lightsStateVersion=Ct,j.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=qt,j.uniformsList=null,qt}function ku(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=zs.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Uu(P,W){let Y=It.get(P);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function tm(P,W,Y,j,q){W.isScene!==!0&&(W=ot),R.resetTextureUnits();let Mt=W.fog,Ct=j.isMeshStandardMaterial?W.environment:null,Nt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:gn,Gt=(j.isMeshStandardMaterial?$:w).get(j.envMap||Ct),te=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!Y.morphAttributes.position,Ce=!!Y.morphAttributes.normal,_i=!!Y.morphAttributes.color,ze=Ln;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ze=_.toneMapping);let an=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=an!==void 0?an.length:0,ie=It.get(j),bc=f.state.lights;if(Z===!0&&(tt===!0||P!==b)){let Ti=P===b&&j.id===C;Qt.setState(j,P,Ti)}let Te=!1;j.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==bc.state.version||ie.outputColorSpace!==Nt||q.isBatchedMesh&&ie.batching===!1||!q.isBatchedMesh&&ie.batching===!0||q.isInstancedMesh&&ie.instancing===!1||!q.isInstancedMesh&&ie.instancing===!0||q.isSkinnedMesh&&ie.skinning===!1||!q.isSkinnedMesh&&ie.skinning===!0||q.isInstancedMesh&&ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ie.instancingColor===!1&&q.instanceColor!==null||ie.envMap!==Gt||j.fog===!0&&ie.fog!==Mt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Qt.numPlanes||ie.numIntersection!==Qt.numIntersection)||ie.vertexAlphas!==te||ie.vertexTangents!==qt||ie.morphTargets!==Yt||ie.morphNormals!==Ce||ie.morphColors!==_i||ie.toneMapping!==ze||yt.isWebGL2===!0&&ie.morphTargetsCount!==Me)&&(Te=!0):(Te=!0,ie.__version=j.version);let Xn=ie.currentProgram;Te===!0&&(Xn=xa(j,W,q));let Nu=!1,ur=!1,Mc=!1,Je=Xn.getUniforms(),$n=ie.uniforms;if(ct.useProgram(Xn.program)&&(Nu=!0,ur=!0,Mc=!0),j.id!==C&&(C=j.id,ur=!0),Nu||b!==P){Je.setValue(V,"projectionMatrix",P.projectionMatrix),Je.setValue(V,"viewMatrix",P.matrixWorldInverse);let Ti=Je.map.cameraPosition;Ti!==void 0&&Ti.setValue(V,at.setFromMatrixPosition(P.matrixWorld)),yt.logarithmicDepthBuffer&&Je.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,ur=!0,Mc=!0)}if(q.isSkinnedMesh){Je.setOptional(V,q,"bindMatrix"),Je.setOptional(V,q,"bindMatrixInverse");let Ti=q.skeleton;Ti&&(yt.floatVertexTextures?(Ti.boneTexture===null&&Ti.computeBoneTexture(),Je.setValue(V,"boneTexture",Ti.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Je.setOptional(V,q,"batchingTexture"),Je.setValue(V,"batchingTexture",q._matricesTexture,R));let Sc=Y.morphAttributes;if((Sc.position!==void 0||Sc.normal!==void 0||Sc.color!==void 0&&yt.isWebGL2===!0)&&se.update(q,Y,Xn),(ur||ie.receiveShadow!==q.receiveShadow)&&(ie.receiveShadow=q.receiveShadow,Je.setValue(V,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&($n.envMap.value=Gt,$n.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),ur&&(Je.setValue(V,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&em($n,Mc),Mt&&j.fog===!0&&lt.refreshFogUniforms($n,Mt),lt.refreshMaterialUniforms($n,j,F,U,ht),zs.upload(V,ku(ie),$n,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zs.upload(V,ku(ie),$n,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue(V,"center",q.center),Je.setValue(V,"modelViewMatrix",q.modelViewMatrix),Je.setValue(V,"normalMatrix",q.normalMatrix),Je.setValue(V,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ti=j.uniformsGroups;for(let Ec=0,nm=Ti.length;Ec<nm;Ec++)if(yt.isWebGL2){let Ou=Ti[Ec];le.update(Ou,Xn),le.bind(Ou,Xn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xn}function em(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function im(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,W,Y){It.get(P.texture).__webglTexture=W,It.get(P.depthTexture).__webglTexture=Y;let j=It.get(P);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,W){let Y=It.get(P);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,Y=0){T=P,E=W,S=Y;let j=!0,q=null,Mt=!1,Ct=!1;if(P){let Gt=It.get(P);Gt.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(V.FRAMEBUFFER,null),j=!1):Gt.__webglFramebuffer===void 0?R.setupRenderTarget(P):Gt.__hasExternalTextures&&R.rebindTextures(P,It.get(P.texture).__webglTexture,It.get(P.depthTexture).__webglTexture);let te=P.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ct=!0);let qt=It.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?q=qt[W][Y]:q=qt[W],Mt=!0):yt.isWebGL2&&P.samples>0&&R.useMultisampledRTT(P)===!1?q=It.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[Y]:q=qt,M.copy(P.viewport),A.copy(P.scissor),I=P.scissorTest}else M.copy(Q).multiplyScalar(F).floor(),A.copy(H).multiplyScalar(F).floor(),I=G;if(ct.bindFramebuffer(V.FRAMEBUFFER,q)&&yt.drawBuffers&&j&&ct.drawBuffers(P,q),ct.viewport(M),ct.scissor(A),ct.setScissorTest(I),Mt){let Gt=It.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Gt.__webglTexture,Y)}else if(Ct){let Gt=It.get(P.texture),te=W||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,Y||0,te)}C=-1},this.readRenderTargetPixels=function(P,W,Y,j,q,Mt,Ct){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=It.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){ct.bindFramebuffer(V.FRAMEBUFFER,Nt);try{let Gt=P.texture,te=Gt.format,qt=Gt.type;if(te!==zi&&wt.convert(te)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Yt=qt===pi&&(mt.has("EXT_color_buffer_half_float")||yt.isWebGL2&&mt.has("EXT_color_buffer_float"));if(qt!==Dn&&wt.convert(qt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qt===Pn&&(yt.isWebGL2||mt.has("OES_texture_float")||mt.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&Y>=0&&Y<=P.height-q&&V.readPixels(W,Y,j,q,wt.convert(te),wt.convert(qt),Mt)}finally{let Gt=T!==null?It.get(T).__webglFramebuffer:null;ct.bindFramebuffer(V.FRAMEBUFFER,Gt)}}},this.copyFramebufferToTexture=function(P,W,Y=0){let j=Math.pow(2,-Y),q=Math.floor(W.image.width*j),Mt=Math.floor(W.image.height*j);R.setTexture2D(W,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,P.x,P.y,q,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(P,W,Y,j=0){let q=W.image.width,Mt=W.image.height,Ct=wt.convert(Y.format),Nt=wt.convert(Y.type);R.setTexture2D(Y,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment),W.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,j,P.x,P.y,q,Mt,Ct,Nt,W.image.data):W.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,j,P.x,P.y,W.mipmaps[0].width,W.mipmaps[0].height,Ct,W.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,j,P.x,P.y,Ct,Nt,W.image),j===0&&Y.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(P,W,Y,j,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=P.max.x-P.min.x+1,Ct=P.max.y-P.min.y+1,Nt=P.max.z-P.min.z+1,Gt=wt.convert(j.format),te=wt.convert(j.type),qt;if(j.isData3DTexture)R.setTexture3D(j,0),qt=V.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)R.setTexture2DArray(j,0),qt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let Yt=V.getParameter(V.UNPACK_ROW_LENGTH),Ce=V.getParameter(V.UNPACK_IMAGE_HEIGHT),_i=V.getParameter(V.UNPACK_SKIP_PIXELS),ze=V.getParameter(V.UNPACK_SKIP_ROWS),an=V.getParameter(V.UNPACK_SKIP_IMAGES),Me=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Me.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,P.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,P.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,P.min.z),Y.isDataTexture||Y.isData3DTexture?V.texSubImage3D(qt,q,W.x,W.y,W.z,Mt,Ct,Nt,Gt,te,Me.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(qt,q,W.x,W.y,W.z,Mt,Ct,Nt,Gt,Me.data)):V.texSubImage3D(qt,q,W.x,W.y,W.z,Mt,Ct,Nt,Gt,te,Me),V.pixelStorei(V.UNPACK_ROW_LENGTH,Yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce),V.pixelStorei(V.UNPACK_SKIP_PIXELS,_i),V.pixelStorei(V.UNPACK_SKIP_ROWS,ze),V.pixelStorei(V.UNPACK_SKIP_IMAGES,an),q===0&&j.generateMipmaps&&V.generateMipmap(qt),ct.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),ct.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,ct.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===th?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Ao?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?ns:If}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ns?Jt:gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Cl=class extends Ir{};Cl.prototype.isWebGL1Renderer=!0;var Pi=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},oi=new L,go=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ii=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,xr=new L,Ds=new L,ks=new L,Us=new Et,_r=new Et,Gf=new Vt,Ga=new L,yr=new L,Va=new L,of=new Et,tl=new Et,cf=new Et,Gi=class extends We{constructor(t=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Ht;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new go(i,3,0,!1)),Ls.setAttribute("uv",new go(i,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-ks.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Wa(Ga.set(-.5,-.5,0),ks,a,Ds,s,r),Wa(yr.set(.5,-.5,0),ks,a,Ds,s,r),Wa(Va.set(.5,.5,0),ks,a,Ds,s,r),of.set(0,0),tl.set(1,0),cf.set(1,1);let o=t.ray.intersectTriangle(Ga,yr,Va,!1,xr);if(o===null&&(Wa(yr.set(-.5,.5,0),ks,a,Ds,s,r),tl.set(0,1),o=t.ray.intersectTriangle(Ga,Va,yr,!1,xr),o===null))return;let c=t.ray.origin.distanceTo(xr);c<t.near||c>t.far||e.push({distance:c,point:xr.clone(),uv:ts.getInterpolation(xr,Ga,yr,Va,of,tl,cf,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wa(n,t,e,i,s,r){Us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Us.x-s*Us.y,_r.y=s*Us.x+r*Us.y):_r.copy(Us),n.copy(t),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(Gf)}var xo=class extends Ft{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Vt,lf=new Vt,Xa=[],hf=new xn,uv=new Vt,vr=new K,br=new _n,ti=class extends K{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),hf.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),br.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(i),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),lf.multiplyMatrices(i,Ns),vr.matrixWorld=lf,vr.raycast(t,Xa);for(let a=0,o=Xa.length;a<o;a++){let c=Xa[a];c.instanceId=r,c.object=this,e.push(c)}Xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Lr=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uf=new L,df=new L,ff=new Vt,el=new Cr,$a=new _n,Il=class extends We{constructor(t=new Ht,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)uf.fromBufferAttribute(e,s-1),df.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=uf.distanceTo(df);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;ff.copy(s).invert(),el.copy(t.ray).applyMatrix4(ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new L,h=new L,d=new L,u=new L,p=this.isLineSegments?2:1,x=i.index,f=i.attributes.position;if(x!==null){let m=Math.max(0,a.start),y=Math.min(x.count,a.start+a.count);for(let _=m,v=y-1;_<v;_+=p){let E=x.getX(_),S=x.getX(_+1);if(l.fromBufferAttribute(f,E),h.fromBufferAttribute(f,S),el.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let C=t.ray.origin.distanceTo(u);C<t.near||C>t.far||e.push({distance:C,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let _=m,v=y-1;_<v;_+=p){if(l.fromBufferAttribute(f,_),h.fromBufferAttribute(f,_+1),el.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(u);S<t.near||S>t.far||e.push({distance:S,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},pf=new L,mf=new L,_o=class extends Il{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)pf.fromBufferAttribute(e,s),mf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pf.distanceTo(mf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vi=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new Vt,Ll=new Cr,qa=new _n,Ya=new L,Li=class extends We{constructor(t=new Ht,e=new Vi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;gf.copy(s).invert(),Ll.copy(t.ray).applyMatrix4(gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=u,g=p;x<g;x++){let f=l.getX(x);Ya.fromBufferAttribute(d,f),xf(Ya,f,c,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=u,g=p;x<g;x++)Ya.fromBufferAttribute(d,x),xf(Ya,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(n,t,e,i,s,r,a){let o=Ll.distanceSqToPoint(n);if(o<e){let c=new L;Ll.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var gi=class extends Ci{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],a=[],o=new L,c=new Vt;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function nh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Za=new L,il=new nh,nl=new nh,sl=new nh,yo=class extends Dl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Za.subVectors(s[0],s[1]).add(s[0]),l=Za);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),f<1e-4&&(f=g),il.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,x,g,f),nl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,x,g,f),sl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,x,g,f)}else this.curveType==="catmullrom"&&(il.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),nl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),sl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(il.calc(c),nl.calc(c),sl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var li=class n extends Ht{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,h=new Et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=i+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class n extends Ht{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,g=[],f=i/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(p,2));function y(){let v=new L,E=new L,S=0,T=(e-t)/i;for(let C=0;C<=r;C++){let b=[],M=C/r,A=M*(e-t)+t;for(let I=0;I<=s;I++){let O=I/s,D=O*c+o,k=Math.sin(D),U=Math.cos(D);E.x=A*k,E.y=-M*i+f,E.z=A*U,d.push(E.x,E.y,E.z),v.set(k,T,U).normalize(),u.push(v.x,v.y,v.z),p.push(O,1-M),b.push(x++)}g.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=g[b][C],A=g[b+1][C],I=g[b+1][C+1],O=g[b][C+1];h.push(M,A,O),h.push(A,I,O),S+=6}l.addGroup(m,S,0),m+=S}function _(v){let E=x,S=new Et,T=new L,C=0,b=v===!0?t:e,M=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,f*M,0),u.push(0,M,0),p.push(.5,.5),x++;let A=x;for(let I=0;I<=s;I++){let D=I/s*c+o,k=Math.cos(D),U=Math.sin(D);T.x=b*U,T.y=f*M,T.z=b*k,d.push(T.x,T.y,T.z),u.push(0,M,0),S.x=k*.5+.5,S.y=U*.5*M+.5,p.push(S.x,S.y),x++}for(let I=0;I<s;I++){let O=E+I,D=A+I;v===!0?h.push(D,D+1,O):h.push(D+1,D,O),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ss=class n extends Ye{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kl=class n extends Ht{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new L,v=new L,E=new L;for(let S=0;S<e.length;S+=3)p(e[S+0],_),p(e[S+1],v),p(e[S+2],E),c(_,v,E,y)}function c(y,_,v,E){let S=E+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let b=y.clone().lerp(v,C/S),M=_.clone().lerp(v,C/S),A=S-C;for(let I=0;I<=A;I++)I===0&&C===S?T[C][I]=b:T[C][I]=b.clone().lerp(M,I/A)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(u(T[C][M+1]),u(T[C+1][M]),u(T[C][M])):(u(T[C][M+1]),u(T[C+1][M+1]),u(T[C+1][M]))}}function l(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=f(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;a.push(v,1-E)}x(),d()}function d(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],E=a[y+4],S=Math.max(_,v,E),T=Math.min(_,v,E);S>.9&&T<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function x(){let y=new L,_=new L,v=new L,E=new L,S=new Et,T=new Et,C=new Et;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),E.copy(y).add(_).add(v).divideScalar(3);let A=f(E);g(S,M+0,y,A),g(T,M+2,_,A),g(C,M+4,v,A)}}function g(y,_,v,E){E<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=E/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var vo=class n extends kl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},bo=class n extends Ht{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,u=(e-t)/s,p=new L,x=new Et;for(let g=0;g<=s;g++){for(let f=0;f<=i;f++){let m=r+f/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let g=0;g<s;g++){let f=g*(i+1);for(let m=0;m<i;m++){let y=m+f,_=y,v=y+i+1,E=y+i+2,S=y+1;o.push(_,v,S),o.push(v,E,S)}}this.setIndex(o),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Di=class n extends Ht{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new L,u=new L,p=[],x=[],g=[],f=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&a===0?v=.5/e:m===i&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let S=E/e;d.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),x.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),f.push(S+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=h[m][y+1],v=h[m][y],E=h[m+1][y],S=h[m+1][y+1];(m!==0||a>0)&&p.push(_,v,S),(m!==i-1||c<Math.PI)&&p.push(v,E,S)}this.setIndex(p),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class n extends Ht{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,f=p/i*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(g),d.y=(t+e*Math.cos(f))*Math.sin(g),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,f=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,y=(s+1)*p+x;a.push(g,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Mo=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vt=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yn=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ja(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _d:r=t,o=2*e-i;break;case yd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _d:a=t,c=2*i-e;break;case yd:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),g=x*x,f=g*x,m=-u*f+2*u*g-u*x,y=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*x+1,_=(-1-p)*f+(1.5+p)*g+.5*x,v=p*f-p*g;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+y*a[l+E]+_*a[c+E]+v*a[d+E];return r}},Nl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ol=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&dv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ic,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let x=0;x!==i;++x){let g=e[d+x];if(g!==e[u+x]||g!==e[p+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Qa;var rs=class extends Wi{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ka;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Wi{};Fl.prototype.ValueTypeName="color";var Bl=class extends Wi{};Bl.prototype.ValueTypeName="number";var zl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ae.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends Wi{InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=Qa;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Wi{};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ka;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Wi{};Hl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},fv=new Gl,Vl=class{constructor(t){this.manager=t!==void 0?t:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},vn=class extends kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rl=new Vt,_f=new L,yf=new L,So=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vf=new Vt,Mr=new L,al=new L,Wl=class extends So{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mr),al.copy(i.position),al.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(al),i.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),vf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf)}},Eo=class extends kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xl=class extends So{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var To=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=bf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function bf(){return(typeof performance=="undefined"?Date:performance).now()}var sh="\\[\\]\\.:\\/",pv=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",mv="[^"+sh.replace("\\.","")+"]",gv=/((?:WC+[\/:])*)/.source.replace("WC",rh),xv=/(WCOD+)?/.source.replace("WCOD",mv),_v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),vv=new RegExp("^"+gv+xv+_v+yv+"$"),bv=["material","materials","bones","map"],$l=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pv,"")}static parseTrackName(t){let e=vv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=$l;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ae=[{id:"kessler",name:"Kessler",color:"#d6202a",accent:"#ffffff",stats:{speed:3,accel:3,handling:3,weight:3},desc:"Allrounder"},{id:"moretti",name:"Moretti",color:"#1f4fd6",accent:"#ffd23a",stats:{speed:2,accel:4,handling:5,weight:1},desc:"Kurvenspezialist"},{id:"tanaka",name:"Tanaka",color:"#e8e8ec",accent:"#d6202a",stats:{speed:3,accel:4,handling:4,weight:2},desc:"Techniker"},{id:"novak",name:"Novak",color:"#1d1f25",accent:"#ffb040",stats:{speed:4,accel:2,handling:2,weight:5},desc:"Schwergewicht"},{id:"silva",name:"Silva",color:"#e0b020",accent:"#222222",stats:{speed:5,accel:2,handling:3,weight:2},desc:"Topspeed"},{id:"dubois",name:"Dubois",color:"#5a3aa8",accent:"#ffffff",stats:{speed:4,accel:3,handling:2,weight:3},desc:"Vollgas"},{id:"lindqvist",name:"Lindqvist",color:"#1f8a5a",accent:"#ffffff",stats:{speed:2,accel:5,handling:4,weight:1},desc:"Blitzstart"},{id:"okafor",name:"Okafor",color:"#e06a1a",accent:"#ffffff",stats:{speed:5,accel:1,handling:2,weight:5},desc:"Kraftpaket"}],On={50:{label:"50 ccm",speed:23,ai:.86},100:{label:"100 ccm",speed:28,ai:.94},150:{label:"150 ccm",speed:33,ai:1}},js={meadow:{sky:["#3d8be0","#9fd2ff","#e9f6ff"],fog:"#b9d3ea",fogNear:260,fogFar:1300,ground:"grass",asphalt:"#3b3f47",line:"#ffffff",curb:["#e5322d","#ffffff"],barrier:["#e5322d","#f4f4f4"],post:"#9aa0a8",sun:"#fff1d6",sunI:2.3,hemi:["#cfe2f5","#52704a"],hemiI:1,mountains:["#6f8a7e","#8a9cb2"],sunSky:{elev:38,az:130,turb:6,ray:1.6},decor:[],props:"meadow"},desert:{sky:["#2f7fd6","#f7c58a","#ffe7c2"],fog:"#e6c7a2",fogNear:240,fogFar:1200,ground:"sand",asphalt:"#4a4440",line:"#fff4dc",curb:["#ff8a1c","#ffffff"],barrier:["#ff8a1c","#3a2a1c"],post:"#7a5a3a",sun:"#ffe2b0",sunI:3,hemi:["#ffe6c4","#b5703a"],hemiI:1,mountains:["#c0683a","#d98c55"],sunSky:{elev:16,az:230,turb:10,ray:2.4},decor:[],props:"desert"},snow:{sky:["#5a7fb4","#bcd2ec","#f2f7ff"],fog:"#c3d3e6",fogNear:200,fogFar:1100,ground:"snow",asphalt:"#3c4350",line:"#dff3ff",curb:["#2f6bff","#ffffff"],barrier:["#2f6bff","#ffffff"],post:"#6f7f99",sun:"#fff6ea",sunI:2,hemi:["#dbe8fa","#7d8fa8"],hemiI:.95,mountains:["#ffffff","#9fb5d4"],sunSky:{elev:26,az:160,turb:3,ray:1.2},decor:[],props:"snow",snowfall:!0},city:{sky:["#05030f","#1b0f3d","#3a1760"],fog:"#1a0f33",fogNear:120,fogFar:650,ground:"city",asphalt:"#22242e",line:"#47f0ff",curb:["#ff2bd6","#2b2b40"],barrier:["#ff2bd6","#141428"],post:"#3a3a58",sun:"#c4bcff",sunI:1.7,hemi:["#9a90ff","#2a2050"],hemiI:1.9,mountains:["#160c2e","#2a1550"],decor:[["building",0]],props:"city",night:!0,neon:"#47f0ff"},beach:{sky:["#1d86e0","#86d6ff","#eafcff"],fog:"#bfe9f6",fogNear:240,fogFar:1250,set:"beach",tex:"beach",ground:"sand",asphalt:"#45474e",line:"#ffffff",curb:["#18c6c0","#ffffff"],terrain:[14267514,10127978],rockColor:10129544,barrier:["#18c6c0","#ffffff"],post:"#a08a6a",sun:"#fff4da",sunI:2.6,hemi:["#d8f2ff","#b89a6a"],hemiI:1.05,mountains:["#3f8a4a","#5a9a5a"],sunSky:{elev:50,az:150,turb:4,ray:1.4},decor:[],props:"beach",sink:{from:22,depth:8},water:{y:-1.8,color:"#1fb2cf"}},jungle:{sky:["#3d7fb0","#a6d8c6","#eef7e4"],fog:"#a6c8ae",fogNear:150,fogFar:900,set:"jungle",tex:"jungle",ground:"grass",asphalt:"#3c3a38",line:"#f4ecd0",curb:["#d9a020","#2a3a22"],terrain:[6986314,7240282],barrier:["#d9a020","#2a3a22"],post:"#6a5a40",sun:"#fff0cc",sunI:2.1,hemi:["#d0ecd4","#3a5a2a"],hemiI:1.05,mountains:["#3a6a3a","#4f7f45"],sunSky:{elev:44,az:100,turb:9,ray:2},decor:[],props:"jungle"},volcano:{sky:["#1a0806","#6a1e10","#e8763a"],fog:"#6a2c1c",fogNear:140,fogFar:950,set:"volcano",tex:"ash",ground:"sand",asphalt:"#2c2a2c",line:"#ffcf6a",curb:["#ff5a1a","#1a1a1e"],terrain:[4865082,2761252],barrier:["#ff5a1a","#1a1a1e"],post:"#3a3236",sun:"#ffb070",sunI:2,hemi:["#ff9a6a","#3a1a14"],hemiI:1.4,mountains:["#3a2622","#4a2e26"],decor:[],props:"volcano",sink:{from:20,depth:7},water:{y:-1.6,color:"#ff5a10",lava:!0},embers:!0,noClouds:!0,rockColor:2761252},space:{sky:["#010108","#0a0a2a","#1e1446"],fog:"#0c0a24",fogNear:160,fogFar:900,set:"space",tex:"metal",ground:"city",asphalt:"#262a36",line:"#ffb040",curb:["#ffb040","#262a36"],barrier:["#ffb040","#1a1c28"],post:"#3a3e52",sun:"#d6dcff",sunI:1.9,hemi:["#a8b0ff","#2a2a48"],hemiI:1.6,mountains:["#14122a","#201a3a"],decor:[],props:"space",night:!0,neon:"#ffb040",gravity:20}},ki=[{id:"sonnental",shortcuts:[[.083,.207]],name:"Sonnental-Ring",theme:"meadow",width:15,shoulder:7,laps:2,closed:!0,relief:[[.3,.45,"gorge",16],[.6,.75,"hangL",14]],widths:[[.2,.32,1.3],[.5,.62,.75]],medal:[95.8,101.6,108.3],zones:[["mud",.16,1,30],["mud",.44,-1,30],["mud",.71,1,34],["ring",.58,0]],points:[[0,0,0],[130,0,0],[215,-12,2],[280,25,5],[292,95,7],[255,140,7],[200,130,5],[165,92,4],[112,106,3],[92,165,4],[135,222,7],[215,240,9],[285,236,8],[330,282,6],[305,342,4],[220,362,2],[120,340,1],[40,298,0],[-35,322,2],[-115,300,4],[-150,232,3],[-110,170,1],[-160,108,0],[-150,38,0],[-85,0,0]],items:[.1,.3,.52,.74,.9],pads:[[.04,-.35],[.45,.35],[.82,0]],jumps:[[.36,1.7,9],[.66,1.4,8]]},{id:"canyon",rev:2,shortcuts:[[.263,.382]],name:"Canyon-Etappe",theme:"desert",width:15,shoulder:7,laps:1,closed:!1,relief:[[.137,.366,"gorge",30],[.504,.732,"gorge",42],[.86,.96,"hangR",24]],widths:[[.183,.348,.72],[.55,.687,1.3]],medal:[62.6,66.4,70.8],zones:[["sand",.11,1,34],["sand",.31,-1,34],["sand",.548,1,30],["ring",.42,0],["ring",.73,0],["ring",.93,0]],points:[[0,0,0],[150,10,0],[250,60,2],[282,150,4],[232,228,3],[250,318,1],[340,368,0],[440,338,2],[520,378,5],[540,468,3],[470,540,0],[380,580,0],[330,660,2],[380,740,4],[480,762,2],[580,722,0],[680,760,1],[760,840,0],[805,930,2],[765,1012,0],[665,1040,1],[580,1105,3],[560,1200,0],[580,1300,0],[650,1380,2]],items:[.073,.219,.383,.548,.712,.86],pads:[[.137,.3],[.457,-.3],[.803,0],[.9,-.3]],jumps:[[.183,1.8,9],[.429,2.2,10],[.639,1.6,8],[.849,2,9],[.955,1.8,9]]},{id:"gletscher",shortcuts:[[.611,.709]],name:"Gletscher-Pass",theme:"snow",width:15,shoulder:7,laps:1,closed:!1,relief:[[.1,.3,"hangL",30],[.35,.55,"hangR",30],[.62,.8,"gorge",26]],widths:[[.4,.55,.75]],medal:[60.9,64.6,68.9],zones:[["ice",.12,0,40],["ice",.32,-1,36],["ice",.52,1,36],["ice",.74,0,40]],points:[[0,0,92],[200,0,81.5],[262,3,79.1],[302,8,77.7],[326,22,76.9],[332,36,76.5],[326,50,76.2],[302,64,75.5],[262,68,74.7],[200,66,73.5],[80,60,71],[18,72,69.2],[-2,108,67.9],[24,140,66.2],[120,134,61.7],[250,138,54.5],[330,162,49.8],[352,222,46.5],[302,282,43.2],[200,292,39.9],[100,302,37.6],[0,330,35.7],[-60,390,33.7],[-20,452,31.5],[80,472,27.2],[200,472,20.9],[300,482,15.2],[385,520,10.2],[405,590,7],[360,645,4.4],[270,660,2],[170,655,0]],items:[.1,.27,.45,.63,.82],pads:[[.2,.3],[.58,-.3]],jumps:[[.34,1.6,8],[.56,2,9],[.76,1.8,9],[.92,1.5,8]]},{id:"neon",shortcuts:[[.301,.449]],name:"Neon-City",theme:"city",width:15,shoulder:6,laps:3,closed:!0,widths:[[.25,.38,.75],[.6,.72,1.25]],medal:[101.7,107.8,114.9],zones:[["ring",.14,0],["ring",.4,1],["ring",.66,-1],["ring",.88,0]],points:[[0,0,0],[170,0,0],[215,18,0],[228,62,0],[228,120,0],[250,158,0],[300,168,0],[340,195,0],[345,250,0],[315,290,0],[255,298,0],[205,282,0],[150,290,0],[110,318,0],[55,322,0],[20,295,0],[15,245,0],[-15,210,0],[-70,205,0],[-102,175,0],[-105,120,0],[-90,85,0],[-98,45,0],[-80,8,0]],items:[.1,.3,.5,.7,.88],pads:[[.04,0],[.38,.35],[.62,-.35]],jumps:[[.22,1.5,8],[.8,1.5,8]]},{id:"bucht",shortcuts:[[.083,.234]],name:"K\xFCstenkurs",theme:"beach",width:15,shoulder:7,laps:2,closed:!0,widths:[[.3,.42,.75],[.62,.74,1.3]],medal:[105.6,111.9,119.3],zones:[["water",.14,-1,34],["water",.36,1,30],["water",.52,-1,30],["water",.8,1,34]],points:[[0,0,0],[140,0,0],[230,20,1],[290,80,2],[300,160,3],[260,220,3],[190,230,2],[150,280,1],[170,350,2],[250,380,4],[340,370,5],[400,410,4],[390,480,2],[310,510,1],[200,500,0],[100,470,0],[40,410,1],[-30,400,2],[-90,350,1],[-100,270,0],[-60,200,0],[-110,140,1],[-120,60,0],[-70,10,0]],items:[.1,.3,.52,.74,.9],pads:[[.05,.3],[.42,-.3],[.7,0]],jumps:[[.27,1.6,9],[.6,1.9,9],[.86,1.4,8]]},{id:"dschungel",shortcuts:[[.373,.503]],name:"Ruinen-Ring",theme:"jungle",width:14,shoulder:6,laps:2,closed:!0,relief:[[.28,.42,"gorge",18],[.6,.72,"valley",20]],widths:[[.3,.4,.75],[.75,.88,1.3]],medal:[98.7,104.6,111.5],zones:[["mud",.12,-1,30],["mud",.26,1,30],["mud",.46,-1,34],["mud",.74,1,30]],points:[[0,0,0],[120,0,0],[200,-30,3],[270,-10,6],[300,60,8],[270,130,9],[200,150,7],[160,210,5],[200,280,6],[290,300,9],[350,350,11],[330,430,9],[250,460,6],[170,430,4],[100,470,3],[30,440,2],[0,370,3],[40,300,4],[-20,240,3],[-90,250,2],[-140,190,1],[-120,110,0],[-140,40,0],[-80,0,0]],items:[.1,.3,.5,.7,.9],pads:[[.18,0],[.55,.3]],jumps:[[.33,2,10],[.64,1.6,8],[.84,1.8,9]]},{id:"vulkan",shortcuts:[[.183,.278]],name:"Vulkan-Pass",theme:"volcano",width:15,shoulder:6,laps:1,closed:!1,climb:85,relief:[[.3,.5,"hangR",28],[.6,.8,"ridge",30],[.82,.9,"bridge",28]],widths:[[.62,.78,.75]],medal:[68,72.1,76.8],zones:[["lava",.1,-1,30],["lava",.32,1,30],["lava",.56,-1,32],["lava",.8,1,30],["ring",.46,0]],points:[[0,0],[160,0],[260,30],[300,110],[250,180],[160,190],[90,240],[100,330],[190,370],[300,350],[380,400],[400,490],[340,560],[240,580],[150,630],[160,720],[250,760],[350,740],[450,700],[550,730],[600,810],[570,900],[480,950],[380,940],[300,980],[280,1070],[340,1140]],items:[.1,.28,.46,.64,.82],pads:[[.15,0],[.5,.3],[.78,-.3]],jumps:[[.22,1.8,9],[.42,2.1,10],[.68,1.7,9],[.9,2.2,10]]},{id:"orbit",shortcuts:[[.411,.53]],name:"Orbit-Station",theme:"space",width:15,shoulder:6,laps:2,closed:!0,widths:[[.3,.45,.78],[.64,.76,1.25]],medal:[96.1,101.9,108.6],zones:[["ring",.12,1],["ring",.38,-1],["ring",.62,0],["ring",.88,1]],points:[[0,0,0],[160,0,0],[230,40,4],[240,120,8],[190,170,8],[110,160,6],[60,200,4],[70,270,4],[140,300,6],[230,290,8],[300,320,8],[320,400,6],[260,450,4],[170,440,2],[90,470,1],[10,440,0],[-30,370,2],[-90,330,4],[-130,260,4],[-100,190,2],[-130,120,0],[-110,50,0],[-60,5,0]],items:[.1,.3,.5,.7,.9],pads:[[.04,0],[.3,.3],[.56,-.3],[.8,0]],jumps:[[.2,2.2,10],[.46,2.6,11],[.72,2.4,10]]},{id:"grat",shortcuts:[[.132,.265]],name:"Adlergrat",theme:"meadow",width:14,shoulder:6,laps:2,closed:!0,baseH:22,medal:[126.7,134.3,143.2],points:[[0,0,30],[140,0,30],[250,-30,33],[340,10,38],[380,100,46],[340,190,55],[250,220,63],[200,300,72],[240,390,82],[340,420,90],[440,390,95],[520,440,97],[520,540,96],[440,600,92],[330,590,86],[240,630,78],[140,600,70],[90,520,62],[0,490,55],[-80,430,48],[-70,330,42],[-130,250,36],[-120,150,32],[-70,60,30]],relief:[[.12,.3,"hangL",38],[.36,.5,"ridge",55],[.51,.56,"bridge",42],[.58,.72,"ridge",44],[.78,.92,"gorge",40]],widths:[[.12,.26,1.3],[.37,.49,.72],[.8,.9,.78]],zones:[["ring",.3,0],["mud",.1,1,30],["ring",.74,0]],items:[.1,.3,.5,.7,.9],pads:[[.06,0],[.62,.3]],jumps:[[.68,1.8,9],[.94,1.6,8]]},{id:"schlucht",rev:2,shortcuts:[[.469,.602]],name:"Teufelsschlucht",theme:"desert",width:14,shoulder:6,laps:1,closed:!1,baseH:78,medal:[62.4,66.2,70.5],points:[[0,0,110],[150,0,110],[260,40,106],[310,130,100],[260,210,93],[170,240,86],[120,320,80],[170,400,73],[270,420,66],[360,470,60],[380,560,55],[320,640,50],[220,660,46],[150,730,43],[170,820,41],[260,870,40],[360,850,40],[450,890,40],[480,980,40],[430,1060,40],[340,1120,40],[240,1110,41],[170,1170,40],[180,1260,40],[260,1310,40]],relief:[[.08,.24,"hangR",34],[.256,.352,"gorge",44],[.36,.4,"bridge",34],[.416,.624,"gorge",58],[.639,.687,"bridge",30],[.703,.78,"valley",40],[.8,.9,"hangL",30],[.92,1,"valley",30]],widths:[[.431,.608,.7],[.72,.799,1.3],[.82,.9,.75]],zones:[["sand",.158,1,30],["ring",.317,0],["sand",.491,-1,28],["ring",.713,0],["sand",.84,1,28],["ring",.93,0]],items:[.079,.222,.365,.507,.65,.8,.92],pads:[[.111,0],[.555,0],[.88,0]],jumps:[[.198,1.8,9],[.737,2,10],[.955,1.8,9]]},{id:"fjord",shortcuts:[[.206,.339]],name:"Klippenk\xFCste",theme:"beach",width:14,shoulder:6,laps:2,closed:!0,medal:[117.7,124.8,133],points:[[0,0,4],[150,0,4],[250,40,8],[300,130,14],[280,230,22],[200,290,30],[190,380,36],[260,450,40],[360,450,40],[440,510,36],[440,610,30],[360,670,24],[260,650,18],[170,690,14],[70,660,10],[10,580,8],[-60,510,10],[-50,410,16],[-110,330,20],[-100,230,16],[-60,140,10],[-90,60,6]],relief:[[.12,.4,"hangL",34],[.42,.49,"bridge",26],[.55,.75,"hangR",28],[.8,.92,"gorge",22]],widths:[[.14,.36,.75],[.56,.72,1.25]],zones:[["water",.08,-1,30],["ring",.38,0],["water",.78,1,30]],items:[.1,.3,.5,.7,.9],pads:[[.05,.3],[.6,0]],jumps:[[.52,1.8,9],[.95,1.5,8]]},{id:"krater",shortcuts:[[.611,.752]],name:"Kraterrand",theme:"volcano",width:14,shoulder:6,laps:2,closed:!0,medal:[109.5,116.1,123.7],points:[[0,-55,61],[75,-29,63],[138,12,62],[208,39,59],[239,110,54],[198,205,49],[180,259,43],[241,300,39],[288,366,37],[267,429,38],[246,496,41],[230,588,46],[158,627,51],[61,569,57],[0,515,61],[-52,526,63],[-109,526,62],[-147,484,59],[-207,465,54],[-316,452,49],[-376,386,43],[-329,300,39],[-268,239,37],[-246,181,38],[-200,141,41],[-126,142,46],[-90,114,51],[-65,13,57]],relief:[[.08,.44,"ridge",40],[.46,.52,"bridge",40],[.56,.78,"hangL",34],[.82,.93,"gorge",30]],widths:[[.1,.3,.72],[.58,.76,1.3]],zones:[["lava",.2,1,30],["ring",.42,0],["lava",.66,-1,30],["ring",.88,0]],items:[.1,.3,.5,.7,.9],pads:[[.04,0],[.54,0]],jumps:[[.32,1.8,9],[.8,1.8,9]]}];for(let n of ki)if(n.climb){let t=n.points,e=0,i=[0];for(let s=1;s<t.length;s++)e+=Math.hypot(t[s][0]-t[s-1][0],t[s][1]-t[s-1][1]),i.push(e);t.forEach((s,r)=>{let a=i[r]/e;s[2]=+(n.climb*(a*a*(3-2*a)*.5+a*.5)).toFixed(1)})}var Fn=[{id:"sonne",name:"Sonnen-Cup",tracks:["sonnental","bucht","canyon","dschungel"]},{id:"sterne",name:"Sternen-Cup",tracks:["gletscher","vulkan","neon","orbit"]},{id:"gipfel",name:"Gipfel-Cup",tracks:["grat","schlucht","fjord","krater"]}],ah=[15,12,10,8,6,4,2,1],Vf={turbo:{name:"Turbo"},turbo3:{name:"3\xD7 Turbo"},oil:{name:"\xD6lfleck"},rocket:{name:"Rakete"},bomb:{name:"Bombe"},shield:{name:"Schild"},star:{name:"Stern"}},hi={chassis:[{id:"standard",name:"Sportcoup\xE9",desc:"Ausgewogen",d:{}},{id:"formel",name:"Supersportler",desc:"Flach und pr\xE4zise",d:{speed:1,handling:1,accel:-1,offroad:-1}},{id:"rakete",name:"Prototyp",desc:"Rallye-Bolide, sehr schnell",d:{speed:2,accel:-1,handling:-1,offroad:-1}},{id:"flitzer",name:"Hot Hatch",desc:"Klein und wendig",d:{accel:1,handling:1,speed:-1}},{id:"sport",name:"Rallye-Limousine",desc:"Kraft auf Asphalt",d:{speed:1,weight:1,accel:-1}},{id:"luxus",name:"Luxus-SUV",desc:"Schwer, aber schnell",d:{speed:1,weight:2,accel:-1,handling:-1,offroad:1}},{id:"buggy",name:"Gel\xE4ndewagen",desc:"Mag Gel\xE4nde",d:{offroad:2,speed:-1,weight:1}},{id:"panzer",name:"Pickup",desc:"Robust",d:{weight:2,offroad:1,accel:-1,handling:-1}}],wheels:[{id:"standard",name:"Strasse",desc:"Allrounder",d:{}},{id:"slicks",name:"Slicks",desc:"F\xFCr Asphalt",d:{speed:1,offroad:-1}},{id:"dunkel",name:"Leichtbau",desc:"Schneller Antritt",d:{accel:1,weight:-1}},{id:"monster",name:"Offroad",desc:"Gross, rollt \xFCber alles",d:{offroad:2,weight:1,accel:-1,handling:-1}},{id:"traktor",name:"Stollen",desc:"Grobes Profil",d:{offroad:1,accel:1,speed:-1}}],wing:[{id:"standard",name:"Ohne",desc:"",d:{}}]},Js=[{id:"auto",name:"Fahrerfarbe"},{id:"orig",name:"Werkslackierung"},{id:"#e23b2e",name:"Rot"},{id:"#ff8a1a",name:"Orange"},{id:"#ffd400",name:"Gelb"},{id:"#3dbb3a",name:"Gr\xFCn"},{id:"#2f6bff",name:"Blau"},{id:"#8a4bff",name:"Lila"},{id:"#ff5fb4",name:"Pink"},{id:"#f2f2f2",name:"Weiss"},{id:"#1d1f25",name:"Schwarz"},{id:"#c9a227",name:"Gold"}],Wf=[["speed","Tempo"],["accel","Beschleunigung"],["handling","Handling"],["weight","Gewicht"],["offroad","Gel\xE4nde"]],Mv={chassis:"standard",wheels:"standard",wing:"standard",paint:"orig",accent:"auto",rim:"auto"};function Ze(n){let t=Object.assign({},Mv,n||{});for(let e of["chassis","wheels","wing"])hi[e].some(i=>i.id===t[e])||(t[e]="standard");for(let e of["paint","accent","rim"])Js.some(i=>i.id===t[e])||(t[e]="auto");return t}function Nr(n,t){t=Ze(t);let e={speed:n.stats.speed,accel:n.stats.accel,handling:n.stats.handling,weight:n.stats.weight,offroad:3};for(let i of["chassis","wheels","wing"]){let s=hi[i].find(r=>r.id===t[i]);for(let r in s.d)e[r]+=s.d[r]}for(let i in e)e[i]=Math.max(1,Math.min(6,e[i]));return e}function Co(n=Math.random){let t=e=>e[Math.floor(n()*e.length)].id;return{chassis:t(hi.chassis),wheels:t(hi.wheels),wing:t(hi.wing),paint:"auto",accent:"auto",rim:"auto"}}var At=(n,t,e)=>n<t?t:n>e?e:n,Sv=(n,t,e)=>n+(t-n)*e,Pe=(n,t,e,i)=>Sv(n,t,1-Math.exp(-e*i));function pe(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function tn(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Mi(n){if(n==null||!isFinite(n))return"--:--.---";let t=Math.floor(n/60),e=n-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}var Xf=()=>"ontouchstart"in window||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;function ii(n,t){try{let e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function en(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function Xe(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}var oh=!1;function ch(n){if(oh!==n){oh=n;for(let t in Po)delete Po[t]}}function Ev(n,t){if(n.width<=t&&n.height<=t)return n;let e=t/Math.max(n.width,n.height),i=document.createElement("canvas");i.width=Math.max(4,Math.round(n.width*e)),i.height=Math.max(4,Math.round(n.height*e));let s=i.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(n,0,0,i.width,i.height),i}function $e(n,t=!0,e=!0){oh&&(n=Ev(n,t?64:160));let i=new gi(n);return t&&(i.wrapS=i.wrapT=ke),e&&(i.colorSpace=Jt),i.anisotropy=4,i}function $f(n,t,e,i,s,r=.12){let a=tn(s);for(let o=0;o<i;o++){let c=Math.floor(a()*255);n.fillStyle=`rgba(${c},${c},${c},${r*a()})`;let l=1+a()*3;n.fillRect(a()*t,a()*e,l,l)}}var Po={};function je(n,t){return Po[n]||(Po[n]=t())}function Or(n="#3a3d44",t="#f2f2f2",e=!1){return je("asphalt"+n+t,()=>{let[s,r]=Xe(1024,1024);r.fillStyle=n,r.fillRect(0,0,1024,1024);let a=tn(7);for(let l=0;l<60;l++){let h=a()<.5?0:255;r.fillStyle=`rgba(${h},${h},${h},${.015+a()*.03})`,r.beginPath(),r.ellipse(a()*1024,a()*1024,30+a()*120,30+a()*160,a()*3,0,Math.PI*2),r.fill()}let o=r.createLinearGradient(0,0,1024,0);o.addColorStop(.18,"rgba(0,0,0,0)"),o.addColorStop(.32,"rgba(0,0,0,0.10)"),o.addColorStop(.5,"rgba(0,0,0,0.04)"),o.addColorStop(.68,"rgba(0,0,0,0.10)"),o.addColorStop(.82,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,1024,1024);for(let l=0;l<7e4;l++){let h=Math.floor(a()*255);r.fillStyle=`rgba(${h},${h},${h},${.05+a()*.12})`,r.fillRect(a()*1024,a()*1024,1,1)}for(let l=0;l<6e3;l++){let h=120+Math.floor(a()*135);r.fillStyle=`rgba(${h},${h},${h},${.04+a()*.08})`,r.fillRect(a()*1024,a()*1024,2,2)}r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=1.2;for(let l=0;l<10;l++){let h=a()*1024,d=a()*1024;r.beginPath(),r.moveTo(h,d);for(let u=0;u<8;u++)h+=(a()-.5)*40,d+=a()*30,r.lineTo(h,d);r.stroke()}r.fillStyle=t,r.fillRect(26,0,18,1024),r.fillRect(980,0,18,1024),r.fillStyle="rgba(60,60,60,0.35)";for(let l=0;l<400;l++)r.fillRect(26+a()*18,a()*1024,2,2),r.fillRect(980+a()*18,a()*1024,2,2);r.fillStyle=e?"#ffd23a":"rgba(255,255,255,0.7)",r.fillRect(1024/2-7,0,14,1024*.42);let c=$e(s);return c.anisotropy=8,c})}function qf(){return je("ramp",()=>{let[n,t]=Xe(256,256);t.fillStyle="#1b1c22",t.fillRect(0,0,256,256);for(let i=-4;i<8;i++)t.fillStyle="#ffc21a",t.beginPath(),t.moveTo(0,i*40),t.lineTo(128,i*40-50),t.lineTo(256,i*40),t.lineTo(256,i*40+18),t.lineTo(128,i*40-32),t.lineTo(0,i*40+18),t.closePath(),t.fill();return t.fillStyle="#e8e8e8",t.fillRect(0,0,10,256),t.fillRect(246,0,10,256),$f(t,256,256,2e3,4,.15),$e(n)})}function Yf(n){return je("nb"+n,()=>{let[t,e]=Xe(128,96);return e.fillStyle="#ffffff",e.fillRect(0,0,128,96),e.strokeStyle="#14151c",e.lineWidth=6,e.strokeRect(3,3,122,90),e.fillStyle="#14151c",e.font='700 54px "Russo One", Arial Black, Arial',e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),64,52),$e(t,!1)})}function cs(n){return je("flag"+n,()=>{let[t,e]=Xe(128,80);if(n==="ch")e.fillStyle="#d52b1e",e.fillRect(0,0,128,80),e.fillStyle="#fff",e.fillRect(56,18,16,44),e.fillRect(42,32,44,16);else if(n==="check")for(let i=0;i<8;i++)for(let s=0;s<5;s++)e.fillStyle=(i+s)%2?"#111":"#fff",e.fillRect(i*16,s*16,16,16);else e.fillStyle=n==="red"?"#e8202a":"#ffc21a",e.fillRect(0,0,128,80),e.fillStyle="rgba(255,255,255,0.85)",e.font='700 28px "Russo One", Arial',e.textAlign="center",e.fillText("RACER",64,50);return $e(t,!1)})}function Zf(){return je("fence",()=>{let[n,t]=Xe(64,64);t.clearRect(0,0,64,64),t.strokeStyle="rgba(200,205,212,1)",t.lineWidth=2;for(let i=-64;i<128;i+=12)t.beginPath(),t.moveTo(i,0),t.lineTo(i+64,64),t.stroke(),t.beginPath(),t.moveTo(i+64,0),t.lineTo(i,64),t.stroke();return t.fillStyle="#8a9099",t.fillRect(0,0,4,64),$e(n)})}function Ks(){return je("cloud",()=>{let[n,t]=Xe(256,128),e=tn(21);for(let s=0;s<26;s++){let r=40+e()*176,a=50+e()*40,o=18+e()*34,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-atop";let i=t.createLinearGradient(0,40,0,128);return i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(120,135,160,0.45)"),t.fillStyle=i,t.fillRect(0,0,256,128),$e(n,!1)})}function jf(n,t,e,i=""){return je("ad"+n+t+e,()=>{let[s,r]=Xe(512,128);return r.fillStyle=t,r.fillRect(0,0,512,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,0,512,10),r.fillRect(0,118,512,10),r.font='italic 900 70px "Russo One", "Arial Black", Arial',r.textAlign="center",r.textBaseline="middle",r.fillStyle=e,r.fillText(n,256,i?56:68),i&&(r.font="600 22px Arial",r.globalAlpha=.8,r.fillText(i,256,104),r.globalAlpha=1),$e(s,!1)})}var Io={grass:"#56863f",sand:"#d9a764",snow:"#dde6ef",city:"#2a2d3a",beach:"#ecd49a",jungle:"#3f7030",ash:"#3a3234",metal:"#3a3e4c"};function lh(n){return je("ground"+n,()=>{let[t,e]=Xe(256,256),i={grass:["#56863f",["#628f47","#46733a","#6f9a4c"]],sand:["#d9a764",["#e3b574","#c8945a","#eac08a"]],snow:["#dde6ef",["#eef3f8","#cbd7e4","#bccbdc"]],city:["#2a2d3a",["#30344a","#23263a","#383c52"]],beach:["#ecd49a",["#f4e0aa","#dcc086","#fff0c8"]],jungle:["#3f7030",["#4a7d36","#335f28","#5a8a3c"]],ash:["#3a3234",["#463c3c","#2c2628","#5a3a2e"]],metal:["#3a3e4c",["#444858","#30343f","#4c5062"]]}[n];e.fillStyle=i[0],e.fillRect(0,0,256,256);let s=tn(n.length*31);for(let r=0;r<2600;r++){e.fillStyle=i[1][Math.floor(s()*3)];let a=n==="grass"||n==="jungle"?2:3;n==="grass"||n==="jungle"?e.fillRect(s()*256,s()*256,1+s(),2+s()*4):e.fillRect(s()*256,s()*256,a,a)}if(n==="city"||n==="metal"){e.strokeStyle="rgba(120,130,170,0.25)",e.lineWidth=2;for(let r=0;r<=256;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}return $e(t)})}function Qs(n,t,e=2,i=!1){return je("stripe"+n+t+e+i,()=>{let[s,r]=Xe(64,64),a=64/e;for(let o=0;o<e;o++)r.fillStyle=o%2?t:n,i?r.fillRect(o*a,0,a,64):r.fillRect(0,o*a,64,a);return $f(r,64,64,200,11,.1),$e(s)})}function Fr(){return je("checker",()=>{let[n,t]=Xe(128,32);for(let e=0;e<16;e++)for(let i=0;i<4;i++)t.fillStyle=(e+i)%2?"#111":"#fafafa",t.fillRect(e*8,i*8,8,8);return $e(n,!1)})}function Jf(){return je("boostpad",()=>{let[n,t]=Xe(128,256);t.fillStyle="#1c1030",t.fillRect(0,0,128,256);for(let e=0;e<3;e++){let i=30+e*75,s=t.createLinearGradient(0,i,0,i+60);s.addColorStop(0,"#fff7a8"),s.addColorStop(1,"#ff8a00"),t.fillStyle=s,t.beginPath(),t.moveTo(64,i),t.lineTo(118,i+55),t.lineTo(90,i+55),t.lineTo(64,i+28),t.lineTo(38,i+55),t.lineTo(10,i+55),t.closePath(),t.fill()}return t.strokeStyle="#ffb300",t.lineWidth=8,t.strokeRect(4,4,120,248),$e(n,!1)})}function hh(n=1){return je("windows"+n,()=>{let[t,e]=Xe(128,256);e.fillStyle="#0d0f1c",e.fillRect(0,0,128,256);let i=tn(n*97),s=["#ffd27a","#9fe8ff","#ff9ad8","#fff3c4"];for(let r=8;r<256;r+=16)for(let a=6;a<128;a+=16)i()<.32&&(e.fillStyle=s[Math.floor(i()*4)],e.globalAlpha=.35+i()*.45,e.fillRect(a,r,9,10));return e.globalAlpha=1,$e(t)})}function Br(n,t="#d6202a",e="#ffffff"){return je("banner"+n+t,()=>{let[i,s]=Xe(1024,128);return s.fillStyle=t,s.fillRect(0,0,1024,128),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(0,0,1024,40),s.font="bold 84px Arial Black, Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(n,512,70),$e(i,!1)})}function Kf(n,t,e){let[i,s]=Xe(16,256),r=s.createLinearGradient(0,0,0,256);return r.addColorStop(0,n),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,16,256),$e(i,!1)}function zr(){return je("glow",()=>{let[n,t]=Xe(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),$e(n,!1,!1)})}function Qf(){return je("blob",()=>{let[n,t]=Xe(64,64),e=t.createRadialGradient(32,32,4,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),$e(n,!1,!1)})}function tp(){return je("water",()=>{let[n,t]=Xe(128,128);t.fillStyle="#d8eef4",t.fillRect(0,0,128,128);let e=tn(77);for(let i=0;i<70;i++){t.strokeStyle=`rgba(255,255,255,${.35+e()*.5})`,t.lineWidth=1+e()*2;let s=e()*128,r=e()*128,a=8+e()*22;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+a/2,r-3,s+a,r),t.stroke()}for(let i=0;i<40;i++)t.fillStyle=`rgba(120,170,190,${e()*.25})`,t.fillRect(e()*128,e()*128,6+e()*14,2);return $e(n)})}function ep(){return je("lava",()=>{let[n,t]=Xe(128,128);t.fillStyle="#ffffff",t.fillRect(0,0,128,128);let e=tn(91);for(let i=0;i<46;i++)t.fillStyle=`rgba(${60+e()*50},${10+e()*20},10,${.55+e()*.4})`,t.beginPath(),t.ellipse(e()*128,e()*128,6+e()*16,4+e()*10,e()*3,0,Math.PI*2),t.fill();for(let i=0;i<30;i++)t.fillStyle=`rgba(255,240,150,${.4+e()*.5})`,t.fillRect(e()*128,e()*128,2+e()*4,2+e()*4);return $e(n)})}var Do=class extends mi{constructor(t=null){super();let e=new Se;e.deleteAttribute("uv");let i=new vt({side:we}),s=new vt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new Eo(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new K(e,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new K(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new K(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new K(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new K(e,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new K(e,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new K(e,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let x=new K(e,tr(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);let g=new K(e,tr(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let f=new K(e,tr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new K(e,tr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let y=new K(e,tr(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new K(e,tr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function tr(n){let t=new Rt;return t.color.setScalar(n),t}var Hr=null;function ip(n){if(Hr)return Hr;let t=new $s(n);return Hr=t.fromScene(new Do(n),.04).texture,t.dispose(),Hr}function Gr(){return Hr}var ko=new Map,Tv=/^nature\//,Vr=new ut,ls={},uh=new Map;function Wr(n,t){let e=atob(n),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);return new t(i.buffer)}var wv=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);function sp(n){if(ko.has(n))return ko.get(n);let t=(window.RACER_MODELS||{})[n];if(!t)return console.warn("Modell fehlt: "+n),ko.set(n,null),null;let i={parts:t.p.map(s=>{let r=Wr(s.v,Int16Array),a=Wr(s.m,Int8Array),o=Wr(s.c,Uint8Array),c=new Float32Array(r.length),l=new Float32Array(a.length),h=new Float32Array(o.length),d=t.s/32767;for(let u=0;u<r.length;u++)c[u]=r[u]*d;for(let u=0;u<a.length;u++)l[u]=a[u]/127;for(let u=0;u<o.length;u++)h[u]=wv(o[u]/255);if(Tv.test(n))for(let u=0;u<h.length;u+=3)Vr.setRGB(h[u],h[u+1],h[u+2]).getHSL(ls),ls.s>.25&&ls.h>.36&&ls.h<.52&&(Vr.setHSL(.27+(ls.h-.44)*.4,Math.min(1,ls.s*.95),ls.l),h[u]=Vr.r,h[u+1]=Vr.g,h[u+2]=Vr.b);return{name:s.n,pivot:s.o,pos:c,nor:l,col:h,idx:s.w===4?Wr(s.i,Uint32Array):Wr(s.i,Uint16Array)}}),box:t.b};return ko.set(n,i),i}function Uo(n){return!!(window.RACER_MODELS||{})[n]}function bn(n){let t=sp(n);return t?t.box:[0,0,0,0,0,0]}function Av(n,t){let e=0,i=0;for(let d of n)e+=d.pos.length/3,i+=d.idx.length;let s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=e>65535?new Uint32Array(i):new Uint16Array(i),c=0,l=0;for(let d of n){s.set(d.pos,c*3),r.set(d.nor,c*3),a.set(d.col,c*3);for(let u=0;u<d.idx.length;u++)o[l+u]=d.idx[u]+c;c+=d.pos.length/3,l+=d.idx.length}if(t)for(let d=0;d<e;d++)s[d*3]-=t[0],s[d*3+1]-=t[1],s[d*3+2]-=t[2];let h=new Ht;return h.setAttribute("position",new Ft(s,3)),h.setAttribute("normal",new Ft(r,3)),h.setAttribute("color",new Ft(a,3)),h.setIndex(new Ft(o,1)),h}function Ui(n){if(uh.has(n))return uh.get(n);let t=sp(n),e=t?Av(t.parts):new Se(1,1,1);return uh.set(n,e),e}var np=null;function $i(){return np||(np=new vt({vertexColors:!0,roughness:.8,metalness:0}))}var rp=new L(0,1,0);function ap(n,t,e){let i=n.theme,s=n.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.2:1,c=b=>Math.max(1,Math.round(b*o)),l=n.bounds,h=[],d=(b,M,A)=>{for(let I of h)if((I[0]-b)**2+(I[1]-M)**2<(I[2]+A)**2)return!1;return!0},u=(b,M)=>n.terrainH(b,M),p=(b,M)=>{let A=n.nearestGrid(b,M).i;return A<0?t()*6:Math.atan2(n.px[A]-b,n.pz[A]-M)},x=(b,M)=>n.waterY==null||u(b,M)>n.waterY+.5,g=(b,M,A,I,O,D=x)=>{let k=0,U=0;for(;k<b&&U<b*60;){U++;let F=l.minX-160+t()*(l.maxX-l.minX+320),z=l.minZ-160+t()*(l.maxZ-l.minZ+320),X=n.distToTrack(F,z);X<M||X>A||!d(F,z,I)||!D(F,z)||(h.push([F,z,I]),O(F,z,X),k++)}},f=(b={})=>new vt({vertexColors:!0,roughness:.85,...b}),m=(b,M,A,I=!0)=>{if(!A.length)return null;let O=new ti(b,M,A.length);return A.forEach((D,k)=>O.setMatrixAt(k,D)),O.castShadow=I&&a,O.receiveShadow=!0,s.add(O),O},y=(b,M,A,I=0,O=1,D=O)=>new Vt().compose(new L(b,M,A),new Ae().setFromAxisAngle(rp,I),new L(O,D,O)),_=n.hw+n.shoulder+5,v=(l.minX+l.maxX)/2,E=(l.minZ+l.maxZ)/2,S=Math.max(l.maxX-l.minX,l.maxZ-l.minZ)/2,T=(b,M)=>{for(let A=0;A<b;A++){let I=n.wrap(Math.floor((A+.5)/b*n.N)+Math.floor(t()*20));if(n.curbF[I]>.3)continue;let O=M();O.position.set(n.px[I],n.py[I],n.pz[I]),O.rotation.y=n.yawAt(I),s.add(O)}},C=n.hw+n.shoulder+1.2;if(i.set==="volcano"){let b=t()*Math.PI*2,M=v+Math.cos(b)*(S+330),A=E+Math.sin(b)*(S+330),I=new re;I.position.set(M,-4,A);let O=new K(Ui("proofofplay/volcano"),$i());O.scale.setScalar(5.6),I.add(O);let D=new K(new li(26,10).rotateX(-Math.PI/2),new Rt({color:16742936,fog:!1}));D.position.y=262,I.add(D);let k=[];for(let U=0;U<(r?4:9);U++){let F=new Gi(new Ii({map:Ks(),color:3811880,transparent:!0,opacity:.8,fog:!1,depthWrite:!1}));I.add(F),k.push([F,t()])}n.animated.push(U=>k.forEach(([F,z])=>{let X=(U*.05+z)%1;F.position.set(Math.sin(z*9)*30*X,270+X*260,Math.cos(z*7)*30*X);let Q=80+X*260;F.scale.set(Q,Q*.7,1),F.material.opacity=.8*(1-X)})),s.add(I);{let U=[];g(c(50),_-2,120,3,(F,z)=>U.push(new Vt().compose(new L(F,u(F,z)+.06,z),new Ae().setFromAxisAngle(rp,t()*6),new L(1+t()*2,1,1)))),m(new Kt(.5,6).rotateX(-Math.PI/2),new Rt({color:16734736}),U,!1)}if(!r){let U=a?1800:1e3,F=new Float32Array(U*3),z=new Float32Array(U*3);for(let H=0;H<U;H++){let G=t()*Math.PI*2,B=t()*(S+150);z.set([v+Math.cos(G)*B,t()*60,E+Math.sin(G)*B],H*3)}F.set(z);let X=new Ht;X.setAttribute("position",new Ft(F,3));let Q=new Li(X,new Vi({color:16752704,size:.35,transparent:!0,opacity:.9,depthWrite:!1}));Q.frustumCulled=!1,s.add(Q),n.animated.push(H=>{for(let G=0;G<U;G++)F[G*3+1]=(z[G*3+1]+H*3)%60,F[G*3]=z[G*3]+Math.sin(H+G)*1.5;X.attributes.position.needsUpdate=!0})}}else if(i.set==="space"){let b=[];for(let k=0;k<(r?25:60);k++){let U=t()*Math.PI*2,F=60+t()*(S+260);b.push([v+Math.cos(U)*F,35+t()*140,E+Math.sin(U)*F,4+t()*14,t()*6,(t()-.5)*.4])}let M=m(Ui("space/meteor_detailed"),$i(),b.map(([k,U,F,z])=>y(k,U,F,0,z)),!1);if(M){let k=new Vt,U=new Ae,F=new Nn,z=new L,X=new L;n.animated.push(Q=>{b.forEach(([H,G,B,Z,tt,ht],J)=>{F.set(Q*ht+tt,Q*ht*.7,0),U.setFromEuler(F),k.compose(z.set(H,G+Math.sin(Q*.3+tt)*2,B),U,X.set(Z,Z,Z)),M.setMatrixAt(J,k)}),M.instanceMatrix.needsUpdate=!0})}let A=n.sky,I=new K(new Di(150,32,20),new yn({color:14191178,emissive:3807754,fog:!1}));I.position.set(-520,330,-650),A.add(I);let O=new K(new bo(190,270,48),new Rt({color:15255706,side:ge,transparent:!0,opacity:.55,fog:!1}));O.position.copy(I.position),O.rotation.set(1.2,.3,.2),A.add(O);let D=new K(new Di(40,20,14),new yn({color:13159640,emissive:2106416,fog:!1}));D.position.set(600,260,300),A.add(D)}}var he=n=>n.split(" ").map(t=>"nature/"+t),bt=(n,t)=>t.split(" ").map(e=>n+"/"+e),Rv=[[bt("racing","tent tentLong tentClosed"),12,6,45,[4.5,5.5],{r:7,face:"track"}],[bt("racing","bannerTowerRed bannerTowerGreen"),14,2,8,[9,11],{r:3}],[bt("racing","flagCheckers flagRed flagGreen"),16,1.5,6,[6,7],{r:2,face:"track"}],[bt("racing","radarEquipment"),3,4,20,[4,4],{r:4,face:"track"}]],Cv={meadow:[[bt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),12,34,280,[0,0],{r:34,s:[3,5.5],sink:.06}],[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,220,[1.5,5],{r:4}],[he("tree_default tree_oak tree_detailed tree_fat tree_tall tree_simple tree_thin"),420,3,170,[7,12],{r:2.5}],[he("tree_small plant_bushLarge plant_bush plant_bushDetailed"),220,2,200,[1.2,2.6],{r:1.5}],[he("flower_redA flower_yellowA flower_purpleA"),280,.5,120,[.6,1],{free:!0}],[he("grass_large"),520,.3,45,[.5,.9],{free:!0}],[he("stone_largeA stone_largeB stone_largeC stone_tallA stone_tallB"),70,3,240,[1.4,4.5],{r:3}],[he("log_stack stump_old stump_round mushroom_redGroup"),50,3,120,[.8,1.4],{r:2}],[he("tent_detailedOpen tent_smallOpen"),8,8,70,[3,3.6],{r:6,face:"track"}],[["castle/tower-square-base"],4,45,220,[9,11],{r:12,stack:bt("castle","tower-square-base tower-square-mid-windows tower-square-mid tower-square-top-roof-high")}],[["castle/siege-trebuchet"],2,20,90,[10,10],{r:9,face:"track"}],[he("crops_cornStageD crops_wheatStageB"),260,14,160,[1.6,2.6],{free:!0,cluster:26}]],desert:[[bt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),12,34,300,[0,0],{r:34,s:[3.5,6.5],sink:.06,tint:15245414}],[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,220,[1.5,6],{r:4,tint:14721136}],[he("cactus_tall cactus_short"),260,3,220,[3,6.5],{r:2}],[he("rock_tallA rock_tallB rock_tallC rock_tallD rock_tallE"),190,4,260,[3,10],{r:4}],[he("rock_largeA rock_largeB rock_largeC rock_largeD rock_smallA rock_smallC"),160,1.5,200,[1,3],{r:3}],[he("rock_tallA rock_tallB rock_tallC"),46,26,320,[14,30],{r:16,sink:.08}],[he("statue_obelisk statue_column statue_columnDamaged"),16,6,120,[6,9],{r:4}],[bt("survival","tree-autumn tree-autumn-tall"),50,5,200,[6,9],{r:3}],[bt("survival","tree-trunk tree-autumn-trunk tree-log"),50,3,140,[1.2,2],{r:2}],[bt("survival","tent-canvas structure-canvas tent"),9,8,80,[4,5],{r:6,face:"track"}],[bt("survival","signpost signpost-single barrel box-large"),26,2,30,[1.6,2.6],{r:2,face:"track"}],[bt("survival","rock-sand-a rock-sand-b rock-sand-c"),400,.3,50,[.3,.7],{free:!0}]],snow:[[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),50,3,220,[1.5,5],{r:4,tint:14674166}],[bt("holiday","tree-snow-a tree-snow-b tree-snow-c"),460,3,180,[8,13],{r:2.5}],[bt("holiday","tree"),90,4,230,[7,11],{r:2.5}],[bt("holiday","rocks-large rocks-medium rocks-small"),90,3,240,[1.4,5],{r:4}],[bt("holiday","snow-pile snow-bunker"),500,.3,60,[.4,.9],{free:!0}],[bt("holiday","lantern"),30,1.5,6,[4,4.5],{r:3}],[bt("holiday","sled sled-long bench"),14,4,40,[1.2,2.4],{r:3}],[bt("survival","structure"),8,10,100,[5,6],{r:7,face:"track"}]],city:[[bt("city","building-a building-b building-c building-d building-e building-f building-g building-h building-i building-j building-k building-l building-m building-n"),120,10,240,[0,0],{r:14,s:[15,19],face:"track"}],[bt("city","building-skyscraper-a building-skyscraper-b building-skyscraper-c building-skyscraper-d building-skyscraper-e"),60,60,420,[0,0],{r:20,s:[20,30],face:"track"}],[bt("city","low-detail-building-a low-detail-building-c low-detail-building-e low-detail-building-g low-detail-building-wide-a low-detail-building-wide-b"),90,260,560,[0,0],{r:14,s:[34,60],far:!0}],[bt("car","taxi sedan van police delivery"),34,3,9,[0,0],{r:4,s:[1.7,1.7],along:!0}],[bt("car","cone"),40,1,4,[.8,.8],{r:1.2}]],beach:[[bt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),6,40,260,[0,0],{r:34,s:[3,4.5],sink:.06,tint:15786160}],[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),40,3,220,[1.5,5],{r:4,tint:15259832}],[bt("pirate","palm-bend palm-straight palm-detailed-bend palm-detailed-straight"),250,3,210,[8,13],{r:3}],[bt("pirate","rocks-sand-a rocks-sand-b rocks-sand-c"),50,4,200,[2,5],{r:5}],[bt("pirate","rocks-a rocks-b rocks-c"),26,30,400,[3,7],{r:6,where:"any"}],[bt("pirate","grass-plant"),500,.4,80,[.6,1.2],{free:!0}],[bt("pirate","patch-sand-foliage patch-grass-foliage"),40,6,120,[.8,1.2],{r:8}],[bt("pirate","ship-large ship-medium ship-small ship-pirate-large"),12,70,430,[0,0],{r:30,s:[2,2.6],where:"water",bob:!0}],[bt("pirate","boat-row-large boat-row-small"),14,30,200,[0,0],{r:8,s:[1.4,1.6],where:"water",bob:!0}],[["pirate/ship-wreck"],2,40,200,[0,0],{r:20,s:[2,2],where:"shore"}],[["pirate/tower-complete-large"],2,40,200,[24,28],{r:12}],[bt("pirate","tower-watch structure-roof structure"),14,8,90,[6,8],{r:8,face:"track"}],[bt("pirate","barrel chest crate crate-bottles"),46,2,40,[1.2,1.6],{r:2}],[bt("pirate","flag-high flag flag-pirate-high"),16,1.5,8,[7,9],{r:3,face:"track"}],[bt("pirate","cannon"),8,3,30,[1.8,2],{r:3,face:"track"}],[he("canoe"),10,6,60,[.9,1],{r:4}]],jungle:[[bt("kaykit","Hill_12x12x8 Hill_8x8x8 Hill_12x6x4 Hill_12x12x4 Hill_8x4x4"),14,30,260,[0,0],{r:34,s:[3,6],sink:.06,tint:12114072}],[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),70,3,200,[1.5,6],{r:4,tint:12109984}],[he("tree_detailed_dark tree_fat_darkh tree_thin_dark tree_default_dark tree_tall_dark tree_plateau tree_plateau_dark"),520,3,150,[10,17],{r:2.5}],[he("tree_palmDetailedTall tree_palmTall tree_palmBend tree_palm"),110,3,180,[8,12],{r:2.5}],[he("plant_bushDetailed plant_flatTall plant_bushLarge grass_leafsLarge plant_flatShort"),520,.4,70,[.8,2.2],{free:!0}],[he("crops_bambooStageB"),200,3,140,[4,7],{free:!0,cluster:30}],[he("statue_head"),10,5,70,[7,11],{r:6,face:"track"}],[he("statue_column statue_columnDamaged statue_obelisk"),60,2.5,90,[5,9],{r:3}],[he("statue_ring"),6,6,60,[8,9],{r:6,face:"track"}],[he("statue_block"),40,2,70,[1.6,3],{r:2.5}],[["castle/tower-hexagon-base"],5,30,200,[0,0],{r:14,s:[11,14],stack:bt("castle","tower-hexagon-base tower-hexagon-mid tower-hexagon-mid tower-hexagon-roof"),tint:10135696}],[["castle/wall"],26,6,120,[6,8],{r:6,tint:10135696}],[he("stone_largeA stone_largeB stone_tallA stone_tallB stone_tallC"),90,3,200,[1.4,5],{r:3,tint:11057306}],[he("mushroom_tanGroup mushroom_redGroup log_large stump_old"),60,2,80,[.8,1.6],{r:2}],[bt("survival","tent campfire-pit"),8,6,50,[3.4,3.4],{r:6,face:"track"}]],volcano:[[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),80,3,220,[2,8],{r:4,tint:5917260}],[he("rock_tallA rock_tallB rock_tallC rock_tallD rock_tallE"),240,3,240,[3,11],{r:4,tint:5917260}],[he("rock_tallA rock_tallB rock_tallC"),60,24,300,[12,28],{r:14,tint:4865086,sink:.08}],[he("rock_largeA rock_largeB rock_largeC rock_largeD"),160,1.5,200,[1,3.4],{r:3,tint:5917260}],[bt("survival","tree-autumn tree-autumn-tall"),46,4,180,[6,9],{r:3,tint:6965818}],[bt("survival","tree-trunk tree-autumn-trunk tree-log"),60,2,140,[1.2,2.2],{r:2,tint:5917252}],[bt("survival","structure-metal"),6,8,70,[5,6],{r:7,face:"track"}],[bt("survival","fence-fortified barrel box-large"),30,2,30,[1.6,2.4],{r:2.5,face:"track"}],[he("rock_smallA rock_smallC"),500,.3,60,[.3,.8],{free:!0,tint:4865086}],[he("rock_tallC rock_tallD rock_smallA"),90,3,200,[1.2,3],{r:2.5,glow:!0}]],space:[[bt("kaykit","Rock_1_F Rock_3_A Rock_5_C Rock_1_H Rock_3_D"),60,3,240,[2,9],{r:4,tint:9076904}],[bt("space","hangar_largeA hangar_largeB hangar_roundA hangar_roundGlass hangar_smallA"),14,12,180,[0,0],{r:16,s:[6,8],face:"track"}],[["space/rocket_baseA"],3,20,140,[0,0],{r:12,s:[6,7],stack:bt("space","rocket_baseA rocket_fuelA rocket_sidesA rocket_fuelA rocket_topA")}],[bt("space","satelliteDish_large satelliteDish_detailed satelliteDish"),16,6,160,[6,9],{r:6}],[bt("space","machine_generatorLarge machine_wireless machine_barrelLarge barrels"),30,4,100,[2.2,3.4],{r:4}],[bt("space","chimney_detailed"),12,6,150,[12,18],{r:4}],[bt("space","rock_crystals rock_crystalsLargeA rock_crystalsLargeB"),110,3,200,[1.6,4],{r:4}],[bt("space","rock_largeA rock_largeB meteor_half"),150,3,240,[1.4,5],{r:4}],[bt("space","crater craterLarge rocks_smallA"),60,4,200,[0,0],{r:8,s:[8,16],sink:.02}],[bt("space","craft_speederA craft_speederB craft_cargoA craft_racer craft_miner"),12,6,80,[0,0],{r:6,s:[2.6,3]}],[bt("space","rover"),10,4,70,[1.8,2.2],{r:3}],[bt("space","astronautA astronautB"),30,1.5,12,[2,2.2],{r:1.5,face:"track"}],[bt("space","turret_double structure_detailed structure"),16,8,120,[4,6],{r:6}]]},Pv=new L(0,1,0);function Iv(){let n=new yn({vertexColors:!0});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      #ifdef USE_COLOR
        float isWin = step(0.2, vColor.b - vColor.r) * step(0.3, vColor.b);
        totalEmissiveRadiance += vec3(1.0, 0.78, 0.38) * isWin * 1.25;
      #endif`)},n}function op(n,t,e){let i=n.theme,s=n.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.15:1,c=n.bounds,l=[],h=(H,G,B)=>{for(let Z of l)if((Z[0]-H)**2+(Z[1]-G)**2<(Z[2]+B)**2)return!1;return!0},d=(H,G)=>n.terrainH(H,G),u=n.hw+n.shoulder,p=(H,G)=>Math.hypot(d(H+3,G)-d(H-3,G),d(H,G+3)-d(H,G-3))/6,x=new Map,g=new Ae,f=new L,m=new L,y=(H,G,B,Z,tt,ht,J,dt)=>{if(!Uo(H))return;let at=H+(dt?"|g":""),ot=x.get(at);ot||x.set(at,ot={name:H,list:[],cols:[],glow:dt,tinted:!1}),ot.list.push(new Vt().compose(f.set(G,B,Z),g.setFromAxisAngle(Pv,tt),m.set(ht,ht,ht))),ot.cols.push(J==null?16777215:J),J!=null&&(ot.tinted=!0)},_=(H,G)=>{let B=n.nearestGrid(H,G).i;return B<0?t()*6.28:Math.atan2(n.px[B]-H,n.pz[B]-G)},v=(H,G,B)=>B.s?B.s[0]+t()*(B.s[1]-B.s[0]):(G[0]+t()*(G[1]-G[0]))/Math.max(.05,bn(H)[4]),E=[],S=H=>{let[G,B,Z,tt,ht,J]=H,dt=Math.round(B*(J.r&&J.r>=6?Math.max(.75,o):o));if(!dt)return;let at=0,ot=0,Pt=0,V=0,Xt=0,mt=J.far?420:170;for(;at<dt&&ot<dt*50;){ot++;let yt,ct;J.cluster&&Xt>0?(yt=Pt+(t()-.5)*16,ct=V+(t()-.5)*16,Xt--):(yt=c.minX-mt+t()*(c.maxX-c.minX+mt*2),ct=c.minZ-mt+t()*(c.maxZ-c.minZ+mt*2));let $t=n.distToTrack(yt,ct)-u-n.maxWd;if($t<Z||$t>tt||n.def.relief&&(J.r||0)>=2&&p(yt,ct)>(J.r>=6?.28:.75))continue;J.cluster&&Xt<=0&&(Pt=yt,V=ct,Xt=J.cluster);let It=d(yt,ct),R=n.waterY,w=J.where||"dry";if(R!=null){if(w==="dry"&&It<R+.4||w==="water"&&It>R-1.2||w==="shore"&&(It>R+.6||It<R-1.5))continue}else if(w==="water"||w==="shore")continue;let $=J.r||0;if(!J.free&&!h(yt,ct,$))continue;let it=G[Math.floor(t()*G.length)],et=v(it,ht,J);if(!J.free){let lt=bn(it),gt=.5*Math.max(lt[3]-lt[0],lt[5]-lt[2])*et;if($t<Z+gt*.85||n.nearBranch(yt,ct,Math.hypot(Math.max(-lt[0],lt[3]),Math.max(-lt[2],lt[5]))*et+1))continue;l.push([yt,ct,Math.max($,gt*.8)])}let st=J.face==="track"?_(yt,ct)+(J.yaw||0):J.along?n.yawAt(Math.max(0,n.nearestGrid(yt,ct).i))+(t()<.5?0:Math.PI):t()*6.28,St=w==="water"?R-.12*et:It-.08-(J.sink||0)*bn(it)[4]*et;if(J.stack){let lt=St;for(let gt of J.stack)y(gt,yt,lt,ct,st,et,J.tint),lt+=bn(gt)[4]*et}else y(it,yt,St,ct,st,et,J.tint,J.glow);J.bob&&E.push({key:it,index:x.get(it).list.length-1,x:yt,y:St,z:ct,ry:st,s:et,ph:t()*6}),at++}};for(let H of Cv[i.set||i.props]||[])S(H);for(let H of Rv)S(H);let T={meadow:[bt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass mountain_A").concat(["hexagon/stone-mountain"]),null,[60,110]],snow:[["hexagon/stone-mountain","hexagon/stone-mountain","kaykit/mountain_A","kaykit/mountain_B","kaykit/mountain_C"],15134460,[60,115]],desert:[bt("kaykit","mountain_A mountain_B mountain_C"),14192732,[55,100]],beach:[bt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass"),13168800,[28,55]],jungle:[bt("kaykit","mountain_A_grass mountain_B_grass mountain_C_grass"),11065472,[60,110]],volcano:[bt("kaykit","mountain_A mountain_B mountain_C"),5915718,[55,105]],space:[bt("kaykit","mountain_A mountain_B mountain_C"),5920890,[40,80]]}[i.props];if(T){let H=(c.minX+c.maxX)/2,G=(c.minZ+c.maxZ)/2,B=Math.max(c.maxX-c.minX,c.maxZ-c.minZ)/2+300,Z=r?26:44;for(let tt=0;tt<Z;tt++){let ht=tt/Z*Math.PI*2+t()*.12,J=B+t()*190,dt=T[0][Math.floor(t()*T[0].length)],at=T[2][0]+t()*(T[2][1]-T[2][0]),ot=dt.startsWith("hexagon");y(dt,H+Math.cos(ht)*J,(i.sink?-i.sink.depth:n.def.baseH||0)-(ot?.14:.03)*bn(dt)[4]*at*(ot?1.6:1),G+Math.sin(ht)*J,t()*6.28,ot?at*1.6:at,ot&&i.props!=="snow"?null:T[1])}}let C=n.wrap(n.startIdx-Math.round(34/n.spacing)),b=n.curv[0]>0?-1:1,M=(H,G,B,Z,tt,ht,J=1)=>{let dt=(bn(H)[3]-bn(H)[0])*tt*J;for(let at=0;at<Z;at++){let ot=n.wrap(G+Math.round((at-(Z-1)/2)*dt/n.spacing)),Pt=Math.sign(B);n.nearBranch(n.px[ot]+n.rx[ot]*B,n.pz[ot]+n.rz[ot]*B,7)||y(H,n.px[ot]+n.rx[ot]*B,n.py[ot]-.05,n.pz[ot]+n.rz[ot]*B,n.yawAt(ot)+(Pt>0?-Math.PI/2:Math.PI/2)+ht,tt)}};M("racing/grandStandCovered",C,b*(u+9),6,11,Math.PI),M("racing/grandStand",n.wrap(C+Math.round(90/n.spacing)),b*(u+8),3,10,Math.PI);let A=n.wrap(n.startIdx+Math.round(26/n.spacing));M("racing/pitsGarage",A,-b*(u+9),6,9,Math.PI),M("racing/pitsOffice",n.wrap(A+Math.round(40/n.spacing)),-b*(u+8),2,9,Math.PI);let I=-1,O=0,D=0;for(let H=Math.round(n.N*.25);H<n.N*.9;H++)n.curbF[H]<.05?(D++,D>O&&(O=D,I=H-Math.floor(D/2))):D=0;I>0&&O*n.spacing>50&&M("racing/grandStandAwning",I,(n.curv[I]>0?-1:1)*(u+9),4,10,Math.PI);let k=["racing/overheadRoundColored","racing/overhead","racing/overheadLights","racing/overheadRound"],U=n.closed?3:4;for(let H=0;H<U;H++){let G=n.wrap(n.startIdx+Math.round((H+.5)/U*(n.closed?n.N:n.finishIdx-n.startIdx)));if(n.curbF[G]>.4||[-4,-2,0,2,4].some(ht=>n.gateAt(n.wrap(G+ht),1)||n.gateAt(n.wrap(G+ht),-1)))continue;let B=k[H%k.length],Z=bn(B),tt=(u*2+3)/(Z[3]-Z[0]);y(B,n.px[G],n.py[G]-.1,n.pz[G],n.yawAt(G),tt)}if(i.night&&i.props!=="city")for(let H=0;H<n.N;H+=Math.round(46/n.spacing)){let G=H/23%2<1?1:-1,B=G*(u+2.5);n.nearBranch(n.px[H]+n.rx[H]*B,n.pz[H]+n.rz[H]*B)||y("racing/lightPostLarge",n.px[H]+n.rx[H]*B,n.py[H],n.pz[H]+n.rz[H]*B,n.yawAt(H)+(G>0?-Math.PI/2:Math.PI/2),12)}let F=new Map,z=new ut,X=null,Q=null;for(let[H,G]of x){let B=G.glow?X||(X=new vt({vertexColors:!0,color:3811878,emissive:16730640,emissiveIntensity:.6,roughness:.9})):i.night&&G.name.startsWith("city/")?Q||(Q=Iv()):$i(),Z=new ti(Ui(G.name),B,G.list.length);G.list.forEach((tt,ht)=>{Z.setMatrixAt(ht,tt),G.tinted&&Z.setColorAt(ht,z.set(G.cols[ht]))}),Z.castShadow=a,Z.receiveShadow=!0,s.add(Z),F.set(H,Z)}if(E.length){let H=new Vt,G=new Nn;n.animated.push(B=>{let Z=new Set;for(let tt of E){let ht=F.get(tt.key);ht&&(G.set(Math.sin(B*1.3+tt.ph)*.05,tt.ry,Math.cos(B*1.1+tt.ph)*.07),H.compose(f.set(tt.x,tt.y+Math.sin(B*1.6+tt.ph)*.2,tt.z),g.setFromEuler(G),m.set(tt.s,tt.s,tt.s)),ht.setMatrixAt(tt.index,H),Z.add(ht))}for(let tt of Z)tt.instanceMatrix.needsUpdate=!0})}}var Lv=new L(0,1,0);function cp(n,t,e){let i=n.theme,s=n.group,r=e==="niedrig",a=e==="hoch",o=r?.5:a?1.2:1,c=Gr(),l=(C={})=>new vt({vertexColors:!0,roughness:.85,...C}),h=[],d=(C,b,M)=>{for(let A of h)if((A[0]-C)**2+(A[1]-b)**2<(A[2]+M)**2)return!1;return!0},u=(C,b)=>n.terrainH(C,b),p=(C,b)=>{let M=n.nearestGrid(C,b).i;return M<0?t()*6:Math.atan2(n.px[M]-C,n.pz[M]-b)},x=n.bounds,g=(C,b,M,A,I)=>{let O=0,D=0;for(;O<C&&D<C*40;){D++;let k=x.minX-120+t()*(x.maxX-x.minX+240),U=x.minZ-120+t()*(x.maxZ-x.minZ+240),F=n.distToTrack(k,U);F<b||F>M||!d(k,U,A)||n.waterY!=null&&n.terrainH(k,U)<n.waterY+.5||(h.push([k,U,A]),I(k,U,F),O++)}},f=(C,b,M,A,I=!0)=>{if(!M.length)return null;let O=new ti(C,b,M.length);return M.forEach((D,k)=>{O.setMatrixAt(k,D),A&&O.setColorAt(k,A[k])}),O.castShadow=I&&a,O.receiveShadow=!0,s.add(O),O},m=(C,b,M,A=0,I=1,O=I)=>new Vt().compose(new L(C,b,M),new Ae().setFromAxisAngle(Lv,A),new L(I,O,I)),y=n.hw+n.shoulder+6,_=C=>Math.round(C*o),v=[];for(let C=30;C<n.N-30;C++){if(!(n.curbF[C]>.7&&n.curbF[C-1]<=.7))continue;let b=n.curv[C+10]>0?-1:1;[150,100,50].forEach(M=>{let A=n.wrap(C-Math.round(M/n.spacing)+8),I=n.latAt(A,b*(n.hw+n.shoulder+1));n.nearBranch(n.px[A]+n.rx[A]*I,n.pz[A]+n.rz[A]*I,1)||v.push([A,I,M])})}for(let[C,b,M]of v.slice(0,r?9:24)){let A=new K(new Kt(1.1,.8),new vt({map:Yf(M),side:ge,roughness:.6}));A.position.set(n.px[C]+n.rx[C]*b,n.py[C]+1.3,n.pz[C]+n.rz[C]*b),A.rotation.y=n.yawAt(C)+Math.PI,s.add(A);let I=new K(new Ye(.04,.04,1,5),new vt({color:7829367}));I.position.set(A.position.x,n.py[C]+.5,A.position.z),s.add(I)}let E=[],S=[cs("ch"),cs("check"),cs("red"),cs("yellow")],T=[];for(let C=-6;C<=6;C++)T.push(n.wrap(n.startIdx+C*4));for(let C=0;C<(r?4:10);C++)T.push(n.wrap(Math.floor(t()*n.N)));T.forEach((C,b)=>{let M=b%2?1:-1,A=n.latAt(C,M*(n.hw+n.shoulder+2.4)),I=n.px[C]+n.rx[C]*A,O=n.pz[C]+n.rz[C]*A;if(n.nearBranch(I,O,2))return;let D=new K(new Ye(.06,.08,7,6),new vt({color:14212322,metalness:.7,roughness:.3,envMap:c}));D.position.set(I,n.py[C]+3.5,O),s.add(D);let k=new Kt(2.2,1.4,10,4);k.translate(1.1,0,0);let U=new K(k,new vt({map:S[b%4],side:ge,roughness:.8}));U.position.set(I,n.py[C]+6.2,O),U.rotation.y=t()*6,U.userData.base=k.attributes.position.array.slice(),U.userData.ph=t()*6,s.add(U),E.push(U)}),n.animated.push(C=>{for(let b of E){let M=b.geometry.attributes.position,A=b.userData.base;for(let I=0;I<M.count;I++){let O=A[I*3];M.array[I*3+2]=Math.sin(O*2.2-C*6+b.userData.ph)*.18*(O/2.2)}M.needsUpdate=!0}});{let C=Zf(),b=new vt({map:C,transparent:!0,alphaTest:.35,side:ge,roughness:.6,metalness:.5}),M=n.startIdx-Math.round(90/n.spacing),A=n.startIdx+Math.round(90/n.spacing);for(let I of[-1,1]){let O=[],D=[],k=[],U=0;for(let z=M;z<=A;z++){let X=n.wrap(z),Q=n.latAt(X,I*(n.hw+n.shoulder+.35)),H=n.px[X]+n.rx[X]*Q,G=n.pz[X]+n.rz[X]*Q;if(O.push(H,n.py[X]+.85,G,H,n.py[X]+3.6,G),D.push((z-M)*n.spacing/2,0,(z-M)*n.spacing/2,1.4),z>M){let B=(U-1)*2;k.push(B,B+1,B+2,B+1,B+3,B+2)}U++}let F=new Ht;F.setAttribute("position",new zt(O,3)),F.setAttribute("uv",new zt(D,2)),F.setIndex(k),F.computeVertexNormals(),s.add(new K(F,b))}}}var Xr=class n extends K{constructor(){let t=n.SkyShader,e=new Re({name:t.name,uniforms:Qi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:we,depthWrite:!1});super(new Se(1,1,1),e),this.isSky=!0}};Xr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},up:{value:new L(0,1,0)}},vertexShader:`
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

		}`};var No=class{constructor(t,e,i){this.main=t,this.a=e,this.b=i;let s=t.N;this.span=((i-e)%s+s)%s,this.hw=3.3,this.limit=this.hw+.9,this.closed=!1,this.pads=[],this.rings=[],this.zones=[],this.ramps=[],this.theme=t.theme,this.curbW=0;let r=t.px[e],a=t.pz[e],o=t.px[i],c=t.pz[i],l=o-r,h=c-a,d=Math.hypot(l,h),u=A=>{let I=Math.hypot(t.tx[A],t.tz[A])||1,O=t.tx[A]/I*.55+l/d*.45,D=t.tz[A]/I*.55+h/d*.45,k=Math.hypot(O,D);return[O/k,D/k]},p=u(e),x=u(i),g=d*.6,f=300,m=new Float32Array(f+1),y=new Float32Array(f+1),_=new Float32Array(f+1);for(let A=0;A<=f;A++){let I=A/f,O=I*I,D=O*I,k=2*D-3*O+1,U=D-2*O+I,F=-2*D+3*O,z=D-O;m[A]=k*r+U*p[0]*g+F*o+z*x[0]*g,y[A]=k*a+U*p[1]*g+F*c+z*x[1]*g,A&&(_[A]=_[A-1]+Math.hypot(m[A]-m[A-1],y[A]-y[A-1]))}let v=_[f],E=Math.max(8,Math.round(v/2)+1);this.L=v,this.N=E,this.spacing=v/(E-1);let S=()=>new Float32Array(E);this.px=S(),this.py=S(),this.pz=S(),this.tx=S(),this.ty=S(),this.tz=S(),this.rx=S(),this.rz=S(),this.curv=S(),this.curbF=S(),this.wd=S(),this.hwA=S().fill(this.hw);let T=0;for(let A=0;A<E;A++){let I=A*this.spacing;for(;T<f-1&&_[T+1]<I;)T++;let O=At((I-_[T])/Math.max(1e-6,_[T+1]-_[T]),0,1);this.px[A]=m[T]+(m[T+1]-m[T])*O,this.pz[A]=y[T]+(y[T+1]-y[T])*O}let C=t.py[e],b=t.py[i],M=S();for(let A=0;A<E;A++){let I=A/(E-1),O=I*I*I*(I*(I*6-15)+10),D=C+(b-C)*O,k=I<.5?t.wrap(e+A):t.wrap(i-(E-1-A)),U=t.nearest(this.px[A],this.pz[A],k),F=Math.hypot(this.px[A]-t.px[U],this.pz[A]-t.pz[U]),z=At((F-t.limit-t.wd[U]-1)/16,0,1);z=z*z*(3-2*z),M[A]=z,F>t.limit+t.wd[U]&&(this.gateA==null&&(this.gateA=A),this.gateB=A),this.py[A]=t.py[U]*(1-z)+D*z}for(let A=0;A<4;A++){let I=this.py.slice();for(let O=1;O<E-1;O++)M[O]>.02&&(this.py[O]=(I[O-1]+I[O]*2+I[O+1])/4)}for(this.endA=0;this.endA<E-1&&M[this.endA]<.5;)this.endA++;for(this.endB=0;this.endB<E-1&&M[E-1-this.endB]<.5;)this.endB++;for(let A=0;A<E;A++){let I=Math.min(E-1,A+1),O=Math.max(0,A-1),D=(I-O)*this.spacing,k=(this.px[I]-this.px[O])/D,U=(this.py[I]-this.py[O])/D,F=(this.pz[I]-this.pz[O])/D,z=Math.hypot(k,U,F)||1;this.tx[A]=k/z,this.ty[A]=U/z,this.tz[A]=F/z;let X=Math.hypot(k,F)||1;this.rx[A]=-F/X,this.rz[A]=k/X}this.bb=[1e9,-1e9,1e9,-1e9];for(let A=0;A<E;A++)this.bb[0]=Math.min(this.bb[0],this.px[A]-24),this.bb[1]=Math.max(this.bb[1],this.px[A]+24),this.bb[2]=Math.min(this.bb[2],this.pz[A]-24),this.bb[3]=Math.max(this.bb[3],this.pz[A]+24);for(let A=0;A<E;A++){let I=Math.min(E-1,A+4),O=Math.max(0,A-0);if(I===O){this.curv[A]=this.curv[A-1]||0;continue}let D=Math.atan2(this.tx[I],this.tz[I])-Math.atan2(this.tx[O],this.tz[O]);for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;this.curv[A]=-D/((I-O)*this.spacing)}}wrap(t){return t<0?0:t>=this.N?this.N-1:t}yawAt(t){return t=this.wrap(Math.round(t)),Math.atan2(this.tx[t],this.tz[t])}nearest(t,e,i){let s=0,r=this.N-1;i!=null&&i>=0&&(s=Math.max(0,i-8),r=Math.min(this.N-1,i+16));let a=s,o=1e18;for(let c=s;c<=r;c++){let l=this.px[c]-t,h=this.pz[c]-e,d=l*l+h*h;d<o&&(o=d,a=c)}return i!=null&&i>=0&&o>900?this.nearest(t,e,null):a}local(t,e,i){let s=e-this.px[t],r=i-this.pz[t],a=Math.hypot(this.tx[t],this.tz[t])||1;return{along:(s*this.tx[t]+r*this.tz[t])/a,lat:s*this.rx[t]+r*this.rz[t]}}heightAt(t,e){let i=e>=0?this.wrap(t+1):this.wrap(t-1),s=At(Math.abs(e)/this.spacing,0,1);return this.py[t]+(this.py[i]-this.py[t])*s}groundAt(t,e){return this.heightAt(t,e)}zoneAt(){return null}dist(t,e){let i=this.nearest(t,e,null);return{d:Math.hypot(this.px[i]-t,this.pz[i]-e),i}}vIdx(t){return this.main.wrap(this.a+Math.round(t/(this.N-1)*this.span))}};var Dv=new L(0,1,0),Oo=class{constructor(t,e="mittel",i=!1){this.retro=i,this.def=t,this.theme=js[t.theme],this.quality=e,this.hw=t.width/2,this.shoulder=t.shoulder,this.curbW=1.4,this.limit=this.hw+this.shoulder-1.1,this.closed=t.closed!==!1,this.group=new re,this.animated=[],this._sample(),this._build()}_sample(){let t=this.def.points.map(g=>new L(g[0],g[2],g[1])),e=new yo(t,this.closed,"centripetal");this.curve=e;let i=e.getLength(),s=Math.round(i/2)+(this.closed?0:1),r=this.closed?s:s-1;this.N=s,this.L=i,this.spacing=i/r,this.px=new Float32Array(s),this.py=new Float32Array(s),this.pz=new Float32Array(s),this.tx=new Float32Array(s),this.ty=new Float32Array(s),this.tz=new Float32Array(s),this.rx=new Float32Array(s),this.rz=new Float32Array(s),this.curv=new Float32Array(s);let a=e.getSpacedPoints(r);for(let g=0;g<s;g++){let f=a[g],m=e.getTangentAt(Math.min(1,g/r));this.px[g]=f.x,this.py[g]=f.y,this.pz[g]=f.z,this.tx[g]=m.x,this.ty[g]=m.y,this.tz[g]=m.z;let y=Math.hypot(m.x,m.z)||1;this.rx[g]=-m.z/y,this.rz[g]=m.x/y}for(let g=0;g<3;g++){let f=this.py.slice();for(let m=0;m<s;m++)this.py[m]=(f[this.wrap(m-1)]+f[m]*2+f[this.wrap(m+1)])/4}for(let g=0;g<s;g++){let f=this.wrap(g+4),m=Math.atan2(this.tx[g],this.tz[g]),_=Math.atan2(this.tx[f],this.tz[f])-m;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.curv[g]=-_/(Math.max(1,Math.abs(f-g))*this.spacing)}let o=new Float32Array(s);for(let g=0;g<s;g++){let f=0;for(let y=-10;y<=10;y++)f=Math.max(f,Math.abs(this.curv[this.wrap(g+y)]));let m=At((f-.007)/.008,0,1);o[g]=m*m*(3-2*m)}this.curbF=new Float32Array(s);for(let g=0;g<s;g++){let f=0;for(let m=-6;m<=6;m++)f+=o[this.wrap(g+m)];this.curbF[g]=f/13}let c=(g,f,m=2)=>{for(let y=0;y<m;y++){let _=g.slice();for(let v=0;v<s;v++){let E=0,S=0;for(let T=-f;T<=f;T++){let C=v+T;!this.closed&&(C<0||C>=s)||(E+=_[(C+s)%s],S++)}g[v]=E/S}}return g},l=(g,f,m)=>{let y=Math.round(g*s),_=Math.round(f*s);for(let v=y;v<=_;v++)m((v%s+s)%s)};this.wd=new Float32Array(s);for(let[g,f,m]of this.def.widths||[])l(g,f,y=>{this.wd[y]=this.hw*(m-1)});c(this.wd,9),this.hwA=new Float32Array(s),this.maxWd=0;for(let g=0;g<s;g++)this.hwA[g]=this.hw+this.wd[g],this.maxWd=Math.max(this.maxWd,this.wd[g]);this.relL=new Float32Array(s),this.relR=new Float32Array(s),this.relU=new Float32Array(s);for(let[g,f,m,y]of this.def.relief||[])l(g,f,_=>{m==="gorge"?(this.relL[_]=y,this.relR[_]=y):m==="ridge"?(this.relL[_]=-y,this.relR[_]=-y):m==="hangL"?(this.relL[_]=y,this.relR[_]=-y):m==="hangR"?(this.relL[_]=-y,this.relR[_]=y):m==="valley"?(this.relL[_]=y*.6,this.relR[_]=y*.6):m==="bridge"&&(this.relL[_]=-y,this.relR[_]=-y,this.relU[_]=y)});c(this.relL,12),c(this.relR,12),c(this.relU,7),this.closed?(this.startIdx=0,this.finishIdx=0,this.raceLen=(this.def.laps||3)*i):(this.startIdx=Math.round(42/this.spacing),this.finishIdx=s-1-Math.round(38/this.spacing),this.raceLen=(this.finishIdx-this.startIdx)*this.spacing),this.startS=this.startIdx*this.spacing,this.ramps=(this.def.jumps||[]).map(([g,f,m])=>{let y=this.idxAt(g);return{s0:y*this.spacing,s1:y*this.spacing+m,h:f,i0:y,i1:y+Math.ceil(m/this.spacing)}}),this.zones=[],this.rings=[];let h=(g,f)=>this.ramps.some(m=>f>m.i0-12&&g<m.i1+22)||(this.def.pads||[]).some(([m])=>{let y=this.idxAt(m);return y>g-10&&y<f+10})||g<this.startIdx+30&&f>this.startIdx-30;for(let[g,f,m,y]of this.def.zones||[]){let _=this.idxAt(f),v=Math.max(2,Math.round((y||26)/this.spacing));for(let E=0;E<40&&h(_,_+v);E++)_=this.wrap(_+12);h(_,_+v)||!this.closed&&_+v>this.finishIdx-20||(g==="ring"?this.rings.push({i:_,lat:m*this.hw*.5}):this.zones.push({type:g,i0:_,i1:_+v,l0:m<0?-this.hw:m>0?.5:-this.hw*.5,l1:m<0?-.5:m>0?this.hw:this.hw*.5}))}this.cell=24,this.grid=new Map;for(let g=0;g<s;g++){let f=Math.floor(this.px[g]/this.cell)+","+Math.floor(this.pz[g]/this.cell);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push(g)}let d=1e9,u=-1e9,p=1e9,x=-1e9;for(let g=0;g<s;g++)d=Math.min(d,this.px[g]),u=Math.max(u,this.px[g]),p=Math.min(p,this.pz[g]),x=Math.max(x,this.pz[g]);this.bounds={minX:d,maxX:u,minZ:p,maxZ:x},this.branches=(this.def.shortcuts||[]).map(([g,f])=>new No(this,Math.round(g*s)%s,Math.round(f*s)%s)),this.gates=new Set;for(let g of this.branches)for(let f of[-1,1]){let m=y=>{let _=f*(this.hwA[y]+this.shoulder),v=g.dist(this.px[y]+this.rx[y]*_,this.pz[y]+this.rz[y]*_);if(v.d<g.hw+1.7&&v.i>0&&v.i<g.N-1)for(let E=-1;E<=1;E++)this.gates.add(this.wrap(y+E)*2+(f>0?1:0))};for(let y=-4;y<=70;y++){let _=this.gates.size;m(this.wrap(g.a+y)),this.gates.size>_&&(g.g0==null&&(g.g0=y,g.side=f),g.side===f&&(g.g1=y)),m(this.wrap(g.b-y))}}}nearBranch(t,e,i=1.5){for(let s of this.branches)if(s.dist(t,e).d<s.limit+i)return!0;return!1}gateAt(t,e){return this.gates.size>0&&this.gates.has(t*2+(e>0?1:0))}branchAt(t,e,i,s){for(let r of this.branches){let a=this.N,o=((t-r.a)%a+a)%a,c=((r.b-t)%a+a)%a;if(!(o<80||o>a-8||c<80||c>a-8))continue;let l=r.nearest(e,i,null);if(!(l<=0||l>=r.N-1)&&Math.abs(r.local(l,e,i).lat)<s)return{br:r,bi:l}}return null}wrap(t){return this.closed?(t%=this.N,t<0?t+this.N:t):t<0?0:t>=this.N?this.N-1:t}idxAt(t){return this.closed?this.wrap(Math.round(t*this.N)):Math.round(this.startIdx+t*(this.finishIdx-this.startIdx))}rampAt(t,e){if(Math.abs(e)>this.hw+.2)return 0;for(let i of this.ramps)if(t>=i.s0&&t<i.s1)return i.h*(t-i.s0)/(i.s1-i.s0);return 0}groundAt(t,e,i){return this.heightAt(t,e)+(this.ramps.length?this.rampAt(t*this.spacing+e,i):0)}nearest(t,e,i){if(i==null||i<0)return this.nearestGlobal(t,e);let s=i,r=1e18;for(let a=-12;a<=30;a++){let o=this.wrap(i+a),c=this.px[o]-t,l=this.pz[o]-e,h=c*c+l*l;h<r&&(r=h,s=o)}return r>3600?this.nearestGlobal(t,e):s}nearestGlobal(t,e){let i=0,s=1e18;for(let r=0;r<this.N;r++){let a=this.px[r]-t,o=this.pz[r]-e,c=a*a+o*o;c<s&&(s=c,i=r)}return i}distToTrack(t,e){let i=this.nearestGrid(t,e).d;for(let s of this.branches)i=Math.min(i,s.dist(t,e).d+this.hw+this.shoulder+this.maxWd-s.hw-6);return i}nearestGrid(t,e){let i=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=1e18,a=-1;for(let o=-3;o<=3;o++)for(let c=-3;c<=3;c++){let l=this.grid.get(i+o+","+(s+c));if(l)for(let h of l){let d=this.px[h]-t,u=this.pz[h]-e,p=d*d+u*u;p<r&&(r=p,a=h)}}return{d:Math.sqrt(r),i:a}}local(t,e,i){let s=e-this.px[t],r=i-this.pz[t],a=Math.hypot(this.tx[t],this.tz[t])||1;return{along:(s*this.tx[t]+r*this.tz[t])/a,lat:s*this.rx[t]+r*this.rz[t]}}heightAt(t,e){let i=e>=0?this.wrap(t+1):this.wrap(t-1),s=At(Math.abs(e)/this.spacing,0,1);return this.py[t]+(this.py[i]-this.py[t])*s}latAt(t,e){let i=Math.abs(e),s=this.hw;return i<=s?e*(this.hwA[t]/s):Math.sign(e)*(this.hwA[t]+i-s)}point(t,e=0,i=new L){return t=this.wrap(Math.round(t)),i.set(this.px[t]+this.rx[t]*e,this.py[t],this.pz[t]+this.rz[t]*e)}yawAt(t){return t=this.wrap(Math.round(t)),Math.atan2(this.tx[t],this.tz[t])}gridSlot(t){let e=Math.floor(t/2),i=t%2,s=7+e*6.5,r=this.wrap(this.startIdx-Math.round(s/this.spacing)),a=(i?1:-1)*this.hw*.42+(e%2?.8:-.8)*(i?1:-1)*.5;return{idx:r,pos:this.point(r,a),yaw:this.yawAt(r),back:s}}_strip(t,e,i,s,r,a,o={}){let c=this.N,l=new Float32Array((c+1)*2*3),h=new Float32Array((c+1)*2*2),d=[],u=this.closed?c:c-1;for(let g=0;g<=u;g++){let f=g%c,m=this.latAt(f,typeof t=="function"?t(f):t),y=this.latAt(f,typeof e=="function"?e(f):e),_=typeof i=="function"?i(f):this.py[f]+i,v=typeof s=="function"?s(f):this.py[f]+s,E=this.px[f]+this.rx[f]*m,S=this.pz[f]+this.rz[f]*m,T=this.px[f]+this.rx[f]*y,C=this.pz[f]+this.rz[f]*y;l.set([E,_,S,T,v,C],g*6);let b=g*this.spacing;if(r==="world"?h.set([E/10,S/10,T/10,C/10],g*4):r==="road"?h.set([0,b/(this.hw*2),1,b/(this.hw*2)],g*4):h.set([0,b/r,1,b/r],g*4),g<u&&!(o.skip&&(o.skip(f)||o.skip((g+1)%c)))){let M=g*2,A=M+1,I=M+2,O=M+3;o.flip?d.push(M,I,A,A,I,O):d.push(M,A,I,A,O,I)}}let p=new Ht;p.setAttribute("position",new Ft(l,3)),p.setAttribute("uv",new Ft(h,2)),p.setIndex(d),p.computeVertexNormals();let x=new K(p,a);return x.receiveShadow=!0,o.cast&&(x.castShadow=!0),this.group.add(x),x}_build(){let t=this.theme,e=this.hw,i=this.shoulder,s=this.curbW,r=tn(this.def.id.length*977+13),a=this.quality==="hoch",o=this.quality==="niedrig",c=v=>new vt({roughness:.9,metalness:0,...v}),l=new K(new Di(1100,32,16),new Rt({map:Kf(t.sky[0],t.sky[1],t.sky[2]),side:we,fog:!1,depthWrite:!1}));if(l.renderOrder=-10,this.sunDir=new L(.5,.75,.35).normalize(),t.sunSky&&!this.retro){let v=new Xr;v.scale.setScalar(2800);let E=v.material.uniforms;E.turbidity.value=t.sunSky.turb,E.rayleigh.value=t.sunSky.ray,E.mieCoefficient.value=.004,E.mieDirectionalG.value=.82;let S=Xi.degToRad(90-t.sunSky.elev),T=Xi.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,S,T),E.sunPosition.value.copy(this.sunDir),v.renderOrder=-10,v.material.fragmentShader=v.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( pow(retColor, vec3(1.25)) * 0.78, 1.0 );"),this.group.add(v),this.sky=v,l.geometry.dispose()}else{if(t.sunSky){let v=Xi.degToRad(90-t.sunSky.elev),E=Xi.degToRad(t.sunSky.az);this.sunDir.setFromSphericalCoords(1,v,E)}this.group.add(l),this.sky=l}if(t.night){let E=new Float32Array(2700);for(let C=0;C<900;C++){let b=r()*Math.PI*2,M=.15+r()*1.3;E.set([Math.cos(b)*Math.cos(M)*1e3,Math.sin(M)*1e3,Math.sin(b)*Math.cos(M)*1e3],C*3)}let S=new Ht;S.setAttribute("position",new Ft(E,3));let T=new Li(S,new Vi({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));this.sky.add(T)}let h=new vn(t.hemi[0],t.hemi[1],t.hemiI);this.group.add(h);let d=new bi(t.sun,t.sunI);if(d.position.copy(this.sunDir).multiplyScalar(250),this.sun=d,a&&!this.retro){d.castShadow=!0,d.shadow.mapSize.set(2048,2048);let v=d.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=500,d.shadow.bias=-6e-4,d.shadow.normalBias=.6}this.group.add(d),this.group.add(d.target),this._buildTerrain(r,o);let u=Or(t.asphalt,t.line,t.night);this._strip(-e,e,.02,.02,"road",c({map:u,roughness:t.night?.5:.88,metalness:t.night?.15:0}));let p=Qs(t.curb[0],t.curb[1],2),x=c({map:p,roughness:.6}),g=v=>s*this.curbF[v];this._strip(e,v=>e+g(v),.02,v=>this.py[v]+.02+.06*this.curbF[v],3.2,x),this._strip(v=>-e-g(v),-e,v=>this.py[v]+.02+.06*this.curbF[v],.02,3.2,x);let f=c({map:lh(t.tex||t.ground)});this._strip(v=>e+g(v),e+i,0,0,"world",f),this._strip(-e-i,v=>-e-g(v),0,0,"world",f),this._buildRamps(),this._buildZones(),this._buildBridges(),this._buildBranches(c,a),this.closed||this._buildEndCaps();let m=new Vt,y=Gr();if(t.night){let E=c({map:Qs(t.barrier[0],t.barrier[1],2,!1),side:ge,roughness:.6}),S=M=>this.gateAt(M,1),T=M=>this.gateAt(M,-1);this._strip(e+i,e+i,0,1.3,4,E,{flip:!0,skip:S}),this._strip(-e-i,-e-i,0,1.3,4,E,{skip:T});let C=new Rt({color:t.neon}),b=new Rt({color:t.curb[0]});this._strip(e+i-.02,e+i+.02,1.3,1.3+.12,4,b,{skip:S}),this._strip(-e-i-.02,-e-i+.02,1.3,1.3+.12,4,b,{skip:T}),this._strip(M=>e+g(M),M=>e+g(M)+.22,.06,.06,4,C),this._strip(M=>-e-g(M)-.22,M=>-e-g(M),.06,.06,4,C)}else{let v=new vt({color:12172998,metalness:.8,roughness:.45,envMap:y,envMapIntensity:.45,side:ge});for(let k of[-1,1]){let U=k*(e+i),F=k*.09,z=X=>this.gateAt(X,k);this._strip(U,U+F,.42,.55,4,v,{cast:a,skip:z}),this._strip(U+F,U,.55,.68,4,v,{cast:a,skip:z}),this._strip(U,U+F,.68,.81,4,v,{cast:a,skip:z})}let E=new Se(.14,.85,.22),S=c({color:7172988,metalness:.7,roughness:.45,envMap:y}),T=new ti(E,S,Math.ceil(this.N/2)*2+2),C=0;for(let k=0;k<this.N;k+=2)for(let U of[-1,1]){if(this.gateAt(k,U))continue;let F=this.latAt(k,U*(e+i+.14));m.makeRotationY(this.yawAt(k)).setPosition(this.px[k]+this.rx[k]*F,this.py[k]+.42,this.pz[k]+this.rz[k]*F),T.setMatrixAt(C++,m)}T.count=C,T.castShadow=a,this.group.add(T);let b=new Ht,M=[],A=[],I=[],O=[],D=[new ut(t.barrier[0]),new ut(15921906),new ut(1710622)];for(let k=0;k<this.N;k+=1){if(this.curbF[k]<.6)continue;let U=this.curv[k]>0?-1:1;if(!this.gateAt(k,U)){{let F=this.latAt(k,U*(e+i+.75)),z=new Vt().compose(new L(this.px[k]+this.rx[k]*F,this.py[k],this.pz[k]+this.rz[k]*F),new Ae().setFromAxisAngle(new L(0,1,0),this.yawAt(k)+Math.PI/2),new L(1,1,1));((k>>1)%2?I:O).push(z)}for(let F of[]){let z=this.latAt(k,U*(e+i+.7+F*.75));for(let X=0;X<3;X++)M.push(new Vt().makeTranslation(this.px[k]+this.rx[k]*z,this.py[k]+.16+X*.31,this.pz[k]+this.rz[k]*z)),A.push(X===1?D[(k>>1)%2]:D[2])}}}for(let[k,U]of[["racing/barrierRed",I],["racing/barrierWhite",O]]){if(!U.length)continue;let F=Ui(k).clone();F.center(),F.computeBoundingBox();let z=this.spacing*.98/(F.boundingBox.max.x-F.boundingBox.min.x);F.scale(z,z*1.15,z*1.15),F.computeBoundingBox(),F.translate(0,-F.boundingBox.min.y,0);let X=new ti(F,$i(),U.length);U.forEach((Q,H)=>X.setMatrixAt(H,Q)),X.castShadow=a,X.receiveShadow=!0,this.group.add(X)}if(M.length){let k=new ti(b,new vt({color:16777215,roughness:.85}),M.length);M.forEach((U,F)=>{k.setMatrixAt(F,U),k.setColorAt(F,A[F])}),k.castShadow=a,k.receiveShadow=!0,this.group.add(k)}}this._buildStart(),this.pads=[];let _=Jf();for(let[v,E]of this.def.pads){let S=this.idxAt(v),T=E*this.hwA[S],C=new K(new Kt(3.4,5.6),new Rt({map:_,transparent:!0})),b=this.point(S,T);C.position.set(b.x,b.y+.06,b.z),C.rotation.order="YXZ",C.rotation.y=this.yawAt(S)+Math.PI,C.rotation.x=-Math.PI/2,this.group.add(C),this.pads.push({idx:S,lat:T,mesh:C}),this.animated.push(M=>{_.offset.y=-(M*1.5)%1})}_.wrapT=ke,this.itemSlots=[];for(let v of this.def.items){let E=this.idxAt(v);for(let S=-2;S<=2;S++){let T=this.point(E,S*e*.3);this.itemSlots.push({x:T.x,y:T.y,z:T.z,idx:E})}}this._buildScenery(r,o,a)}_buildStart(){this.closed?this._gantry(this.startIdx,"START  \xB7  ZIEL",!0):(this._gantry(this.startIdx,"START",!0),this._gantry(this.finishIdx,"ZIEL",!1))}_gantry(t,e,i){let s=this.hw,r=this.yawAt(t),a=this.point(t,0),o=new K(new Kt(s*2,2.4),new vt({map:Fr(),roughness:.8}));o.rotation.order="YXZ",o.rotation.y=r,o.rotation.x=-Math.PI/2,o.position.set(a.x,a.y+.05,a.z),o.receiveShadow=!0,this.group.add(o);let c=new re;c.position.set(a.x,a.y,a.z),c.rotation.y=r;let l=new vt({color:14672874,metalness:.7,roughness:.3,envMap:Gr(),envMapIntensity:.6}),h=s+this.shoulder-.4;for(let p of[-1,1]){let x=new K(new Se(.7,8,.7),l);x.position.set(p*h,4,0),x.castShadow=!0,c.add(x)}let d=new K(new Se(h*2+1,1.8,.8),new vt({color:2303020,roughness:.5}));d.position.y=8,c.add(d);let u=new Rt({map:Br(e,this.theme.night?"#8a2bff":e==="ZIEL"?"#14151c":"#d6202a")});for(let p of[-1,1]){let x=new K(new Kt(h*2-1,1.5),u);x.position.set(0,8,p*.42),p<0&&(x.rotation.y=Math.PI),c.add(x)}if(i){let p=new K(new Se(4.2,1.2,.6),new vt({color:1118481}));p.position.set(0,6.4,-.5),c.add(p),this.startLights=[];for(let x=0;x<3;x++){let g=new K(new li(.42,16),new Rt({color:3346705}));g.position.set(-1.3+x*1.3,6.4,-.82),g.rotation.y=Math.PI,c.add(g),this.startLights.push(g)}}this.group.add(c)}zoneAt(t,e){for(let i of this.zones){let s=t-i.i0;if(this.closed&&s<0&&(s+=this.N),s>=0&&s<=i.i1-i.i0&&e>=i.l0&&e<=i.l1)return i.type}return null}_buildZones(){let t={mud:[5914406,.92,!1],sand:[14463088,.95,!1],water:[4175576,.6,!1],ice:[13627135,.78,!1],lava:[16734736,1,!0]};for(let e of this.zones){let[i,s,r]=t[e.type],a=[],o=[],c=[],l=e.i1-e.i0,h=new ut(i);for(let x=0;x<=l;x++){let g=this.wrap(e.i0+x),f=Math.min(1,x/3,(l-x)/3),m=Math.sin(x*1.7+e.i0)*.35,y=(e.l0+e.l1)/2,_=(e.l1-e.l0)/2*(.35+.65*f);for(let v of[y-_+m,y+_+m]){let E=At(v,-this.hwA[g],this.hwA[g]);a.push(this.px[g]+this.rx[g]*E,this.py[g]+.045,this.pz[g]+this.rz[g]*E);let S=.82+.18*Math.sin(x*2.3+v);o.push(h.r*S,h.g*S,h.b*S)}if(x<l){let v=x*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}}let d=new Ht;d.setAttribute("position",new zt(a,3)),d.setAttribute("color",new zt(o,3)),d.setIndex(c),d.computeVertexNormals();let u=r?new Rt({vertexColors:!0}):new vt({vertexColors:!0,transparent:s<1,opacity:s,roughness:e.type==="ice"||e.type==="water"?.15:.95,polygonOffset:!0,polygonOffsetFactor:-2}),p=new K(d,u);p.receiveShadow=!0,this.group.add(p),r&&this.animated.push(x=>u.color.setScalar(.8+.2*Math.sin(x*3+e.i0)))}for(let e of this.rings){let i=this.point(e.i,e.lat),s=new re;s.position.set(i.x,i.y+2.3,i.z),s.rotation.y=this.yawAt(e.i);let r=new K(new Ki(2.5,.2,6,20),new Rt({color:5232895})),a=new K(new Ki(1.9,.07,5,20),new Rt({color:16777215}));s.add(r),s.add(a),this.group.add(s),e.mesh=s,this.animated.push(o=>{a.rotation.z=o*2;let c=1+Math.sin(o*4+e.i)*.05;r.scale.set(c,c,1)})}}_buildBridges(){if(!this.def.relief)return;let t=new vt({color:9277591,roughness:.9,flatShading:!0}),e=[],i=[],s=[],r=this.closed?this.N:this.N-1,a=l=>this.relU[this.wrap(l)]>1.5;for(let l=0;l<r;l++){let h=l,d=this.wrap(l+1);if(!a(h)||!a(d))continue;let u=e.length/3;for(let p of[h,d]){let x=this.hwA[p]+this.shoulder+.35;for(let[g,f]of[[-x,.02],[-x,-1.5],[x,-1.5],[x,.02]])e.push(this.px[p]+this.rx[p]*g,this.py[p]+f,this.pz[p]+this.rz[p]*g)}if(i.push(u,u+4,u+1,u+1,u+4,u+5,u+1,u+5,u+2,u+2,u+5,u+6,u+2,u+6,u+3,u+3,u+6,u+7),h%11===0)for(let p of[-1,1]){let x=p*(this.hwA[h]*.75),g=this.px[h]+this.rx[h]*x,f=this.pz[h]+this.rz[h]*x,m=this.py[h]-1.4,y=this.terrainH(g,f)-1;m-y>1&&s.push(new Vt().compose(new L(g,(m+y)/2,f),new Ae().setFromAxisAngle(new L(0,1,0),this.yawAt(h)),new L(1.6,m-y,2.4)))}}if(!e.length)return;let o=new Ht;o.setAttribute("position",new zt(e,3)),o.setIndex(i),o.computeVertexNormals();let c=new K(o,t);if(c.material.side=ge,c.castShadow=this.quality==="hoch",this.group.add(c),s.length){let l=new ti(new Se(1,1,1),t,s.length);s.forEach((h,d)=>l.setMatrixAt(d,h)),this.group.add(l)}}_buildBranches(t,e){if(!this.branches.length)return;let i=this.theme,s=i.night||i.ground==="city",r=new ut(Io[i.tex||i.ground]||"#56863f").lerp(new ut(s?5659758:8020552),.72),a=t({color:r,roughness:1}),o=i.night?new Rt({color:i.neon}):t({color:r.clone().multiplyScalar(.72),roughness:1}),c=new Se(.16,.8,.16),l=[],h=u=>{let p=document.createElement("canvas");p.width=128,p.height=128;let x=p.getContext("2d");x.fillStyle="#f4c21c",x.fillRect(0,0,128,128),x.lineWidth=8,x.strokeStyle="#18181c",x.strokeRect(6,6,116,116),x.translate(64,64),x.scale(u,1),x.fillStyle="#18181c",x.beginPath(),x.moveTo(-40,-12),x.lineTo(6,-12),x.lineTo(6,-34),x.lineTo(44,0),x.lineTo(6,34),x.lineTo(6,12),x.lineTo(-40,12),x.closePath(),x.fill();let g=new gi(p);return g.colorSpace=Jt,g};for(let u of this.branches){let p=(x,g)=>{let f=u.px[x]+u.rx[x]*g,m=u.pz[x]+u.rz[x]*g;if(x<=u.endA+10||x>=u.N-1-u.endB-10){let y=this.nearest(f,m,x<u.N/2?this.wrap(u.a+x):this.wrap(u.b-(u.N-1-x)));if(Math.abs(this.local(y,f,m).lat)<this.hwA[y]+this.curbW*this.curbF[y]+.15)return this.py[y]-.12}return u.py[x]+.05};for(let[x,g,f]of[[-u.hw,u.hw,a],[-u.hw-(i.night?.25:.7),-u.hw,o],[u.hw,u.hw+(i.night?.25:.7),o]]){let m=[],y=[];for(let S=0;S<u.N;S++){for(let T=0;T<=4;T++){let C=x+(g-x)*T/4;m.push(u.px[S]+u.rx[S]*C,p(S,C)+(f===o?.01:0),u.pz[S]+u.rz[S]*C)}if(S<u.N-1)for(let T=0;T<4;T++){let C=S*5+T,b=C+4+1;y.push(C,C+1,b,C+1,b+1,b)}}let v=new Ht;v.setAttribute("position",new zt(m,3)),v.setIndex(y),v.computeVertexNormals();let E=new K(v,f);E.receiveShadow=!0,this.group.add(E)}for(let x=u.endA+1;x<u.N-u.endB-1;x+=3)for(let g of[-1,1]){let f=g*(u.limit+.35);l.push(new Vt().makeRotationY(u.yawAt(x)).setPosition(u.px[x]+u.rx[x]*f,u.py[x]+.3,u.pz[x]+u.rz[x]*f))}for(let x of[-1,1]){let g=-1;for(let S=-4;S<=70&&g<0;S++)this.gateAt(this.wrap(u.a+S),x)&&(g=this.wrap(u.a+S-2));if(g<0)continue;let f=this.latAt(g,x*(this.hw+this.shoulder+.9)),m=this.px[g]+this.rx[g]*f,y=this.pz[g]+this.rz[g]*f,_=this.py[g],v=new K(new Kt(1.5,1.5),new Rt({map:h(x),side:ge}));v.position.set(m,_+2.3,y),v.rotation.y=this.yawAt(g)+Math.PI,this.group.add(v);let E=new K(new Ye(.05,.05,1.6,5),t({color:7829367}));E.position.set(m,_+.8,y),this.group.add(E)}}let d=new ti(c,t({color:i.night?9081766:7031342,roughness:.9}),l.length);l.forEach((u,p)=>d.setMatrixAt(p,u)),d.castShadow=e,this.group.add(d)}_buildRamps(){if(!this.ramps.length)return;let t=qf(),e=new vt({map:t,roughness:.55,metalness:.2}),i=new vt({color:2763827,roughness:.7}),s=this.hw;for(let r of this.ramps){let a=[],o=[],c=[],l=r.i1-r.i0;for(let _=0;_<=l;_++){let v=this.wrap(r.i0+_),E=r.h*_/l;for(let S of[-this.hwA[v],this.hwA[v]])a.push(this.px[v]+this.rx[v]*S,this.py[v]+.03+E,this.pz[v]+this.rz[v]*S),o.push(S<0?0:1,_/l);if(_<l){let S=_*2;c.push(S,S+1,S+2,S+1,S+3,S+2)}}let h=new Ht;h.setAttribute("position",new zt(a,3)),h.setAttribute("uv",new zt(o,2)),h.setIndex(c),h.computeVertexNormals();let d=new K(h,e);d.castShadow=!0,d.receiveShadow=!0,this.group.add(d);let u=[],p=[],x=(_,v,E,S)=>{let T=u.length/3;u.push(..._,...v,...E,...S),p.push(T,T+1,T+2,T+1,T+3,T+2)};for(let _=0;_<l;_++){let v=this.wrap(r.i0+_),E=this.wrap(r.i0+_+1);for(let S of[-this.hwA[v],this.hwA[v]]){let T=(C,b)=>[this.px[C]+this.rx[C]*S,this.py[C]+b,this.pz[C]+this.rz[C]*S];x(T(v,0),T(E,0),T(v,.03+r.h*_/l),T(E,.03+r.h*(_+1)/l))}}let g=this.wrap(r.i1),f=(_,v)=>{let E=this.latAt(g,_);return[this.px[g]+this.rx[g]*E,this.py[g]+v,this.pz[g]+this.rz[g]*E]};x(f(-s,0),f(s,0),f(-s,r.h+.03),f(s,r.h+.03));let m=new Ht;m.setAttribute("position",new zt(u,3)),m.setIndex(p),m.computeVertexNormals();let y=new K(m,new vt({color:2763827,roughness:.7,side:ge}));y.castShadow=!0,this.group.add(y)}}_buildEndCaps(){let t=new vt({color:16777215,roughness:.85}),e=new Ki(.4,.18,6,14).rotateX(Math.PI/2),i=[],s=[],r=new ut(this.theme.barrier[0]),a=new ut(1710622);for(let c of[0,this.N-1]){let l=this.hw+this.shoulder;for(let h=-l;h<=l;h+=.95)for(let d=0;d<4;d++)i.push(new Vt().makeTranslation(this.px[c]+this.rx[c]*h,this.py[c]+.18+d*.34,this.pz[c]+this.rz[c]*h)),s.push(d%2?r:a)}let o=new ti(e,t,i.length);i.forEach((c,l)=>{o.setMatrixAt(l,c),o.setColorAt(l,s[l])}),o.castShadow=!0,this.group.add(o)}terrainH(t,e){let i=this.tGrid;if(!i)return 0;let s=At((t-i.x0)/i.cs,0,i.nx-.001),r=At((e-i.z0)/i.cs,0,i.nz-.001),a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=i.H,d=i.nx+1,u=o*d+a;return(h[u]*(1-c)+h[u+1]*c)*(1-l)+(h[u+d]*(1-c)+h[u+d+1]*c)*l}_hills(t,e){let i={grass:7,sand:5,snow:18,city:0}[this.theme.ground]||0;return i?((Math.sin(t*.011+1.3)*Math.cos(e*.013-.7)*.6+Math.sin(t*.027+e*.019)*.3+Math.sin(t*.061-e*.047)*.1)*.5+.5)*i:0}_buildTerrain(t,e){let i=this.bounds,s=this.theme,r=260,a=i.minX-r,o=i.maxX+r,c=i.minZ-r,l=i.maxZ+r,h=e?8:5,d=Math.ceil((o-a)/h),u=Math.ceil((l-c)/h),p=d+1,x=(d+1)*(u+1),g=this.hw+this.shoulder+1.5,f=s.ground==="snow"?.3:.4,m=new Float32Array(x).fill(0),y=new Float32Array(x).fill(1e9),_=new Float32Array(x),v=new Float32Array(x).fill(g),E=new Float32Array(x),S=!!this.def.relief,T=this.def.baseH||0,C=S?new Float32Array(x):null,b=S?new Float32Array(x):null,M=190,A=Math.ceil(M/h);for(let J=0;J<this.N;J++){let dt=(this.px[J]-a)/h,at=(this.pz[J]-c)/h,ot=this.py[J],Pt=Math.max(0,Math.floor(dt-A)),V=Math.min(d,Math.ceil(dt+A)),Xt=Math.max(0,Math.floor(at-A)),mt=Math.min(u,Math.ceil(at+A));for(let yt=Xt;yt<=mt;yt++)for(let ct=Pt;ct<=V;ct++){let $t=(ct-dt)*h,It=(yt-at)*h,R=Math.sqrt($t*$t+It*It);if(R>M)continue;let w=yt*p+ct,$=g+this.wd[J];if(R<y[w]&&(y[w]=R,_[w]=ot-.14,v[w]=$,E[w]=this.relU[J]),S){let it=$t*this.rx[J]+It*this.rz[J]>=0?this.relR[J]:this.relL[J],et=Math.max(0,R-$),st=this.relU[J]>1?7:Math.abs(it)*.95+14,St=Math.min(1,et/st);St=St*St*(3-2*St);let lt=ot-.14+it*St,gt=At((R-110)/(M-110),0,1);gt=gt*gt*(3-2*gt),lt=Math.max(0,lt*(1-gt)+T*gt);let kt=1/((R*R+16)*(R*R+16));C[w]+=kt*lt,b[w]+=kt}else{let it=ot-.14-Math.max(0,R-$)*f;it>m[w]&&(m[w]=it)}}}let I=new Float32Array(x),O=new Float32Array(x*3),D=new Float32Array(x*2),k=new Float32Array(x*3);for(let J=0;J<=u;J++)for(let dt=0;dt<=d;dt++){let at=J*p+dt,ot=a+dt*h,Pt=c+J*h,V=y[at],Xt=v[at],mt;if(S){let ct=b[at]>0?C[at]/b[at]:T;mt=V<Xt?_[at]-E[at]:ct+this._hills(ot,Pt)*At((V-Xt)/50,0,1)*(b[at]>0?.6:1),V>=Xt&&V<Xt+12&&E[at]<1&&(mt=Math.min(mt,_[at]+(V-Xt)*1.15))}else mt=V<Xt?_[at]:m[at]+this._hills(ot,Pt)*At((V-Xt)/50,0,1),V>=Xt&&V<Xt+10&&(mt=Math.min(mt,_[at]+(V-Xt)*.8));let yt=Math.min(dt,d-dt,J,u-J)/10;if(s.sink&&V>=Xt&&(mt-=At((V-Xt-s.sink.from)/45,0,1)*s.sink.depth),yt<1&&(mt=mt*yt+(s.sink?-s.sink.depth*(1-yt):0)),V>=Xt)for(let ct of this.branches){if(ot<ct.bb[0]||ot>ct.bb[1]||Pt<ct.bb[2]||Pt>ct.bb[3])continue;let $t=ct.dist(ot,Pt),It=ct.hw+(e?6:3.2);if($t.d>It+16)continue;let R=At(($t.d-It)/16,0,1);R=1-R*R*(3-2*R),mt=mt*(1-R)+(ct.py[$t.i]-.14)*R}I[at]=mt,O.set([ot,mt,Pt],at*3),D.set([ot/10,Pt/10],at*2)}this.tGrid={H:I,x0:a,z0:c,cs:h,nx:d,nz:u};let U=new ut(16777215),F=new ut(s.terrain?s.terrain[0]:s.ground==="snow"?11122376:s.ground==="sand"?12882016:s.ground==="city"?16777215:9417338),z=new ut(s.terrain?s.terrain[1]:s.ground==="snow"?7831694:s.ground==="sand"?11034166:8225906),X=new ut(15127162);for(let J=0;J<=u;J++)for(let dt=0;dt<=d;dt++){let at=J*p+dt,ot=I[at+(dt<d?1:0)]-I[at-(dt>0?1:0)],Pt=I[at+(J<u?p:0)]-I[at-(J>0?p:0)],V=Math.hypot(ot,Pt)/(2*h),Xt=a+dt*h,mt=c+J*h,yt=Math.sin(Xt*.021+Math.cos(mt*.017)*2)*Math.cos(mt*.019-Xt*.007),ct=Math.sin(Xt*.067+mt*.053)*.5+Math.sin(Xt*.13-mt*.11)*.25,$t=U.clone().lerp(F,At(.25+yt*.35+ct*.15,0,.7));s.ground==="grass"&&yt>.55&&$t.lerp(X,At((yt-.55)*3,0,.75)),$t.lerp(z,At((V-.45)*2.2,0,.85)),$t.multiplyScalar(.93+(Math.sin(Xt*12.9898+mt*78.233)*43758.5453%1+1)%1*.14),k.set([$t.r,$t.g,$t.b],at*3)}let Q=new Uint32Array(d*u*6),H=0;for(let J=0;J<u;J++)for(let dt=0;dt<d;dt++){let at=J*(d+1)+dt,ot=at+1,Pt=at+d+1,V=Pt+1;Q.set([at,Pt,ot,ot,Pt,V],H),H+=6}let G=new Ht;G.setAttribute("position",new Ft(O,3)),G.setAttribute("uv",new Ft(D,2)),G.setAttribute("color",new Ft(k,3)),G.setIndex(new Ft(Q,1)),G.computeVertexNormals();let B=new vt({color:Io[s.tex||s.ground]||"#56863f",vertexColors:!0,roughness:.95,flatShading:!0}),Z=new K(G,B);Z.receiveShadow=!0,this.group.add(Z);let tt=lh(s.tex||s.ground).clone();tt.needsUpdate=!0,tt.repeat.set(400,400);let ht=new K(new Kt(4e3,4e3),new vt({color:new ut(Io[s.tex||s.ground]||"#56863f").multiplyScalar(.78),roughness:1}));if(ht.rotation.x=-Math.PI/2,ht.position.set((a+o)/2,s.sink?-s.sink.depth-.4:-.4,(c+l)/2),this.group.add(ht),this.waterY=null,s.water){this.waterY=s.water.y;let J=s.water.lava?new Rt({color:s.water.color,map:ep()}):new vt({color:s.water.color,map:tp(),roughness:.25,metalness:.1,transparent:!0,opacity:.88});J.map&&J.map.repeat.set(160,160);let dt=new K(new Kt(4e3,4e3),J);dt.rotation.x=-Math.PI/2,dt.position.set((a+o)/2,s.water.y,(c+l)/2),this.group.add(dt),this.animated.push(at=>{J.map&&(J.map.offset.x=at*.012,J.map.offset.y=at*.007)})}}setStartLights(t,e){this.startLights.forEach((i,s)=>{i.material.color.set(e?2293589:s<t?16720418:3346705)})}_buildScenery(t,e,i){let s=this.theme,r=this.bounds,a=this.hw+this.shoulder+4,o=e?.45:i?1.25:1,c=f=>new vt({roughness:.85,flatShading:!0,...f}),l=(f,m,y,_)=>{let v=0,E=0;for(;v<f&&E<f*25;){E++;let S=r.minX-160+t()*(r.maxX-r.minX+320),T=r.minZ-160+t()*(r.maxZ-r.minZ+320),C=this.distToTrack(S,T);C<m||C>y||this.waterY!=null&&this.terrainH(S,T)<this.waterY+.5||(_(S,T,C),v++)}},h=(f,m,y,_=!0)=>{if(!y.length)return;let v=new ti(f,m,y.length);return y.forEach((E,S)=>v.setMatrixAt(S,E)),v.castShadow=_&&i,v.receiveShadow=!0,this.group.add(v),v},d=(f,m,y,_,v=0,E=_)=>new Vt().compose(new L(f,m,y),new Ae().setFromAxisAngle(new L(0,1,0),v),new L(_,E,_)),u=(f,m)=>this.terrainH(f,m);for(let[f,m]of s.decor){let y=Math.round(m*o);if(f==="building"){let _=[[],[],[]];l(y,this.hw+this.shoulder+16,280,(C,b,M)=>{let A=12+t()*16,I=18+t()*(M<60?40:75),O=this.yawAt(this.nearestGlobal(C,b));_[Math.floor(t()*3)].push(new Vt().compose(new L(C,I/2,b),new Ae().setFromAxisAngle(Dv,O),new L(A,I,A*(.7+t()*.6))))}),_.forEach((C,b)=>{let M=hh(b+1).clone();M.needsUpdate=!0,M.repeat.set(2,4);let A=new vt({color:[1776942,2234670,1384746][b],emissive:16777215,emissiveMap:M,emissiveIntensity:.45,roughness:.6,metalness:.3}),I=h(new Se(1,1,1),A,C);I&&(I.userData.building=!0)});let v=[],E=[];for(let C=0;C<this.N;C+=14)for(let b of[-1,1]){let M=this.latAt(C,b*(this.hw+this.shoulder+1.5)),A=this.px[C]+this.rx[C]*M,I=this.pz[C]+this.rz[C]*M;this.nearBranch(A,I)||(v.push(d(A,0,I,1)),E.push(d(A-this.rx[C]*b*1.2,7,I-this.rz[C]*b*1.2,1)))}h(new Ye(.12,.16,7.2,6).translate(0,3.6,0),c({color:2763322,metalness:.6}),v),h(new Se(1.8,.25,.6),new Rt({color:12580607}),E,!1);let S=["#ff2bd6","#47f0ff","#ffd23a","#7dff6a"],T=["TURBO","NEON","DRIFT","GO!","NITRO","RACE"];for(let C=0;C<14;C++){let b=Math.floor(t()*this.N),M=t()<.5?-1:1,A=this.latAt(b,M*(this.hw+this.shoulder+7)),I=new K(new Kt(9,2.6),new Rt({map:Br(T[C%6],"#0b0b1a",S[C%4]),side:ge}));I.position.set(this.px[b]+this.rx[b]*A,9+t()*6,this.pz[b]+this.rz[b]*A),I.rotation.y=this.yawAt(b)+Math.PI/2,this.group.add(I)}}}let p=(r.minX+r.maxX)/2,x=(r.minZ+r.maxZ)/2,g=Math.max(r.maxX-r.minX,r.maxZ-r.minZ)/2+280;if(s.night&&!s.set){let f=[];for(let y=0;y<90;y++){let _=t()*Math.PI*2,v=g+40+t()*200,E=40+t()*160,S=20+t()*30;f.push(new Vt().compose(new L(p+Math.cos(_)*v,E/2,x+Math.sin(_)*v),new Ae,new L(S,E,S)))}let m=hh(9).clone();m.needsUpdate=!0,m.repeat.set(3,5),h(new Se(1,1,1),new vt({color:987168,emissive:16777215,emissiveMap:m,emissiveIntensity:.8}),f,!1)}if(this._buildExtras(t,e,i,u),cp(this,t,this.quality),op(this,t,this.quality),s.set&&ap(this,t,this.quality,g,p,x),s.snowfall&&!e){let f=i?2500:1400,m=new Float32Array(f*3);for(let v=0;v<f;v++)m.set([(t()-.5)*90,t()*40,(t()-.5)*90],v*3);let y=new Ht;y.setAttribute("position",new Ft(m,3));let _=new Li(y,new Vi({color:16777215,size:.22,transparent:!0,opacity:.9,depthWrite:!1}));_.frustumCulled=!1,this.group.add(_),this.snow=_}}_buildExtras(t,e,i,s){let r=this.theme,a=this.hw,o=this.shoulder,c=p=>new vt({roughness:.85,...p});if(!r.night&&!r.noClouds){let p=Ks(),x=(this.bounds.minX+this.bounds.maxX)/2,g=(this.bounds.minZ+this.bounds.maxZ)/2;for(let f=0;f<(e?8:22);f++){let m=new Gi(new Ii({map:p,transparent:!0,opacity:.75+t()*.25,fog:!1,depthWrite:!1})),y=t()*Math.PI*2,_=250+t()*550;m.position.set(x+Math.cos(y)*_,140+t()*120,g+Math.sin(y)*_);let v=140+t()*160;m.scale.set(v,v*.45,1),this.group.add(m)}}let l=this.wrap(Math.round(-30/this.spacing)),h=[["TURBO OIL","#d6202a","#ffffff"],["ALPEN GP","#14151c","#ffd23a"],["SCHWYZ","#ffffff","#d6202a"],["GRIP+","#1f4fd6","#ffffff"],["FUNKEN","#ffd23a","#14151c"],["MORSCHACH","#2a8a3a","#ffffff"]],d=0,u=0;for(let p=0;p<this.N;p++){if(p<d||this.curbF[p]>.05)continue;d=p+Math.round(26/this.spacing);let x=u%2?1:-1,g=h[u++%h.length],f=this.latAt(p,x*(a+o+1.2));if(this.nearBranch(this.px[p]+this.rx[p]*f,this.pz[p]+this.rz[p]*f,4)){u--,d=p+3;continue}let m=new K(new Kt(6,1.1),new vt({map:jf(g[0],g[1],g[2]),roughness:.6,side:ge}));if(m.position.set(this.px[p]+this.rx[p]*f,this.py[p]+1.15,this.pz[p]+this.rz[p]*f),m.rotation.y=this.yawAt(p)+Math.PI/2*x,this.group.add(m),u>(r.night?6:14))break}}update(t,e,i){for(let s of this.animated)s(t);if(this.snow&&i){let s=this.snow.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r)-e*4,o=s.getX(r)+Math.sin(t+r)*e*.6;a<0&&(a+=40),s.setXY(r,o,a)}s.needsUpdate=!0,this.snow.position.set(i.x,i.y-8,i.z)}this.sun.castShadow&&i&&(this.sun.position.set(i.x+this.sunDir.x*200,i.y+this.sunDir.y*200,i.z+this.sunDir.z*200),this.sun.target.position.copy(i))}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.emissiveMap&&e.emissiveMap.dispose(),e.dispose()})})}};var qr=()=>window.RACER_CARS||{},fh=new Map,dh=new Map,er=new Map;function $r(n,t){let e=atob(n),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);return new t(i.buffer)}var kv=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);function lp(){let n=[];for(let[t,e]of Object.entries(qr()))for(let i of["body","wheel"])n.push(new Promise(s=>{let r=new Image;r.onload=()=>{fh.set(t+"|"+i,r),s()},r.onerror=()=>s(),r.src=e.tex[i]}));return Promise.all(n)}function hp(n){return qr()[n]}function Uv(n,t,e){let i=n.g[t];if(!i)return null;let s=$r(i.v,Int16Array),r=$r(i.m,Int8Array),a=n.s/32767,o=new Float32Array(s.length),c=new Float32Array(r.length);for(let h=0;h<s.length;h++)o[h]=s[h]*a;for(let h=0;h<r.length;h++)c[h]=r[h]/127;let l=new Ht;if(l.setAttribute("position",new Ft(o,3)),l.setAttribute("normal",new Ft(c,3)),i.u){let h=$r(i.u,Uint16Array),d=new Float32Array(h.length);for(let u=0;u<h.length;u++)d[u]=h[u]/65535;l.setAttribute("uv",new Ft(d,2))}if(i.c){let h=$r(i.c,Uint8Array),d=new Float32Array(h.length);for(let u=0;u<h.length;u++)d[u]=kv(h[u]/255);l.setAttribute("color",new Ft(d,3))}return l.setIndex(new Ft($r(i.i,Uint16Array),1)),l}function up(n){if(dh.has(n))return dh.get(n);let t=qr()[n];if(!t)return null;let e={};for(let i of["tex","flat","paint","glass","wheel"])e[i]=Uv(t,i);return dh.set(n,e),e}function Nv(n,t,e){let i={},s={},r={},a={},o=new ut;o.setRGB(t[0],t[1],t[2],Jt).getHSL(i,Jt),new ut(e).getHSL(s,Jt);let c=i.s<.22;for(let l=0;l<n.length;l+=4){o.setRGB(n[l]/255,n[l+1]/255,n[l+2]/255,Jt).getHSL(r,Jt);let h;if(c)h=r.s<.2&&Math.abs(r.l-i.l)<.2;else{let d=Math.abs(r.h-i.h);d=Math.min(d,1-d),h=d<.055&&r.s>.2&&r.l>.05&&r.l<.95}h&&(o.setHSL(s.h,s.s,Xi.clamp(s.l+(r.l-i.l)*.9,.03,.97),Jt),o.getRGB(a,Jt),n[l]=Math.round(a.r*255),n[l+1]=Math.round(a.g*255),n[l+2]=Math.round(a.b*255))}}function dp(n,t){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let i=e.getContext("2d",{willReadFrequently:!0});if(i.drawImage(n,0,0),t){let r=i.getImageData(0,0,e.width,e.height);t(r.data,e.width,e.height),i.putImageData(r,0,0)}let s=new gi(e);return s.flipY=!1,s.colorSpace=Jt,s.anisotropy=4,s}function fp(n,t){let e=n+"|b|"+(t||"");if(er.has(e))return er.get(e);let i=fh.get(n+"|body"),s=qr()[n],r=i?dp(i,t&&s.paint?a=>Nv(a,s.paint,t):null):null;return er.set(e,r),r}function pp(n,t){let e=n+"|w|"+(t||"");if(er.has(e))return er.get(e);let i=fh.get(n+"|wheel"),s=null;if(t){let a={},o={},c={},l=new ut;new ut(t).getHSL(a,Jt),s=(h,d,u)=>{let p=d>>1,x=(S,T)=>(T*d+S)*4,g=S=>l.setRGB(h[S]/255,h[S+1]/255,h[S+2]/255,Jt).getHSL(o,Jt),f=0,m=1,y=0,_=[h[0],h[1],h[2]],v=S=>h[S]===_[0]&&h[S+1]===_[1]&&h[S+2]===_[2];for(let S=0;S<u;S++)for(let T=0;T<p;T++){let C=x(T,S);g(C),(o.l>=.3||o.s>=.35)&&f++,v(C)||(m=Math.min(m,o.l),y=Math.max(y,o.l))}let E=f<p*u*.03;for(let S=0;S<u;S++)for(let T=0;T<p;T++){let C=x(T,S);g(C);let b;if(E){if(v(C))continue;b=a.l*(.5+(o.l-m)/Math.max(.01,y-m)*.7)}else{if(o.l<.3&&o.s<.35)continue;b=a.l+(o.l-.6)*.8}l.setHSL(a.h,a.s,Xi.clamp(b,.05,.95),Jt).getRGB(c,Jt),h[C]=Math.round(c.r*255),h[C+1]=Math.round(c.g*255),h[C+2]=Math.round(c.b*255)}}}let r=i?dp(i,s):null;return er.set(e,r),r}function mp(n,t){let e=qr()[n];if(t)return new ut(t);let i=e&&e.paint||[.8,.8,.8];return new ut().setRGB(i[0],i[1],i[2],Jt)}var ir=[16773568,3842303,16751130,13655039];var gp={standard:{car:"coupe_sideral",scale:.72,maxK:1.1},formel:{car:"exotic_ferrao",scale:.7,maxK:1.08},rakete:{car:"exotic_arpao",scale:.7,maxK:1.08},flitzer:{car:"hatchback_terral",scale:.7,maxK:1.12},sport:{car:"sedan_ciclone",scale:.68,maxK:1.12},luxus:{car:"suv_furacao",scale:.72,maxK:1.2},buggy:{car:"suv_caatinga",scale:.62},panzer:{car:"pickup_tabuleiro",scale:.62}},xp={standard:{k:1,w:1},slicks:{k:1.04,w:1.3,tint:12567497},dunkel:{k:.96,w:1,tint:10132899},monster:{k:1.32,w:1.35},traktor:{k:1.18,w:1.15,tint:12888450}},ph=new Map;function Ov(n,t,e,i){let s=n+"|"+(t||"")+"|"+(e||"")+"|"+(i||"");if(ph.has(s))return ph.get(s);let r={body:new vt({map:fp(n,t),roughness:.5,metalness:.05}),paint:new vt({color:mp(n,t),roughness:.5,metalness:.05}),wheel:new vt({map:pp(n,e),color:i||16777215,roughness:.8})};return ph.set(s,r),r}var _p=null,yp=null,Fv=()=>_p||(_p=new vt({vertexColors:!0,roughness:.7,metalness:.1})),Bv=()=>yp||(yp=new vt({color:395276,roughness:.15,metalness:.2,transparent:!0,opacity:.82})),mh=null;function zv(){if(mh)return mh;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),mh=new gi(n)}function hs(n,t=1,e){let i=Ze(e),s=gp[i.chassis]||gp.standard,r=xp[i.wheels]||xp.standard,a=new re,o=new re;a.add(o);let c=i.paint==="auto"?n.color:i.paint==="orig"?null:i.paint,l=i.rim==="auto"||i.rim==="orig"?null:i.rim,h=up(s.car),d=hp(s.car),u=Ov(s.car,c,l,r.tint),p=u.body.clone(),x=new re;x.scale.setScalar(s.scale),o.add(x);let g=(G,B,Z)=>{let tt=new K(G,B);return tt.castShadow=!0,Z.add(tt),tt},f=new re;x.add(f);let m=new re;if(f.add(m),h.tex&&g(h.tex,p,m),h.paint&&g(h.paint,u.paint,m),h.flat&&g(h.flat,Fv(),m),h.glass){let G=g(h.glass,Bv(),m);G.castShadow=!1,G.renderOrder=2}let y=d.b,_=[];h.wheel.computeBoundingBox();let v=(h.wheel.boundingBox.max.y-h.wheel.boundingBox.min.y)/2,E=Math.min(r.k,s.maxK||9),S=v*(E-1),T=v*(r.k-E)*.8;m.position.y=T;for(let G of d.wheels){let B=new re;B.position.set(G.o[0],G.o[1],G.o[2]),x.add(B);let Z=new re;B.add(Z),g(h.wheel,u.wheel,Z).scale.set(r.w,E,E),_.push({pivot:B,spin:Z,r:v*E*s.scale,front:G.o[2]>0,y0:G.o[1],ph:Math.random()*6})}x.position.y=S*s.scale;let C=new re,b=new re;x.add(C),C.add(b);let M=zv(),A=(G,B,Z,tt,ht)=>{let J=new Gi(new Ii({map:M,color:G,transparent:!0,opacity:0,blending:fi,depthWrite:!1}));return J.position.set(B,Z,tt),J.scale.setScalar(ht),J.userData.keep=!0,f.add(J),J},I=d.lamps,O=s.scale,D=I.tail.map(G=>A(16722458,G[0]*O,G[1]*O+(S+T)*O,G[2]*O-.04,.5)),k=I.head.map(G=>A(16773312,G[0]*O,G[1]*O+(S+T)*O,G[2]*O+.04,.65)),U=[],F=new Rt({color:6736127,transparent:!0,opacity:.9,blending:fi,depthWrite:!1});for(let G of[.24,-.24]){let B=new K(new ss(.13,.8,8).rotateX(-Math.PI/2).translate(0,0,-.4),F);B.position.set(G,.42+S*s.scale,y[2]*s.scale-.05),B.visible=!1,B.userData.keep=!0,o.add(B),U.push(B)}let z=new K(new Di(1.85,20,14),new Rt({color:5627391,transparent:!0,opacity:.25,blending:fi,depthWrite:!1}));z.position.y=.8,z.visible=!1,o.add(z);let X=(y[3]-y[0])*s.scale,Q=(y[5]-y[2])*s.scale,H=new K(new Kt(X+.9,Q+.8),new Rt({map:Qf(),transparent:!0,depthWrite:!1}));return H.rotation.x=-Math.PI/2,H.position.y=.06,H.renderOrder=1,a.add(H),{root:a,tilt:o,wheels:_,flames:U,flameMat:F,shield:z,paint:p,accent:p,driver:C,head:b,shell:f,brakeLights:D,headLights:k,rearZ:y[2]*s.scale,rearX:Math.max(.5,..._.filter(G=>!G.front).map(G=>Math.abs(G.pivot.position.x)*s.scale)),rearWZ:Math.min(-.4,..._.filter(G=>!G.front).map(G=>G.pivot.position.z*s.scale)),radius:Xi.clamp(.24*(X+Q),.9,1.25)}}var Hv=0,Yr=class{constructor(t,e={}){var s;this.ch=t,this.id=e.id!=null?e.id:"k"+Hv++,this.name=e.name||t.name,this.isAI=!!e.ai,this.human=!e.ai,this.local=e.local!==!1,this.playerIndex=(s=e.playerIndex)!=null?s:-1,this.cfg=Ze(e.cfg),this.model=hs(t,e.number||1,this.cfg),this.obj=this.model.root;let i=Nr(t,this.cfg);this.stats=i,this.weight=.6+i.weight*.2,this.radius=this.model.radius,this.pos=new L,this.yaw=0,this.velYaw=0,this.spd=0,this.driftKick=0,this.driftSteer=0,this.squash=0,this.vy=0,this.air=!1,this.airT=0,this.trick=0,this.trickT=0,this.groundY=0,this.push=new L,this.idx=0,this.lat=0,this.br=null,this.bi=0,this.progress=0,this.lastS=0,this.finished=!1,this.finishTime=null,this.lapTimes=[],this.lapStart=0,this.item=null,this.itemCount=0,this.roulette=0,this.rouletteItem=null,this.boostT=0,this.boostPow=1,this.nitro=0,this.nitroT=0,this.draft=0,this.draftT=0,this.drifting=!1,this.driftDir=0,this.driftCharge=0,this.driftStage=0,this.hopT=0,this.spinT=0,this.spinDur=1,this.shieldT=0,this.starT=0,this.offroad=!1,this.wallCD=0,this.wrongWay=0,this.prevDrift=!1,this.prevItem=!1,this.steerVis=0,this.slipVis=0,this.wheelRot=0,this.rank=1,this.lap=1,this.aiSpeedMul=1,this.netTarget=null}place(t,e){this.pos.copy(e.pos),this.yaw=e.yaw,this.velYaw=e.yaw,this.idx=e.idx,this.progress=-e.back,this.lastS=e.idx*t.spacing,this.groundY=this.pos.y,this.syncObj(t,0)}get driftColor(){return ir[this.driftStage]}boost(t,e=1.32){this.boostT=Math.max(this.boostT,t),this.boostPow=Math.max(e,this.boostT>t?this.boostPow:e),this.onBoost&&this.onBoost(this)}hit(t="spin"){return this.starT>0?!1:this.shieldT>0?(this.shieldT=0,this.onShieldBreak&&this.onShieldBreak(this),!1):(this.spinDur=t==="boom"?1.7:1.15,this.spinT=this.spinDur,this.spd*=t==="boom"?.15:.35,this.drifting=!1,this.driftCharge=0,this.driftStage=0,this.boostT=0,this.hitKind=t,this.onHit&&this.onHit(this,t),!0)}update(t,e,i){let s=i.track;this.br&&(this.idx=this.bi);let r=this.br||s,a=i.ccSpeed,o=this.stats,c=a*(.93+o.speed*.025)*this.aiSpeedMul,l=11+o.accel*2.6,h=1.75+o.handling*.13,d=At(e.steer||0,-1,1),u=e.gas?1:0,p=e.brake?1:0;if(!this.driver){d=Math.sign(d)*Math.pow(Math.abs(d),1.5);let I=this.steerIn||0,D=Math.abs(d)>Math.abs(I)&&Math.sign(d||I)===Math.sign(I||d)?5.5:10;this.steerIn=I+At(d-I,-D*t,D*t),d=this.steerIn}let x=!1,g=!!e.drift,f=!!e.item,m=g&&!this.prevDrift,y=f&&!this.prevItem;if(this.prevDrift=g,this.prevItem=f,this.finished&&(!this.isAI||!s.closed)&&(d=i.autopilot(this).steer,u=s.closed?1:0,p=!s.closed&&this.spd>1?1:0,s.closed||(x=!0)),!i.started){u?this.startCharge=(this.startCharge||0)+t:this.startCharge=0,this.spd=0,this.prevGasPre=u,this.syncObj(r,t);return}this.spinT>0&&(this.spinT-=t,d=0,u=0,p=0,this.spd*=Math.pow(.35,t)),this.hopT>0&&(this.hopT-=t),this.shieldT>0&&(this.shieldT-=t),this.starT>0&&(this.starT-=t,c*=1.18),this.wallCD>0&&(this.wallCD-=t),this.roulette>0?(this.roulette-=t,this.roulette<=0&&(this.item=this.rouletteItem,this.itemCount=this.item==="turbo3"?3:1)):y&&this.item&&this.spinT<=0?i.items.use(this):y&&!this.item&&this.nitro>=1&&this.spinT<=0&&!this.finished&&(this.nitro-=1,this.nitroT=1.5,this.boost(1.5,1.3),this.onNitro&&this.onNitro(this)),this.nitroT>0&&(this.nitroT-=t);let _=I=>{this.finished||(this.nitro=Math.min(3,this.nitro+I))};this.drifting&&_(t*(.16+.07*this.driftStage)),this.draft>.5&&_(t*.22),this.air&&_(t*.18),this.draft>0&&(c*=1+.075*this.draft);let v=this.boostT>0;v&&(this.boostT-=t,c*=this.boostPow),this.offroad&&!v&&this.starT<=0?c*=.3+o.offroad*.09:this.br&&!v&&this.starT<=0&&(c*=.86+o.offroad*.028),this.air&&(u=0,p=0),this.air?this.spd*=Math.pow(.97,t):u&&this.spinT<=0?this.spd<c?this.spd+=l*t*Math.max(.25,1-this.spd/c)*(v?2.5:1):this.spd=Math.max(c,this.spd-(this.spd-c)*2.2*t):p?(this.spd>.5?this.spd-=32*t:this.spd=Math.max(-9,this.spd-12*t),this.drifting&&this.endDrift(!1)):(this.spd*=Math.pow(.55,t),this.spd>c&&(this.spd=Math.max(c,this.spd-(this.spd-c)*2.2*t))),v&&this.spd<c*.9&&(this.spd+=45*t),this.air&&m&&this.airT<.4&&!this.trick&&this.spinT<=0&&this.vy>1&&(this.trick=Math.random()<.5?1:-1,this.trickT=0,this.onTrick&&this.onTrick(this)),!this.air&&m&&this.hopT<=0&&this.spinT<=0&&this.spd>6&&(this.hopT=.3,this.squash=1,Math.abs(d)>.25?this.startDrift(Math.sign(d)):(this.pendingDrift=!0,this.pendingT=.45)),this.pendingDrift&&(this.pendingT-=t,Math.abs(d)>.25&&g?this.startDrift(Math.sign(d)):(this.pendingT<=0||!g)&&(this.pendingDrift=!1)),this.drifting&&(!g||this.spd<6)&&this.endDrift(!g);let E=At(Math.abs(this.spd)/9,0,1)*Math.sign(this.spd||1)*(1-At((Math.abs(this.spd)-30)/60,0,.25)),S,T;if(this.drifting){this.driftSteer=Pe(this.driftSteer,d*this.driftDir,3.2,t);let I=r.wrap(this.idx+Math.round((6+Math.abs(this.spd)*.35)/r.spacing)),O=r.curv[I]*this.driftDir*Math.abs(this.spd)/Math.max(.5,h*Math.abs(E)),D=At(O*1.1,.22,1.4),k=At(this.lat*this.driftDir*.03,-.2,.3),U=Math.max(.22,.35*.6+.65*D-k+.36*this.driftSteer);S=-this.driftDir*h*U*E,this.driftKick>0&&(S-=this.driftDir*.9*(this.driftKick/.15),this.driftKick-=t),this.driftCharge+=t*(.85+.4*Math.max(0,this.driftSteer));let F=this.driftCharge>3?3:this.driftCharge>1.9?2:this.driftCharge>.9?1:0;F>this.driftStage&&(this.driftStage=F,this.onDriftStage&&this.onDriftStage(this,F)),T=4.2,this.spd-=Math.abs(this.driftSteer)*.6*t}else{let I=1-.28*At((Math.abs(this.spd)-12)/24,0,1);S=-d*h*I*E*(this.offroad?.85:1)*(this.air?.45:1),T=this.spinT>0?1.2:this.air?.6:this.zone==="ice"?2.6:this.offroad?9:this.br?10:15}this.yawVel=Pe(this.yawVel||0,S,this.drifting?9:13,t),this.yaw=pe(this.yaw+this.yawVel*t);let C=pe(this.yaw-this.velYaw);this.spd<0&&(C=0,this.velYaw=this.yaw),this.velYaw=pe(this.velYaw+C*Math.min(1,T*t)),C=pe(this.yaw-this.velYaw);let b=this.drifting?.46:.35;Math.abs(C)>b&&(this.velYaw=pe(this.yaw-Math.sign(C)*b)),this.slip=pe(this.yaw-this.velYaw),!this.drifting&&Math.abs(this.slip)>.15&&(this.spd-=Math.abs(Math.sin(this.slip))*8*t);let M=Math.sin(this.velYaw),A=Math.cos(this.velYaw);this.pos.x+=(M*this.spd+this.push.x)*t,this.pos.z+=(A*this.spd+this.push.z)*t,this.push.multiplyScalar(Math.pow(.02,t)),this.constrain(s,t,i),r=this.br||s,this.updateProgress(s,i);for(let I of r.pads)Math.abs((this.idx-I.idx+r.N+r.N/2)%r.N-r.N/2)*r.spacing<3&&Math.abs(this.lat-I.lat)<2&&this.boost(1,1.38);this.steerVis=Pe(this.steerVis,this.drifting?-this.driftDir*.35+d*.35:d,12,t),this.slipVis=Pe(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.squash>0&&(this.squash=Math.max(0,this.squash-t*3)),this.syncObj(r,t),this.br&&(this.bi=this.idx,this.idx=this.br.vIdx(this.bi))}startDrift(t){this.drifting=!0,this.driftDir=t,this.driftCharge=0,this.driftStage=0,this.pendingDrift=!1,this.driftKick=.15,this.driftSteer=0}endDrift(t){if(t&&this.driftStage>0){let e=[0,.6,1.1,1.7][this.driftStage];this.boost(e,[0,1.32,1.37,1.43][this.driftStage]),this.spd+=2+this.driftStage*1.5,this.miniTurbo=this.driftStage}this.drifting=!1,this.driftCharge=0,this.driftStage=0}_wall(t,e,i,s){let r=Math.sign(e),a=e-r*i,o=t.rx[this.idx],c=t.rz[this.idx];this.pos.x-=o*a,this.pos.z-=c*a;let l=Math.sin(this.velYaw),h=Math.cos(this.velYaw),d=(l*o+h*c)*r*Math.sign(this.spd||1);if(d>.05){this.wallCD<=0&&(this.spd*=At(1-d*.7,.35,.95),this.wallCD=.25,this.onWall&&this.onWall(this,d),this.drifting&&d>.5&&this.endDrift(!1));let u=t.yawAt(this.idx),p=Math.cos(pe(this.yaw-u))>=0?u:pe(u+Math.PI);this.yaw=pe(this.yaw+pe(p-this.yaw)*Math.min(1,d*6*s+.08)),this.velYaw=pe(this.velYaw+pe(p-this.velYaw)*Math.min(1,d*8*s+.12)),this.push.x-=o*r*3,this.push.z-=c*r*3}return r*i}constrain(t,e,i){let s=t,r,a;if(this.br){let l=this.br;this.idx=l.nearest(this.pos.x,this.pos.z,this.idx);let h=this.idx<=l.endA+8,d=this.idx>=l.N-1-l.endB-8,u=-1;if(h||d){let p=t.nearest(this.pos.x,this.pos.z,h?t.wrap(l.a+this.idx):t.wrap(l.b-(l.N-1-this.idx))),x=Math.abs(t.local(p,this.pos.x,this.pos.z).lat);(x<t.hwA[p]+.1||x<t.limit+t.wd[p]-.25&&Math.abs(l.local(this.idx,this.pos.x,this.pos.z).lat)>l.limit)&&(u=p)}u>=0?(this.br=null,this.idx=u):(s=l,r=l.local(this.idx,this.pos.x,this.pos.z),a=r.lat,Math.abs(a)>l.limit&&(a=this._wall(l,a,l.limit,e)),(this.idx===0&&r.along<0||this.idx===l.N-1&&r.along>0)&&(r.along=0))}if(!this.br){this.idx=t.nearest(this.pos.x,this.pos.z,this.idx),r=t.local(this.idx,this.pos.x,this.pos.z),a=r.lat;let l=t.limit+t.wd[this.idx],h=Math.abs(a)>l,d=t.branches.length&&Math.abs(a)>t.hwA[this.idx]+.4?t.branchAt(this.idx,this.pos.x,this.pos.z,h?4.15:3.3):null;d?(this.br=d.br,this.idx=d.bi,s=d.br,r=s.local(this.idx,this.pos.x,this.pos.z),a=r.lat,this.onShortcut&&this.onShortcut(this)):h&&(a=this._wall(t,a,l,e))}if(!s.closed){let l=s.tx[this.idx],h=s.tz[this.idx],d=Math.hypot(l,h)||1;!this.br&&(this.idx===0&&r.along<0||this.idx===s.N-1&&r.along>0)&&(this.pos.x-=l/d*r.along,this.pos.z-=h/d*r.along,r.along=0,this.spd>0&&this.idx>0&&(this.spd=Math.min(this.spd,2)),this.spd<0&&this.idx===0&&(this.spd=0))}this.lat=a,this.offroad=Math.abs(a)>s.hwA[this.idx]+s.curbW*Math.max(.15,s.curbF[this.idx])*.9+.3,this.zone=this.air?null:s.zoneAt(this.idx,a),this.zone&&this.zone!=="ice"&&this.starT<=0&&(this.offroad=!0),this.zone==="lava"&&(this.nitro=Math.max(0,this.nitro-e*.7));for(let l=0;l<s.rings.length;l++){let h=s.rings[l],d=this.idx-h.i;s.closed&&(d>s.N/2&&(d-=s.N),d<-s.N/2&&(d+=s.N)),this._ringCD=this._ringCD||[],this._ringCD[l]>0?this._ringCD[l]-=e:Math.abs(d)<=1&&Math.abs(a-h.lat)<2.9&&this.pos.y-this.groundY<3.5&&(this._ringCD[l]=4,this.finished||(this.nitro=Math.min(3,this.nitro+1)),this.onRing&&this.onRing(this,h))}this.along=r.along;let o=s.groundAt(this.idx,r.along,a);this.groundY=o;let c=s.theme.gravity||26;if(this.air){if(this.airT+=e,this.vy-=c*e,this.pos.y+=this.vy*e,this.trick&&(this.trickT+=e),this.pos.y<=o){let l=-this.vy;this.pos.y=o,this.air=!1,this.vy=0,this.squash=At(l/14,.2,1),this.trick&&(this.boost(.75,1.36),this.miniTurbo=2,this.nitro=Math.min(3,this.nitro+.5)),this.trick=0,this.onLand&&this.onLand(this,l)}}else{let l=this.pos.y,h=l+this.vy*e-.5*c*e*e;o<h-.06&&this.vy>1.5&&Math.abs(this.spd)>8?(this.air=!0,this.airT=0,this.pos.y=h,this.vy-=c*e,this.endDrift(!0)):(this.vy=At((o-l)/Math.max(e,.001),-25,25),this.pos.y=o)}}updateProgress(t,e){let i=this.br||t,s=this.br?this.br.vIdx(this.idx):this.idx,r=this.br?0:At(this.along,-t.spacing,t.spacing),a=i.yawAt(this.idx);if(Math.cos(pe(this.yaw-a))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60),!t.closed){this.progress=s*t.spacing+r-t.startS,this.lap=1,!this.finished&&this.progress>=t.raceLen&&(this.finished=!0,this.finishTime=e.time,this.lapTimes=[e.time],e.onFinish(this));return}let o=s*t.spacing+r,c=o-this.lastS;c<-t.L/2&&(c+=t.L),c>t.L/2&&(c-=t.L),this.lastS=o,this.progress+=c;let l=Math.floor(this.progress/t.L)+1,h=e.laps;if(!this.finished){if(l>this.lap&&l>(this.maxLap||1)){let d=e.time;this.lapTimes.push(d-this.lapStart),this.lapStart=d,this.maxLap=l,l>h?(this.finished=!0,this.finishTime=d,this.lap=h,e.onFinish(this)):e.onLap(this,l)}this.finished||(this.lap=At(Math.max(l,1),1,h))}}syncObj(t,e){var m,y;let i=this.obj;i.position.copy(this.pos),i.rotation.y=this.yaw;let s=this.model,r=t.ty[this.idx],a=Math.cos(pe(this.yaw-t.yawAt(this.idx))),o=-Math.asin(At(r,-.5,.5))*a;this.air&&(o=At(-this.vy*.025,-.35,.35)),s.tilt.rotation.x=Pe(s.tilt.rotation.x,o,this.air?4:10,e||1);let c=this.hopT>0?Math.sin(Math.PI*(1-this.hopT/.3))*.5:0;s.tilt.position.y=c;let l=this.hopT>0?1+Math.sin(Math.PI*(1-this.hopT/.3))*.08:1-Math.sin((this.squash||0)*Math.PI)*0;s.tilt.scale.set(1/Math.sqrt(l),l,1/Math.sqrt(l));let h=0;if(this.spinT>0){let _=1-this.spinT/this.spinDur;h=_*Math.PI*(this.hitKind==="boom",4),this.hitKind==="boom"&&(s.tilt.position.y+=Math.sin(_*Math.PI)*2.2)}s.tilt.rotation.y=this.slipVis+h,s.root.children[1]&&(s.root.children[1].position.y=this.groundY-this.pos.y+.06);let d=this.drifting?this.driftDir*.07:-this.steerVis*.06;s.tilt.rotation.z=Pe(s.tilt.rotation.z,d*Math.min(1,Math.abs(this.spd)/25),8,e||1),this.trick&&(s.tilt.rotation.z=this.trick*Math.min(1,this.trickT/.45)*Math.PI*2),this.wheelRot+=this.spd*(e||0);let u=e||0,p=performance.now()*.001,x=Math.abs(this.spd),g=this.air?0:this.offroad?1:this.br?.5:0;for(let _ of s.wheels){_.spin.rotation.x=this.wheelRot/Math.max(.15,_.r),_.front&&(_.pivot.rotation.y=-this.steerVis*.45);let v=_.y0+(this.air?-.07:g*Math.sin(p*38+_.ph)*.035*Math.min(1,x/10));_.pivot.position.y=Pe(_.pivot.position.y,v,18,u||1)}if(u>0){let _=At((this.spd-((m=this._vSpd)!=null?m:this.spd))/u,-40,40);this._vSpd=this.spd,this._acc=Pe(this._acc||0,_,8,u);let v=pe(this.yaw-((y=this._vYaw)!=null?y:this.yaw))/u;this._vYaw=this.yaw,this._lat=Pe(this._lat||0,At(v*x,-40,40),8,u);let E=(Math.random()-.5)*x*(g?9:1.4);this._wasAir&&!this.air&&(this._sv=(this._sv||0)-1.6),this._wasAir=this.air,this._sv=(this._sv||0)+(-140*(this._sy||0)-13*(this._sv||0)+E)*u,this._sy=At((this._sy||0)+this._sv*u,-.09,.07);let S=x<1.5?Math.sin(p*55)*(this.startCharge>0?.012:.004):0,T=s.shell;T.position.y=this._sy+S,T.rotation.x=Pe(T.rotation.x,At(-this._acc*.0045,-.075,.09)-(this.boostT>0?.03:0),9,u),T.rotation.z=Pe(T.rotation.z,At(this._lat*.0042,-.1,.1)+S*1.5,9,u);let C=this.boostT>0?1.05:1;T.scale.z=Pe(T.scale.z,C,10,u),T.scale.y=Pe(T.scale.y,2-C,10,u);let b=this._acc<-6||this.spd<-.5;for(let M of s.brakeLights)M.material.opacity=Pe(M.material.opacity,b?.95:this.night?.3:0,14,u);for(let M of s.headLights)M.material.opacity=this.night?.9:0}s.head.rotation.y=-this.steerVis*.3,s.driver.rotation.z=-this.steerVis*.08;let f=this.boostT>0||this.starT>0;for(let _ of s.flames){_.visible=f||this.driftStage>0;let v=f?1+Math.random()*.6:.45+Math.random()*.2;_.scale.set(1,1,v)}if(s.flameMat.color.set(f?this.starT>0?16769354:16747050:ir[this.driftStage]),s.shield.visible=this.shieldT>0,this.shieldT>0&&s.shield.scale.setScalar(1+Math.sin(performance.now()*.01)*.03),this.starT>0){let _=performance.now()*.002%1;s.paint.emissive.setHSL(_,1,.35)}else s.paint.emissive.setRGB(0,0,0)}getState(){return[+this.pos.x.toFixed(2),+this.pos.y.toFixed(2),+this.pos.z.toFixed(2),+this.yaw.toFixed(3),+this.spd.toFixed(2),+this.progress.toFixed(1),this.idx,this.drifting?this.driftDir:0,this.driftStage,+this.boostT.toFixed(2),+this.spinT.toFixed(2),+this.shieldT.toFixed(1),+this.starT.toFixed(1),this.hopT>0?1:0,this.hitKind==="boom"?1:0,+this.steerVis.toFixed(2),this.finished?1:0,this.trick,+this.vy.toFixed(1)]}setState(t){this.netTarget=t}netUpdate(t,e){let i=this.netTarget;if(!i)return;let s=i[0]+Math.sin(i[3])*i[4]*.05,r=i[2]+Math.cos(i[3])*i[4]*.05,a=s-this.pos.x,o=r-this.pos.z;a*a+o*o>400?this.pos.set(s,i[1],r):(this.pos.x+=a*Math.min(1,t*12),this.pos.z+=o*Math.min(1,t*12),this.pos.y=i[1]),this.yaw=pe(this.yaw+pe(i[3]-this.yaw)*Math.min(1,t*14)),this.spd=i[4],this.progress=i[5],this.idx=e.nearest(this.pos.x,this.pos.z,this.idx),this.drifting=i[7]!==0,this.driftDir=i[7],this.driftStage=i[8],this.boostT=i[9],i[10]>0&&this.spinT<=0&&(this.spinDur=i[14]?1.7:1.15,this.hitKind=i[14]?"boom":"spin"),this.spinT=i[10],this.shieldT=i[11],this.starT=i[12],i[13]&&this.hopT<=0&&(this.hopT=.3),this.hopT>0&&(this.hopT-=t),this.steerVis=i[15],i[17]&&!this.trick&&(this.trickT=0),this.trick=i[17]||0,this.trick&&(this.trickT+=t),this.vy=i[18]||0,this.air=this.trick!==0||Math.abs(this.vy)>2,this.groundY=e.groundAt(this.idx,0,0),e.branches.length&&Math.abs(e.local(this.idx,this.pos.x,this.pos.z).lat)>e.limit+e.wd[this.idx]&&(this.groundY=this.pos.y),this.slipVis=Pe(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.lap=At(Math.floor(this.progress/e.L)+1,1,99),this.syncObj(e,t)}};var gh=[{oil:40,shield:22,bomb:16,turbo:22},{turbo:24,rocket:24,oil:14,bomb:22,shield:10,turbo3:6},{turbo3:30,rocket:26,star:20,turbo:14,bomb:10}];function Gv(n,t){let e=t<=1?.5:(n-1)/(t-1),i=e<.25?gh[0]:e<.7?gh[1]:gh[2],s=0;for(let a in i)s+=i[a];let r=Math.random()*s;for(let a in i)if(r-=i[a],r<=0)return a;return"turbo"}var xh=0,Fo=class{constructor(t){this.race=t,this.scene=t.scene,this.track=t.track,this.boxes=[],this.oils=[],this.rockets=[],this.bombs=[],this.enabled=t.itemsOn,this.enabled&&this._makeBoxes(),this._geo()}_geo(){this.oilGeo=new li(1.7,20).rotateX(-Math.PI/2),this.oilMat=new vt({color:789012,roughness:.05,metalness:.6,transparent:!0,opacity:.92});let t=(r,a,o=0)=>{let c=Ui(r).clone();c.center(),c.computeBoundingBox();let l=c.boundingBox,h=a/Math.max(l.max.x-l.min.x,l.max.y-l.min.y,l.max.z-l.min.z);c.scale(h,h,h),o&&c.rotateX(o);let d=new K(c,$i());return d.castShadow=!0,d},e=new re;e.add(t("space/rocket_topA",1.5,Math.PI/2)),this.rocketProto=e;let i=new re,s=t("survival/barrel",1.25);s.material=new vt({vertexColors:!0,color:16734794,roughness:.6}),i.add(s),this.bombProto=i}_makeBoxes(){let t=Ui("survival/box-large").clone();t.center(),t.computeBoundingBox();{let s=t.boundingBox,r=1.35/Math.max(s.max.x-s.min.x,s.max.y-s.min.y,s.max.z-s.min.z);t.scale(r,r,r)}let e=new vt({vertexColors:!0,emissive:4864528,roughness:.7}),i=new Rt({color:16765498,transparent:!0,opacity:0});this.track.itemSlots.forEach((s,r)=>{let a=new re,o=new K(t,e);o.castShadow=!0,a.add(o),a.add(new K(new vo(.35),i)),a.position.set(s.x,s.y+1.3,s.z),a.rotation.y=r,this.scene.add(a),this.boxes.push({g:a,x:s.x,y:s.y,z:s.z,t:0,k:r})})}takeBox(t){let e=this.boxes[t];e&&(e.t=2.6,e.g.visible=!1)}use(t){let e=t.item;if(!e)return;t.itemCount--,t.itemCount<=0&&(t.item=null,t.itemCount=0);let i=this.race,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a={kind:e,kid:t.id};switch(e){case"turbo":case"turbo3":t.boost(1.25,1.42),i.sfx("boost",t);break;case"shield":t.shieldT=10,i.sfx("shield",t);break;case"star":t.starT=6.5,i.sfx("star",t);break;case"oil":a.pid=t.id+"_"+xh++,a.p=[t.pos.x-s*3.2,t.pos.y,t.pos.z-r*3.2],this.spawn(a);break;case"rocket":{a.pid=t.id+"_"+xh++;let o=i.kartAhead(t);a.target=o?o.id:null,a.p=[t.pos.x+s*2.2,t.pos.y+.7,t.pos.z+r*2.2],a.yaw=t.yaw,a.idx=t.idx,this.spawn(a);break}case"bomb":a.pid=t.id+"_"+xh++,a.p=[t.pos.x+s*1.5,t.pos.y+1.4,t.pos.z+r*1.5],a.v=[s*(Math.max(t.spd,0)+16),7.5,r*(Math.max(t.spd,0)+16)],this.spawn(a);break}i.netEvent({e:"use",...a})}spawn(t){let e=this.race;if(t.kind==="oil"){let i=new K(this.oilGeo,this.oilMat),s=this.track.nearest(t.p[0],t.p[2],-1);i.position.set(t.p[0],this.track.py[s]+.08,t.p[2]),i.scale.setScalar(.2),this.scene.add(i),this.oils.push({id:t.pid,m:i,x:t.p[0],z:t.p[2],life:45,owner:t.kid,age:0}),e.sfx("drop",null,i.position)}else if(t.kind==="rocket"){let i=this.rocketProto.clone();i.position.set(...t.p),this.scene.add(i),this.rockets.push({id:t.pid,m:i,pos:i.position,yaw:t.yaw,idx:t.idx,target:t.target,owner:t.kid,life:7,age:0}),e.sfx("rocket",null,i.position)}else if(t.kind==="bomb"){let i=this.bombProto.clone();i.position.set(...t.p),this.scene.add(i),this.bombs.push({id:t.pid,m:i,pos:i.position,vel:new L(...t.v),landed:!1,fuse:1.6,owner:t.kid,age:0}),e.sfx("throw",null,i.position)}}remove(t,e=!0){for(let i of[this.oils,this.rockets,this.bombs]){let s=i.findIndex(r=>r.id===t);if(s>=0){let r=i[s];this.scene.remove(r.m),e&&i!==this.oils&&this.race.explosion(r.m.position,i===this.bombs?"bombe":"boom"),i.splice(s,1);return}}}update(t,e){let i=this.race,s=this.track,r=i.karts;for(let o of this.boxes){if(o.t>0){o.t-=t,o.t<=0&&(o.g.visible=!0,o.g.scale.setScalar(.1));continue}o.g.rotation.y+=t*1.4,o.g.rotation.x=Math.sin(e*1.3+o.k)*.3,o.g.position.y=o.y+1.3+Math.sin(e*2+o.k)*.15,o.g.scale.x<1&&o.g.scale.setScalar(Math.min(1,o.g.scale.x+t*3));for(let c of r){if(!c.local||c.finished)continue;let l=c.pos.x-o.x,h=c.pos.z-o.z;if(l*l+h*h<2.4*2.4){this.takeBox(o.k),i.netEvent({e:"box",k:o.k}),i.particles.burst(o.x,o.y+1.3,o.z,11827967),!c.item&&c.roulette<=0&&(c.roulette=c.isAI?.5:1.1,c.rouletteItem=Gv(c.rank,r.length),i.sfx("box",c));break}}}for(let o=this.oils.length-1;o>=0;o--){let c=this.oils[o];if(c.age+=t,c.life-=t,c.m.scale.x<1&&c.m.scale.setScalar(Math.min(1,c.m.scale.x+t*4)),c.life<=0){this.remove(c.id,!1);continue}for(let l of r){if(!l.local||c.owner===l.id&&c.age<.6)continue;let h=l.pos.x-c.x,d=l.pos.z-c.z;if(h*h+d*d<4){l.hit("spin"),this.remove(c.id,!1),i.netEvent({e:"rm",pid:c.id,x:0});break}}}let a=new L;for(let o=this.rockets.length-1;o>=0;o--){let c=this.rockets[o];if(c.age+=t,c.life-=t,c.life<=0){this.remove(c.id,!0);continue}c.idx=s.nearest(c.pos.x,c.pos.z,c.idx);let l=c.target?r.find(g=>g.id===c.target):null,h;if(l&&l.pos.distanceTo(c.pos)<26)h=a.copy(l.pos).setY(l.pos.y+.6);else{let g=l?At(l.lat,-s.hw*.7,s.hw*.7):0;h=s.point(c.idx+7,g,a),h.y+=.8}let u=Math.atan2(h.x-c.pos.x,h.z-c.pos.z);c.yaw=pe(c.yaw+At(pe(u-c.yaw),-6*t,6*t));let p=54;c.pos.x+=Math.sin(c.yaw)*p*t,c.pos.z+=Math.cos(c.yaw)*p*t,c.pos.y+=(s.py[c.idx]+.9-c.pos.y)*Math.min(1,t*5);let x=s.local(c.idx,c.pos.x,c.pos.z);Math.abs(x.lat)>s.limit&&(c.pos.x-=s.rx[c.idx]*(x.lat-Math.sign(x.lat)*s.limit),c.pos.z-=s.rz[c.idx]*(x.lat-Math.sign(x.lat)*s.limit)),c.m.rotation.y=c.yaw,i.particles.fire(c.pos.x-Math.sin(c.yaw),c.pos.y,c.pos.z-Math.cos(c.yaw),0,.5,0,16747050,.8,.3),i.particles.dust(c.pos.x-Math.sin(c.yaw)*1.2,c.pos.y,c.pos.z-Math.cos(c.yaw)*1.2,0,.3,0,13421772,.7,.6);for(let g of r)if(g.local&&!(g.id===c.owner&&c.age<.8)&&g.pos.distanceTo(c.pos)<2){g.hit("boom"),this.remove(c.id,!0),i.netEvent({e:"rm",pid:c.id,x:1});break}}for(let o=this.bombs.length-1;o>=0;o--){let c=this.bombs[o];if(c.age+=t,c.landed){c.fuse-=t;let h=1+(c.fuse<.6?Math.sin(c.age*40)*.15:0);c.m.scale.setScalar(h)}else{c.vel.y-=22*t,c.pos.addScaledVector(c.vel,t);let h=s.nearest(c.pos.x,c.pos.z,-1),d=s.local(h,c.pos.x,c.pos.z);Math.abs(d.lat)>s.limit&&(c.pos.x-=s.rx[h]*(d.lat-Math.sign(d.lat)*s.limit),c.pos.z-=s.rz[h]*(d.lat-Math.sign(d.lat)*s.limit));let u=s.py[h]+.6;c.pos.y<u&&(c.pos.y=u,c.landed=!0,i.sfx("land",null,c.pos))}let l=c.landed&&c.fuse<=0;if(!l&&c.age>.5){for(let h of r)if(h.pos.distanceTo(c.pos)<2.4){l=!0;break}}if(l){let h=c.pos.clone();this.remove(c.id,!0);for(let d of r)d.local&&d.pos.distanceTo(h)<7.5&&d.hit("boom")}}}clear(){for(let t of[this.oils,this.rockets,this.bombs])for(let e of t)this.scene.remove(e.m);this.oils=[],this.rockets=[],this.bombs=[]}};var Bo=class Bo{constructor(t,e=1){this.kart=t,this.skill=e,this.lane=(Math.random()-.5)*.8,this.laneT=0,this.itemHold=0,this.driftTarget=1+Math.floor(Math.random()*2+e),this.out={steer:0,gas:!0,brake:!1,drift:!1,item:!1}}think(t,e){var _;let i=this.kart,s=e.track,r=this.out,a=null;for(let v of s.branches){let E=v.a-i.idx;s.closed&&(E<-s.N/2&&(E+=s.N),E>s.N/2&&(E-=s.N)),E>30&&E<40&&this.scSeen!==v&&(this.scSeen=v,this.scTake=Math.random()<((_=Bo.scChance)!=null?_:.18+.32*this.skill)?v:null),E<-60&&this.scSeen===v&&(this.scSeen=null,this.scTake=null),this.scTake===v&&E<24&&E>-30&&(a=v)}if(i.br||a)return this.thinkBranch(t,i.br||a,s);this.laneT-=t,this.laneT<=0&&(this.laneT=2+Math.random()*3,this.lane=At(this.lane+(Math.random()-.5)*.7,-.6,.6));let o=s.hwA[i.idx];for(let v=4;v<=20;v+=4)o=Math.min(o,s.hwA[s.wrap(i.idx+v)]);let c=this.lane*o;for(let v of s.zones){let E=v.i0-i.idx;s.closed&&E<-20&&(E+=s.N),!(E>28||E<-(v.i1-v.i0))&&c>v.l0-1.6&&c<v.l1+1.6&&(c=(v.l0+v.l1)/2>0?v.l0-2.4:v.l1+2.4)}if(i.nitro<2.5)for(let v of s.rings){let E=v.i-i.idx;s.closed&&E<0&&(E+=s.N),E>0&&E<34&&(c=v.lat)}for(let v of e.items.oils){let E=v.x-i.pos.x,S=v.z-i.pos.z;if(E*E+S*S<900){let C=s.local(i.idx,v.x,v.z);E*Math.sin(i.yaw)+S*Math.cos(i.yaw)>0&&Math.abs(C.lat-c)<3&&(c=C.lat+(C.lat>0?-4.5:4.5))}}let l=Math.round((9+Math.abs(i.spd)*.5)/s.spacing),h=s.wrap(i.idx+l),d=s.curv[s.wrap(i.idx+Math.round(l*1.4))];c=At(c+At(d*160,-1,1)*o*.35*this.skill,-o*.8,o*.8);let u=s.px[h]+s.rx[h]*c,p=s.pz[h]+s.rz[h]*c,x=Math.atan2(u-i.pos.x,p-i.pos.z),g=pe(x-i.yaw),f=At(-g*2.6,-1,1);r.gas=!0,r.brake=!1,Math.abs(g)>1.4&&i.spd>8&&(r.gas=!1),Math.abs(g)>2.2&&(r.brake=!0,f=-f);let m=s.curv[s.wrap(i.idx+Math.round(6/s.spacing))],y=Math.abs(m)>.012;if(i.drifting?(r.drift=!0,f=At(-g*3,-1,1),i.driftDir!==Math.sign(-g||i.driftDir)&&Math.abs(g)>.35&&(r.drift=!1),(i.driftStage>=this.driftTarget||!y&&i.driftStage>=1||Math.abs(m)<.004)&&(r.drift=!1,this.driftTarget=1+Math.floor(Math.random()*(1+this.skill*2)))):(r.drift=!1,y&&i.spd>16&&Math.random()<.08*this.skill&&Math.abs(g)<.8&&(r.drift=!0,this.dDir=Math.sign(m))),r.drift&&!i.drifting&&(f=this.dDir||Math.sign(-g)),r.steer=f,r.item=!1,i.item&&i.roulette<=0){this.itemHold+=t;let v=i.item;if(this.itemHold>.6){if(v==="turbo"||v==="turbo3")(Math.abs(d)<.01&&!i.offroad||i.offroad)&&(r.item=!0);else if(v==="shield"||v==="star")r.item=!0;else if(v==="oil"){let E=e.kartBehind(i);(E&&i.progress-E.progress<25||this.itemHold>6)&&(r.item=!0)}else if(v==="rocket")(e.kartAhead(i)||this.itemHold>4)&&(r.item=!0);else if(v==="bomb"){let E=e.kartAhead(i);(E&&E.progress-i.progress<40||this.itemHold>6)&&(r.item=!0)}}r.item&&(this.itemHold=0),r.item&&i.prevItem&&(r.item=!1)}else this.itemHold=0,i.nitro>=1&&i.boostT<=0&&!i.drifting&&!i.air&&Math.abs(d)<.005&&Math.abs(g)<.15&&Math.random()<t*.9*this.skill&&!i.prevItem&&(r.item=!0);return r}thinkBranch(t,e,i){let s=this.kart,r=this.out,a=Math.round((8+Math.abs(s.spd)*.42)/e.spacing),o=s.idx-e.a;i.closed&&(o<-i.N/2&&(o+=i.N),o>i.N/2&&(o-=i.N));let c=s.br?s.bi:o;!s.br&&o>(e.g1||0)+1&&(this.scTake=null);let l,h;if(s.br){let p=c+a;if(p>e.N-1){let x=i.wrap(e.b+(p-e.N+1));l=i.px[x],h=i.pz[x]}else l=e.px[p],h=e.pz[p]}else{let p=e.tx[0],x=e.tz[0],g=Math.hypot(p,x)||1,f=((s.pos.x-e.px[0])*p+(s.pos.z-e.pz[0])*x)/g/e.spacing,m=Math.round(f+a*.8);if(m>=0){let y=Math.min(e.N-1,m);l=e.px[y],h=e.pz[y]}else{l=e.px[0]+p/g*m*e.spacing,h=e.pz[0]+x/g*m*e.spacing;let y=i.nearest(l,h,s.idx),_=i.local(y,l,h),v=i.hwA[y]-1;if(Math.abs(_.lat)>v){let E=Math.sign(_.lat)*v-_.lat;l+=i.rx[y]*E,h+=i.rz[y]*E}}}let d=pe(Math.atan2(l-s.pos.x,h-s.pos.z)-s.yaw);r.steer=At(-d*2.8,-1,1),r.gas=Math.abs(d)<(s.br?1.2:.45)||s.spd<(s.br?8:22),r.brake=!1,r.drift=!1;let u=Math.abs(e.curv[At(c+a,0,e.N-1)]||0);return s.br&&u>.02&&s.spd>24&&(r.gas=!1),r.item=!!s.br&&s.nitro>=1&&s.boostT<=0&&u<.008&&Math.abs(d)<.12&&Math.random()<t*.6&&!s.prevItem&&!s.item,r}};Bu(Bo,"scChance",null);var us=Bo;function vp(n,t){let e=Math.round((10+Math.abs(n.spd)*.5)/t.spacing),i=t.wrap(n.idx+e),s=Math.atan2(t.px[i]-n.pos.x,t.pz[i]-n.pos.z);return{steer:At(-pe(s-n.yaw)*2.4,-1,1)}}var Vv=`
attribute float size;
attribute vec4 col;
varying vec4 vCol;
uniform float scale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(size * scale / max(0.5, -mv.z), scale * 0.22);
  gl_Position = projectionMatrix * mv;
}`,Wv=`
uniform sampler2D map;
varying vec4 vCol;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  gl_FragColor = vec4(vCol.rgb, vCol.a * t.a);
}`,zo=class{constructor(t,e){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.life=new Float32Array(t),this.ml=new Float32Array(t),this.sz=new Float32Array(t),this.grow=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let i=new Ht;this.aPos=new Ft(new Float32Array(t*3),3).setUsage(os),this.aSize=new Ft(new Float32Array(t),1).setUsage(os),this.aCol=new Ft(new Float32Array(t*4),4).setUsage(os),i.setAttribute("position",this.aPos),i.setAttribute("size",this.aSize),i.setAttribute("col",this.aCol),this.mat=new Re({uniforms:{map:{value:zr()},scale:{value:400}},vertexShader:Vv,fragmentShader:Wv,transparent:!0,depthWrite:!1,blending:e?fi:In}),this.points=new Li(i,this.mat),this.points.frustumCulled=!1,this.additive=e}emit(t,e,i,s,r,a,o,c,l,h={}){if(this.n>=this.max)return;let d=this.n++;this.p.set([t,e,i],d*3),this.v.set([s,r,a],d*3);let u=typeof o=="number"?new ut(o):o;this.c.set([u.r,u.g,u.b],d*3),this.life[d]=l,this.ml[d]=l,this.sz[d]=c,this.grow[d]=h.grow||0,this.grav[d]=h.grav||0,this.drag[d]=h.drag||0}update(t){let e=0;for(let a=0;a<this.n;a++){let o=this.life[a]-t;if(o<=0)continue;let c=a*3,l=e*3,h=Math.max(0,1-this.drag[a]*t);this.v[c]*=h,this.v[c+1]=this.v[c+1]*h-this.grav[a]*t,this.v[c+2]*=h,this.p[l]=this.p[c]+this.v[c]*t,this.p[l+1]=this.p[c+1]+this.v[c+1]*t,this.p[l+2]=this.p[c+2]+this.v[c+2]*t,this.v[l]=this.v[c],this.v[l+1]=this.v[c+1],this.v[l+2]=this.v[c+2],this.c[l]=this.c[c],this.c[l+1]=this.c[c+1],this.c[l+2]=this.c[c+2],this.life[e]=o,this.ml[e]=this.ml[a],this.sz[e]=this.sz[a]+this.grow[a]*t,this.grow[e]=this.grow[a],this.grav[e]=this.grav[a],this.drag[e]=this.drag[a],e++}this.n=e;let i=this.aPos.array,s=this.aSize.array,r=this.aCol.array;for(let a=0;a<e;a++){i[a*3]=this.p[a*3],i[a*3+1]=this.p[a*3+1],i[a*3+2]=this.p[a*3+2],s[a]=this.sz[a];let o=this.life[a]/this.ml[a];r[a*4]=this.c[a*3],r[a*4+1]=this.c[a*3+1],r[a*4+2]=this.c[a*3+2],r[a*4+3]=this.additive?o:o*.42}this.points.geometry.setDrawRange(0,e),this.aPos.needsUpdate=this.aSize.needsUpdate=this.aCol.needsUpdate=!0}},Ho=class{constructor(t,e){let i=e==="niedrig"?.4:1;this.glow=new zo(Math.round(2500*i),!0),this.smoke=new zo(Math.round(1500*i),!1),this.rate=i,t.add(this.glow.points),t.add(this.smoke.points)}setScale(t){this.glow.mat.uniforms.scale.value=t*.9,this.smoke.mat.uniforms.scale.value=t*.9}spark(t,e,i,s,r,a,o,c=.35,l=.35){Math.random()<this.rate&&this.glow.emit(t,e,i,s,r,a,o,c,l,{grav:9,drag:2})}fire(t,e,i,s,r,a,o,c=.6,l=.25){Math.random()<this.rate&&this.glow.emit(t,e,i,s,r,a,o,c,l,{grow:-1.5,drag:3})}dust(t,e,i,s,r,a,o,c=1,l=.8){Math.random()<this.rate&&this.smoke.emit(t,e,i,s,r,a,o,c,l,{grow:1.4,drag:2.5,grav:-.5})}explode(t,e,i,s=16752688){for(let r=0;r<50;r++){let a=Math.random()*Math.PI*2,o=Math.random()*Math.PI/2,c=6+Math.random()*14;this.glow.emit(t,e+.5,i,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%3?s:16777130,.7+Math.random()*.6,.5+Math.random()*.3,{grav:6,drag:2.5,grow:-1})}for(let r=0;r<30;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*5;this.smoke.emit(t,e+.5,i,Math.cos(a)*o,2+Math.random()*3,Math.sin(a)*o,11579568,1.2,.9,{grow:1.8,drag:1.5,grav:-1})}}burst(t,e,i,s){for(let r=0;r<26;r++){let a=Math.random()*Math.PI*2,o=Math.random()*1.2,c=4+Math.random()*6;this.glow.emit(t,e,i,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%2?s:16777215,.6+Math.random()*.4,.45,{drag:3,grow:-.8})}}update(t){this.glow.update(t),this.smoke.update(t)}};var Go=class{constructor(t,e=1600){this.max=e,this.next=0;let i=new Ht;this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let s=new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;s.set([a,a+1,a+2,a+1,a+3,a+2],r*6)}i.setAttribute("position",new Ft(this.pos,3).setUsage(os)),i.setAttribute("color",new Ft(this.col,4).setUsage(os)),i.setIndex(new Ft(s,1)),this.mesh=new K(i,new Rt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last=new Map,this.dirty=!1}add(t,e,i,s,r,a=1118481,o=.32){let c=this.last.get(t);if(!c){this.last.set(t,{x:e,y:i,z:s});return}let l=e-c.x,h=s-c.z,d=Math.hypot(l,h);if(d<.45)return;if(d>4){this.last.set(t,{x:e,y:i,z:s});return}let u=-h/d*o/2,p=l/d*o/2,x=this.next;this.next=(this.next+1)%this.max;let g=x*12,f=(c.y+i)/2+.035;this.pos.set([c.x-u,f,c.z-p,c.x+u,f,c.z+p,e-u,f,s-p,e+u,f,s+p],g);let m=new ut(a);for(let y=0;y<4;y++)this.col.set([m.r,m.g,m.b,r],x*16+y*4);this.last.set(t,{x:e,y:i,z:s}),this.dirty=!0}cut(t){this.last.delete(t)}update(){if(!this.dirty)return;let t=this.mesh.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,this.dirty=!1}};var Vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xv=new Xs(-1,1,1,-1,0,1),_h=class extends Ht{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},$v=new _h,Bn=class{constructor(t){this._mesh=new K($v,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nr=class extends Si{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qi.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Bn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zr=class extends Si{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wo=class extends Si{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var jr=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Et);this._width=i.width,this._height=i.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(Vo),this.copyPass.material.blending=Ji,this.clock=new To}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zr!==void 0&&(a instanceof Zr?i=!0:a instanceof Wo&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jr=class extends Si{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ut}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var bp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var sr=class n extends Si{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,a,{type:pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Ve(r,a,{type:pi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Ve(r,a,{type:pi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=bp;this.highPassUniforms=Qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Vo;this.copyUniforms=Qi.clone(h.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ut,this.oldClearAlpha=1,this.basic=new Rt,this.fsQuad=new Bn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};sr.BlurDirectionX=new Et(1,0);sr.BlurDirectionY=new Et(0,1);var Mp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kr=class extends Si{constructor(){super();let t=Mp;this.uniforms=Qi.clone(t.uniforms),this.material=new Mo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Bn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ur?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xo=new Map;function Sp(n){if(!n||!(n.isMeshStandardMaterial||n.isMeshPhysicalMaterial))return n;if(Xo.has(n.uuid))return Xo.get(n.uuid);let t=new yn({color:n.color.clone().multiplyScalar(n.metalness>.6?.8:1),map:n.map,emissive:n.emissive,emissiveMap:n.emissiveMap,emissiveIntensity:n.emissiveIntensity,vertexColors:n.vertexColors,transparent:n.transparent,opacity:n.opacity,alphaTest:n.alphaTest,side:n.side,flatShading:n.flatShading,depthWrite:n.depthWrite,polygonOffset:n.polygonOffset,polygonOffsetFactor:n.polygonOffsetFactor,polygonOffsetUnits:n.polygonOffsetUnits}),e={};return t.color.getHSL(e),t.color.setHSL(e.h,Math.min(1,e.s*.96),e.l),Xo.set(n.uuid,t),t}function nn(n){n.traverse(t=>{!t.isMesh&&!t.isInstancedMesh||(Array.isArray(t.material)?t.material=t.material.map(Sp):t.material=Sp(t.material),t.castShadow=!1)})}function Ep(){Xo.clear()}function Tp(){return new nr({uniforms:{tDiffuse:{value:null},res:{value:new Et(320,240)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`})}var Sn=new Set,Mn=new Set,qi=null,ar=null,wp=null,yh=0;function qv(n){return n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA")}window.addEventListener("keydown",n=>{if(qi){n.preventDefault(),n.stopPropagation(),n.code==="Escape"?zn(null):n.code==="Delete"?zn(""):ar!=="pad"&&zn(n.code);return}qv(n)||(Sn.has(n.code)||Mn.add(n.code),Sn.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(n.code)&&document.body.classList.contains("racing")&&n.preventDefault())},!0);window.addEventListener("keyup",n=>Sn.delete(n.code));window.addEventListener("blur",()=>Sn.clear());window.addEventListener("mousedown",n=>{let t="Mouse"+n.button;if(qi&&ar!=="pad"&&performance.now()-yh>250){n.preventDefault(),n.stopPropagation(),or=!0,setTimeout(()=>or=!1,350),zn(t);return}Sn.has(t)||Mn.add(t),Sn.add(t)},!0);window.addEventListener("mouseup",n=>Sn.delete("Mouse"+n.button));var or=!1;window.addEventListener("click",n=>{or&&(or=!1,n.preventDefault(),n.stopPropagation())},!0);window.addEventListener("auxclick",n=>{or&&(or=!1,n.preventDefault(),n.stopPropagation())},!0);window.addEventListener("wheel",n=>{let t=n.deltaY<0?"WheelUp":"WheelDown";if(qi&&ar!=="pad"){zn(t);return}Mn.add(t)},{passive:!0});window.addEventListener("contextmenu",n=>{(document.body.classList.contains("racing")||qi)&&n.preventDefault()});function zn(n){let t=qi;qi=null,ar=null,Sn.clear(),Mn.clear(),t&&t(n)}var ui={left:!1,right:!1,drift:!1,item:!1,brake:!1,gas:!1,steer:0},vh=[["gas","Gas"],["brake","Bremse / R\xFCckw\xE4rts"],["left","Links lenken"],["right","Rechts lenken"],["drift","Drift / Springen"],["item","Nitro / Item"],["pause","Pause"]],bh=[["kb","Tastatur & Maus"],["kb1","Splitscreen links"],["kb2","Splitscreen rechts"],["pad","Controller"]],$o={kb:{gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],drift:["Space","ShiftLeft","ShiftRight"],item:["KeyE","ControlLeft","Enter"],pause:["Escape","KeyP"]},kb1:{gas:["KeyW"],brake:["KeyS"],left:["KeyA"],right:["KeyD"],drift:["Space"],item:["KeyE","KeyQ"],pause:["Escape"]},kb2:{gas:["ArrowUp"],brake:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],drift:["ShiftRight","Minus"],item:["Enter","ControlRight"],pause:["Backspace"]},pad:{gas:["B0","B7"],brake:["B1","B6"],left:["A0-","B14"],right:["A0+","B15"],drift:["B5","B3"],item:["B4","B2"],pause:["B9"]}},qo=3;function Yo(n){return JSON.parse(JSON.stringify(n))}function Mh(n){let t=Yo($o);if(n&&typeof n=="object"){for(let e in t)if(n[e])for(let i in t[e])Array.isArray(n[e][i])&&(t[e][i]=n[e][i].filter(s=>typeof s=="string").slice(0,qo))}return t}var Yv=["A","B","X","Y","LB","RB","LT","RT","Back","Start","L3","R3","Kreuz \u2191","Kreuz \u2193","Kreuz \u2190","Kreuz \u2192","Home"],Ap={Space:"Leertaste",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Enter:"Enter",NumpadEnter:"Num-Enter",Escape:"Esc",Backspace:"R\xFCcktaste",Tab:"Tab",CapsLock:"Feststell",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Minus:"\xDF / -",Period:".",Comma:",",Slash:"- (CH)",Backquote:"\xA7",Mouse0:"Maus links",Mouse1:"Maus Mitte",Mouse2:"Maus rechts",Mouse3:"Maus Taste 4",Mouse4:"Maus Taste 5",WheelUp:"Mausrad \u2191",WheelDown:"Mausrad \u2193"};function Qr(n){if(!n)return"\u2013";if(Ap[n])return Ap[n];if(n.startsWith("Key"))return n.slice(3);if(n.startsWith("Digit"))return n.slice(5);if(n.startsWith("Numpad"))return"Num "+n.slice(6);if(/^B\d+$/.test(n))return Yv[+n.slice(1)]||"Knopf "+n.slice(1);let t=/^A(\d+)([+-])$/.exec(n);if(t){let e=+t[1],i=t[2],s=e<2?"L-Stick":e<4?"R-Stick":"Achse "+e,r=e%2===0?i==="-"?"\u2190":"\u2192":i==="-"?"\u2191":"\u2193";return e<4?`${s} ${r}`:`${s} ${i}`}return n}function rr(){return(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).filter(Boolean)}function Zv(n){return(navigator.getGamepads?navigator.getGamepads()[n]:null)||null}function Rp(n){return n==="WheelUp"||n==="WheelDown"?Mn.has(n)?1:0:Sn.has(n)||Mn.has(n)?1:0}function Cp(n,t){if(!n)return 0;if(t[0]==="B"){let r=n.buttons[+t.slice(1)];return r?r.pressed?Math.max(r.value,.8):r.value>.25?r.value:0:0}let e=/^A(\d+)([+-])$/.exec(t);if(!e)return 0;let i=n.axes[+e[1]]||0,s=e[2]==="+"?i:-i;return s>.2?Math.min(1,(s-.2)/.7):0}var ue={autoGas:!1,bindings:Yo($o),setBindings(n){this.bindings=Mh(n)},_fromProfile(n,t){let e=this.bindings[n],i=s=>Math.max(0,...(e[s]||[]).map(t));return{steer:i("right")-i("left"),gas:i("gas")>.3,brake:i("brake")>.3,drift:i("drift")>.3,item:i("item")>.3,pause:i("pause")>.5}},read(n){let t={steer:0,gas:!1,brake:!1,drift:!1,item:!1,pause:!1},e=i=>{i&&(Math.abs(i.steer)>Math.abs(t.steer)&&(t.steer=i.steer),t.gas=t.gas||i.gas,t.brake=t.brake||i.brake,t.drift=t.drift||i.drift,t.item=t.item||i.item,t.pause=t.pause||i.pause)};if(n==="any"){e(this._fromProfile("kb",Rp));for(let i of rr())e(this._fromProfile("pad",s=>Cp(i,s)));e(this.readTouch())}else if(n==="kb1"||n==="kb2"||n==="kb")e(this._fromProfile(n,Rp));else if(n&&n.startsWith("gp")){let i=Zv(+n.slice(2));i&&e(this._fromProfile("pad",s=>Cp(i,s)))}else n==="touch"&&e(this.readTouch());return t.steer=Math.max(-1,Math.min(1,t.steer)),this.autoGas&&n==="any"&&!t.brake&&(t.gas=!0),t},readTouch(){let n=ui.steer;return ui.left&&(n=-1),ui.right&&(n=1),ui.left&&ui.right&&(n=0),{steer:n,gas:ui.gas,brake:ui.brake,drift:ui.drift,item:ui.item,pause:!1}},pollJoin(){let n=[];for(let t of["kb1","kb2"]){let e=this.bindings[t];[...e.drift,...e.item].some(i=>Mn.has(i))&&n.push(t)}for(let t of rr()){let e=t.buttons[0]&&t.buttons[0].pressed,i="gp"+t.index;e&&!this._padPrev[i]&&n.push(i),this._padPrev[i]=e}return n},joinHint(n){let t=this.bindings[n];return Qr(t.drift[0]||t.item[0])},_padPrev:{},pollEdge(n){let t=this.read(n),e=this._edge[n]||{},i={left:t.steer<-.5&&!(e.steer<-.5),right:t.steer>.5&&!(e.steer>.5),ok:(t.drift||t.gas)&&!(e.drift||e.gas),back:t.brake&&!e.brake,pause:t.pause&&!e.pause};return this._edge[n]=t,i},_edge:{},pressed(n){return Mn.has(n)},endFrame(){Mn.clear()},hasPads(){return rr().length>0},padList(){return rr().map(n=>"gp"+n.index)},capture(n,t){qi=t,ar=n,yh=performance.now(),wp=rr().map(e=>({axes:e.axes.slice(),buttons:e.buttons.map(i=>i.pressed)}))},cancelCapture(){qi&&zn(null)},get capturing(){return!!qi},pollCapture(){!qi||ar!=="pad"||performance.now()-yh<200||rr().forEach((n,t)=>{if(!qi)return;let e=wp[t]||{axes:[],buttons:[]};for(let i=0;i<n.buttons.length;i++){if(n.buttons[i].pressed&&!e.buttons[i]){zn("B"+i);return}n.buttons[i].pressed||(e.buttons[i]=!1)}for(let i=0;i<n.axes.length;i++){let s=n.axes[i]-(e.axes[i]||0);if(Math.abs(s)>.65&&Math.abs(n.axes[i])>.6){zn("A"+i+(n.axes[i]>0?"+":"-"));return}}})}};var Ot=null,Zo,sn,Hn,ta,jo=new Map,Jo=new Map,Sh={};function jv(n){let t=atob(n.slice(n.indexOf(",")+1)),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer}var Jv={click:["klick",.6],select:["klick",.8],boom:["explosion",1],bombe:["bombe",1],rocket:["abschuss",.8],throw:["abschuss",.6,1.25],shieldbreak:["funke",1],drift3:["funke",.45,1.2],box:["itembox",.55],star:["itembox",.8,1.2],drop:["oel",.9],lose:["verloren",.8]},Ko=null,oe={volSfx:.8,volMusic:.5,init(){if(Ot){Ot.state==="suspended"&&Ot.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ot=new n,Zo=Ot.createGain(),Zo.gain.value=.9,Zo.connect(Ot.destination);let t=Ot.createDynamicsCompressor();t.connect(Zo),sn=Ot.createGain(),sn.gain.value=this.volSfx,sn.connect(t),Hn=Ot.createGain(),Hn.gain.value=this.volMusic*.5,Hn.connect(t);let e=window.RACER_SOUNDS||{};for(let s in e)try{Ot.decodeAudioData(jv(e[s]),r=>{Sh[s]=r},()=>{})}catch{}ta=Ot.createBuffer(1,Ot.sampleRate*1.5,Ot.sampleRate);let i=ta.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1},setVolumes(n,t){this.volSfx=n,this.volMusic=t,sn&&(sn.gain.value=n),Hn&&(Hn.gain.value=t*.5)},get ready(){return!!Ot},tone(n,t,e="square",i=.2,s=0,r=0){if(!Ot)return;let a=Ot.currentTime+r,o=Ot.createOscillator(),c=Ot.createGain();o.type=e,o.frequency.setValueAtTime(n,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(20,n+s),a+t),c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(c),c.connect(sn),o.start(a),o.stop(a+t+.02)},noise(n,t=.3,e=2e3,i=300,s=0,r="lowpass"){if(!Ot)return;let a=Ot.currentTime+s,o=Ot.createBufferSource();o.buffer=ta;let c=Ot.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(Math.max(30,i),a+n);let l=Ot.createGain();l.gain.setValueAtTime(t,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(c),c.connect(l),l.connect(sn),o.start(a),o.stop(a+n+.05)},sample(n,t,e=1){let i=Ot.createBufferSource();i.buffer=n,i.playbackRate.value=e*(.96+Math.random()*.08);let s=Ot.createGain();s.gain.value=t,i.connect(s),s.connect(sn),i.start()},play(n,t=1){if(!Ot)return;let e=Jv[n];if(e&&Sh[e[0]]){this.sample(Sh[e[0]],t*e[1],e[2]||1);return}let i=t;switch(n){case"click":this.tone(880,.06,"square",.08*i);break;case"select":this.tone(660,.07,"square",.08*i),this.tone(990,.1,"square",.08*i,0,.06);break;case"beep":this.tone(440,.25,"square",.2*i);break;case"go":this.tone(880,.6,"square",.22*i),this.tone(1320,.6,"sine",.12*i);break;case"box":[523,659,784,1047].forEach((s,r)=>this.tone(s,.12,"triangle",.14*i,0,r*.05));break;case"item":this.tone(1200,.08,"square",.1*i);break;case"boost":this.noise(.6,.35*i,400,4e3,0,"bandpass"),this.tone(200,.5,"sawtooth",.12*i,500);break;case"spin":this.tone(600,.6,"square",.15*i,-450),this.noise(.4,.2*i,3e3,400);break;case"boom":case"bombe":this.noise(1,.7*i,1200,60),this.tone(90,.7,"sine",.5*i,-60);break;case"land":this.tone(180,.15,"sine",.2*i,-80),this.noise(.15,.25*i,900,200);break;case"trick":this.noise(.35,.25*i,500,3500,0,"bandpass"),this.tone(600,.25,"triangle",.12*i,600);break;case"shield":[880,1175,1568].forEach((s,r)=>this.tone(s,.3,"sine",.1*i,0,r*.06));break;case"shieldbreak":this.noise(.3,.3*i,6e3,1500,0,"highpass");break;case"star":[523,659,784,1047,1319,1568].forEach((s,r)=>this.tone(s,.1,"square",.1*i,0,r*.04));break;case"drift1":this.tone(1400,.1,"sine",.12*i);break;case"drift2":this.tone(1700,.1,"sine",.12*i);break;case"drift3":this.tone(2100,.14,"sine",.14*i);break;case"wall":this.noise(.18,.4*i,800,100);break;case"rocket":this.noise(.8,.3*i,600,3e3,0,"bandpass");break;case"drop":this.tone(300,.12,"sine",.15*i,-150);break;case"throw":this.tone(500,.2,"triangle",.15*i,300);break;case"lap":this.tone(784,.15,"square",.15*i),this.tone(1047,.25,"square",.15*i,0,.15);break;case"final":[659,784,1047,1319].forEach((s,r)=>this.tone(s,.18,"square",.15*i,0,r*.12));break;case"finish":[523,659,784,1047,784,1047,1319].forEach((s,r)=>this.tone(s,.22,"square",.14*i,0,r*.13));break;case"lose":[392,370,349,330].forEach((s,r)=>this.tone(s,.3,"triangle",.15*i,0,r*.2));break}},engine(n,t,e,i=1,s=[1,1,.502]){if(!Ot)return;let r=jo.get(n);if(!r){let p=Ot.createOscillator(),x=Ot.createOscillator();p.type="sawtooth",x.type="square";let g=Ot.createBiquadFilter();g.type="lowpass",g.frequency.value=800;let f=Ot.createGain();f.gain.value=0,p.connect(g),x.connect(g),g.connect(f),f.connect(sn),p.start(),x.start(),r={o1:p,o2:x,f:g,g:f},jo.set(n,r)}let a=Ot.currentTime,o=Math.abs(t),c=[8,15,22,29,37,80],l=0,h=0;for(;h<c.length-1&&o>c[h];)l=c[h],h++;let d=Math.min(1,(o-l)/(c[h]-l)),u=(58+(h===0?d:.4+.6*d)*118+h*5+(e?34:0))*s[0];r.o1.frequency.setTargetAtTime(u,a,.06),r.o2.frequency.setTargetAtTime(u*s[2],a,.06),r.f.frequency.setTargetAtTime((480+o*38)*s[1],a,.05),r.g.gain.setTargetAtTime(.045*i,a,.08)},squeal(n,t){if(!Ot)return;let e=Jo.get(n);if(!e){if(t<=0)return;let s=Ot.createBufferSource();s.buffer=ta,s.loop=!0;let r=Ot.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=5;let a=Ot.createBiquadFilter();a.type="peaking",a.frequency.value=2600,a.gain.value=8;let o=Ot.createGain();o.gain.value=0,s.connect(r),r.connect(a),a.connect(o),o.connect(sn),s.start(),e={s,f:r,g:o},Jo.set(n,e)}let i=Ot.currentTime;e.g.gain.setTargetAtTime(.16*t,i,.06),e.f.frequency.setTargetAtTime(1500+t*500+Math.random()*120,i,.05)},stopEngines(){for(let n of Jo.values())try{n.s.stop(),n.g.disconnect()}catch{}Jo.clear();for(let n of jo.values())try{n.o1.stop(),n.o2.stop(),n.g.disconnect()}catch{}jo.clear()},startMusic(n="race",t=140){if(!Ot)return;this.stopMusic();let e={meadow:[[48,0],[53,0],[55,0],[52,1]],desert:[[50,1],[50,1],[55,0],[53,0]],snow:[[45,1],[53,0],[48,0],[52,1]],city:[[45,1],[41,0],[48,0],[43,0]],menu:[[48,0],[45,1],[53,0],[55,0]],beach:[[53,0],[50,1],[46,0],[48,0]],jungle:[[45,1],[48,0],[43,0],[45,1]],volcano:[[40,1],[43,0],[38,0],[41,1]],space:[[44,1],[49,0],[46,0],[51,0]]}[n]||[[48,0],[53,0],[55,0],[52,1]],i=d=>440*Math.pow(2,(d-69)/12),s=60/t/4,r=0,a=Ot.currentTime+.1,o=(d,u,p,x,g)=>{let f=Ot.createOscillator(),m=Ot.createGain();f.type=x,f.frequency.value=d,m.gain.setValueAtTime(g,u),m.gain.exponentialRampToValueAtTime(.001,u+p),f.connect(m),m.connect(Hn),f.start(u),f.stop(u+p+.02)},c=(d,u)=>{let p=Ot.createBufferSource();p.buffer=ta;let x=Ot.createBiquadFilter();x.type="highpass",x.frequency.value=7e3;let g=Ot.createGain();g.gain.setValueAtTime(u,d),g.gain.exponentialRampToValueAtTime(.001,d+.05),p.connect(x),x.connect(g),g.connect(Hn),p.start(d,Math.random()),p.stop(d+.06)},l=d=>{let u=Ot.createOscillator(),p=Ot.createGain();u.frequency.setValueAtTime(150,d),u.frequency.exponentialRampToValueAtTime(40,d+.15),p.gain.setValueAtTime(.5,d),p.gain.exponentialRampToValueAtTime(.001,d+.2),u.connect(p),p.connect(Hn),u.start(d),u.stop(d+.22)},h=()=>{for(;a<Ot.currentTime+.12;){let d=Math.floor(r/16)%4,u=r%16,[p,x]=e[d],g=x?3:4;u%4===0&&l(a),u%2===1&&c(a,.05),u%2===0&&o(i(p-12+(u%8===6?12:0)),a,s*1.6,"triangle",.22);let f=[0,g,7,12,7,g,0,7];(n!=="menu"||u%2===0)&&o(i(p+12+f[u%8]),a,s*.9,"square",.035),(u===0||u===10)&&o(i(p+24+(u?7:g)),a,s*5,"sine",.05),a+=s,r++}};Ko=setInterval(h,30),h()},stopMusic(){Ko&&clearInterval(Ko),Ko=null}};var Pp={cup:'<path d="M6 3h12v3h3v2a5 5 0 0 1-5 5h-.3A6 6 0 0 1 13 15.7V18h3v3H8v-3h3v-2.3A6 6 0 0 1 8.3 13H8a5 5 0 0 1-5-5V6h3V3zm0 5V6H5v2a3 3 0 0 0 1 2.2zm12 0v2.2A3 3 0 0 0 19 8V6h-1z"/>',flag:'<path d="M5 2h2v20H5z"/><path d="M8 3h13v10H8z" opacity=".25"/><path d="M8 3h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 5.5h3.25V8h-3.25zm6.5 0H21V8h-3.25zM8 8h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 10.5h3.25V13h-3.25zm6.5 0H21V13h-3.25z"/>',watch:'<path d="M9 1h6v2H9z"/><path d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6z"/><path d="M11 8h2v5.2l3.4 2-1 1.7L11 14.3z"/><path d="M18.6 4.4l1.4-1.4 1.4 1.4L20 5.8z"/>',pad:'<path d="M7 6h10a5 5 0 0 1 4.9 4l1 5.4a3 3 0 0 1-5.2 2.5L15.6 16H8.4l-2.1 1.9a3 3 0 0 1-5.2-2.5L2.1 10A5 5 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9zm9.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-2 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>',globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.2-4 8 8 0 0 1 4.2 4zM12 4.1c.8 1 1.5 2.4 1.9 3.9h-3.8c.4-1.5 1.1-2.9 1.9-3.9zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.2 4 8 8 0 0 1-4.2-4zm3-8h-3a8 8 0 0 1 4.2-4 15 15 0 0 0-1.2 4zM12 19.9c-.8-1-1.5-2.4-1.9-3.9h3.8c-.4 1.5-1.1 2.9-1.9 3.9zM14.3 14H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.4 6a15 15 0 0 0 1.2-4h3a8 8 0 0 1-4.2 4zm1.6-6a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/>',wrench:'<path d="M21.6 6.3l-3.4 3.4-2.9-.9-.9-2.9 3.4-3.4A6 6 0 0 0 10.4 10L2.6 17.8a2.3 2.3 0 0 0 3.3 3.3l7.8-7.8a6 6 0 0 0 7.9-7z"/>',gear:'<path d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7c.1.6.1 1.3 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-2.9 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" transform="translate(0 1)"/>',full:'<path d="M3 3h7v2.5H5.5V10H3zm11 0h7v7h-2.5V5.5H14zM3 14h2.5v4.5H10V21H3zm15.5 0H21v7h-7v-2.5h4.5z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',back:'<path d="M10 5L3 12l7 7 1.8-1.8L7.6 13.3H21v-2.6H7.6l4.2-3.9z"/>',check:'<path d="M9.5 16.2L5 11.7l-1.8 1.8 6.3 6.3L21 8.3l-1.8-1.8z"/>',dice:'<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.5 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',reset:'<path d="M12 4a8 8 0 1 1-7.7 10h2.6A5.5 5.5 0 1 0 12 6.5V9L7.5 5.3 12 1.5z"/>',home:'<path d="M12 3l10 8.5-1.6 1.9L19 12.2V21h-5.5v-6h-3v6H5v-8.8l-1.4 1.2L2 11.5z"/>',close:'<path d="M6.2 4.4L12 10.2l5.8-5.8 1.8 1.8-5.8 5.8 5.8 5.8-1.8 1.8-5.8-5.8-5.8 5.8-1.8-1.8 5.8-5.8-5.8-5.8z"/>',plus:'<path d="M10.7 4h2.6v6.7H20v2.6h-6.7V20h-2.6v-6.7H4v-2.6h6.7z"/>',copy:'<path d="M8 2h11a2 2 0 0 1 2 2v13h-2.5V4.5H8zM5 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm.5 2.5v11h9v-11z"/>',arrowL:'<path d="M15.5 4L7.5 12l8 8 1.8-1.8L11.1 12l6.2-6.2z"/>',arrowR:'<path d="M8.5 4l8 8-8 8-1.8-1.8 6.2-6.2-6.2-6.2z"/>',turbo:'<path d="M13 2s1 3.5-1.6 6.2C9.3 10.4 7 12 7 15.5A5 5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.6c0-2.7-1.4-4-2-6.4-.4 1.7-1 2.5-2 3 .7-3.4-.2-7-.5-10z" fill="#ff7a1a"/><path d="M12.2 12.5c.3 1.4 1.7 2.2 1.7 3.9a2.1 2.1 0 0 1-4.2.1c0-1.6 1.6-2.5 2.5-4z" fill="#ffe14a"/>',oil:'<path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" fill="#15131c" stroke="#fff" stroke-width="1.2"/><path d="M9 14.5c0 1.6 1 2.8 2.4 3.2" fill="none" stroke="#7d6bff" stroke-width="1.6" stroke-linecap="round"/>',rocket:'<path d="M20.5 3.5s-5.6-.6-9.6 3.4L8 9.8 4 10.5 2.5 12l4.1 1.5 3.9 3.9L12 21.5l1.5-1.5.7-4 2.9-2.9c4-4 3.4-9.6 3.4-9.6z" fill="#f2f2f2"/><circle cx="15.2" cy="8.8" r="2" fill="#2f6bff"/><path d="M6.6 13.5l3.9 3.9-1.6 1.6c-1.6 1.6-5.4 2.5-5.4 2.5s.9-3.8 2.5-5.4z" fill="#ff7a1a"/><path d="M20.5 3.5l-2.6.2 2.4 2.4z" fill="#e23b2e"/>',bomb:'<circle cx="10.5" cy="13.5" r="7.5" fill="#1d1f25" stroke="#fff" stroke-width="1"/><path d="M14.8 6.5l2-2 2.2 2.2-2 2z" fill="#888"/><path d="M18 5.2c.6-1.4 1.8-2 3-1.7" fill="none" stroke="#c8a060" stroke-width="1.4"/><circle cx="21.2" cy="3.4" r="1.4" fill="#ffd23a"/><circle cx="8" cy="11" r="1.8" fill="#fff" opacity=".35"/>',shield:'<path d="M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z" fill="#3ae0ff"/><path d="M12 4.6l5.6 2.1V11c0 3.7-2.3 6.9-5.6 8.4z" fill="#1b8fb8"/>',star:'<path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z" fill="#ffd23a" stroke="#b37a00" stroke-width="1"/><circle cx="9.6" cy="11" r="1" fill="#3a2a00"/><circle cx="14.4" cy="11" r="1" fill="#3a2a00"/>'};function Lt(n,t=""){let e=/fill=/.test(Pp[n]);return`<svg class="ic ${t}" viewBox="0 0 24 24" ${e?"":'fill="currentColor"'} aria-hidden="true">${Pp[n]||""}</svg>`}var Eh={turbo:"turbo",turbo3:"turbo",oil:"oil",rocket:"rocket",bomb:"bomb",shield:"shield",star:"star"};var Ip=Object.keys(Vf),Kv={standard:[1,1,.502],formel:[1.55,1.7,1.005],rakete:[1.3,1.5,1.5],flitzer:[1.18,1.15,.502],sport:[.9,.95,.75],luxus:[.76,.8,.502],buggy:[.82,.9,.67],panzer:[.62,.7,.502]},Qo=class{constructor(t,e){var r;this.game=t,this.opts=e,this.mode=e.mode,this.def=ki.find(a=>a.id===e.trackId),this.theme=js[this.def.theme],this.cc=e.cc||100,this.itemsOn=!!e.items&&e.mode!=="tt",this.ccSpeed=On[this.cc].speed,this.laps=this.def.closed===!1?1:e.laps||this.def.laps,this.net=e.net||null,this.time=0,this.clock=0,this.phase="intro",this.phaseT=0,this.started=!1,this.paused=!1,this.ended=!1;let i=this.scene=new mi;i.fog=this.retro&&!this.theme.night?new Pi(this.theme.sky[2],this.theme.fogNear*.22,this.theme.fogFar*.34):new Pi(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.retro=t.settings.style!=="modern",this.track=new Oo(this.def,t.settings.quality,this.retro),i.add(this.track.group),this.particles=new Ho(i,t.settings.quality),this.skids=new Go(i,t.settings.quality==="niedrig"?700:1800),this.karts=[],this.locals=[];let s=[];if(this.mode==="online")e.onlineKarts.forEach((a,o)=>{let c=ae.find(p=>p.id===a.char)||ae[0],l=a.owner===e.myPid,h=a.owner==="ai",d=l||h&&this.net.isHost,u=new Yr(c,{id:a.kid,name:a.name,ai:h,local:d,number:o+1,playerIndex:l?0:-1,cfg:a.cfg});u.human=!h,this.karts.push(u),l&&this.locals.push({kart:u,device:"any",idx:0}),h&&d&&(u.driver=new us(u,On[this.cc].ai),u.pace=1.03-o%7*.013)});else{let a=e.players,o=this.mode==="tt"?0:(r=e.aiCount)!=null?r:Math.max(0,8-a.length),c=new Set(a.map(u=>u.char)),l=ae.filter(u=>!c.has(u.id)),h=[],d=Array.from({length:o},(u,p)=>1.04-(o>1?p/(o-1):0)*.12+(Math.random()-.5)*.012).sort(()=>Math.random()-.5);for(let u=0;u<o;u++)h.push({ai:!0,ch:l[u%l.length],cfg:Co(),pace:d[u]});if(a.forEach((u,p)=>h.push({ai:!1,ch:ae.find(x=>x.id===u.char)||ae[0],p:u,i:p})),this.mode==="vs"&&a.length===1&&h.length>3){let u=h.pop();h.splice(2+Math.floor(Math.random()*(h.length-1)),0,u)}e.gridOrder&&h.sort((u,p)=>e.gridOrder.indexOf(u.ch.id)-e.gridOrder.indexOf(p.ch.id)),h.forEach((u,p)=>{let x=new Yr(u.ch,{ai:u.ai,name:u.ai?u.ch.name:u.p.name||u.ch.name,number:p+1,playerIndex:u.ai?-1:u.i,cfg:u.ai?u.cfg:u.p.cfg});u.ai&&(x.driver=new us(x,On[this.cc].ai*(.94+Math.random()*.08))),u.ai?x.pace=u.pace:this.locals.push({kart:x,device:u.p.device,idx:u.i}),this.karts.push(x)}),this.locals.sort((u,p)=>u.idx-p.idx)}if(this.karts.forEach((a,o)=>{a.place(this.track,this.track.gridSlot(o)),i.add(a.obj),a.onHit=c=>{this.sfx("spin",c),this.particles.burst(c.pos.x,c.pos.y+1,c.pos.z,16769354)},a.onShieldBreak=c=>this.sfx("shieldbreak",c),a.night=!!this.theme.night,a.onRing=(c,l)=>{let h=this.track.point(l.i,l.lat);for(let d=0;d<24;d++){let u=d/24*Math.PI*2;this.particles.fire(h.x,h.y+2.3,h.z,Math.cos(u)*6,Math.sin(u)*6,0,d%2?5232895:16777215,.6,.4)}if(c.local&&c.human){oe.play("box",.7);let d=this.locals.findIndex(u=>u.kart===c);d>=0&&this.msg(d,"+1 NITRO",.9)}},a.onBoost=c=>this.sfx("boost",c,null,.6),a.onDriftStage=(c,l)=>this.sfx("drift"+l,c),a.onTrick=c=>this.sfx("trick",c),a.onLand=(c,l)=>{l>6&&this.sfx("land",c,null,Math.min(1,l/14));let h=this.theme.ground==="snow"?16777215:this.theme.ground==="sand"?14266490:10132122;for(let d=0;d<14;d++){let u=Math.random()*Math.PI*2;this.particles.dust(c.pos.x+Math.cos(u),c.pos.y+.2,c.pos.z+Math.sin(u),Math.cos(u)*4,1,Math.sin(u)*4,h,1.1,.8)}},a.onWall=(c,l)=>{l>.25&&this.sfx("wall",c,null,l);for(let h=0;h<10;h++)this.particles.spark(c.pos.x,c.pos.y+.5,c.pos.z,(Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8,16765562,.3,.4)}}),this.items=new Fo(this),this.mode==="tt")for(let a of this.locals)a.kart.nitro=1;if(this.cams=this.locals.map(a=>({cam:new Le(70,1,.3,3500),kart:a.kart,yaw:a.kart.yaw,pos:new L,look:new L,fov:70,shake:0})),!this.cams.length){let a=new Le(70,1,.3,3500);this.cams.push({cam:a,kart:this.karts[0],yaw:0,pos:new L,look:new L,fov:70,shake:0})}this.mode==="tt"&&this._setupGhost(),this._buildHUD(),this.updateRanks(),this.retro&&(nn(i),nn(this.items.rocketProto),nn(this.items.bombProto),this.ghost&&this.ghost.root.traverse(a=>a.material&&(a.material.transparent=!0))),this.netAcc=0,oe.startMusic(this.def.theme,{city:150,space:156,volcano:148,beach:138}[this.def.theme]||142)}_setupGhost(){let t=this.locals[0].kart;this.ghostRec=[],this.ghostRecT=0;let e=ii("racer.ghost2."+this.def.id+(this.def.rev?"~"+this.def.rev:"")+"."+this.cc,null);if(this.ghostData=e,e&&e.frames&&e.frames.length){let i=ae.find(r=>r.id===e.char)||t.ch,s=hs(i,0,e.cfg);s.root.traverse(r=>{r.material&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.35,r.material.depthWrite=!1),r.castShadow=!1}),this.ghost=s,this.scene.add(s.root)}}_updateGhost(t){if(!this.started)return;let e=this.locals[0].kart;if(e.finished||(this.ghostRecT+=t,this.ghostRecT>=.05&&(this.ghostRecT-=.05,this.ghostRec.push([+e.pos.x.toFixed(2),+e.pos.y.toFixed(2),+e.pos.z.toFixed(2),+e.yaw.toFixed(3)]))),this.ghost){let i=this.ghostData.frames,s=this.time/.05,r=Math.min(i.length-2,Math.floor(s)),a=i[Math.max(0,r)],o=i[Math.max(0,r+1)]||a,c=At(s-r,0,1);if(!a)return;this.ghost.root.position.set(a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c,a[2]+(o[2]-a[2])*c),this.ghost.root.rotation.y=a[3]+pe(o[3]-a[3])*c,this.ghost.root.visible=s<i.length}}_buildHUD(){let t=this.hudRoot=document.createElement("div");t.className="hud-root",document.getElementById("hud").appendChild(t),this.huds=this.cams.map((e,i)=>{let s=document.createElement("div");s.className="hud"+(this.cams.length>1?" split":"")+(this.game.touchMode&&this.cams.length===1?" touch":""),s.innerHTML=`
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
        <div class="h-wrong">FALSCHE RICHTUNG</div>`,t.appendChild(s);let r=a=>s.querySelector(a);return{el:s,pos:r(".h-posn"),posS:r(".h-poss"),lap:r(".h-lap"),time:r(".h-time"),item:r(".h-itemicon"),itemBox:r(".h-item"),itemCount:r(".h-itemcount"),board:r(".h-board"),map:r(".h-map"),spd:r(".h-spdbar i"),nitro:[...s.querySelectorAll(".h-nitro i")],nitroBox:r(".h-nitro"),draft:r(".h-draft"),spdTxt:r(".h-speed span"),msg:r(".h-msg"),sub:r(".h-sub"),wrong:r(".h-wrong"),msgT:0,last:{}}}),this._buildMinimap()}_buildMinimap(){let t=this.track,e=t.bounds,i=180,r=(i-14*2)/Math.max(e.maxX-e.minX,e.maxZ-e.minZ),a=(i-(e.maxX-e.minX)*r)/2,o=(i-(e.maxZ-e.minZ)*r)/2;this.mapTf=(p,x)=>[a+(p-e.minX)*r,i-(o+(x-e.minZ)*r)];let c=document.createElement("canvas");c.width=c.height=i;let l=c.getContext("2d");l.lineJoin="round",l.lineCap="round";let h=()=>{l.beginPath();let p=t.closed?t.N:t.N-1;for(let x=0;x<=p;x+=2){let[g,f]=this.mapTf(t.px[x%t.N],t.pz[x%t.N]);x?l.lineTo(g,f):l.moveTo(g,f)}t.closed&&l.closePath()};for(let p of t.branches){l.beginPath();for(let x=0;x<p.N;x++){let[g,f]=this.mapTf(p.px[x],p.pz[x]);x?l.lineTo(g,f):l.moveTo(g,f)}l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=5,l.stroke(),l.strokeStyle="#f4c21c",l.lineWidth=2.2,l.stroke()}l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=11,h(),l.stroke(),l.strokeStyle="#f4f4f8",l.lineWidth=6,h(),l.stroke(),l.strokeStyle="#5a5e6e",l.lineWidth=3.5,h(),l.stroke();let[d,u]=this.mapTf(t.px[t.startIdx],t.pz[t.startIdx]);if(l.fillStyle="#fff",l.fillRect(d-4,u-4,8,8),!t.closed){let[p,x]=this.mapTf(t.px[t.finishIdx],t.pz[t.finishIdx]);for(let g=0;g<3;g++)for(let f=0;f<3;f++)l.fillStyle=(g+f)%2?"#111":"#fff",l.fillRect(p-6+g*4,x-6+f*4,4,4)}this.mapBase=c}_drawMap(t,e){let i=t.map.getContext("2d");i.clearRect(0,0,180,180),i.drawImage(this.mapBase,0,0);let s=this.karts.slice().sort((r,a)=>a.rank-r.rank);for(let r of s){let[a,o]=this.mapTf(r.pos.x,r.pos.z),c=r===e;i.fillStyle=r.ch.color,i.strokeStyle=c?"#fff":"#111",i.lineWidth=c?3:1.5,i.beginPath(),i.arc(a,o,c?7:5,0,Math.PI*2),i.fill(),i.stroke()}for(let r of this.items.rockets){let[a,o]=this.mapTf(r.pos.x,r.pos.z);i.fillStyle="#ff3030",i.fillRect(a-2,o-2,4,4)}if(this.ghost&&this.ghost.root.visible){let r=this.ghost.root.position,[a,o]=this.mapTf(r.x,r.z);i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.arc(a,o,5,0,Math.PI*2),i.stroke()}}msg(t,e,i=1.5,s=""){let r=this.huds[t];r&&(r.msg.textContent=e,r.msg.className="h-msg show "+s,r.msgT=i)}msgAll(t,e,i){this.huds.forEach((s,r)=>this.msg(r,t,e,i))}_updateHUD(t){this.hudTick=(this.hudTick||0)+1,this.cams.forEach((e,i)=>{let s=this.huds[i],r=e.kart,a=this.phase==="intro"?"hud-intro":"";s.last.intro!==a&&(s.last.intro=a,s.el.classList.toggle("intro",!!a)),s.msgT>0&&(s.msgT-=t,s.msgT<=0&&(s.msg.className="h-msg"));let o=(u,p,x,g="textContent")=>{s.last[u]!==x&&(s.last[u]=x,p[g]=x)};o("pos",s.pos,String(r.rank)),o("poscol",s.pos.parentNode,"h-pos r"+Math.min(r.rank,4),"className"),this.track.closed?o("lap",s.lap,`RUNDE ${r.lap}/${this.laps}`):o("lap",s.lap,r.finished?"ZIEL":`NOCH ${Math.max(0,Math.round((this.track.raceLen-r.progress)/10)*10)} M`),o("time",s.time,Mi(r.finished?r.finishTime:this.time));let c="",l="";r.roulette>0?c=Lt(Eh[Ip[Math.floor(this.clock*14)%Ip.length]]):r.item&&(c=Lt(Eh[r.item]),l=r.itemCount>1?"\xD7"+r.itemCount:""),o("item",s.item,c,"innerHTML"),o("itemc",s.itemCount,l),o("itemr",s.itemBox,"h-item"+(r.roulette>0?" spin":r.item?" full":""),"className"),!this.itemsOn&&!r.item?o("itemhide",s.itemBox.style,"none","display"):o("itemhide",s.itemBox.style,"","display");let h=Math.floor(r.nitro*20)/20;s.last.nitro!==h&&(s.last.nitro=h,s.nitro.forEach((u,p)=>{u.style.width=At(h-p,0,1)*100+"%",u.parentNode.className=h>=p+1?"full":""})),o("nitrob",s.nitroBox,"h-nitro"+(r.nitroT>0?" on":""),"className"),r.draft>.5&&!s.draftOn&&this.time>6?(s.draftOn=!0,s.draftT=1.4):r.draft<.1&&(s.draftOn=!1),s.draftT>0&&(s.draftT-=t),o("draft",s.draft,"h-draft"+(s.draftT>0?" show":""),"className"),o("nitrod",s.nitroBox.style,r.draft>.5?"0 0 10px #7fe6ff":"","boxShadow");let d=Math.max(0,Math.round(Math.abs(r.spd)*3.6));if(o("spd",s.spdTxt,d+" km/h"),s.spd.style.width=At(Math.abs(r.spd)/(this.ccSpeed*1.4),0,1)*100+"%",s.spd.style.background=r.boostT>0?"#ff9a1a":r.drifting?"#"+ir[r.driftStage].toString(16).padStart(6,"0"):"",o("wrong",s.wrong,r.wrongWay>1&&!r.finished?"h-wrong show":"h-wrong","className"),this.hudTick%3===i%3&&(this._drawMap(s,r),this.cams.length===1&&this.karts.length>1)){let p=this.karts.slice().sort((x,g)=>x.rank-g.rank).map(x=>`<div class="${x===r?"me":""}"><b>${x.rank}</b><i style="background:${x.ch.color}"></i>${Th(x.name)}</div>`).join("");o("board",s.board,p,"innerHTML")}if(this.mode==="tt"){let u=this.ghostData?"Rekord "+Mi(this.ghostData.time):"Noch kein Rekord",p=r.lapTimes.map((x,g)=>`R${g+1} ${Mi(x)}`).join("  ");o("sub",s.sub,u+(p?"  \xB7  "+p:""))}})}kartAhead(t){return this.karts.find(e=>e.rank===t.rank-1)||null}kartBehind(t){return this.karts.find(e=>e.rank===t.rank+1)||null}autopilot(t){return vp(t,this.track)}updateRanks(){this.karts.slice().sort((e,i)=>e.finished&&i.finished?e.finishTime-i.finishTime:e.finished?-1:i.finished?1:i.progress-e.progress).forEach((e,i)=>e.rank=i+1)}sfx(t,e,i,s=1){if(e&&e.local&&e.human){oe.play(t,s);return}let r=i||e&&e.pos;if(!r)return;let a=this.cams[0].kart.pos,o=r.distanceTo?r.distanceTo(a):999;o<70&&oe.play(t,s*(1-o/70)*.7)}explosion(t,e="boom"){this.particles.explode(t.x,t.y,t.z),this.sfx(e,null,t);for(let i of this.cams){let s=i.kart.pos.distanceTo(t);s<30&&(i.shake=Math.max(i.shake,(1-s/30)*.8))}}netEvent(t){this.net&&this.net.send({t:"ev",...t})}onNet(t){if(t.t==="st")for(let[e,i]of t.k){let s=this.karts.find(r=>r.id===e);s&&!s.local&&s.setState(i)}else if(t.t==="ev"){if(t.e==="use"){let e=this.karts.find(i=>i.id===t.kid);e&&!e.local&&((t.kind==="turbo"||t.kind==="turbo3")&&this.sfx("boost",e),["oil","rocket","bomb"].includes(t.kind)&&this.items.spawn(t))}else if(t.e==="box")this.items.takeBox(t.k);else if(t.e==="rm")this.items.remove(t.pid,!!t.x);else if(t.e==="fin"){let e=this.karts.find(i=>i.id===t.kid);e&&!e.local&&!e.finished&&(e.finished=!0,e.finishTime=t.time,this.updateRanks())}}else if(t.t==="left"){let e=this.karts.find(i=>i.id===t.kid);e&&(this.scene.remove(e.obj),this.karts.splice(this.karts.indexOf(e),1))}}onLap(t,e){let i=this.locals.findIndex(s=>s.kart===t);i<0||(e===this.laps?(this.msg(i,"LETZTE RUNDE!",2,"big"),oe.play("final")):(this.msg(i,`RUNDE ${e}`,1.4),oe.play("lap")))}onFinish(t){this.updateRanks(),t.local&&this.net&&this.netEvent({e:"fin",kid:t.id,time:t.finishTime});let e=this.locals.findIndex(i=>i.kart===t);if(e>=0){if(this.mode==="tt"){let i=this.ghostData,s=!i||t.finishTime<i.time;this.msg(e,s?"NEUER REKORD!":"ZIEL!",4,"big"),s&&en("racer.ghost2."+this.def.id+(this.def.rev?"~"+this.def.rev:"")+"."+this.cc,{time:t.finishTime,char:t.ch.id,cfg:t.cfg,frames:this.ghostRec}),this.ttResult={time:t.finishTime,laps:t.lapTimes.slice(),record:s,prev:i?i.time:null,trackId:this.def.id,raceLen:this.track.raceLen},oe.play(s?"finish":"lap")}else this.msg(e,t.rank<=3?`${t.rank}. PLATZ!`:`ZIEL \xB7 ${t.rank}.`,4,"big"),oe.play(t.rank<=3?"finish":"lose");this.firstHumanFinish||(this.firstHumanFinish=this.time)}t.human&&!this.firstAnyHumanFinish&&(this.firstAnyHumanFinish=this.time)}results(){let t=this.track.closed?this.laps*this.track.L:this.track.raceLen,e=this.karts.map(i=>{let s=i.finishTime,r=!1;if(!i.finished){let a=Math.max(0,t-i.progress);s=this.time+a/(this.ccSpeed*.85)+Math.random()*.2,r=!0}return{kart:i,id:i.id,char:i.ch.id,cfg:i.cfg,name:i.name,human:i.human,local:i.local&&i.human,time:s,est:r,color:i.ch.color,playerIndex:i.playerIndex}});return e.sort((i,s)=>i.time-s.time),e.forEach((i,s)=>i.rank=s+1),e}update(t){if(this.ended)return;this.clock+=t;let e=this.track;if(this.phaseT+=t,this.phase==="intro")(this.phaseT>2.6||this.skipIntro)&&(this.phase="count",this.phaseT=0,this.countN=0,e.setStartLights(0));else if(this.phase==="count"){this.mode==="online"&&!this.goReceived&&(this.phaseT=0);let i=Math.floor(this.phaseT);if(i>this.countN-1&&i<3&&this.countN<=i&&(this.countN=i+1,e.setStartLights(this.countN),this.msgAll(String(3-i),.9,"count"),oe.play("beep")),this.phaseT>=3){this.phase="race",this.started=!0,this.phaseT=0,e.setStartLights(3,!0),this.msgAll("LOS!",.9,"count go"),oe.play("go");for(let s of this.karts){if(!s.local)continue;let r=s.isAI?Math.random()<.5?.4:0:s.startCharge||0;r>.15&&r<1.2&&s.boost(1,1.35)}}}this.started&&(this.time+=t);for(let i of this.karts){if(!i.local){i.netUpdate(t,e);continue}let s;if(i.driver)s=i.driver.think(t,this);else{let r=this.locals.find(a=>a.kart===i);s=ue.read(r?r.device:"any"),this.paused&&(s={steer:0,gas:!1,brake:!1,drift:!1,item:!1})}if(this.phase==="count"||this.phase==="intro"){i.driver||(this.phase==="count"&&this.phaseT>2&&s.gas?i.startCharge=(i.startCharge||0)+t:s.gas&&this.phase==="count"&&this.phaseT<=2&&(i.startCharge=5)),i.syncObj(e,t);continue}i.update(t,s,this)}if(this._collide(),this._draft(t),this.started?this.items.update(t,this.clock):this.items.update(0,this.clock),this.updateRanks(),this._rubberBand(),this._effects(t),this.mode==="tt"&&this._updateGhost(t),e.update(this.clock,t,this.cams[0].kart.pos),this.particles.update(t),this.skids.update(),this.locals.forEach((i,s)=>{let r=i.kart,a=this.locals.length>1?.6:1;oe.engine(r.id,r.spd,r.boostT>0,a,Kv[r.cfg&&r.cfg.chassis]||void 0);let o=!r.offroad&&!r.br&&r.hopT<=0&&Math.abs(r.spd)>6?r.drifting?.6+Math.abs(r.driftSteer||0)*.4:At((Math.abs(r.slip||0)-.2)*3,0,1):0;oe.squeal(r.id,o*a)}),this.net&&this.started&&(this.netAcc+=t,this.netAcc>1/12)){this.netAcc=0;let s=(this.net.isHost?this.karts:this.karts.filter(r=>r.local)).map(r=>[r.id,r.getState()]);s.length&&this.net.send({t:"st",k:s})}if(this.started&&!this.endTimer){let i=this.karts.filter(a=>a.human),s=this.locals.every(a=>a.kart.finished),r=!1;if(this.mode==="online"){let a=i.every(o=>o.finished);r=s&&(a||this.firstAnyHumanFinish!=null&&this.time-this.firstAnyHumanFinish>25)}else r=s;r&&(this.endTimer=this.mode==="tt"?3.5:3.2)}this.endTimer&&(this.endTimer-=t,this.endTimer<=0&&(this.ended=!0,this.opts.onEnd&&this.opts.onEnd(this.mode==="tt"?this.ttResult:this.results())))}_rubberBand(){let t=this.karts.filter(s=>s.human);if(!t.length)return;let e=Math.max(...t.map(s=>s.progress)),i=On[this.cc].ai;for(let s of this.karts){if(!s.driver)continue;let r=e-s.progress;s.aiSpeedMul=i*(s.pace||1)*(1+At(r/500,-.03,.045))}}_draft(t){for(let e of this.karts){if(!e.local)continue;let i=!1;if(this.started&&!e.air&&e.spd>14){let s=Math.sin(e.yaw),r=Math.cos(e.yaw);for(let a of this.karts){if(a===e)continue;let o=a.pos.x-e.pos.x,c=a.pos.z-e.pos.z,l=o*s+c*r,h=Math.abs(o*r-c*s);if(l>4&&l<22&&h<2.4){i=!0;break}}}e.draftT=i?Math.min(1.2,e.draftT+t):Math.max(0,e.draftT-t*2),e.draft=At((e.draftT-.4)/.8,0,1)}}_collide(){let t=this.karts;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let s=t[e],r=t[i];if(!s.local&&!r.local)continue;let a=r.pos.x-s.pos.x,o=r.pos.z-s.pos.z,c=a*a+o*o,l=s.radius+r.radius;if(c>l*l||c<1e-6||Math.abs(s.pos.y-r.pos.y)>2)continue;let h=Math.sqrt(c),d=a/h,u=o/h,p=l-h,x=s.local?r.local?r.weight/(s.weight+r.weight):1:0,g=r.local?s.local?s.weight/(s.weight+r.weight):1:0;s.pos.x-=d*p*x,s.pos.z-=u*p*x,r.pos.x+=d*p*g,r.pos.z+=u*p*g;let f=5;s.local&&(s.push.x-=d*f*x*2,s.push.z-=u*f*x*2),r.local&&(r.push.x+=d*f*g*2,r.push.z+=u*f*g*2),s.starT>0&&r.local&&r.hit("spin"),r.starT>0&&s.local&&s.hit("spin"),(!this._bumpCD||this.clock-this._bumpCD>.2)&&(this._bumpCD=this.clock,(s.local&&s.human||r.local&&r.human)&&oe.play("wall",.5))}}_effects(t){let e=this.particles,i=this.theme,s=i.ground==="sand"?14266490:i.ground==="snow"?16777215:i.ground==="city"?8947882:9071162;for(let r of this.karts){let a=Math.sin(r.yaw),o=Math.cos(r.yaw),c=-o,l=a,h=r.model.rearX||.8,d=r.model.rearWZ||-.85,u=(x,g=d)=>[r.pos.x+a*g+c*x*h,r.pos.y+.2,r.pos.z+o*g+l*x*h];if(r.zone&&Math.abs(r.spd)>6&&Math.random()<.7){let x={mud:5914406,sand:14463088,water:12577270,ice:15267583,lava:16742938}[r.zone];for(let g of[-1,1]){let[f,m,y]=u(g);r.zone==="lava"?e.spark(f,m,y,-a*3+(Math.random()-.5)*4,3+Math.random()*3,-o*3+(Math.random()-.5)*4,x,.4,.4):e.dust(f,m,y,-a*2.5+(Math.random()-.5)*2,1.5+Math.random(),-o*2.5,x,.6,.5)}}if((r._acc||0)>5&&Math.abs(r.spd)<16&&!r.air&&Math.random()<.5){let[x,g,f]=u(.25,r.model.rearZ-.1);e.dust(x,g+.15,f,-a*2.5,.8,-o*2.5,10132122,.45,.5)}let p=!r.offroad&&!r.br&&Math.abs(r.spd)>4&&(r.drifting||r.spinT>0||Math.abs(r.slip||0)>.22);for(let x of[-1,1]){let g=r.id+x;if(p&&r.hopT<=0){let[f,m,y]=u(x);this.skids.add(g,f,r.pos.y,y,r.drifting?.42+r.driftStage*.06:.3)}else this.skids.cut(g)}if(r.drifting&&Math.abs(r.spd)>5&&r.hopT<=0){let x=ir[r.driftStage],g=r.driftStage?3:1;for(let f=-1;f<=1;f+=2)for(let m=0;m<g;m++){let[y,_,v]=u(f),E=-r.driftDir*(2+Math.random()*4);e.spark(y,_,v,-a*(2+Math.random()*3)+c*E,1.5+Math.random()*3.5,-o*(2+Math.random()*3)+l*E,x,r.driftStage?.5+r.driftStage*.08:.22,r.driftStage?.32:.18)}if(Math.random()<.3){let[f,m,y]=u(-r.driftDir);e.dust(f,m,y,-a*1.5-c*r.driftDir,.6,-o*1.5-l*r.driftDir,14211288,.5,.6)}}if(r.miniTurbo){let x=ir[r.miniTurbo];for(let f=0;f<26;f++)e.fire(r.pos.x-a*1.8,r.pos.y+.6,r.pos.z-o*1.8,-a*(6+Math.random()*8)+(Math.random()-.5)*4,Math.random()*3,-o*(6+Math.random()*8)+(Math.random()-.5)*4,f%2?x:16777215,.9,.35);let g=this.cams.find(f=>f.kart===r);g&&(g.kick=1),r.miniTurbo=0}if((r.offroad||r.br)&&!r.air&&Math.abs(r.spd)>4&&Math.random()<(r.offroad?.6:.4)){let[x,g,f]=u((Math.random()-.5)*2);e.dust(x,g,f,-a*2+(Math.random()-.5)*2,1+Math.random(),-o*2,s,.6,.6)}if(r.boostT>0||r.starT>0)for(let x of[-.3,.3])e.fire(r.pos.x-a*1.9+c*x,r.pos.y+.62,r.pos.z-o*1.9+l*x,-a*6,.5,-o*6,r.starT>0?16769354:16742938,.7,.18);r.starT>0&&Math.random()<.7&&e.spark(r.pos.x+(Math.random()-.5)*2,r.pos.y+Math.random()*1.5,r.pos.z+(Math.random()-.5)*2,0,2,0,new ut().setHSL(Math.random(),1,.6),.4,.5)}}layout(t,e){let i=this.cams.length;return i===1?[[0,0,t,e]]:i===2?[[0,e/2,t,e/2],[0,0,t,e/2]]:[[0,e/2,t/2,e/2],[t/2,e/2,t/2,e/2],[0,0,t/2,e/2],[t/2,0,t/2,e/2]].slice(0,i)}updateCameras(t){let e=this.game.settings.camDist||6.2;this.cams.forEach((i,s)=>{let r=i.kart;if(this.phase==="intro"){let u=this.phaseT*.5+s,p=this.track.point(this.track.startIdx-Math.round(10/this.track.spacing),0),g=this.track.yawAt(this.track.startIdx)+Math.PI*.75-u*.9;i.cam.position.set(p.x+Math.sin(g)*26,p.y+9-this.phaseT,p.z+Math.cos(g)*26),i.cam.lookAt(p.x,p.y+1,p.z),i.yaw=r.yaw,i.pos.set(0,0,0);return}r.spinT<=0&&(i.yaw=i.yaw+pe(r.yaw-(r.slip||0)*.65-i.yaw)*Math.min(1,t*3.6));let a=Math.sin(i.yaw),o=Math.cos(i.yaw),c=r.pos.x-a*e,l=r.pos.z-o*e,h=r.pos.y+2.5;i.pos.lengthSq()===0&&i.pos.set(c,h,l),i.pos.x=Pe(i.pos.x,c,10,t),i.pos.z=Pe(i.pos.z,l,10,t),i.pos.y=Pe(i.pos.y,h,5,t),i.cam.position.copy(i.pos),i.shake>0&&(i.shake-=t*1.5,i.cam.position.x+=(Math.random()-.5)*i.shake,i.cam.position.y+=(Math.random()-.5)*i.shake),i.look.set(r.pos.x+a*4,r.pos.y+1.1,r.pos.z+o*4),i.cam.lookAt(i.look),i.kick&&(i.kick=Math.max(0,i.kick-t*2.5));let d=68+At(Math.abs(r.spd)/this.ccSpeed,0,1.4)*6+(r.boostT>0?8:0)+(i.kick||0)*7;i.fov=Pe(i.fov,d,4,t),Math.abs(i.cam.fov-i.fov)>.05&&(i.cam.fov=i.fov,i.cam.updateProjectionMatrix())})}_post(t,e,i){if(this.cams.length!==1)return null;if(this.retro){if(!this.composer){let a=new Ve(e,i,{type:pi}),o=new jr(t,a);this.renderPass=new Jr(this.scene,this.cams[0].cam),o.addPass(this.renderPass),o.addPass(new Kr),this.bitPass=Tp(),o.addPass(this.bitPass),this.composer=o,this.postSize=""}let r=e+"x"+i+"x"+t.getPixelRatio();return this.postSize!==r&&(this.postSize=r,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,i),this.bitPass.uniforms.res.value.set(e*t.getPixelRatio(),i*t.getPixelRatio())),this.composer}if(this.game.settings.quality!=="hoch")return null;if(!this.composer){let r=new Ve(e,i,{type:pi,samples:4}),a=new jr(t,r);this.renderPass=new Jr(this.scene,this.cams[0].cam),a.addPass(this.renderPass);let o=this.theme.night;this.bloom=new sr(new Et(e,i),o?.5:.18,.4,o?.75:1.05),a.addPass(this.bloom),a.addPass(new Kr),this.composer=a,this.postSize=""}let s=e+"x"+i+"x"+t.getPixelRatio();return this.postSize!==s&&(this.postSize=s,this.composer.setPixelRatio(t.getPixelRatio()),this.composer.setSize(e,i)),this.composer}render(t,e){this.updateCameras(e);let i=t.getSize(new Et),s=i.x,r=i.y,a=this._post(t,s,r);if(a){let c=this.cams[0];Math.abs(c.cam.aspect-s/r)>.001&&(c.cam.aspect=s/r,c.cam.updateProjectionMatrix()),t.setScissorTest(!1),t.setViewport(0,0,s,r),this.particles.setScale(r),this.track.sky&&this.track.sky.position.copy(c.cam.position),this.renderPass.camera=c.cam,a.render(e);let l=this.huds[0].el,h="left:0;top:0;width:100%;height:100%";l._css!==h&&(l._css=h,l.style.cssText=h),this._updateHUD(e);return}let o=this.layout(s,r);t.setScissorTest(!0),this.cams.length===3&&(t.setViewport(s/2,0,s/2,r/2),t.setScissor(s/2,0,s/2,r/2),t.setClearColor(1052696),t.clear()),this.cams.forEach((c,l)=>{let[h,d,u,p]=o[l];t.setViewport(h,d,u,p),t.setScissor(h,d,u,p);let x=u/p;Math.abs(c.cam.aspect-x)>.001&&(c.cam.aspect=x,c.cam.updateProjectionMatrix()),this.particles.setScale(p),this.track.sky&&this.track.sky.position.copy(c.cam.position),t.render(this.scene,c.cam);let g=this.huds[l].el,f=`left:${h/s*100}%;top:${(r-d-p)/r*100}%;width:${u/s*100}%;height:${p/r*100}%`;g._css!==f&&(g._css=f,g.style.cssText=f)}),t.setScissorTest(!1),this._updateHUD(e)}dispose(){oe.stopEngines(),this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.bloom&&this.bloom.dispose(),this.composer=null),this.items.clear(),this.hudRoot.remove(),this.track.dispose();let t=new Set;this.scene.traverse(e=>{e.geometry&&e.geometry.dispose();let i=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let s of i){for(let r of["map","emissiveMap"])s[r]&&t.add(s[r]);s.uniforms&&s.uniforms.map&&s.uniforms.map.value&&t.add(s.uniforms.map.value),s.dispose()}}),t.forEach(e=>e.dispose())}};function Th(n){return String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var hM=new L(0,1,0);function ea(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new gi(i);return s.colorSpace=Jt,s}function Ei(n,t,e,i,s,r=0){if(!Uo(n))return new re;let a=Ui(n).clone();a.computeBoundingBox();let o=a.boundingBox;a.translate(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let c=new K(a,$i()),l=t/(o.max.x-o.min.x);return c.scale.setScalar(l),c.position.set(e,i,s),c.rotation.y=r,c}function wh(n){let t=ea(8,256,i=>{let s=i.createLinearGradient(0,0,0,256);n.forEach(([r,a])=>s.addColorStop(r,a)),i.fillStyle=s,i.fillRect(0,0,8,256)}),e=new K(new Di(180,24,12),new Rt({map:t,side:we,fog:!1,depthWrite:!1}));return e.renderOrder=-10,e}function Ah(n,t,e,i){let s=new re,r=ea(512,16,c=>{for(let l=0;l<32;l++)c.fillStyle=l%2?n:t,c.fillRect(l*16,0,16,16)});r.wrapS=ke,r.repeat.set(2,1);let a=new K(new Ye(3.5,3.7,.32,40,1,!0),new Rt({map:r}));a.position.y=-.17,s.add(a);let o=new K(new li(3.5,40),new vt({color:e,roughness:.6,metalness:.2}));if(o.rotation.x=-Math.PI/2,o.position.y=-.01,s.add(o),i!=null){let c=new K(new Ki(3.55,.06,6,48),new Rt({color:i}));c.rotation.x=Math.PI/2,c.position.y=.01,s.add(c)}return s}function tc(n,t,e,i,s,r,a,o){n.add(new vn(t,e,i));let c=new bi(s,r);if(c.position.set(5,8,6),n.add(c),a!=null){let l=new bi(a,1.5);l.position.set(-6,3,-6),n.add(l)}if(o!=null){let l=new bi(o,1.3);l.position.set(6,2,-5),n.add(l)}}function Qv(n,t,e,i){let s=Ks(),r=[];for(let a=0;a<t;a++){let o=new Gi(new Ii({map:s,transparent:!0,opacity:.85,fog:!1,depthWrite:!1}));o.position.set(-90+Math.random()*180,e+Math.random()*18,i-Math.random()*40);let c=34+Math.random()*30;o.scale.set(c,c*.45,1),n.add(o),r.push(o)}return a=>{for(let o of r)o.position.x+=a*1.2,o.position.x>100&&(o.position.x=-100)}}function t1(n){let t=new mi;t.fog=new Pi(12573170,40,150),t.add(wh([[0,"#2f7fd6"],[.45,"#8cc4f2"],[.62,"#dcefff"],[1,"#dcefff"]])),tc(t,14675711,4872768,1.5,16774364,2.6,16769712,12572415);let e=Or("#3a3d44","#f2f2f2").clone();e.needsUpdate=!0,e.wrapS=e.wrapT=ke,e.repeat.set(1,1);let i=new K(new Kt(240,120),new vt({color:3948358,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.y=-.34,t.add(i);let s=new K(new Kt(240,13),new vt({map:(()=>{let u=e;return u.rotation=Math.PI/2,u.repeat.set(1,16),u})(),roughness:.9}));s.rotation.x=-Math.PI/2,s.position.set(0,-.33,-27),t.add(s);let r=new K(new Kt(300,120),new vt({color:6068806,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(0,-.335,-94),t.add(r);let a=Qs("#d6202a","#f2f2f2",2,!0).clone();a.needsUpdate=!0,a.wrapS=ke,a.repeat.set(60,1);for(let u of[-20.2,-33.8]){let p=new K(new Kt(240,.9),new vt({map:a}));p.rotation.x=-Math.PI/2,p.position.set(0,-.32,u),t.add(p)}for(let u=-22;u<=22;u++)t.add(Ei(u%2?"racing/barrierRed":"racing/barrierWhite",2.6,u*2.65,-.34,-19.2));let o=new K(new Kt(240,.25),new Rt({color:15921906}));o.rotation.x=-Math.PI/2,o.position.set(0,-.325,-12),t.add(o);for(let u=-7;u<=7;u++)t.add(Ei(u%3?"racing/grandStandCovered":"racing/grandStandAwning",7,u*7.1,-.34,-44,0));for(let u=-14;u<=14;u++){let p=new K(new ss(9+u*7%5,7+u*5%6,6),new vt({color:u%2?5212732:6068806,flatShading:!0}));p.position.set(u*11+u%3*2,2.5,-78-u*3%7*3),t.add(p)}t.add(Ei("racing/tent",3.6,15,-.34,-15,0)),t.add(Ei("racing/tentLong",3.6,20,-.34,-15,0)),t.add(Ei("racing/pitsGarage",5,-12,-.34,-15,0)),t.add(Ei("racing/bannerTowerRed",3,-8,-.34,-36,0)),t.add(Ei("racing/bannerTowerGreen",3,32,-.34,-36,0)),t.add(Ei("racing/overheadRoundColored",15,44,-.34,-27,Math.PI/2));let c=[];["ch","check","red","yellow","check","ch"].forEach((u,p)=>{let x=-16+p*9.5,g=-38,f=new K(new Ye(.07,.09,7,6),new vt({color:14212322}));f.position.set(x,3.2,g),t.add(f);let m=new Kt(3.2,2,10,4);m.translate(1.6,0,0);let y=new K(m,new Rt({map:cs(u),side:ge}));y.position.set(x,5.6,g),y.userData.base=m.attributes.position.array.slice(),y.userData.ph=p*1.3,t.add(y),c.push(y)});let l=Qv(t,10,22,-130),h=[0,1,2].map(u=>{let p=n.car(u);return p.position.set(-150-u*60,-.33,-24-u*2.5),p.rotation.y=Math.PI/2,t.add(p),{c:p,v:46+u*5}}),d=Ah("#d6202a","#f2f2f2",2895670);return{scene:t,stage:d,tick(u,p){l(p);for(let x of c){let g=x.geometry.attributes.position,f=x.userData.base;for(let m=0;m<g.count;m++){let y=f[m*3];g.array[m*3+2]=Math.sin(y*1.8-u*6+x.userData.ph)*.28*(y/3.2)}g.needsUpdate=!0}for(let x of h)x.c.position.x+=x.v*p,x.c.position.x>150&&(x.c.position.x=-150-Math.random()*120)}}}function e1(){let n=new mi;n.fog=new Pi(2755146,30,120),n.add(wh([[0,"#0a0524"],[.38,"#3a0f6e"],[.5,"#c2277f"],[.56,"#ff8a3a"],[.6,"#2a0a4a"],[1,"#14062e"]])),tc(n,16751318,2101322,1.3,16769736,2.2,16732120,5236991);let t=ea(128,128,g=>{g.fillStyle="#14062e",g.fillRect(0,0,128,128),g.strokeStyle="#ff4fd8",g.lineWidth=5,g.strokeRect(0,0,128,128)});t.wrapS=t.wrapT=ke,t.repeat.set(70,70),t.magFilter=Ge;let e=new K(new Kt(280,280),new Rt({map:t}));e.rotation.x=-Math.PI/2,e.position.y=-.34,n.add(e);let i=new K(new li(30,40),new Rt({fog:!1,transparent:!0,map:ea(256,256,g=>{let f=g.createLinearGradient(0,0,0,256);f.addColorStop(0,"#fff07a"),f.addColorStop(.5,"#ff8a3a"),f.addColorStop(1,"#ff2f8e"),g.fillStyle=f,g.fillRect(0,0,256,256),g.globalCompositeOperation="destination-out";for(let m=0;m<7;m++)g.fillRect(0,138+m*17,256,3+m*1.6)})}));i.position.set(6,17,-150),n.add(i);let s=[],r=[],a=-170,o=6;for(;a<170;){let g=12+Math.random()*16,f=Math.abs(a-6)<34?3+Math.random()*4:9+Math.random()*16;s.push(a,0,0,a+g,0,0,a+g/2,f,0),r.push(a,0,0,a+g/2,f,0,a+g/2,f,0,a+g,0,0),a+=g*.8,o=f}let c=new Ht;c.setAttribute("position",new zt(s,3));let l=new K(c,new Rt({color:1837628,side:ge,fog:!1}));l.position.set(0,-.34,-130),n.add(l);let h=new Ht;h.setAttribute("position",new zt(r,3));let d=new _o(h,new Lr({color:5236991,fog:!1}));d.position.set(0,-.34,-129.9),n.add(d);let u=new Float32Array(600);for(let g=0;g<200;g++){let f=Math.random()*Math.PI,m=.25+Math.random()*1.1;u.set([Math.cos(f)*Math.cos(m)*170,Math.sin(m)*170,-Math.sin(f)*Math.cos(m)*170],g*3)}let p=new Ht;p.setAttribute("position",new Ft(u,3)),n.add(new Li(p,new Vi({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1})));let x=Ah("#ff4fd8","#14062e",1706548,5236991);return{scene:n,stage:x,tick(g){t.offset.y=g*.55%1}}}function i1(n){let t=new mi;t.fog=new Pi(2830165,35,130),t.add(wh([[0,"#0d1230"],[.4,"#2b2f6a"],[.52,"#d8704a"],[.58,"#ffc27a"],[.62,"#2b2f55"],[1,"#2b2f55"]])),tc(t,11187455,3811888,1.1,16771528,2.4,16752720,9416959);let e=new K(new Kt(300,300),new vt({color:3495226,roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-.36,t.add(e);let i=new re;t.add(i);let s=Or("#3a3d44","#f2f2f2").clone();s.needsUpdate=!0,s.wrapS=s.wrapT=ke,s.repeat.set(1,14);let r=new K(new Kt(15,200),new vt({map:s,roughness:.85}));r.rotation.x=-Math.PI/2,r.position.set(0,-.34,-60),i.add(r);let a=Qs("#d6202a","#f2f2f2",2).clone();a.needsUpdate=!0,a.wrapT=ke,a.repeat.set(1,50);for(let g of[-8.1,8.1]){let f=new K(new Kt(1.2,200),new vt({map:a}));f.rotation.x=-Math.PI/2,f.position.set(g,-.33,-60),i.add(f)}let o=Fr().clone();o.needsUpdate=!0,o.wrapS=ke,o.repeat.set(2,1);let c=new K(new Kt(15,1.6),new Rt({map:o}));c.rotation.x=-Math.PI/2,c.position.set(0,-.325,-9),i.add(c);for(let g=0;g<6;g++){let f=new K(new Kt(3.2,.22),new Rt({color:15921906}));f.rotation.x=-Math.PI/2,f.position.set(g%2?3.4:-3.4,-.325,-3.5+g*5.2),i.add(f)}i.add(Ei("racing/overheadLights",19,0,-.34,-11,0));for(let g=0;g<4;g++)i.add(Ei("racing/grandStandCovered",15,-19,-.34,-8-g*15.5,Math.PI/2)),i.add(Ei("racing/grandStand",14,19,-.34,-8-g*15,-Math.PI/2));for(let g=-6;g<=10;g++)for(let f of[-1,1])i.add(Ei(g%2?"racing/barrierRed":"racing/barrierWhite",4.9,f*10.3,-.34,-g*5,Math.PI/2));let l=[-1.6,0,1.6].map(g=>{let f=new K(new Di(.42,10,8),new Rt({color:3346705}));return f.position.set(g,6.2,-10.6),i.add(f),f}),h=zr?zr():null;for(let g=0;g<5;g++)for(let f of[-1,1]){i.add(Ei("racing/lightPostLarge",3.2,f*12.5,-.34,2-g*17,f>0?Math.PI:0));let m=new Gi(new Ii({map:h,color:16773832,transparent:!0,blending:fi,depthWrite:!1,fog:!1}));m.position.set(f*11.2,6.6,2-g*17),m.scale.setScalar(5),i.add(m)}let d=new Float32Array(720);for(let g=0;g<240;g++)d.set([(g%2?1:-1)*(16+Math.random()*6),1+Math.random()*6,-2-Math.random()*62],g*3);let u=new Ht;u.setAttribute("position",new Ft(d,3)),u.setDrawRange(0,0);let p=new Li(u,new Vi({color:16777215,size:3,sizeAttenuation:!1}));i.add(p),[[-3.4,6.5],[3.4,11.7]].forEach(([g,f],m)=>{let y=n.car(m+1);y.position.set(g,-.33,f-10),y.rotation.y=Math.PI,i.add(y)});let x=new re;return{scene:t,stage:x,follow:i,noSpin:!0,tick(g){let f=g%7;l.forEach((m,y)=>m.material.color.set(f>5?2293589:f>1.2+y*1.1?16720418:3346705)),u.setDrawRange(Math.floor(Math.random()*200),6+Math.floor(Math.random()*10))}}}function n1(){let n=new mi;n.background=new ut(723996),n.fog=new Pi(723996,22,60),tc(n,12572415,2759232,1.1,16777215,2.4,16734778,3842303);let t=ea(64,64,h=>{for(let d=0;d<2;d++)for(let u=0;u<2;u++)h.fillStyle=(d+u)%2?"#14151f":"#e9e6da",h.fillRect(d*32,u*32,32,32)});t.wrapS=t.wrapT=ke,t.repeat.set(30,30),t.magFilter=Ge;let e=new K(new Kt(120,120),new vt({map:t,roughness:.35,metalness:.25}));e.rotation.x=-Math.PI/2,e.position.y=-.34,n.add(e);let i=new K(new Kt(120,26),new vt({color:1711418,roughness:.9}));i.position.set(0,12.6,-17),n.add(i);let s=new K(new Kt(26,3.25),new Rt({map:Br("RACER  \xB7  ARCADE GRAND PRIX","#0b0c1c","#ffd23a")}));s.position.set(2,9.2,-16.9),n.add(s);let r=[];["#e8202a","#ff8a1a","#ffd23a","#3dbb3a","#2f6bff"].forEach((h,d)=>{let u=new K(new Kt(120,.5),new Rt({color:h}));u.position.set(0,5.6-d*.62,-16.95),n.add(u),r.push(u)});let a=Fr().clone();a.needsUpdate=!0,a.wrapS=ke,a.repeat.set(14,1);let o=new K(new Kt(120,1.3),new Rt({map:a}));o.position.set(0,1,-16.95),n.add(o);let c=[16726618,3842303,16765498,5963658].map((h,d)=>{let u=new ss(3.2,16,20,1,!0);u.translate(0,-8,0);let p=new K(u,new Rt({color:h,transparent:!0,opacity:.16,blending:fi,depthWrite:!1,side:ge,fog:!1}));p.position.set(-12+d*9,15.6,-9),n.add(p);let x=new K(new li(3.2,20),new Rt({color:h,transparent:!0,opacity:.22,blending:fi,depthWrite:!1}));return x.rotation.x=-Math.PI/2,n.add(x),{m:p,spot:x,ph:d*1.7}});for(let h of[-9,-5,11,15]){let d=new K(new Ye(.7,.8,2.2,8),new vt({color:2764106,roughness:.6}));d.position.set(h,.76,-12),n.add(d);let u=new K(new Ye(.55,.22,.9,8),new vt({color:16765498,metalness:.8,roughness:.3}));u.position.set(h,2.5,-12),n.add(u);let p=new K(new Ye(.32,.4,.25,8),u.material);p.position.set(h,1.98,-12),n.add(p)}let l=Ah("#ffd23a","#14151f",2106172,15212586);return{scene:n,stage:l,tick(h){for(let d of c){let u=Math.sin(h*.7+d.ph)*.5,p=Math.cos(h*.5+d.ph*1.3)*.35;d.m.rotation.set(p,0,u),d.spot.position.set(d.m.position.x+Math.sin(u)*16,-.33,d.m.position.z-Math.sin(p)*16)}r.forEach((d,u)=>{d.material.opacity=1,d.scale.x=1,d.position.x=Math.sin(h*.4+u)*0}),l.rotation.y=-h*.25}}}var Rh={pit:t1,synth:e1,grid:i1,arcade:n1};function s1(){let n=ii("racer.cups",{}),t=ii("racer.medals",{});return{best:s=>Math.min(99,...Object.keys(n).filter(r=>r.startsWith(s)).map(r=>n[r])),med:s=>Object.values(t).filter(r=>r>=s).length,all:!!ii("racer.unlockAll",!1)}}var Ch={"cup:sterne":[n=>n.best("sonne")<=3,"Sonnen-Cup auf dem Podest beenden"],"cup:gipfel":[n=>n.best("sterne")<=3,"Sternen-Cup auf dem Podest beenden"],"chassis:formel":[n=>n.best("sonne")===1,"Sonnen-Cup gewinnen"],"chassis:sport":[n=>n.med(1)>=3,"3 Medaillen im Zeitfahren"],"chassis:luxus":[n=>n.med(2)>=4,"4 Silbermedaillen im Zeitfahren"],"chassis:panzer":[n=>n.best("sterne")<=3,"Sternen-Cup auf dem Podest beenden"],"chassis:rakete":[n=>n.best("sterne")===1,"Sternen-Cup gewinnen"],"wheels:slicks":[n=>n.med(3)>=1,"1 Goldmedaille im Zeitfahren"]};function Gn(n,t){let e=Ch[n+":"+t];if(!e)return!0;let i=s1();return i.all||e[0](i)}function ec(n,t){let e=Ch[n+":"+t];return e?e[1]:""}function Lp(n){let t=Fn.find(e=>e.tracks.includes(n));return!t||Gn("cup",t.id)}function Ph(n){let t={...n||{}};for(let e of["chassis","wheels"])t[e]&&!Gn(e,t[e])&&(t[e]="standard");return t}function ic(){let n=Object.keys(Ch).filter(e=>{let[i,s]=e.split(":");return Gn(i,s)}),t=ii("racer.unlocked",null);return en("racer.unlocked",n),t?n.filter(e=>!t.includes(e)).map(e=>{let[i,s]=e.split(":");if(i==="cup")return Fn.find(a=>a.id===s).name+" und seine Strecken";let r=hi[i].find(a=>a.id===s);return(i==="chassis"?"Fahrzeug ":"R\xE4der ")+(r?r.name:s)}):[]}function Dp(n){en("racer.unlockAll",!!n)}function Ih(){return!!ii("racer.unlockAll",!1)}var Lh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return r1(t).buffer}};function r1(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,i),i+=s.byteLength}return e}function Uh(n){return new Dh(n).unpack()}function Nh(n){let t=new kh,e=t.pack(n);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Dh=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),i=0,s="",r,a;for(;i<t;)r=e[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|e[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(e[i+1]&63)<<6|e[i+2]&63,i+=3):(a=(r&7)<<18|(e[i+1]&63)<<12|(e[i+2]&63)<<6|e[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let i=0;i<t;i++)e[i]=this.unpack();return e}unpack_map(t){let e={};for(let i=0;i<t;i++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,i=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(i-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),i=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(i===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},kh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let i=this.pack_array(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let i=t;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let i=this.pack_object(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),i=e.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let i=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let i=Math.floor(Math.log(t)/Math.LN2),s=t/2**i-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|i+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),i=e.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Lh,this._textEncoder=new TextEncoder}};var Up=!0,Np=!0;function cr(n,t,e){let i=n.match(t);return i&&i.length>=e&&parseFloat(i[e],10)}function rn(n,t,e){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ia("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);let l=h=>{let d=e(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function Op(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Up=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Fp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Np=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function ia(){if(typeof window=="object"){if(Up)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function lr(n,t){Np&&console.warn(n+" is deprecated, please use "+t+" instead.")}function Bp(n){let t={browser:null,version:null};if(typeof n=="undefined"||!n.navigator||!n.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=n;if(e.userAgentData&&e.userAgentData.brands){let i=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(cr(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(cr(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(cr(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,t._safariVersion=cr(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function kp(n){return Object.prototype.toString.call(n)==="[object Object]"}function Fh(n){return kp(n)?Object.keys(n).reduce(function(t,e){let i=kp(n[e]),s=i?Fh(n[e]):n[e],r=i&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):n}function Oh(n,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(i=>{i.endsWith("Id")?Oh(n,n.get(t[i]),e):i.endsWith("Ids")&&t[i].forEach(s=>{Oh(n,n.get(s),e)})}))}function Bh(n,t,e){let i=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Oh(n,o,s)})}),s}var rc={};ya(rc,{fixNegotiationNeeded:()=>Xh,shimAddTrackRemoveTrack:()=>Wh,shimAddTrackRemoveTrackWithNative:()=>Hp,shimGetSendersWithDtmf:()=>Gh,shimGetUserMedia:()=>nc,shimMediaStream:()=>zh,shimOnTrack:()=>Hh,shimPeerConnection:()=>sc,shimSenderReceiverGetStats:()=>Vh});var zp=ia;function nc(n,t){if(t.version>=64)return;let e=n&&n.navigator;if(!e.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let d=function(u,p){return u?u+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(x=>x.kind==="videoinput");let p=u.find(x=>d.some(g=>x.label.toLowerCase().includes(g)));return!p&&u.length&&d.includes("back")&&(p=u[u.length-1]),p&&(o.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),zp("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return zp("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function zh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Hh(n,t){if(!(t.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else rn(n,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Gh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let t=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Vh(n,t){if(t.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Bh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),rn(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Bh(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let e=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Hp(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Wh(n,t){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Hp(n);let e=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(p=>p.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let d=new n.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(g=>g===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(g=>g.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[d.id];if(x)x.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let g=new n.MediaStream([h]);this._streams[d.id]=g,this._reverseStreams[g.id]=d,this.addStream(g)}return this.getSenders().find(g=>g.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{let p=l._reverseStreams[u],x=l._streams[p.id];d=d.replace(new RegExp(x.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function a(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{let p=l._reverseStreams[u],x=l._streams[p.id];d=d.replace(new RegExp(p.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],d={[l](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[x=>{let g=r(this,x);u[0].apply(null,[g])},x=>{u[1]&&u[1].apply(null,x)},arguments[2]]):h.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[l]=d[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(g=>h.track===g)&&(u=this._streams[p])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function sc(n,t){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]})}function Xh(n,t){t.version>102||rn(n,"negotiationneeded",e=>{let i=e.target;if(!((t.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return e})}var cc={};ya(cc,{shimAddTransceiver:()=>Kh,shimCreateAnswer:()=>eu,shimCreateOffer:()=>tu,shimGetDisplayMedia:()=>Gp,shimGetParameters:()=>Qh,shimGetStats:()=>qh,shimGetUserMedia:()=>ac,shimOnTrack:()=>$h,shimPeerConnection:()=>oc,shimRTCDataChannel:()=>Jh,shimReceiverGetStats:()=>Zh,shimRemoveStream:()=>jh,shimSenderGetStats:()=>Yh});function ac(n,t){let e=n&&n.navigator;if(!e.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){lr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Gp(n,t){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:t}:i.video.mediaSource=t,n.navigator.mediaDevices.getUserMedia(i)}))}function $h(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function oc(n,t){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]}))}function qh(n,t){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function Yh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let t=n.RTCPeerConnection.prototype.getSenders;t&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=n.RTCPeerConnection.prototype.addTrack;e&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Zh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let t=n.RTCPeerConnection.prototype.getReceivers;t&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i}),rn(n,"track",e=>(e.receiver._pc=e.srcElement,e)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function jh(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){lr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&e.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Jh(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Kh(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.addTransceiver;e&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Qh(n,t){if(!(typeof n=="object"&&n.RTCRtpSender)||t.version>=110)return;let e=n.RTCRtpSender.prototype.getParameters;e&&(n.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function tu(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function eu(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var lc={};ya(lc,{shimAudioContext:()=>lu,shimCallbacksAPI:()=>su,shimConstraints:()=>Vp,shimCreateOfferLegacy:()=>cu,shimGetUserMedia:()=>ru,shimLocalStreamsAPI:()=>iu,shimRTCIceServerUrls:()=>au,shimRemoteStreamsAPI:()=>nu,shimTrackEventTransceiver:()=>ou});function iu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>t.call(this,s,i)),i.getVideoTracks().forEach(s=>t.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(e);if(i===-1)return;this._localStreams.splice(i,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function nu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),t.apply(i,arguments)}}}function su(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let t=n.RTCPeerConnection.prototype,e=t.createOffer,i=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],u=i.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let o=function(c,l,h){let d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};t.setLocalDescription=o,o=function(c,l,h){let d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.setRemoteDescription=o,o=function(c,l,h){let d=a.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.addIceCandidate=o}function ru(n){let t=n&&n.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,i=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>i(Vp(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(i,s,r){t.mediaDevices.getUserMedia(i).then(s,r)}.bind(t))}function Vp(n){return n&&n.video!==void 0?Object.assign({},n,{video:Fh(n.video)}):n}function au(n){if(!n.RTCPeerConnection)return;let t=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(lr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new t(i,s)},n.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function ou(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function cu(n){let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio!="undefined"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo!="undefined"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function lu(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var du={};ya(du,{removeExtmapAllowMixed:()=>dc,shimAddIceCandidateNullOrEmpty:()=>aa,shimConnectionState:()=>uc,shimMaxMessageSize:()=>sa,shimParameterlessSetLocalDescription:()=>oa,shimRTCIceCandidate:()=>na,shimRTCIceCandidateRelayProtocol:()=>hc,shimSendThrowTypeError:()=>ra});var hr=Fu(uu());function na(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let t=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new t(i),r=hr.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(i)},n.RTCIceCandidate.prototype=t.prototype,rn(n,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new n.RTCIceCandidate(e.candidate),writable:"false"}),e))}function hc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||rn(n,"icecandidate",t=>{if(t.candidate){let e=hr.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function sa(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let c=hr.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=hr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=hr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return a.apply(this,arguments)}}function ra(n,t){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return e(r,this),r},rn(n,"datachannel",s=>(e(s.channel,s.target),s))}function uc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let t=n.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let i=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function dc(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function aa(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function oa(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var a1=Fu(uu());function Wp({window:n}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=ia,i=Bp(n),s={browserDetails:i,commonShim:du,extractVersion:cr,disableLog:Op,disableWarnings:Fp,sdp:a1};switch(i.browser){case"chrome":if(!rc||!sc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(i.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=rc,aa(n,i),oa(n,i),nc(n,i),zh(n,i),sc(n,i),Hh(n,i),Wh(n,i),Gh(n,i),Vh(n,i),Xh(n,i),na(n,i),hc(n,i),uc(n,i),sa(n,i),ra(n,i),dc(n,i);break;case"firefox":if(!cc||!oc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=cc,aa(n,i),oa(n,i),ac(n,i),oc(n,i),qh(n,i),$h(n,i),jh(n,i),Yh(n,i),Zh(n,i),Jh(n,i),Kh(n,i),Qh(n,i),tu(n,i),eu(n,i),na(n,i),uc(n,i),sa(n,i),ra(n,i);break;case"safari":if(!lc||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=lc,aa(n,i),oa(n,i),au(n,i),cu(n,i),su(n,i),iu(n,i),nu(n,i),ou(n,i),ru(n,i),lu(n,i),na(n,i),hc(n,i),sa(n,i),ra(n,i),dc(n,i);break;default:e("Unsupported browser!");break}return s}var o1=Wp({window:typeof window=="undefined"?void 0:window}),fu=o1;function ps(n,t,e,i){Object.defineProperty(n,t,{get:e,set:i,enumerable:!0,configurable:!0})}var pc=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],i=t.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}};function c1(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n)e.set(s,i),i+=s.byteLength;return e}var pu=fu.default||fu,ca=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let n=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?t>=this.minChromeVersion:n==="firefox"?t>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return pu.browserDetails.browser}getVersion(){return pu.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),t=pu.browserDetails.version||0;if(n==="chrome"&&t<this.minChromeVersion)return!1;if(n==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,i=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),i=!0}catch{}finally{e&&e.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},l1=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),$p=()=>Math.random().toString(36).slice(2),Xp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},mu=class extends pc{noop(){}blobToArrayBuffer(t,e){let i=new FileReader;return i.onload=function(s){s.target&&e(s.target.result)},i.readAsArrayBuffer(t),i}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Xp,this.browser=ca.getBrowser(),this.browserVersion=ca.getVersion(),this.pack=Nh,this.unpack=Uh,this.supports=(function(){let e={browser:ca.isBrowserSupported(),webRTC:ca.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let i;try{i=new RTCPeerConnection(Xp),e.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!ca.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return e})(),this.validateId=l1,this.randomToken=$p}},xi=new mu,h1="PeerJS: ";var gu=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let i=[h1,...e];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);t>=3?console.log(...i):t>=2?console.warn("WARNING",...i):t>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Tt=new gu,Au={},u1=Object.prototype.hasOwnProperty,di="~";function da(){}Object.create&&(da.prototype=Object.create(null),new da().__proto__||(di=!1));function d1(n,t,e){this.fn=n,this.context=t,this.once=e||!1}function qp(n,t,e,i,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new d1(e,i||n,s),a=di?di+t:t;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function fc(n,t){--n._eventsCount===0?n._events=new da:delete n._events[t]}function si(){this._events=new da,this._eventsCount=0}si.prototype.eventNames=function(){var t=[],e,i;if(this._eventsCount===0)return t;for(i in e=this._events)u1.call(e,i)&&t.push(di?i.slice(1):i);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};si.prototype.listeners=function(t){var e=di?di+t:t,i=this._events[e];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};si.prototype.listenerCount=function(t){var e=di?di+t:t,i=this._events[e];return i?i.fn?1:i.length:0};si.prototype.emit=function(t,e,i,s,r,a){var o=di?di+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,i),!0;case 4:return c.fn.call(c.context,e,i,s),!0;case 5:return c.fn.call(c.context,e,i,s,r),!0;case 6:return c.fn.call(c.context,e,i,s,r,a),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,p;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(t,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,e);break;case 3:c[d].fn.call(c[d].context,e,i);break;case 4:c[d].fn.call(c[d].context,e,i,s);break;default:if(!h)for(p=1,h=new Array(l-1);p<l;p++)h[p-1]=arguments[p];c[d].fn.apply(c[d].context,h)}}return!0};si.prototype.on=function(t,e,i){return qp(this,t,e,i,!1)};si.prototype.once=function(t,e,i){return qp(this,t,e,i,!0)};si.prototype.removeListener=function(t,e,i,s){var r=di?di+t:t;if(!this._events[r])return this;if(!e)return fc(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!i||a.context===i)&&fc(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:fc(this,r)}return this};si.prototype.removeAllListeners=function(t){var e;return t?(e=di?di+t:t,this._events[e]&&fc(this,e)):(this._events=new da,this._eventsCount=0),this};si.prototype.off=si.prototype.removeListener;si.prototype.addListener=si.prototype.on;si.prefixed=di;si.EventEmitter=si;Au=si;var ms={};ps(ms,"ConnectionType",()=>Wn);ps(ms,"PeerErrorType",()=>De);ps(ms,"BaseConnectionErrorType",()=>xu);ps(ms,"DataConnectionErrorType",()=>Ru);ps(ms,"SerializationType",()=>vc);ps(ms,"SocketEventType",()=>Vn);ps(ms,"ServerMessageType",()=>ni);var Wn=(function(n){return n.Data="data",n.Media="media",n})({}),De=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),xu=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Ru=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),vc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Vn=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),ni=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Yp="1.5.5",_u=class extends Au.EventEmitter{constructor(t,e,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+i+s+"peerjs?key="+r}start(t,e){this._id=t;let i=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Yp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Tt.log("Server message received:",r)}catch{Tt.log("Invalid server message",s.data);return}this.emit(Vn.Message,r)},this._socket.onclose=s=>{this._disconnected||(Tt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Vn.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Tt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Tt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:ni.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Vn.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},mc=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===Wn.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let i=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Tt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Tt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Tt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:ni.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Tt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(xu.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Tt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(xu.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Tt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Tt.log("Listening for data channel"),t.ondatachannel=a=>{Tt.log("Received data channel");let o=a.channel;r.getConnection(e,i)._initializeDataChannel(o)},Tt.log("Listening for remote stream"),t.ontrack=a=>{Tt.log("Received remote stream");let o=a.streams[0],c=r.getConnection(e,i);if(c.type===Wn.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Tt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(e||i)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createOffer(this.connection.options.constraints);Tt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Tt.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Wn.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:ni.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(De.WebRTC,s),Tt.log("Failed to setLocalDescription, ",s))}}catch(i){e.emitError(De.WebRTC,i),Tt.log("Failed to createOffer, ",i)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createAnswer();Tt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Tt.log("Set localDescription:",i,`for:${this.connection.peer}`),e.socket.send({type:ni.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(De.WebRTC,s),Tt.log("Failed to setLocalDescription, ",s)}}catch(i){e.emitError(De.WebRTC,i),Tt.log("Failed to create answer, ",i)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let i=this.connection.peerConnection,s=this.connection.provider;Tt.log("Setting remote description",e);let r=this;try{await i.setRemoteDescription(e),Tt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(De.WebRTC,a),Tt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){Tt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Tt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(De.WebRTC,e),Tt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Tt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Tt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(i=>{e.addTrack(i,t)})}_addStreamToMediaConnection(t,e){Tt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},gc=class extends Au.EventEmitter{emitError(t,e){Tt.error("Error:",e),this.emit("error",new yu(`${t}`,e))}},yu=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},xc=class extends gc{get open(){return this._open}constructor(t,e,i){super(),this.peer=t,this.provider=e,this.options=i,this._open=!1,this.metadata=i.metadata}},Su,ha=class ha extends xc{get type(){return Wn.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,i){super(t,e,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ha.ID_PREFIX+xi.randomToken(),this._negotiator=new mc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Tt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Tt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Tt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,i=t.payload;switch(t.type){case ni.Answer:this._negotiator.handleSDP(e,i.sdp),this._open=!0;break;case ni.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Tt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Tt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Su=new WeakMap,dr(ha,Su,ha.ID_PREFIX="mc_");var _c=ha,vu=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${i}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Yp),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Tt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==xi.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===xi.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Tt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Eu,Tu,fs=class fs extends xc{get type(){return Wn.Data}constructor(t,e,i){super(t,e,i),this.connectionId=this.options.connectionId||fs.ID_PREFIX+$p(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new mc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Tt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Tt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Tt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Ru.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case ni.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case ni.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Tt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Eu=new WeakMap,Tu=new WeakMap,dr(fs,Eu,fs.ID_PREFIX="dc_"),dr(fs,Tu,fs.MAX_BUFFERED_AMOUNT=8388608);var yc=fs,fa=class extends yc{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>yc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Tt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},la=class extends fa{close(t){super.close(t),this._chunkedData={}}constructor(t,e,i){super(t,e,i),this.chunker=new pc,this.serialization=vc.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=Uh(t),i=e.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,i=this._chunkedData[e]||{data:[],count:0,total:t.total};if(i.data[t.n]=new Uint8Array(t.data),i.count++,this._chunkedData[e]=i,i.total===i.count){delete this._chunkedData[e];let s=c1(i.data);this._handleDataMessage({data:s})}}_send(t,e){let i=Nh(t);if(i instanceof Promise)return this._send_blob(i);if(!e&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Tt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let i of e)this.send(i,!0)}},bu=class extends fa{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=vc.None}},Mu=class extends fa{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),i=e.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let i=this.encoder.encode(this.stringify(t));if(i.byteLength>=xi.chunkedMTU){this.emitError(Ru.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...t){super(...t),this.serialization=vc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var wu,ua=class ua extends gc{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,i]of this._connections)t[e]=i;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:bu,json:Mu,binary:la,"binary-utf8":la,default:la},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(t&&t.constructor==Object?e=t:t&&(i=t.toString()),e={debug:0,host:xi.CLOUD_HOST,port:xi.CLOUD_PORT,path:"/",key:ua.DEFAULT_KEY,token:xi.randomToken(),config:xi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==xi.CLOUD_HOST?this._options.secure=xi.isSecure():this._options.host==xi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Tt.setLogFunction(this._options.logFunction),Tt.logLevel=this._options.debug||0,this._api=new vu(e),this._socket=this._createServerConnection(),!xi.supports.audioVideo&&!xi.supports.data){this._delayedAbort(De.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!xi.validateId(i)){this._delayedAbort(De.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(De.ServerError,s))}_createServerConnection(){let t=new _u(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Vn.Message,e=>{this._handleMessage(e)}),t.on(Vn.Error,e=>{this._abort(De.SocketError,e)}),t.on(Vn.Disconnected,()=>{this.disconnected||(this.emitError(De.Network,"Lost connection to server."),this.disconnect())}),t.on(Vn.Close,()=>{this.disconnected||this._abort(De.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,i=t.payload,s=t.src;switch(e){case ni.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ni.Error:this._abort(De.ServerError,i.msg);break;case ni.IdTaken:this._abort(De.UnavailableID,`ID "${this.id}" is taken`);break;case ni.InvalidKey:this._abort(De.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ni.Leave:Tt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case ni.Expire:this.emitError(De.PeerUnavailable,`Could not connect to peer ${s}`);break;case ni.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Tt.warn(`Offer received for existing Connection ID:${r}`)),i.type===Wn.Media){let c=new _c(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(i.type===Wn.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{Tt.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!i){Tt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):Tt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Tt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,i),i}call(t,e,i={}){if(this.disconnected){Tt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Tt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new _c(t,this,{...i,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Tt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let i=e.indexOf(t);i!==-1&&e.splice(i,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let i=this._connections.get(t);if(!i)return null;for(let s of i)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Tt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Tt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let i of e)i.close()}disconnect(){if(this.disconnected)return;let t=this.id;Tt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Tt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Tt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(De.ServerError,e))}};wu=new WeakMap,dr(ua,wu,ua.DEFAULT_KEY="peerjs");var pa=ua;var Zp="edoracer-race/",jp="edoracer-kart-",Cu=(()=>{try{if(window.RACER_RELAYS)return window.RACER_RELAYS;let n=localStorage.getItem("racer_relays");if(n)return JSON.parse(n)}catch{}return["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"]})(),f1={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.cloudflare.com:3478"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Jp=()=>Object.assign({debug:0,config:f1},window.RACER_PEER||{});function Kp(n,t,e,i){let s=new TextEncoder,r=new TextDecoder,a=null,o=new Uint8Array(0),c=!1,l=!1,h=0,d=(...f)=>{let m=0;for(let v of f)m+=v.length;let y=new Uint8Array(m),_=0;for(let v of f)y.set(v,_),_+=v.length;return y},u=f=>{let m=s.encode(f),y=new Uint8Array(m.length+2);return y[0]=m.length>>8,y[1]=m.length&255,y.set(m,2),y},p=(f,m)=>{let y=[f],_=m.length;do{let v=_%128;_=Math.floor(_/128),_>0&&(v|=128),y.push(v)}while(_>0);return d(new Uint8Array(y),m)},x=()=>{l||(l=!0,clearInterval(h),i("close"))},g={pub(f,m){if(c&&!l)try{a.send(p(48,d(u(f),s.encode(m))))}catch{}},sub(f){if(c&&!l)try{a.send(p(130,d(new Uint8Array([0,1]),u(f),new Uint8Array([0]))))}catch{}},close(){if(!l){l=!0,clearInterval(h);try{c&&a.send(new Uint8Array([224,0])),a.close()}catch{}}}};try{a=new WebSocket(n,"mqtt")}catch{return setTimeout(x,0),g}return a.binaryType="arraybuffer",a.onopen=()=>{try{a.send(p(16,d(u("MQTT"),new Uint8Array([4,2|(e?4:0),0,30]),u(t),...e?[u(e[0]),u(e[1])]:[])))}catch{x()}},a.onmessage=f=>{for(o=d(o,new Uint8Array(f.data));!(o.length<2);){let m=1,y=0,_=1,v=!1;for(;_<o.length&&_<5;_++)if(y+=(o[_]&127)*m,m*=128,!(o[_]&128)){v=!0,_++;break}if(!v||o.length<_+y)break;let E=o[0],S=o.slice(_,_+y);if(o=o.slice(_+y),E>>4===2)if(S[1]===0)c=!0,h=setInterval(()=>{try{a.send(new Uint8Array([192,0]))}catch{}},12e3),i("open");else{try{a.close()}catch{}x()}else if(E>>4===3){let T=S[0]<<8|S[1];i("msg",r.decode(S.subarray(2,2+T)),r.decode(S.subarray(2+T+(E&6?2:0))))}}},a.onclose=x,a.onerror=x,g}var ma=class{constructor(){this.handlers={},this.links=new Map,this.isHost=!1,this.pid=null,this.code=null,this.link=null,this.n=0,this.cleanup=[],this.via=""}on(t,e){(this.handlers[t]=this.handlers[t]||[]).push(e)}off(t){delete this.handlers[t]}emit(t,...e){(this.handlers[t]||[]).forEach(i=>i(...e))}host(t=0){this.isHost=!0,this.pid="h";let e=this.code=String(1e5+Math.floor(Math.random()*9e5)),i=!1,s=!1,r=0,a=0,o=d=>{let u="p"+ ++this.n;d.pid=u,this.links.set(u,d),d.onmsg=p=>this.emit("msg",p,u),d.onclose=()=>{this.links.get(u)===d&&(this.links.delete(u),this.emit("leave",u))},this.emit("join",u)},c=()=>{i||s||(a===1||r===1)&&(i=!0,this.emit("open",e))},l=Zp+e,h=[];for(let d of Cu){let u={},p=Kp(d,"rch"+e+Math.random().toString(36).slice(2,8),[l+"/X",JSON.stringify({bye:1})],(x,g,f)=>{if(x==="open")p.sub(l+"/H"),a=1,c();else if(x==="msg"){let m;try{m=JSON.parse(f)}catch{return}if(!m||!m.from)return;let y=u[m.from];if(m.syn){p.pub(l+"/"+m.from,JSON.stringify({ack:1}));return}if(m.bye){y&&(delete u[m.from],y.onclose());return}y||(y=u[m.from]={relay:1,send:_=>p.pub(l+"/"+m.from,JSON.stringify({d:_})),close(){p.pub(l+"/"+m.from,JSON.stringify({bye:1})),delete u[m.from]}},o(y)),m.d&&y.onmsg(m.d)}else for(let m in u){let y=u[m];delete u[m],y.onclose()}});h.push(p)}this.cleanup.push(()=>{for(let d of h)d.pub(l+"/X",JSON.stringify({bye:1})),d.close()}),setTimeout(()=>{r||(r=2,c())},3500),setTimeout(()=>{!i&&!s&&(s=!0,this.emit("error","Weder die Umleitung noch der Vermittlungsdienst sind erreichbar. Pr\xFCfe deine Internetverbindung."))},12e3);try{let d=this.peer=new pa(jp+e,Jp());d.on("open",()=>{r=1,c()}),d.on("error",u=>{if(r!==1){if(u&&u.type==="unavailable-id"&&!i&&t<4){s=!0,this.close(!0),this.host(t+1);return}r=2,c()}}),d.on("disconnected",()=>{try{d.reconnect()}catch{}}),d.on("connection",u=>{let p={send:g=>{try{u.send(JSON.stringify(g))}catch{}},close(){try{u.close()}catch{}}},x=!1;u.on("open",()=>{x=!0,o(p)}),u.on("data",g=>{if(x)try{p.onmsg(typeof g=="string"?JSON.parse(g):g)}catch{}}),u.on("close",()=>x&&p.onclose()),u.on("error",()=>x&&p.onclose())})}catch{r=2,c()}}join(t){this.isHost=!1,this.code=t;let e=!1,i=(p,x)=>{if(e){try{p.close()}catch{}return}e=!0,this.link=p,this.via=x,p.onmsg=g=>this.emit("msg",g,"h"),p.onclose=()=>this.emit("closed"),this.emit("connected")},s=p=>{e||(e=!0,this.emit("error",p))},r=Zp+t,a="c"+Math.random().toString(36).slice(2,9),o=[],c=!1,l=0,h=()=>{if(!e){this.emit("status","Umleitung antwortet nicht, versuche die direkte Verbindung \u2026"),setTimeout(()=>s("Kein Spiel mit diesem Code gefunden \u2013 weder \xFCber die Umleitung noch direkt. Code pr\xFCfen oder ein anderes Netz versuchen."),9e3);try{let p=this.peer=new pa(Jp());p.on("error",x=>s(x&&x.type==="peer-unavailable"?"Kein Spiel mit diesem Code gefunden.":"Keine Verbindung m\xF6glich. Pr\xFCfe deine Internetverbindung.")),p.on("open",()=>{let x=p.connect(jp+t,{reliable:!0}),g=!1,f={send:m=>{try{x.send(JSON.stringify(m))}catch{}},close(){try{x.close()}catch{}}};x.on("open",()=>{g=!0,i(f,"direkt")}),x.on("data",m=>{if(g&&f.onmsg)try{f.onmsg(typeof m=="string"?JSON.parse(m):m)}catch{}}),x.on("close",()=>{g&&f.onclose&&f.onclose()}),x.on("error",()=>{g&&f.onclose&&f.onclose()})})}catch{s("Keine Verbindung m\xF6glich.")}}},d=0,u=()=>{if(!c){c=!0,clearTimeout(d);for(let p of o)try{p.close()}catch{}h()}};Cu.forEach((p,x)=>{let g=!1,f={relay:1,send:y=>m.pub(r+"/H",JSON.stringify({from:a,d:y})),close(){m.pub(r+"/H",JSON.stringify({from:a,bye:1})),m.close()}},m=Kp(p,"rcc"+a+x,[r+"/H",JSON.stringify({from:a,bye:1})],(y,_,v)=>{if(y==="open"){if(c)return;m.sub(r+"/"+a),m.sub(r+"/X");let E=()=>{!g&&!c&&m.pub(r+"/H",JSON.stringify({from:a,syn:1}))};setTimeout(E,150),setTimeout(E,1200),setTimeout(E,2600),setTimeout(E,4200)}else if(y==="msg"){let E;try{E=JSON.parse(v)}catch{return}if(!E)return;if(E.ack){if(!g&&!c){g=!0,c=!0,clearTimeout(d);for(let S of o)if(S!==m)try{S.close()}catch{}i(f,"Umleitung")}return}if(!g)return;if(E.bye){m.close(),f.onclose&&f.onclose();return}E.d&&f.onmsg&&f.onmsg(E.d)}else g?f.onclose&&f.onclose():!c&&++l>=Cu.length&&u()});o.push(m)}),d=setTimeout(u,6e3),this.cleanup.push(()=>{for(let p of o)try{p.close()}catch{}})}send(t){if(this.isHost)for(let e of this.links.values())e.send(t);else this.link&&this.link.send(t)}sendTo(t,e){let i=this.links.get(t);i&&i.send(e)}relay(t,e){for(let[i,s]of this.links)i!==e&&s.send(t)}close(t){try{this.link&&this.link.close()}catch{}for(let e of this.links.values())try{e.close()}catch{}for(let e of this.cleanup)try{e()}catch{}this.cleanup=[];try{this.peer&&this.peer.destroy()}catch{}this.links.clear(),this.link=null,this.peer=null,t||(this.handlers={})}};var Oe=(n,t=document)=>t.querySelector(n),Fe=Th,Pu="kessler",Iu=class{constructor(){this.touchMode=Xf(),this.settings=Object.assign({quality:this.touchMode?"mittel":"hoch",style:"retro",items:"aus",music:.5,sfx:.8,camDist:6.2,autoGas:!0,name:"",char:"kessler",kart:null,bindings:null},ii("racer.settings",{})),this.settings.char=Pu,this.settings.kart=Ph(this.settings.kart),ic(),ch(this.settings.style!=="modern"),this.settings.kart=Ze(this.settings.kart),this.settings.bindings=Mh(this.settings.bindings),ue.setBindings(this.settings.bindings),oe.setVolumes(this.settings.sfx,this.settings.music);let t=Oe("#c");this.renderer=new Ir({canvas:t,antialias:this.settings.quality!=="niedrig",powerPreference:"high-performance"}),this.renderer.toneMapping=Ys,this.renderer.toneMappingExposure=1.05,this.applyQuality(),ip(this.renderer),this.race=null,this.menuEl=Oe("#menu"),this.acc=0,this.last=performance.now(),this._buildShowroom(),this.applySkin(),this._bindGlobal(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.title(),requestAnimationFrame(e=>this.loop(e))}applyQuality(){let t=this.settings.quality,e=window.devicePixelRatio||1,i=this.settings.style!=="modern";if(i){let s=t==="hoch"?480:t==="mittel"?400:320;this.renderer.setPixelRatio(Math.min(e,s/Math.max(240,window.innerHeight))),this.renderer.toneMapping=Ur,this.renderer.toneMappingExposure=1}else this.renderer.setPixelRatio(t==="niedrig"?Math.min(e,1):t==="mittel"?Math.min(e,1.5):Math.min(e,2)),this.renderer.toneMapping=Ys,this.renderer.toneMappingExposure=1.05;this.renderer.shadowMap.enabled=t==="hoch"&&!i,this.renderer.shadowMap.type=ql}saveSettings(){en("racer.settings",this.settings)}resize(){this.settings.style!=="modern"&&this.applyQuality(),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.showCam.aspect=window.innerWidth/window.innerHeight,this.showCam.updateProjectionMatrix()}applySkin(){let t=document.body;[...t.classList].filter(e=>e.startsWith("skin-")).forEach(e=>t.classList.remove(e)),this.settings.skin&&this.settings.skin!=="classic"&&t.classList.add("skin-"+this.settings.skin)}_buildShowroom(){let t=this.settings.showroom||"classic";if(this.showKind=t,this.showKartId=null,this.showFx=null,this.showCam=this.showCam||new Le(40,1,.1,400),Rh[t]){let p=g=>{let f=ae[(g+1)%ae.length],m=hs(f,1,{chassis:hi.chassis[(g*3+1)%hi.chassis.length].id,paint:"auto"});return this.settings.style!=="modern"&&nn(m.root),m.root},x=Rh[t]({car:p});this.settings.style!=="modern"&&(nn(x.scene),nn(x.stage)),this.show=x.scene,this.showFx=x,this.turn=new re,x.scene.add(this.turn),x.scene.add(x.stage),this.setShowKart(this.settings.char);return}let e=this.show=new mi;e.background=new ut(1053207),e.fog=new Pi(1053207,18,55),e.add(new vn(12572415,2759232,1.2));let i=new bi(16777215,2.6);i.position.set(5,8,6),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),e.add(i);let s=new bi(16767392,1.4);s.position.set(-6,3,-6),e.add(s);let r=new bi(12572415,1.2);r.position.set(6,2,-5),e.add(r);let a=new K(new Ye(3.4,3.6,.35,48),new vt({color:2764085,metalness:.5,roughness:.35})),o=new re;e.add(o),this.showFx={stage:o,tick(){}},a.position.y=-.18,a.receiveShadow=!0,o.add(a);let c=new K(new Ki(3.45,.05,8,64),new Rt({color:15212586}));c.rotation.x=Math.PI/2,c.position.y=0,o.add(c);let l=new K(new li(60,48),new vt({color:1382172,roughness:.55,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.y=-.36,l.receiveShadow=!0,e.add(l);for(let p=0;p<6;p++){let x=new K(new Se(6,.12,.5),new Rt({color:16052712}));x.position.set(-12+p%3*12,9,-6+Math.floor(p/3)*10),e.add(x)}let h=(()=>{let p=document.createElement("canvas");p.width=256,p.height=32;let x=p.getContext("2d");for(let f=0;f<32;f++)for(let m=0;m<4;m++)x.fillStyle=(f+m)%2?"#1a1c22":"#d9d9d9",x.fillRect(f*8,m*8,8,8);let g=new gi(p);return g.wrapS=ke,g.repeat.set(6,1),g.colorSpace=Jt,g})(),d=new K(new Kt(80,1.2),new Rt({map:h}));d.position.set(0,2.2,-16),e.add(d);let u=new K(new Kt(80,20),new vt({color:1777189,roughness:.9}));u.position.set(0,8,-16.05),e.add(u),this.turn=new re,e.add(this.turn),this.setShowKart(this.settings.char)}setShowKart(t,e=this.settings.kart){let i=t+JSON.stringify(e||{});if(this.showKartId===i)return;this.showKartId=i;let s=ae.find(a=>a.id===t)||ae[0];this.turn.traverse(a=>{a.geometry&&a.geometry.dispose()}),this.turn.clear();let r=hs(s,1,e);this.settings.style!=="modern"&&nn(r.root),r.root.scale.setScalar(1),r.root.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),this.turn.add(r.root)}renderShowroom(t){let e=this.showFx;!this._drag&&!(e&&e.noSpin&&!this.showFocus)?this.turn.rotation.y+=t*(this.showFocus?.18:.5):e&&e.noSpin&&!this._drag&&(this.turn.rotation.y+=(Math.PI-.55-this.turn.rotation.y)*Math.min(1,t*3));let i=performance.now()*2e-4,s=this.showFocus,r=s==="wheels"?[2.4,1.4,6.8,.5]:s==="wing"?[1.6,3,8.2,.9]:s?[1.6,2.3,8.6,.7]:[Math.sin(i)*1.2,2.4,7.8,.7];this._camT=this._camT||r.slice();for(let c=0;c<4;c++)this._camT[c]+=(r[c]-this._camT[c])*Math.min(1,t*4);this.showCam.position.set(this._camT[0],this._camT[1],this._camT[2]),this.showCam.lookAt(s?this.turn.position.x*.8:0,this._camT[3],0);let a=window.innerWidth>820,o=this.menuEl.querySelector(".garage");this.turn.position.x=a?o?2.9:2.6:0,this.turn.position.z=a?0:-1.5,e&&(e.stage.position.copy(this.turn.position),e.follow&&e.follow.position.copy(this.turn.position),e.tick(performance.now()*.001,t)),this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.show,this.showCam)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),this.race){let i=this.race,s=ue.read("any").pause;for(let a of i.locals)a.device!=="any"&&(s=s||ue.read(a.device).pause);if(this.locals0Pause(s)&&!i.ended&&this.menuEl.style.display==="none"&&!ue.capturing&&this.togglePause(),!i.paused||i.mode==="online"){this.acc+=e;let a=1/60,o=0;for(;this.acc>=a&&o<6;)i.update(a),this.acc-=a,o++;o>=6&&(this.acc=0)}this.race&&this.race.render(this.renderer,e),this.menuNav()}else this.renderShowroom(e),ue.pollCapture(),this.menuNav(),this.joinScreen&&this.joinScreen(e);ue.endFrame()}locals0Pause(t){let e=t&&!this._pPrev;return this._pPrev=t,e}menuNav(){if(this.joinScreen)return;let t=Oe("#pause"),e=t.style.display==="flex"?t:this.menuEl.style.display!=="none"?this.menuEl:null;if(!e)return;let i=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],s=0,r=0;for(let E of i){let S=T=>E.buttons[T]&&E.buttons[T].pressed;Math.abs(E.axes[0]||0)>.6&&(s=Math.sign(E.axes[0])),Math.abs(E.axes[1]||0)>.6&&(r=Math.sign(E.axes[1])),S(12)&&(r=-1),S(13)&&(r=1),S(14)&&(s=-1),S(15)&&(s=1)}let a=this._navAx||[0,0];this._navAx=[s,r];let o=ue.pressed("ArrowUp")||r<0&&a[1]>=0,c=ue.pressed("ArrowDown")||r>0&&a[1]<=0,l=ue.pressed("ArrowLeft")||s<0&&a[0]>=0,h=ue.pressed("ArrowRight")||s>0&&a[0]<=0,d=this.padButtonEdge(0),u=this.padButtonEdge(1),p=ue.pressed("Escape")&&!this.race;if(ue.capturing||performance.now()<(this.navBlock||0)||!(o||c||l||h||d||u||p)||document.activeElement&&document.activeElement.tagName==="INPUT"&&!(d||u))return;let x=Array.from(e.querySelectorAll("button:not([disabled])")).filter(E=>E.offsetParent!==null);if(!x.length)return;let g=x.indexOf(document.activeElement);if(u||p){let E=e.querySelector("[data-back]");E&&E.click();return}if(d){g>=0?x[g].click():x[0].focus();return}if(g<0){(e.querySelector("button.primary:not([disabled])")||x[0]).focus();return}let f=x[g].getBoundingClientRect(),m=f.left+f.width/2,y=f.top+f.height/2,_=-1,v=1e9;x.forEach((E,S)=>{if(S===g)return;let T=E.getBoundingClientRect(),C=T.left+T.width/2,b=T.top+T.height/2,M=C-m,A=b-y,I=!1;if(o&&(I=A<-8),c&&(I=A>8),l&&(I=M<-8),h&&(I=M>8),!I)return;let O=o||c?Math.abs(A)+Math.abs(M)*2:Math.abs(M)+Math.abs(A)*2;O<v&&(v=O,_=S)}),_>=0&&(x[_].focus(),x[_].scrollIntoView({block:"nearest"}),oe.play("click",.6))}padButtonEdge(t){let i=(navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[]).some(r=>r.buttons[t]&&r.buttons[t].pressed);this._pb=this._pb||{};let s=i&&!this._pb[t];return this._pb[t]=i,s}_bindGlobal(){let t=Oe("#menu");t.addEventListener("pointerdown",s=>{s.target===t&&!this.race&&(this._drag={x:s.clientX},t.setPointerCapture&&t.setPointerCapture(s.pointerId))}),t.addEventListener("pointermove",s=>{this._drag&&(this.turn.rotation.y+=(s.clientX-this._drag.x)*.012,this._drag.x=s.clientX)});let e=()=>{this._drag=null};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),Oe("#fsBtn").addEventListener("click",()=>this.toggleFullscreen());let i=()=>{oe.init(),!this.race&&!this._menuMusic&&(this._menuMusic=!0,oe.startMusic("menu",112))};window.addEventListener("pointerdown",i),window.addEventListener("keydown",i),document.querySelectorAll("#touch [data-t]").forEach(s=>{let r=s.dataset.t,a=c=>{c.preventDefault(),ui[r]=!0,s.classList.add("on"),r==="pause"&&this.togglePause()},o=c=>{c.preventDefault(),ui[r]=!1,s.classList.remove("on")};s.addEventListener("pointerdown",c=>{s.setPointerCapture&&s.setPointerCapture(c.pointerId),a(c)}),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.race&&!this.race.paused&&this.race.mode!=="online"&&this.togglePause()})}toggleFullscreen(){let t=document;if(!t.fullscreenElement&&!t.webkitFullscreenElement){let e=t.documentElement,i=e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen&&e.webkitRequestFullscreen();i&&i.then&&i.then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}else(t.exitFullscreen||t.webkitExitFullscreen).call(t)}screen(t,e=""){this.joinScreen=null,this.menuEl.className="menu "+e,this.menuEl.innerHTML=t,this.menuEl.style.display="flex";let i=this.menuEl.querySelector("[autofocus]")||this.menuEl.querySelector("button.primary");i&&!this.touchMode&&setTimeout(()=>i.focus(),30),this.menuEl.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>oe.play("select",.8)))}unlockNote(){let t=ic();return t.length?`<div class="unlock">${Lt("cup")}<div><small>Freigeschaltet</small><b>${t.join(" \xB7 ")}</b></div></div>`:""}on(t,e){this.menuEl.querySelectorAll(t).forEach(i=>i.addEventListener("click",s=>e(i,s)))}hideMenu(){this.menuEl.style.display="none",this.menuEl.innerHTML=""}title(){this.endRace(),this.mode=null,this.split=!1,this.gp=null,this.players=null,this.screen(`
      <div class="panel title">
        <div class="logo"><span>RACER</span><small>Arcade Grand Prix</small></div>
        <nav class="mainnav">
          <button class="nav" data-a="gp" autofocus><i>01</i><b>Grand Prix</b><small>${Fn.length} Cups \xB7 ${ki.length} Strecken</small></button>
          <button class="nav" data-a="vs"><i>02</i><b>Einzelrennen</b><small>Freie Streckenwahl</small></button>
          <button class="nav" data-a="tt"><i>03</i><b>Zeitfahren</b><small>Medaillen und Geist</small></button>
          <button class="nav" data-a="split"><i>04</i><b>Splitscreen</b><small>2\u20134 Spieler</small></button>
          <button class="nav" data-a="online"><i>05</i><b>Online</b><small>Spiel mit Code</small></button>
        </nav>
        <div class="subnav"><button class="btn ghost sm" data-a="garage">${Lt("wrench")}Garage</button><button class="btn ghost sm" data-a="settings">${Lt("gear")}Einstellungen</button></div>
        <div class="hint">${this.touchMode?"Tipp: Querformat + Vollbild f\xFCr das beste Erlebnis":this.keyHint("kb")}</div>
      </div>
      <div class="chip">${(()=>{let t=ae.find(i=>i.id===this.settings.char)||ae[0],e=hi.chassis.find(i=>i.id===Ze(this.settings.kart).chassis);return`<i style="background:${t.color}"></i><div><small>Fahrer \xB7 Fahrzeug</small><b>${Fe(this.settings.name||"Du")} \xB7 ${e?e.name:""}</b></div>`})()}</div>
      <div class="ver">Version 2.4</div>`,"left"),this.on("[data-a]",t=>{let e=t.dataset.a;e==="gp"||e==="vs"||e==="tt"?(this.mode=e,this.players=[{char:Pu,device:"any",name:this.settings.name||"Du",cfg:this.settings.kart}],e==="tt"?this.pickTrack(150):this.pickCC()):e==="garage"?this.garage(this.settings.char,this.settings.kart,i=>{this.settings.kart=i,this.saveSettings(),this.title()},()=>this.title()):e==="split"?this.splitJoin():e==="online"?this.onlineMenu():e==="settings"&&this.settingsScreen()})}pickChar(t,e="Team w\xE4hlen",i=()=>this.title()){let s=this.settings.char,r=a=>'<i class="bar"><b style="width:'+a*20+'%"></b></i>';this.screen(`
      <div class="panel wide">
        <h2>${e}</h2>
        <div class="chars">${ae.map(a=>`
          <button class="card char ${a.id===s?"sel":""}" data-c="${a.id}" style="--c:${a.color}">
            <div class="swatch"><span>${a.name[0]}</span></div>
            <div class="cn">${a.name}</div><div class="cd">${a.desc}</div>
            <div class="stats"><label>Tempo</label>${r(a.stats.speed)}<label>Beschl.</label>${r(a.stats.accel)}<label>Handling</label>${r(a.stats.handling)}<label>Gewicht</label>${r(a.stats.weight)}</div>
          </button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn" data-garage>${Lt("wrench")}Garage</button><button class="btn primary" data-ok>Weiter${Lt("arrowR")}</button></div>
      </div>`,"left"),this.setShowKart(s),this.on("[data-garage]",()=>{this.settings.char=s,this.saveSettings(),this.garage(s,this.settings.kart,a=>{this.settings.kart=a,this.saveSettings(),this.pickChar(t,e,i)},()=>this.pickChar(t,e,i))}),this.on(".char",a=>{s=a.dataset.c,this.setShowKart(s),this.menuEl.querySelectorAll(".char").forEach(o=>o.classList.toggle("sel",o===a))}),this.menuEl.querySelectorAll(".char").forEach(a=>a.addEventListener("focus",()=>this.setShowKart(a.dataset.c))),this.on("[data-back]",i),this.on("[data-ok]",()=>{this.settings.char=s,this.saveSettings(),t(s)}),this.menuEl.querySelectorAll(".char").forEach(a=>a.addEventListener("dblclick",()=>{this.settings.char=a.dataset.c,this.saveSettings(),t(a.dataset.c)}))}pickCC(t){this.screen(`
      <div class="panel">
        <h2>Hubraum</h2>
        <div class="col">
          ${[50,100,150].map(e=>`<button class="btn ${e===100?"primary":""}" data-cc="${e}">${On[e].label}<small>${e===50?"Gem\xFCtlich":e===100?"Ausgewogen":"Volle Kanne"}</small></button>`).join("")}
        </div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.split?this.splitMode():this.title()),this.on("[data-cc]",e=>{this.cc=+e.dataset.cc,t?t(this.cc):this.mode==="gp"?this.pickCup():this.pickTrack(this.cc)})}pickCup(){let t=ii("racer.cups",{});this.screen(`
      <div class="panel">
        <h2>Cup w\xE4hlen</h2>
        <div class="col">${Fn.map(e=>Gn("cup",e.id)?`<button class="btn primary" data-cup="${e.id}">${Lt("cup")}${e.name}<small>${e.tracks.map(i=>ki.find(s=>s.id===i).name).join(" \xB7 ")}${t[e.id+this.cc]?" \xB7 Bestes: "+t[e.id+this.cc]+".":""}</small></button>`:`<button class="btn locked" disabled>${Lt("cup")}${e.name}<small>Gesperrt \xB7 ${ec("cup",e.id)}</small></button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.pickCC()),this.on("[data-cup]",e=>{let i=Fn.find(s=>s.id===e.dataset.cup);this.gp={cup:i,idx:0,points:{},cc:this.cc,history:[]},this.startRace({mode:"gp",trackId:i.tracks[0],cc:this.cc})})}pickTrack(t,e){this.screen(`
      <div class="panel wide">
        <h2>Strecke w\xE4hlen ${this.mode==="tt"?"\xB7 Zeitfahren 150 ccm":""}</h2>
        ${Fn.map(i=>`<h3 class="cuphead">${i.name}</h3><div class="tracks">${i.tracks.map(s=>ki.find(r=>r.id===s)).map(s=>{let r=js[s.theme],a=ii("racer.ghost2."+s.id+(s.rev?"~"+s.rev:"")+"."+t,null),o=this.mode==="tt"&&ii("racer.medals",{})[s.id]||0;return!this.split&&!Lp(s.id)?`<button class="card track locked" disabled style="--a:${r.sky[0]};--b:${r.sky[2]}"><div class="tpic" style="background-image:url(${(window.RACER_PREVIEWS||{})[s.id]||"previews/"+s.id+".jpg"})"></div><div class="cn">${s.name}</div><div class="lk">${ec("cup",i.id)}</div></button>`:`<button class="card track" data-t="${s.id}" style="--a:${r.sky[0]};--b:${r.sky[2]}">
            <div class="tpic" style="background-image:url(${(window.RACER_PREVIEWS||{})[s.id]||"previews/"+s.id+".jpg"})"><canvas width="200" height="120" data-map="${s.id}"></canvas></div>
            <div class="cn">${s.name}</div>
            <div class="cd">${this.mode==="tt"?a?"Rekord "+Mi(a.time):"Noch kein Rekord":s.closed===!1?"Von Start bis Ziel":s.laps+" Runden"}</div>
            <span class="tag">${s.closed===!1?"Etappe":"Rundkurs"}</span>
            ${o?`<span class="medal" style="--c:${["","#cd7f32","#c8ccd4","#ffd23a"][o]}"></span>`:""}
          </button>`}).join("")}</div>`).join("")}
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll("[data-map]").forEach(i=>p1(i,ki.find(s=>s.id===i.dataset.map))),this.on("[data-back]",()=>this.mode==="tt"?this.title():this.pickCC()),this.on("[data-t]",i=>e?e(i.dataset.t):this.startRace({mode:this.mode,trackId:i.dataset.t,cc:t}))}settingsScreen(){let t=this.settings,e=(i,s,r)=>`<div class="seg" data-key="${i}">${s.map((a,o)=>`<button class="btn sm ${t[i]===a?"on":""}" data-v="${a}">${r[o]}</button>`).join("")}</div>`;this.screen(`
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
          <label>Name</label><input type="text" maxlength="14" value="${Fe(t.name)}" placeholder="Dein Name" data-name>
        </div>
        <div class="keys">
          <b>Tastatur</b> ${this.keyHint("kb")}<br>
          <b>Controller</b> ${this.keyHint("pad")}<br>
          <b>Drift-Turbo</b> Drift halten + lenken \u2192 Funken blau \u2192 orange \u2192 lila, loslassen = Boost
        </div>
        <div class="row"><button class="btn ghost sm" data-unlock>${Ih()?"Freischaltungen wieder sperren":"Alles freischalten"}</button><button class="btn" data-binds>${Lt("pad")}Tastenbelegung \xE4ndern</button><button class="btn primary" data-back>${Lt("check")}Fertig</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll(".seg").forEach(i=>i.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>{let r=i.dataset.key,a=s.dataset.v;a=a==="true"?!0:a==="false"?!1:isNaN(+a)?a:+a,t[r]=a,i.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===s)),(r==="quality"||r==="style")&&(r==="style"&&(ch(a!=="modern"),Ep(),this._thumbs=null,this.showKartId=null,this.setShowKart(this.settings.char)),this.applyQuality(),this.resize()),this.saveSettings()}))),this.menuEl.querySelectorAll("[data-vol]").forEach(i=>i.addEventListener("input",()=>{t[i.dataset.vol]=+i.value,oe.setVolumes(t.sfx,t.music),this.saveSettings()})),Oe("[data-name]",this.menuEl).addEventListener("input",i=>{t.name=i.target.value.trim(),this.saveSettings()}),this.on("[data-back]",()=>this.title()),this.on("[data-binds]",()=>this.bindScreen("kb",()=>this.settingsScreen())),this.on("[data-unlock]",()=>{Dp(!Ih()),ic(),this.settings.kart=Ph(this.settings.kart),this.saveSettings(),this.settingsScreen()})}keyHint(t){let e=this.settings.bindings[t],i=s=>Fe(e[s].map(Qr).slice(0,2).join("/")||"\u2013");return`Gas ${i("gas")} \xB7 Bremse ${i("brake")} \xB7 Lenken ${i("left")} ${i("right")} \xB7 Drift ${i("drift")} \xB7 Nitro ${i("item")} \xB7 Pause ${i("pause")}`}bindScreen(t,e){let i=this.settings.bindings,s=t==="pad",r=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],a=s?r.length?"Erkannt: "+r.map(o=>Fe(o.id.replace(/\(.*?\)/g,"").trim().slice(0,40))).join(", ")+" \xB7 gilt f\xFCr alle Controller":"Kein Controller erkannt \u2013 dr\xFCck eine Taste am Controller.":t==="kb"?"Gilt f\xFCr Einzelspieler, Online und das Men\xFC. Maustasten und Mausrad gehen auch.":"Gilt f\xFCr den Splitscreen. Beitreten mit Drift- oder Nitro-Taste.";this.screen(`
      <div class="panel wide binds">
        <h2>Tastenbelegung</h2>
        <div class="seg tabs">${bh.map(([o,c])=>`<button class="btn sm ${o===t?"on":""}" data-prof="${o}">${c}</button>`).join("")}</div>
        <p class="hint">${a}</p>
        <div class="bgrid">${vh.map(([o,c])=>{let l=i[t][o];return`<div class="brow ${l.length?"":"missing"}"><span>${c}${l.length?"":" <small>\u2013 nicht belegt!</small>"}</span>${Array.from({length:qo},(h,d)=>`<button class="btn sm bind ${l[d]?"":"empty"}" data-bind="${o}:${d}">${l[d]?Fe(Qr(l[d])):"+"}</button>`).join("")}</div>`}).join("")}</div>
        <p class="hint" data-msg>Feld anklicken, dann ${s?"Controller-Taste oder Stick":"Taste, Maustaste oder Mausrad"} dr\xFCcken \xB7 Esc = abbrechen \xB7 Entf = Feld leeren</p>
        <div class="row"><button class="btn ghost" data-reset>${Lt("reset")}Standard (${Fe(bh.find(o=>o[0]===t)[1])})</button><button class="btn primary" data-back>${Lt("check")}Fertig</button></div>
      </div>`,"left"),this.on("[data-prof]",o=>this.bindScreen(o.dataset.prof,e)),this.on("[data-back]",()=>{ue.cancelCapture(),e()}),this.on("[data-reset]",()=>{i[t]=Yo($o[t]),ue.setBindings(i),this.saveSettings(),this.bindScreen(t,e)}),this.on("[data-bind]",o=>{if(ue.capturing)return;let[c,l]=o.dataset.bind.split(":"),h=+l;o.textContent=s?"Controller\u2026":"Dr\xFCcken\u2026",o.classList.add("wait"),ue.capture(s?"pad":"kb",d=>{this.navBlock=performance.now()+400;let u="";if(d!==null){let x=i[t][c];if(d==="")h<x.length&&x.splice(h,1);else{for(let[f,m]of vh){if(f===c)continue;let y=i[t][f].indexOf(d);y>=0&&(i[t][f].splice(y,1),u=`${Qr(d)} war bei \xAB${m}\xBB \u2013 dort entfernt.`)}let g=x.indexOf(d);g>=0&&x.splice(g,1),h<x.length?x[h]=d:x.push(d),x.length=Math.min(x.length,qo)}ue.setBindings(i),this.saveSettings()}if(this.bindScreen(t,e),u){let x=Oe("[data-msg]",this.menuEl);x&&(x.textContent=u,x.classList.add("warn"))}let p=this.menuEl.querySelector(`[data-bind="${c}:${h}"]`);p&&!this.touchMode&&p.focus()})})}thumb(t,e,i){let s=t+JSON.stringify(e)+i;if(this._thumbs=this._thumbs||new Map,this._thumbs.has(s))return this._thumbs.get(s);if(!this._thumbScene){let f=this._thumbScene=new mi;f.background=new ut(1382173),f.add(new vn(14542591,3158844,1.4));let m=new bi(16777215,2.4);m.position.set(4,6,5),f.add(m);let y=new K(new li(4,32),new vt({color:2369327,roughness:.6}));y.rotation.x=-Math.PI/2,f.add(y),this._thumbCam=new Le(32,16/10,.1,50)}let r=ae.find(f=>f.id===t)||ae[0],a=hs(r,1,e);this.settings.style!=="modern"&&nn(a.root),this._thumbScene.add(a.root);let o=this._thumbCam;i==="wheels"?(o.position.set(2.6,.9,2.1),o.lookAt(0,.4,.3)):i==="wing"?(o.position.set(-2.8,2.2,-4),o.lookAt(0,.9,-.6)):(o.position.set(2.9,1.9,3.5),o.lookAt(0,.55,0));let c=this.renderer,l=this._thumbW||256,h=this._thumbH||160,d=c.getPixelRatio();d<1&&c.setPixelRatio(1),c.setScissorTest(!1),c.setViewport(0,0,l,h),c.render(this._thumbScene,o);let u=document.createElement("canvas");u.width=l,u.height=h;let p=c.getPixelRatio(),x=c.domElement;u.getContext("2d").drawImage(x,0,x.height-h*p,l*p,h*p,0,0,l,h);let g=u.toDataURL("image/jpeg",.85);return d<1&&c.setPixelRatio(d),this._thumbScene.remove(a.root),a.root.traverse(f=>{f.geometry&&f.geometry.dispose()}),this._thumbs.set(s,g),g}garage(t,e,i,s){let r=Ze(e),a=this._garageTab||"chassis",o=ae.find(u=>u.id===t)||ae[0],c=Ze(e),l={speed:"Tempo",accel:"Beschl.",handling:"Handling",weight:"Gewicht",offroad:"Gel\xE4nde"},h=u=>Object.keys(u).map(p=>`<em class="${u[p]>0?"up":"down"}">${l[p]} ${u[p]>0?"+":"\u2212"}${Math.abs(u[p])}</em>`).join("")||"<em>neutral</em>",d=()=>{this._garageTab=a,this.showFocus=a;let u=Nr(o,r),p=Nr(o,c),x=[["chassis","Fahrzeug"],["wheels","R\xE4der"],["paint","Farben"]],g;if(a==="paint"){let f=(m,y,_)=>`<div class="paintrow"><label>${y}</label><div class="paints">${Js.filter(v=>m==="paint"||v.id!=="orig").map(v=>`<button class="paint ${v.id==="auto"?"auto":v.id==="orig"?"orig":""} ${r[m]===v.id?"sel":""}" data-pk="${m}" data-pv="${v.id}" style="--c:${v.id==="auto"?_:v.id};--c2:${_}" title="${v.id==="auto"?m==="paint"?"Fahrerfarbe":"Standard":v.name}"></button>`).join("")}</div></div>`;g=f("paint","Lack",o.color)+f("rim","Felgen","#ff8a1a")}else g=`<div class="parts">${hi[a].map(f=>Gn(a,f.id)?`<button class="card part ${r[a]===f.id?"sel":""}" data-part="${f.id}"><img alt="" src="${this.thumb(o.id,{...r,[a]:f.id},a)}"><div class="cn">${f.name}</div><div class="dl">${h(f.d)}</div></button>`:`<button class="card part locked" disabled><img alt="" src="${this.thumb(o.id,{...r,[a]:f.id},a)}"><div class="cn">${f.name}</div><div class="lk">${ec(a,f.id)}</div></button>`).join("")}</div>`;this.screen(`
        <div class="panel wide garage">
          <h2>Garage <span class="sub">${o.id===Pu?Fe(this.settings.name||"Du"):o.name}</span></h2>
          <div class="seg tabs">${x.map(([f,m])=>`<button class="btn sm ${f===a?"on":""}" data-tab="${f}">${m}</button>`).join("")}</div>
          ${g}
          <div class="gstats">${Wf.map(([f,m])=>{let y=u[f]-p[f];return`<label>${m}</label><i class="bar6"><b style="width:${u[f]/6*100}%"></b>${y?`<u class="${y>0?"up":"down"}">${y>0?"+":"\u2212"}${Math.abs(y)}</u>`:""}</i>`}).join("")}</div>
          <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn" data-rnd>${Lt("dice")}Zufall</button><button class="btn" data-std>${Lt("reset")}Standard</button><button class="btn primary" data-ok>${Lt("check")}\xDCbernehmen</button></div>
        </div>
        <div class="garage-hint">Auto mit der Maus oder dem Finger drehen</div>`,"left"),this.setShowKart(o.id,r),this.on("[data-tab]",f=>{a=f.dataset.tab,d()}),this.on("[data-part]",f=>{r={...r,[a]:f.dataset.part},d();let m=this.menuEl.querySelector(`[data-part="${f.dataset.part}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-pk]",f=>{r={...r,[f.dataset.pk]:f.dataset.pv},d();let m=this.menuEl.querySelector(`[data-pk="${f.dataset.pk}"][data-pv="${f.dataset.pv}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-rnd]",()=>{let f=m=>m[Math.floor(Math.random()*m.length)].id;r=Ze({chassis:f(hi.chassis.filter(m=>Gn("chassis",m.id))),wheels:f(hi.wheels.filter(m=>Gn("wheels",m.id))),wing:f(hi.wing),paint:f(Js),accent:f(Js),rim:f(Js)}),d()}),this.on("[data-std]",()=>{r=Ze({}),d()}),this.on("[data-back]",()=>{this.showFocus=null,this.setShowKart(o.id,this.settings.kart),s()}),this.on("[data-ok]",()=>{this.showFocus=null,i(Ze(r))})};d()}splitJoin(t=!1){this.split=!0,this._jk||(this._jk=!0,window.addEventListener("keydown",c=>{this.joinScreen&&(c.code==="Space"||c.code==="Enter")&&c.preventDefault()},!0)),document.activeElement&&document.activeElement.blur(),(!t||!this.splitSlots)&&(this.splitSlots=[]);let e=this.splitSlots,i={kb1:"Tastatur links",kb2:"Tastatur rechts"},s=c=>i[c]||"Controller "+(+c.slice(2)+1);this.screen(`
      <div class="panel wide">
        <h2>Splitscreen \xB7 Spieler beitreten</h2>
        <p class="hint">Controller: <b>A</b> dr\xFCcken \xB7 Tastatur links: <b>${Fe(ue.joinHint("kb1"))}</b> \xB7 Tastatur rechts: <b>${Fe(ue.joinHint("kb2"))}</b><br>Fahrer mit Lenken links/rechts wechseln, mit Drift/Gas best\xE4tigen. \u{1F527} = Garage f\xFCr diesen Spieler.</p>
        <div class="slots">${[0,1,2,3].map(c=>`<div class="slot" data-s="${c}"><div class="sn">Spieler ${c+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div></div>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button><button class="btn primary" data-ok disabled>Weiter${Lt("arrowR")}</button></div>
      </div>`,"left");let r=()=>{[0,1,2,3].forEach(l=>{let h=this.menuEl.querySelector(`[data-s="${l}"]`),d=e[l];if(!d){h.className="slot",h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div>`;return}let u=ae[d.ci];h.className="slot joined"+(d.ready?" ready":""),h.style.setProperty("--c",u.color),h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sw"><button class="arr" data-l="${l}">${Lt("arrowL")}</button><span>${u.name}</span><button class="arr" data-r="${l}">${Lt("arrowR")}</button></div><div class="sd">${s(d.device)}</div><div class="sr">${d.ready?"\u2713 BEREIT":"Best\xE4tigen = bereit"}</div><div class="srow"><button class="btn sm" data-g="${l}" title="Garage">${Lt("wrench")}</button><button class="btn sm" data-x="${l}">${d.ready?"Nicht bereit":"Bereit"}</button></div>`});let c=e.length>=1&&e.every(l=>l.ready)&&e.length>=2;Oe("[data-ok]",this.menuEl).disabled=!c,this.menuEl.querySelectorAll("[data-l]").forEach(l=>l.onclick=()=>o(+l.dataset.l,-1)),this.menuEl.querySelectorAll("[data-r]").forEach(l=>l.onclick=()=>o(+l.dataset.r,1)),this.menuEl.querySelectorAll("[data-x]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.x];h.ready=!h.ready,r()}),this.menuEl.querySelectorAll("[data-g]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.g];this.garage(ae[h.ci].id,h.cfg,d=>{h.cfg=d,h.ready=!1,this.splitJoin(!0)},()=>this.splitJoin(!0))})},a=(c,l)=>e.some((h,d)=>d!==l&&h.ci===c),o=(c,l)=>{let h=e[c];if(!h||h.ready)return;let d=h.ci;do d=(d+l+ae.length)%ae.length;while(a(d,c));h.ci=d,this.setShowKart(ae[d].id,h.cfg),r(),oe.play("click")};r(),this.on("[data-back]",()=>{this.split=!1,this.title()}),this.on("[data-ok]",()=>{this.players=e.map((c,l)=>({char:ae[c.ci].id,device:c.device,name:"P"+(l+1),cfg:c.cfg})),this.splitMode()}),this.joinScreen=()=>{for(let c of ue.pollJoin()){if(e.find(h=>h.device===c)||e.length>=4)continue;let l=0;for(;a(l,-1);)l++;e.push({device:c,ci:l,ready:!1,wait:.25,cfg:e.length===0?Ze(this.settings.kart):Ze({})}),oe.play("select"),r()}e.forEach((c,l)=>{if(c.wait>0){c.wait-=1/60,ue.pollEdge(c.device);return}let h=ue.pollEdge(c.device);h.left&&o(l,-1),h.right&&o(l,1),h.ok&&!c.ready?(c.ready=!0,oe.play("select"),r()):h.back&&c.ready&&(c.ready=!1,r())}),e.length>=2&&e.every(c=>c.ready)&&ue.pressed("Space")===!1&&this.padButtonEdge(9)&&Oe("[data-ok]",this.menuEl).click()}}splitMode(){this.screen(`
      <div class="panel">
        <h2>Splitscreen \xB7 ${this.players.length} Spieler</h2>
        <div class="col">
          <button class="btn primary" data-m="gp">${Lt("cup")}Grand Prix</button>
          <button class="btn" data-m="vs">${Lt("flag")}Einzelrennen</button>
        </div>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.splitJoin(!0)),this.on("[data-m]",t=>{this.mode=t.dataset.m,this.pickCC()})}startRace(t){var r;this.hideMenu(),this.endRace(),oe.init(),oe.stopMusic(),this._menuMusic=!1,ue.autoGas=this.touchMode&&this.settings.autoGas&&!this.split;let e=this.players||[{char:this.settings.char,device:"any",name:"Du",cfg:this.settings.kart}],i=null;if(t.mode==="gp"&&this.gp&&this.gp.idx>0){let a=this.gp.points;i=ae.map(o=>o.id).sort((o,c)=>(a[o]||0)-(a[c]||0))}let s=this.split&&e.length>1;this.race=new Qo(this,{mode:t.mode,trackId:t.trackId,cc:t.cc,items:(r=t.items)!=null?r:this.settings.items==="an",players:s?e:[e[0]],aiCount:t.mode==="tt"?0:8-(s?e.length:1),gridOrder:i,onEnd:a=>this.raceEnded(a),net:t.net,onlineKarts:t.onlineKarts,myPid:t.myPid}),this.lastRace=t,Oe("#touch").style.display=this.touchMode&&!s?"block":"none",Oe("#touch").classList.toggle("autogas",ue.autoGas),Oe("#fsBtn").classList.add("inrace"),document.body.classList.add("racing")}endRace(){this.race&&(this.race.dispose(),this.race=null),Oe("#touch").style.display="none",Oe("#pause").style.display="none",Oe("#fsBtn").classList.remove("inrace"),document.body.classList.remove("racing"),Object.keys(ui).forEach(t=>ui[t]=typeof ui[t]=="number"?0:!1)}togglePause(){let t=this.race;if(!t||t.ended)return;t.paused=!t.paused;let e=Oe("#pause");if(!t.paused){e.style.display="none";return}e.style.display="flex";let i=t.mode==="online";e.innerHTML=`<div class="panel">
      <h2>Pause</h2>
      <div class="col">
        <button class="btn primary" data-p="go">${Lt("play")}Weiter</button>
        ${i?"":`<button class="btn" data-p="restart">${Lt("reset")}Neustart</button>`}
        <button class="btn" data-p="fs">${Lt("full")}Vollbild</button>
        <button class="btn ghost" data-p="menu">${i?Lt("close")+"Rennen verlassen":Lt("home")+"Hauptmen\xFC"}</button>
      </div>
      ${i?'<p class="hint">Online l\xE4uft das Rennen weiter.</p>':""}</div>`,setTimeout(()=>{let s=e.querySelector(".primary");s&&!this.touchMode&&s.focus()},30),e.querySelectorAll("[data-p]").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.p;if(oe.play("select"),r==="go")this.togglePause();else if(r==="fs")this.toggleFullscreen();else if(r==="restart"){let a=this.lastRace;this.startRace(a)}else r==="menu"&&(i?this.leaveOnline():(this.gp=null,this.split=!1,this.players=null,this.title()))}))}raceEnded(t){let e=this.race;Oe("#touch").style.display="none",e.hudRoot.style.display="none",document.body.classList.remove("racing"),oe.stopEngines();let i=e.mode;if(i==="tt")return this.ttResults(t,e);if(i==="online")return this.onlineResults(t,e);i==="gp"&&t.forEach((o,c)=>{this.gp.points[o.char]=(this.gp.points[o.char]||0)+ah[c],o.pts=ah[c]});let s=t.map(o=>`<tr class="${o.local?"me":""}"><td class="rk r${Math.min(o.rank,4)}">${o.rank}.</td><td><i class="dot" style="background:${o.color}"></i>${Fe(o.name)}${o.local&&this.split?" <small>("+Fe(this.players[o.playerIndex].name)+")</small>":""}</td><td>${o.est?"~":""}${Mi(o.time)}</td>${i==="gp"?`<td class="pts">+${o.pts}</td>`:""}</tr>`),r=i==="gp",a=r&&this.gp.idx>=this.gp.cup.tracks.length-1;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        ${this.unlockNote()}
        <div class="pods">${[1,0,2].filter(o=>t[o]).map(o=>{let c=t[o];return`<div class="pod p${o+1} ${c.local?"me":""}"><img alt="" src="${this.thumb(c.char,c.cfg,"podium")}"><b>${o+1}.</b><span>${Fe(c.name)}</span><small>${c.est?"~":""}${Mi(c.time)}</small></div>`}).join("")}</div>
        <table class="res">${s.slice(3).join("")}</table>
        <div class="row">
          ${r?`<button class="btn primary" data-a="next">${a?Lt("cup")+"Siegerehrung":"Gesamtwertung"+Lt("arrowR")}</button>`:`<button class="btn primary" data-a="again">${Lt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button>`}
          <button class="btn ghost" data-a="menu">${Lt("home")}Men\xFC</button>
        </div>
      </div>`,"center"),this.on("[data-a]",o=>{let c=o.dataset.a;c==="again"?this.startRace(this.lastRace):c==="track"?(this.endRace(),this.pickTrack(this.cc)):c==="next"?this.gpStandings():(this.gp=null,this.split=!1,this.players=null,this.title())})}gpStandings(){let t=this.gp,e=t.idx>=t.cup.tracks.length-1,i=new Set((this.players||[]).map(a=>a.char)),s=ae.map(a=>({c:a,p:t.points[a.id]||0})).sort((a,o)=>o.p-a.p),r=s.map((a,o)=>`<tr class="${i.has(a.c.id)?"me":""}"><td class="rk r${Math.min(o+1,4)}">${o+1}.</td><td><i class="dot" style="background:${a.c.color}"></i>${i.has(a.c.id)?Fe(((this.players||[]).find(c=>c.char===a.c.id)||{}).name||a.c.name):a.c.name}</td><td class="pts">${a.p}</td></tr>`).join("");if(e){let a=Math.min(...s.map((h,d)=>i.has(h.c.id)?d+1:99)),o=ii("racer.cups",{}),c=t.cup.id+t.cc;(!o[c]||a<o[c])&&(o[c]=a,en("racer.cups",o)),this.endRace(),this.setShowKart(s[0].c.id);let l=`<div class="podium p${Math.min(a,4)}">${Lt(a<=3?"cup":"flag")}<b>${a<=3?a+".":""}</b></div>`;oe.play(a<=3?"finish":"lose"),this.screen(`
        <div class="panel wide results">
          ${l}
          <h2>${t.cup.name} \xB7 ${On[t.cc].label}</h2>
          ${this.unlockNote()}
          <p class="big">${a<=3?`Du hast den ${a}. Platz geholt!`:`Platz ${a} \u2013 n\xE4chstes Mal klappt's!`}</p>
          <table class="res">${r}</table>
          <div class="row"><button class="btn primary" data-a="menu">${Lt("home")}Hauptmen\xFC</button></div>
        </div>`,"left"),this.on("[data-a]",()=>{this.gp=null,this.split=!1,this.players=null,this.title()});return}this.screen(`
      <div class="panel wide results">
        <h2>Gesamtwertung \xB7 Rennen ${t.idx+1}/${t.cup.tracks.length}</h2>
        <table class="res">${r}</table>
        <div class="row"><button class="btn primary" data-a="next">N\xE4chstes Rennen: ${ki.find(a=>a.id===t.cup.tracks[t.idx+1]).name}${Lt("arrowR")}</button><button class="btn ghost" data-a="menu">${Lt("close")}Aufgeben</button></div>
      </div>`,"center"),this.on("[data-a]",a=>{a.dataset.a==="next"?(t.idx++,this.startRace({mode:"gp",trackId:t.cup.tracks[t.idx],cc:t.cc})):(this.gp=null,this.split=!1,this.players=null,this.title())})}ttResults(t,e){let i=ki.find(u=>u.id===t.trackId),s=i&&i.medal?i.medal:[35,32.5,29.5].map(u=>t.raceLen/u),r=t.time<=s[0]?3:t.time<=s[1]?2:t.time<=s[2]?1:0,a=ii("racer.medals",{}),o=ii("racer.medalLims",{});o[t.trackId]=s,en("racer.medalLims",o),r>(a[t.trackId]||0)&&(a[t.trackId]=r,en("racer.medals",a));let c=["","Bronze","Silber","Gold"],l=["","#cd7f32","#c8ccd4","#ffd23a"],h=`<div class="medals">${[3,2,1].map(u=>`<span class="${r>=u?"got":""}" style="--c:${l[u]}"><i></i>${c[u]} ${Mi(s[3-u])}</span>`).join("")}</div>`,d=(t.laps||[]).map((u,p)=>`<tr><td>Runde ${p+1}</td><td>${Mi(u)}</td></tr>`).join("");this.screen(`
      <div class="panel results">
        <h2>${t.record?"Neuer Rekord!":"Zeitfahren beendet"}</h2>
        ${this.unlockNote()}
        <p class="big">${Mi(t.time)}</p>
        ${t.prev?`<p class="hint">Bisher: ${Mi(t.prev)} (${t.time<t.prev?"\u2212":"+"}${Math.abs(t.time-t.prev).toFixed(3)} s)</p>`:""}
        ${h}
        <table class="res">${d}</table>
        <p class="hint">${r?c[r]+"-Medaille geholt! ":""}${t.record?"Dein Geist f\xE4hrt beim n\xE4chsten Versuch mit.":"Fahr gegen deinen Geist!"}</p>
        <div class="row"><button class="btn primary" data-a="again">${Lt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button><button class="btn ghost" data-a="menu">${Lt("home")}Men\xFC</button></div>
      </div>`,"center"),this.on("[data-a]",u=>{let p=u.dataset.a;p==="again"?this.startRace(this.lastRace):p==="track"?(this.endRace(),this.pickTrack(150)):this.title()})}onlineMenu(t){this.split=!1;let e=this.settings,i=ae.find(o=>o.id===e.char)||ae[0];this.setShowKart(i.id),this.screen(`
      <div class="panel">
        <h2>Online mit Code</h2>
        ${t?`<p class="err">${Fe(t)}</p>`:""}
        <div class="form">
          <label>Dein Name</label><input type="text" maxlength="14" value="${Fe(e.name)}" placeholder="Name" data-name>
          <label>Fahrer</label><button class="btn sm" data-char style="--c:${i.color}">${i.name} \xE4ndern</button>
        </div>
        <div class="col">
          <button class="btn primary" data-a="host">${Lt("plus")}Spiel erstellen</button>
          <div class="join"><input type="text" inputmode="numeric" maxlength="6" placeholder="6-stelliger Code" data-code><button class="btn" data-a="join">Beitreten</button></div>
        </div>
        <p class="hint">Bis zu 8 Fahrer. Freie Pl\xE4tze f\xFCllt der Host mit KI auf. Braucht Internet.</p>
        <div class="row"><button class="btn ghost" data-back>${Lt("back")}Zur\xFCck</button></div>
      </div>`,"left");let s=Oe("[data-name]",this.menuEl);s.addEventListener("input",()=>{e.name=s.value.trim(),this.saveSettings()}),this.on("[data-char]",()=>this.pickChar(()=>this.onlineMenu(),"Team w\xE4hlen",()=>this.onlineMenu())),this.on("[data-back]",()=>this.title());let r=()=>e.name||"Fahrer"+Math.floor(Math.random()*90+10);this.on('[data-a="host"]',()=>this.onlineHost(r()));let a=Oe("[data-code]",this.menuEl);a.addEventListener("keydown",o=>{o.key==="Enter"&&this.menuEl.querySelector('[data-a="join"]').click()}),this.on('[data-a="join"]',()=>{let o=a.value.replace(/\D/g,"");if(o.length!==6){a.classList.add("bad");return}this.onlineJoin(o,r())})}_netCommon(t){t.on("error",e=>{this.leaveOnline(e)})}onlineHost(t){let e=this.net=new ma;this.lobby={players:[{pid:"h",name:t,char:this.settings.char,cfg:this.settings.kart}],track:ki[0].id,cc:100,fill:!0,inRace:!1},this.myPid="h",this._netCommon(e),this.screen('<div class="panel"><h2>Spiel wird erstellt\u2026</h2><p class="hint">Verbinde mit dem Online-Server</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>',"left"),this.on("[data-back]",()=>this.leaveOnline()),e.on("open",()=>this.lobbyScreen()),e.on("msg",(i,s)=>{if(i.t==="hello"){if(this.lobby.inRace){e.sendTo(s,{t:"busy"});return}if(this.lobby.players.length>=8){e.sendTo(s,{t:"full"});return}let r=i.char;this.lobby.players.some(a=>a.char===r)&&(r=(ae.find(a=>!this.lobby.players.some(o=>o.char===a.id))||ae[0]).id),this.lobby.players.push({pid:s,name:String(i.name).slice(0,14),char:r,cfg:Ze(i.cfg)}),e.sendTo(s,{t:"welcome",pid:s}),this.broadcastLobby()}else if(i.t==="char"){let r=this.lobby.players.find(a=>a.pid===s);r&&!this.lobby.players.some(a=>a.char===i.char&&a!==r)&&(r.char=i.char),r&&i.cfg&&(r.cfg=Ze(i.cfg)),this.broadcastLobby()}else i.t==="ready"?(this.readySet&&this.readySet.add(s),this.checkGo()):i.t==="st"?this.race&&this.race.onNet(i):i.t==="ev"&&(e.relay(i,s),this.race&&this.race.onNet(i))}),e.on("leave",i=>{let s=this.lobby.players.find(r=>r.pid===i);if(this.lobby.players=this.lobby.players.filter(r=>r.pid!==i),this.race&&this.race.mode==="online"&&s){let r={t:"left",kid:"k_"+i};this.race.onNet(r),e.send(r),this.readySet&&(this.readySet.delete(i),this.checkGo())}this.broadcastLobby()}),e.host()}broadcastLobby(){!this.net||!this.net.isHost||(this.net.send({t:"lobby",lobby:this.lobby}),!this.race&&this.inLobby&&this.lobbyScreen())}onlineJoin(t,e){let i=this.net=new ma;this.lobby=null,this._netCommon(i),this.screen(`<div class="panel"><h2>Verbinde mit ${Fe(t)}\u2026</h2><p class="hint st">Suche das Spiel \xFCber die Umleitung \u2026</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),i.on("connected",()=>i.send({t:"hello",name:e,char:this.settings.char,cfg:this.settings.kart})),i.on("status",s=>{let r=this.menuEl.querySelector(".panel .hint.st");r&&(r.textContent=s)}),i.on("closed",()=>this.leaveOnline(this.race||this.inLobby?"Verbindung zum Host verloren.":"Verbindung getrennt.")),i.on("msg",s=>{s.t==="welcome"?this.myPid=s.pid:s.t==="busy"?this.leaveOnline("Das Rennen l\xE4uft schon. Warte, bis es vorbei ist."):s.t==="full"?this.leaveOnline("Das Spiel ist voll (8 Fahrer)."):s.t==="lobby"?(this.lobby=s.lobby,this.race||this.lobbyScreen()):s.t==="start"?this.onlineStartRace(s):s.t==="go"?this.race&&(this.race.goReceived=!0):s.t==="back"?(this.endRace(),this.lobbyScreen()):this.race&&this.race.onNet(s)}),i.join(t)}lobbyScreen(){this.endRace(),this.inLobby=!0;let t=this.lobby,e=this.net.isHost,i=t.players.find(r=>r.pid===this.myPid);i&&this.setShowKart(i.char,i.cfg||this.settings.kart);let s=t.fill?Math.max(0,8-t.players.length):0;this.screen(`
      <div class="panel wide">
        <h2>Lobby</h2>
        <div class="code">Code <b>${Fe(this.net.code)}</b> <button class="btn sm" data-copy>${Lt("copy")}Kopieren</button></div>
        <div class="lobby">
          <div class="plist">${t.players.map(r=>{let a=ae.find(o=>o.id===r.char)||ae[0];return`<div class="pl ${r.pid===this.myPid?"me":""}"><i class="dot" style="background:${a.color}"></i>${Fe(r.name)} <small>${a.name}${r.pid==="h"?" \xB7 Host":""}</small></div>`}).join("")}
            ${s?`<div class="pl ai">+ ${s} KI-Fahrer</div>`:""}</div>
          <div class="lset">
            <label>Strecke</label>
            <div class="seg">${ki.map(r=>`<button class="btn sm ${t.track===r.id?"on":""}" data-tr="${r.id}" ${e?"":"disabled"}>${r.name}</button>`).join("")}</div>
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
      </div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),this.on("[data-copy]",()=>{try{navigator.clipboard.writeText(this.net.code)}catch{}}),e&&(this.on("[data-tr]",r=>{t.track=r.dataset.tr,this.broadcastLobby()}),this.on("[data-cc]",r=>{t.cc=+r.dataset.cc,this.broadcastLobby()}),this.on("[data-fill]",r=>{t.fill=r.dataset.fill==="1",this.broadcastLobby()}),this.on("[data-start]",()=>this.hostStartRace())),this.on("[data-mychar]",()=>{this.inLobby=!1,this.pickChar(r=>{if(e){let a=t.players.find(o=>o.pid==="h");t.players.some(o=>o.char===r&&o!==a)||(a.char=r),a.cfg=this.settings.kart,this.inLobby=!0,this.broadcastLobby(),this.lobbyScreen()}else this.net.send({t:"char",char:r,cfg:this.settings.kart}),this.inLobby=!0,this.lobbyScreen()},"Team w\xE4hlen",()=>{this.inLobby=!0,this.lobbyScreen()})})}hostStartRace(){let t=this.lobby,e=t.players.map(o=>({kid:"k_"+o.pid,char:o.char,name:o.name,owner:o.pid,cfg:Ze(o.cfg)}));if(t.fill){let o=new Set(e.map(c=>c.char));ae.filter(c=>!o.has(c.id)).slice(0,8-e.length).forEach((c,l)=>e.push({kid:"ai"+l,char:c.id,name:c.name,owner:"ai",cfg:Co()}))}let i=e.filter(o=>o.owner==="ai"),s=e.filter(o=>o.owner!=="ai").sort(()=>Math.random()-.5),r=i.concat(s),a={t:"start",track:t.track,cc:t.cc,karts:r,items:this.settings.items==="an"};t.inRace=!0,this.net.send(a),this.readySet=new Set,this.onlineStartRace(a),clearTimeout(this.goTimer),this.goTimer=setTimeout(()=>this.sendGo(),9e3),this.checkGo()}checkGo(){if(!this.net||!this.net.isHost||!this.readySet||!this.race)return;this.lobby.players.filter(e=>e.pid!=="h").map(e=>e.pid).every(e=>this.readySet.has(e))&&this.sendGo()}sendGo(){clearTimeout(this.goTimer),!(!this.race||this.race.goReceived)&&(this.net.send({t:"go"}),this.race.goReceived=!0,this.readySet=null)}onlineStartRace(t){this.inLobby=!1,this.mode="online",this.startRace({mode:"online",trackId:t.track,cc:t.cc,items:!!t.items,net:this.net,onlineKarts:t.karts,myPid:this.myPid}),this.net.isHost||this.net.send({t:"ready"})}onlineResults(t,e){let i=t.map(r=>`<tr class="${r.local?"me":""}"><td class="rk r${Math.min(r.rank,4)}">${r.rank}.</td><td><i class="dot" style="background:${r.color}"></i>${Fe(r.name)}${r.human?"":" <small>KI</small>"}</td><td>${r.est?"~":""}${Mi(r.time)}</td></tr>`).join(""),s=this.net&&this.net.isHost;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${i}</table>
        <div class="row">${s?'<button class="btn primary" data-a="lobby">Zur\xFCck zur Lobby</button>':'<span class="hint">Warte, bis der Host zur\xFCck in die Lobby geht\u2026</span>'}<button class="btn ghost" data-a="leave">${Lt("close")}Verlassen</button></div>
      </div>`,"center"),this.on('[data-a="lobby"]',()=>{this.lobby.inRace=!1,this.net.send({t:"back"}),this.lobbyScreen(),this.broadcastLobby()}),this.on('[data-a="leave"]',()=>this.leaveOnline())}leaveOnline(t){if(this._leaving)return;this._leaving=!0;let e=this.net;this.net=null,this.inLobby=!1,e&&e.close(),this.endRace(),this._leaving=!1,t?this.onlineMenu(t):this.title()}};function p1(n,t){let e=n.getContext("2d"),i=t.points,s=i.map(v=>v[0]),r=i.map(v=>v[1]),a=Math.min(...s),o=Math.max(...s),c=Math.min(...r),l=Math.max(...r),h=Math.min(170/(o-a),95/(l-c)),d=(200-(o-a)*h)/2,u=(120-(l-c)*h)/2,p=v=>[d+(v[0]-a)*h,120-(u+(v[1]-c)*h)],x=i.length,g=t.closed!==!1,f=v=>i[g?(v+x)%x:Math.max(0,Math.min(x-1,v))];e.lineJoin="round",e.lineCap="round";let m=()=>{e.beginPath();let v=g?x:x-1;for(let E=0;E<=v*8;E++){let S=Math.floor(E/8),T=E%8/8,C=f(S-1),b=f(S),M=f(S+1),A=f(S+2),I=(k,U,F,z)=>.5*(2*U+(-k+F)*T+(2*k-5*U+4*F-z)*T*T+(-k+3*U-3*F+z)*T*T*T),[O,D]=p([I(C[0],b[0],M[0],A[0]),I(C[1],b[1],M[1],A[1])]);E?e.lineTo(O,D):e.moveTo(O,D)}g&&e.closePath()};e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=9,m(),e.stroke(),e.strokeStyle="#fff",e.lineWidth=5,m(),e.stroke();let[y,_]=p(i[0]);if(e.fillStyle="#e8202a",e.beginPath(),e.arc(y,_,5,0,Math.PI*2),e.fill(),!g){let[v,E]=p(i[x-1]);for(let S=0;S<2;S++)for(let T=0;T<2;T++)e.fillStyle=(S+T)%2?"#111":"#fff",e.fillRect(v-5+S*5,E-5+T*5,5,5)}}window.addEventListener("DOMContentLoaded",()=>{try{document.fonts&&document.fonts.load('40px "Russo One"')}catch{}window.__AIDriver=us,window.__Input=ue,window.__Audio=oe,lp().then(()=>{try{window.__game=new Iu;let n=document.getElementById("boot");n&&n.remove()}catch(n){document.body.innerHTML='<div style="color:#fff;padding:30px;font-family:sans-serif">WebGL konnte nicht gestartet werden: '+n.message+"</div>",console.error(n)}})});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
