(()=>{var jf=Object.create;var $o=Object.defineProperty;var Qf=Object.getOwnPropertyDescriptor;var tp=Object.getOwnPropertyNames;var ep=Object.getPrototypeOf,np=Object.prototype.hasOwnProperty;var ip=i=>{throw TypeError(i)};var sp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Yr=(i,t)=>{for(var e in t)$o(i,e,{get:t[e],enumerable:!0})},rp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of tp(t))!np.call(i,s)&&s!==e&&$o(i,s,{get:()=>t[s],enumerable:!(n=Qf(t,s))||n.enumerable});return i};var Kh=(i,t,e)=>(e=i!=null?jf(ep(i)):{},rp(t||!i||!i.__esModule?$o(e,"default",{value:i,enumerable:!0}):e,i));var qs=(i,t,e)=>t.has(i)?ip("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);var Th=sp((jv,Eh)=>{"use strict";var it={};it.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};it.localCName=it.generateIdentifier();it.splitLines=function(i){return i.trim().split(`
`).map(t=>t.trim())};it.splitSections=function(i){return i.split(`
m=`).map((e,n)=>(n>0?"m="+e:e).trim()+`\r
`)};it.getDescription=function(i){let t=it.splitSections(i);return t&&t[0]};it.getMediaSections=function(i){let t=it.splitSections(i);return t.shift(),t};it.matchPrefix=function(i,t){return it.splitLines(i).filter(e=>e.indexOf(t)===0)};it.parseCandidate=function(i){let t;i.indexOf("a=candidate:")===0?t=i.substring(12).split(" "):t=i.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let n=8;n<t.length;n+=2)switch(t[n]){case"raddr":e.relatedAddress=t[n+1];break;case"rport":e.relatedPort=parseInt(t[n+1],10);break;case"tcptype":e.tcpType=t[n+1];break;case"ufrag":e.ufrag=t[n+1],e.usernameFragment=t[n+1];break;default:e[t[n]]===void 0&&(e[t[n]]=t[n+1]);break}return e};it.writeCandidate=function(i){let t=[];t.push(i.foundation);let e=i.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(i.protocol.toUpperCase()),t.push(i.priority),t.push(i.address||i.ip),t.push(i.port);let n=i.type;return t.push("typ"),t.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(t.push("raddr"),t.push(i.relatedAddress),t.push("rport"),t.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(t.push("ufrag"),t.push(i.usernameFragment||i.ufrag)),"candidate:"+t.join(" ")};it.parseIceOptions=function(i){return i.substring(14).split(" ")};it.parseRtpMap=function(i){let t=i.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};it.writeRtpMap=function(i){let t=i.payloadType;i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType);let e=i.channels||i.numChannels||1;return"a=rtpmap:"+t+" "+i.name+"/"+i.clockRate+(e!==1?"/"+e:"")+`\r
`};it.parseExtmap=function(i){let t=i.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};it.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};it.parseFmtp=function(i){let t={},e=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<e.length;n++){let[s,...r]=e[n].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};it.writeFmtp=function(i){let t="",e=i.payloadType;if(i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),t+="a=fmtp:"+e+" "+n.join(";")+`\r
`}return t};it.parseRtcpFb=function(i){let t=i.substring(i.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};it.writeRtcpFb=function(i){let t="",e=i.payloadType;return i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{t+="a=rtcp-fb:"+e+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),t};it.parseSsrcMedia=function(i){let t=i.indexOf(" "),e={ssrc:parseInt(i.substring(7,t),10)},n=i.indexOf(":",t);return n>-1?(e.attribute=i.substring(t+1,n),e.value=i.substring(n+1)):e.attribute=i.substring(t+1),e};it.parseSsrcGroup=function(i){let t=i.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};it.getMid=function(i){let t=it.matchPrefix(i,"a=mid:")[0];if(t)return t.substring(6)};it.parseFingerprint=function(i){let t=i.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};it.getDtlsParameters=function(i,t){return{role:"auto",fingerprints:it.matchPrefix(i+t,"a=fingerprint:").map(it.parseFingerprint)}};it.writeDtlsParameters=function(i,t){let e="a=setup:"+t+`\r
`;return i.fingerprints.forEach(n=>{e+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),e};it.parseCryptoLine=function(i){let t=i.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};it.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?it.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};it.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let t=i.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};it.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};it.getCryptoParameters=function(i,t){return it.matchPrefix(i+t,"a=crypto:").map(it.parseCryptoLine)};it.getIceParameters=function(i,t){let e=it.matchPrefix(i+t,"a=ice-ufrag:")[0],n=it.matchPrefix(i+t,"a=ice-pwd:")[0];return e&&n?{usernameFragment:e.substring(12),password:n.substring(10)}:null};it.writeIceParameters=function(i){let t="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(t+=`a=ice-lite\r
`),t};it.parseRtpParameters=function(i){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=it.splitLines(i)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let a=n[r],o=it.matchPrefix(i,"a=rtpmap:"+a+" ")[0];if(o){let c=it.parseRtpMap(o),l=it.matchPrefix(i,"a=fmtp:"+a+" ");switch(c.parameters=l.length?it.parseFmtp(l[0]):{},c.rtcpFeedback=it.matchPrefix(i,"a=rtcp-fb:"+a+" ").map(it.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}it.matchPrefix(i,"a=extmap:").forEach(r=>{t.headerExtensions.push(it.parseExtmap(r))});let s=it.matchPrefix(i,"a=rtcp-fb:* ").map(it.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};it.writeRtpDescription=function(i,t){let e="";e+="m="+i+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=it.writeRtpMap(s),e+=it.writeFmtp(s),e+=it.writeRtcpFb(s)});let n=0;return t.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(e+="a=maxptime:"+n+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=it.writeExtmap(s)}),e};it.parseRtpEncodingParameters=function(i){let t=[],e=it.parseRtpParameters(i),n=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=it.matchPrefix(i,"a=ssrc:").map(h=>it.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=it.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),t.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&a&&t.push({ssrc:a});let l=it.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};it.parseRtcpParameters=function(i){let t={},e=it.matchPrefix(i,"a=ssrc:").map(r=>it.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let n=it.matchPrefix(i,"a=rtcp-rsize");t.reducedSize=n.length>0,t.compound=n.length===0;let s=it.matchPrefix(i,"a=rtcp-mux");return t.mux=s.length>0,t};it.writeRtcpParameters=function(i){let t="";return i.reducedSize&&(t+=`a=rtcp-rsize\r
`),i.mux&&(t+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(t+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),t};it.parseMsid=function(i){let t,e=it.matchPrefix(i,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let n=it.matchPrefix(i,"a=ssrc:").map(s=>it.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return t=n[0].value.split(" "),{stream:t[0],track:t[1]}};it.parseSctpDescription=function(i){let t=it.parseMLine(i),e=it.matchPrefix(i,"a=max-message-size:"),n;e.length>0&&(n=parseInt(e[0].substring(19),10)),isNaN(n)&&(n=65536);let s=it.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:n};let r=it.matchPrefix(i,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:n}}};it.writeSctpDescription=function(i,t){let e=[];return i.protocol!=="DTLS/SCTP"?e=["m="+i.kind+" 9 "+i.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+i.kind+" 9 "+i.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};it.generateSessionId=function(){return Math.random().toString().substr(2,22)};it.writeSessionBoilerplate=function(i,t,e){let n,s=t!==void 0?t:2;return i?n=i:n=it.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};it.getDirection=function(i,t){let e=it.splitLines(i);for(let n=0;n<e.length;n++)switch(e[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[n].substring(2);default:}return t?it.getDirection(t):"sendrecv"};it.getKind=function(i){return it.splitLines(i)[0].split(" ")[0].substring(2)};it.isRejected=function(i){return i.split(" ",2)[1]==="0"};it.parseMLine=function(i){let e=it.splitLines(i)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};it.parseOLine=function(i){let e=it.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};it.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let t=it.splitLines(i);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof Eh=="object"&&(Eh.exports=it)});var ap=0,jh=1,op=2;var Id=1,Sl=2,Bn=3,pi=0,Oe=1,Ve=2;var hi=0,ui=1,Oi=2,Qh=3,tu=4,cp=5,Ii=100,lp=101,hp=102,eu=103,nu=104,up=200,dp=201,fp=202,pp=203,Pc=204,Ic=205,mp=206,gp=207,_p=208,yp=209,xp=210,vp=211,bp=212,Mp=213,Sp=214,Ep=0,Tp=1,wp=2,Aa=3,Ap=4,Rp=5,Cp=6,Pp=7,Ld=0,Ip=1,Lp=2,di=0,Dp=1,kp=2,Up=3,El=4,Np=5,Op=6;var Dd=300,Ss=301,Es=302,Lc=303,Dc=304,io=306,Wn=1e3,bn=1001,kc=1002,Qe=1003,iu=1004;var qo=1005;var fn=1006,Fp=1007;var lr=1008;var fi=1009,Bp=1010,zp=1011,Tl=1012,kd=1013,ci=1014,li=1015,hr=1016,Ud=1017,Nd=1018,ki=1020,Hp=1021,Mn=1023,Gp=1024,Vp=1025,Ui=1026,Ts=1027,Wp=1028,Od=1029,Xp=1030,Fd=1031,Bd=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,su=35840,ru=35841,au=35842,ou=35843,zd=36196,cu=37492,lu=37496,hu=37808,uu=37809,du=37810,fu=37811,pu=37812,mu=37813,gu=37814,_u=37815,yu=37816,xu=37817,vu=37818,bu=37819,Mu=37820,Su=37821,jo=36492,Eu=36494,Tu=36495,$p=36283,wu=36284,Au=36285,Ru=36286;var Ra=2300,Ca=2301,Qo=2302,Cu=2400,Pu=2401,Iu=2402;var Hd=3e3,Ni=3001,qp=3200,Yp=3201,Gd=0,Zp=1,pn="",Ee="srgb",Xn="srgb-linear",wl="display-p3",so="display-p3-linear",Pa="linear",me="srgb",Ia="rec709",La="p3";var Ki=7680;var Lu=519,Jp=512,Kp=513,jp=514,Vd=515,Qp=516,tm=517,em=518,nm=519,Uc=35044,Wi=35048;var Du="300 es",Nc=1035,Gn=2e3,Da=2001,mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,Oc=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function im(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function ku(i){return(i&i-1)===0&&i!==0}function Fc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],v=s[7],A=s[2],S=s[5],w=s[8];return r[0]=a*_+o*x+c*A,r[3]=a*p+o*y+c*S,r[6]=a*m+o*v+c*w,r[1]=l*_+h*x+u*A,r[4]=l*p+h*y+u*S,r[7]=l*m+h*v+u*w,r[2]=d*_+f*x+g*A,r[5]=d*p+f*y+g*S,r[8]=d*m+f*v+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Yt;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sm(){let i=ka("canvas");return i.style.display="block",i}var Uu={};function sr(i){i in Uu||(Uu[i]=!0,console.warn(i))}var Nu=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ou=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zr={[Xn]:{transfer:Pa,primaries:Ia,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:me,primaries:Ia,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[so]:{transfer:Pa,primaries:La,toReference:i=>i.applyMatrix3(Ou),fromReference:i=>i.applyMatrix3(Nu)},[wl]:{transfer:me,primaries:La,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ou),fromReference:i=>i.applyMatrix3(Nu).convertLinearToSRGB()}},rm=new Set([Xn,so]),oe={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!rm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Zr[t].toReference,s=Zr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Zr[i].primaries},getTransfer:function(i){return i===pn?Pa:Zr[i].transfer}};function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ic(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Ua=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=ka("canvas")),ji.width=t.width,ji.height=t.height;let n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Vn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,mn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=fn,a=lr,o=Mn,c=fi,l=i.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Vn(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ni?Ee:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?Ni:Hd}set encoding(t){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ni?Ee:pn}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Dd;mn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(f+1)/2,A=(m+1)/2,S=(h+d)/4,w=(u+_)/4,C=(g+p)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=w/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ni?Ee:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zc=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-o,m=c*d+l*f+h*g+u*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,m*x);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A}let v=o*x;if(c=c*p+d*v,l=l*p+f*v,h=h*p+g*v,u=u*p+_*v,p===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new P,Fu=new tn,qn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Kr.subVectors(this.max,Ys),Qi.subVectors(t.a,Ys),ts.subVectors(t.b,Ys),es.subVectors(t.c,Ys),ii.subVectors(ts,Qi),si.subVectors(es,ts),wi.subVectors(Qi,es);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-wi.z,wi.y,ii.z,0,-ii.x,si.z,0,-si.x,wi.z,0,-wi.x,-ii.y,ii.x,0,-si.y,si.x,0,-wi.y,wi.x,0];return!ac(e,Qi,ts,es,Kr)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Qi,ts,es,Kr))?!1:(jr.crossVectors(ii,si),e=[jr.x,jr.y,jr.z],ac(e,Qi,ts,es,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,Jr=new qn,Qi=new P,ts=new P,es=new P,ii=new P,si=new P,wi=new P,Ys=new P,Kr=new P,jr=new P,Ai=new P;function ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cm=new qn,Zs=new P,oc=new P,gi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(oc)),this.expandByPoint(Zs.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new P,cc=new P,Qr=new P,ri=new P,lc=new P,ta=new P,hc=new P,Fa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=ri.dot(this.direction),c=-ri.dot(Qr),l=ri.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(Qr,d),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){lc.subVectors(e,t),ta.subVectors(n,t),hc.crossVectors(lc,ta);let a=this.direction.dot(hc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);let c=o*this.direction.dot(ta.crossVectors(ri,ta));if(c<0)return null;let l=o*this.direction.dot(lc.cross(ri));if(l<0||c+l>a)return null;let h=-o*ri.dot(hc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,p)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,hm)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),ea.crossVectors(cn,ai),s[0]=ai.x,s[4]=ea.x,s[8]=cn.x,s[1]=ai.y,s[5]=ea.y,s[9]=cn.y,s[2]=ai.z,s[6]=ea.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],y=n[7],v=n[11],A=n[15],S=s[0],w=s[4],C=s[8],b=s[12],E=s[1],L=s[5],F=s[9],B=s[13],I=s[2],N=s[6],z=s[10],j=s[14],Z=s[3],Y=s[7],q=s[11],W=s[15];return r[0]=a*S+o*E+c*I+l*Z,r[4]=a*w+o*L+c*N+l*Y,r[8]=a*C+o*F+c*z+l*q,r[12]=a*b+o*B+c*j+l*W,r[1]=h*S+u*E+d*I+f*Z,r[5]=h*w+u*L+d*N+f*Y,r[9]=h*C+u*F+d*z+f*q,r[13]=h*b+u*B+d*j+f*W,r[2]=g*S+_*E+p*I+m*Z,r[6]=g*w+_*L+p*N+m*Y,r[10]=g*C+_*F+p*z+m*q,r[14]=g*b+_*B+p*j+m*W,r[3]=x*S+y*E+v*I+A*Z,r[7]=x*w+y*L+v*N+A*Y,r[11]=x*C+y*F+v*z+A*q,r[15]=x*b+y*B+v*j+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+p*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+m*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=u*p*l-_*d*l+_*c*f-o*p*f-u*c*m+o*d*m,y=g*d*l-h*p*l-g*c*f+a*p*f+h*c*m-a*d*m,v=h*_*l-g*u*l+g*o*f-a*_*f-h*o*m+a*u*m,A=g*u*c-h*_*c-g*o*d+a*_*d+h*o*p-a*u*p,S=e*x+n*y+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=x*w,t[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*w,t[2]=(o*p*r-_*c*r+_*s*l-n*p*l-o*s*m+n*c*m)*w,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*w,t[4]=y*w,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*w,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*m-e*c*m)*w,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*w,t[8]=v*w,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*m-e*u*m)*w,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*m+e*o*m)*w,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*w,t[12]=A*w,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*p+e*u*p)*w,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*p-e*o*p)*w,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,x=c*l,y=c*h,v=c*u,A=n.x,S=n.y,w=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+y)*w,s[9]=(p-x)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let l=1/r,h=1/a,u=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===Gn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Da)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,f=(n+s)*h,g,_;if(o===Gn)g=(a+r)*u,_=-2*u;else if(o===Da)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new P,xn=new Kt,lm=new P(0,0,0),hm=new P(1,1,1),ai=new P,ea=new P,cn=new P,Bu=new Kt,zu=new tn,Ba=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ba.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,Hu=new P,is=new tn,Nn=new Kt,na=new P,Js=new P,dm=new P,fm=new tn,Gu=new P(1,0,0),Vu=new P(0,1,0),Wu=new P(0,0,1),pm={type:"added"},mm={type:"removed"},Be=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Ba,n=new tn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Yt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Js,na,this.up):Nn.lookAt(na,Js,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Nn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(pm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new P(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new P,On=new P,uc=new P,Fn=new P,ss=new P,rs=new P,Xu=new P,dc=new P,fc=new P,pc=new P,ia=!1,Di=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),On.subVectors(n,e),uc.subVectors(t,e);let a=vn.dot(vn),o=vn.dot(On),c=vn.dot(uc),l=On.dot(On),h=On.dot(uc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getUV(t,e,n,s,r,a,o,c){return ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ia=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),On.subVectors(t,e),vn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),vn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ia=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),dc.subVectors(t,n);let c=ss.dot(dc),l=rs.dot(dc);if(c<=0&&l<=0)return e.copy(n);fc.subVectors(t,s);let h=ss.dot(fc),u=rs.dot(fc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ss,a);pc.subVectors(t,r);let f=ss.dot(pc),g=rs.dot(pc);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(rs,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Xu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Xu,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=im(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=ic(t.r),this.g=ic(t.g),this.b=ic(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return oe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Ne(Ge.r*255,0,255))*65536+Math.round(Ne(Ge.g*255,0,255))*256+Math.round(Ne(Ge.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ee){oe.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(sa);let n=ec(oi.h,sa.h,e),s=ec(oi.s,sa.s,e),r=ec(oi.l,sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new vt;vt.NAMES=Xd;var gm=0,Yn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ui,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Aa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},te=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new P,ra=new ot,ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var Ha=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}};var _m=0,dn=new Kt,gc=new Be,as=new P,ln=new qn,Ks=new qn,Ue=new P,ce=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?Ga:Ha)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(ln.min,Ks.min),ln.expandByPoint(Ue),Ue.addVectors(ln.max,Ks.max),ln.expandByPoint(Ue)):(ln.expandByPoint(Ks.min),ln.expandByPoint(Ks.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ue.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(t,l),Ue.add(as)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<o;E++)l[E]=new P,h[E]=new P;let u=new P,d=new P,f=new P,g=new ot,_=new ot,p=new ot,m=new P,x=new P;function y(E,L,F){u.fromArray(s,E*3),d.fromArray(s,L*3),f.fromArray(s,F*3),g.fromArray(a,E*2),_.fromArray(a,L*2),p.fromArray(a,F*2),d.sub(u),f.sub(u),_.sub(g),p.sub(g);let B=1/(_.x*p.y-p.x*_.y);isFinite(B)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-_.y).multiplyScalar(B),x.copy(f).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(B),l[E].add(m),l[L].add(m),l[F].add(m),h[E].add(x),h[L].add(x),h[F].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let E=0,L=v.length;E<L;++E){let F=v[E],B=F.start,I=F.count;for(let N=B,z=B+I;N<z;N+=3)y(n[N+0],n[N+1],n[N+2])}let A=new P,S=new P,w=new P,C=new P;function b(E){w.fromArray(r,E*3),C.copy(w);let L=l[E];A.copy(L),A.sub(w.multiplyScalar(w.dot(L))).normalize(),S.crossVectors(C,L);let B=S.dot(h[E])<0?-1:1;c[E*4]=A.x,c[E*4+1]=A.y,c[E*4+2]=A.z,c[E*4+3]=B}for(let E=0,L=v.length;E<L;++E){let F=v[E],B=F.start,I=F.count;for(let N=B,z=B+I;N<z;N+=3)b(n[N+0]),b(n[N+1]),b(n[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new Kt,Ri=new Fa,aa=new gi,qu=new P,os=new P,cs=new P,ls=new P,_c=new P,oa=new P,ca=new ot,la=new ot,ha=new ot,Yu=new P,Zu=new P,Ju=new P,ua=new P,da=new P,yt=class extends Be{constructor(t=new ce,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(_c.fromBufferAttribute(u,t),a?oa.addScaledVector(_c,h):oa.addScaledVector(_c.sub(e),h))}e.add(oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(aa.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(aa,qu)===null||Ri.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&($u.copy(r).invert(),Ri.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=y;v<A;v+=3){let S=o.getX(v),w=o.getX(v+1),C=o.getX(v+2);s=fa(this,m,t,n,l,h,u,S,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=fa(this,a,t,n,l,h,u,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=y;v<A;v+=3){let S=v,w=v+1,C=v+2;s=fa(this,m,t,n,l,h,u,S,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,y=p+1,v=p+2;s=fa(this,a,t,n,l,h,u,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ym(i,t,e,n,s,r,a,o){let c;if(t.side===Oe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===pi,o),c===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:i}}function fa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,os),i.getVertexPosition(c,cs),i.getVertexPosition(l,ls);let h=ym(i,t,e,n,os,cs,ls,ua);if(h){s&&(ca.fromBufferAttribute(s,o),la.fromBufferAttribute(s,c),ha.fromBufferAttribute(s,l),h.uv=Di.getInterpolation(ua,os,cs,ls,ca,la,ha,new ot)),r&&(ca.fromBufferAttribute(r,o),la.fromBufferAttribute(r,c),ha.fromBufferAttribute(r,l),h.uv1=Di.getInterpolation(ua,os,cs,ls,ca,la,ha,new ot),h.uv2=h.uv1),a&&(Yu.fromBufferAttribute(a,o),Zu.fromBufferAttribute(a,c),Ju.fromBufferAttribute(a,l),h.normal=Di.getInterpolation(ua,os,cs,ls,Yu,Zu,Ju,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};Di.getNormal(os,cs,ls,u.normal),h.face=u}return h}var he=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(_,p,m,x,y,v,A,S,w,C,b){let E=v/w,L=A/C,F=v/2,B=A/2,I=S/2,N=w+1,z=C+1,j=0,Z=0,Y=new P;for(let q=0;q<z;q++){let W=q*L-B;for(let st=0;st<N;st++){let H=st*E-F;Y[_]=H*x,Y[p]=W*y,Y[m]=I,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(st/w),u.push(1-q/C),j+=1}}for(let q=0;q<C;q++)for(let W=0;W<w;W++){let st=d+W+N*q,H=d+W+N*(q+1),tt=d+(W+1)+N*(q+1),ht=d+(W+1)+N*q;c.push(st,H,ht),c.push(H,tt,ht),Z+=6}o.addGroup(f,Z,b),f+=Z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $d(i){return i.getRenderTarget()===null?i.outputColorSpace:oe.workingColorSpace}var vm={clone:ws,merge:je},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Va=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ae=class extends Va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,Hc=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new Ae(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new Ae(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new Ae(hs,us,t,e);o.layers=this.layers,this.add(o);let c=new Ae(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new Ae(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wa=class extends mn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gc=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ni?Ee:pn),this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:hi});r.uniforms.tEquirect.value=e;let a=new yt(s,r),o=e.minFilter;return e.minFilter===lr&&(e.minFilter=fn),new Hc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yc=new P,Sm=new P,Em=new Yt,zn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new gi,pa=new P,ur=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,p-f,v-m).normalize(),n[1].setComponents(c+r,d+l,p+f,v+m).normalize(),n[2].setComponents(c+a,d+h,p+g,v+x).normalize(),n[3].setComponents(c-a,d-h,p-g,v-x).normalize(),n[4].setComponents(c-o,d-u,p-_,v-y).normalize(),e===Gn)n[5].setComponents(c+o,d+u,p+_,v+y).normalize();else if(e===Da)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Fe=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let y=0;y<l;y++){let v=y*u-r;g.push(v,-x,0),_.push(0,0,1),p.push(y/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let y=x+l*m,v=x+l*(m+1),A=x+1+l*(m+1),S=x+1+l*m;f.push(y,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`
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
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:km,batching_vertex:Um,begin_vertex:Nm,beginnormal_vertex:Om,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:$m,color_pars_vertex:qm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:jm,displacementmap_vertex:Qm,emissivemap_fragment:t0,emissivemap_pars_fragment:e0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:c0,fog_vertex:l0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:v0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:E0,lights_physical_pars_fragment:T0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:k0,map_particle_fragment:U0,map_particle_pars_fragment:N0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:V0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:$0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:yg,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:bg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:Eg,background_vert:Tg,background_frag:wg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:kg,equirect_vert:Ug,equirect_frag:Ng,linedashed_vert:Og,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:$g,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:jg,points_vert:Qg,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},pt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Cn={basic:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:je([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:je([pt.lights,pt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Cn.physical={uniforms:je([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ma={r:0,b:0,g:0};function r_(i,t,e,n,s,r,a){let o=new vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(p,m){let x=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?_(o,c):y&&y.isColor&&(_(y,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===io)?(h===void 0&&(h=new yt(new he(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ws(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=oe.getTransfer(y.colorSpace)!==me,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new yt(new Fe(2,2),new Sn({name:"BackgroundMaterial",uniforms:ws(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,m){p.getRGB(ma,$d(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),c=m,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(o,c)},render:g}}function a_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(I,N,z,j,Z){let Y=!1;if(a){let q=_(j,z,N);l!==q&&(l=q,f(l.object)),Y=m(I,j,z,Z),Y&&x(I,j,z,Z)}else{let q=N.wireframe===!0;(l.geometry!==j.id||l.program!==z.id||l.wireframe!==q)&&(l.geometry=j.id,l.program=z.id,l.wireframe=q,Y=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,C(I,N,z,j),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,N,z){let j=z.wireframe===!0,Z=o[I.id];Z===void 0&&(Z={},o[I.id]=Z);let Y=Z[N.id];Y===void 0&&(Y={},Z[N.id]=Y);let q=Y[j];return q===void 0&&(q=p(d()),Y[j]=q),q}function p(I){let N=[],z=[],j=[];for(let Z=0;Z<s;Z++)N[Z]=0,z[Z]=0,j[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:j,object:I,attributes:{},index:null}}function m(I,N,z,j){let Z=l.attributes,Y=N.attributes,q=0,W=z.getAttributes();for(let st in W)if(W[st].location>=0){let tt=Z[st],ht=Y[st];if(ht===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;q++}return l.attributesNum!==q||l.index!==j}function x(I,N,z,j){let Z={},Y=N.attributes,q=0,W=z.getAttributes();for(let st in W)if(W[st].location>=0){let tt=Y[st];tt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),Z[st]=ht,q++}l.attributes=Z,l.attributesNum=q,l.index=j}function y(){let I=l.newAttributes;for(let N=0,z=I.length;N<z;N++)I[N]=0}function v(I){A(I,0)}function A(I,N){let z=l.newAttributes,j=l.enabledAttributes,Z=l.attributeDivisors;z[I]=1,j[I]===0&&(i.enableVertexAttribArray(I),j[I]=1),Z[I]!==N&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,N),Z[I]=N)}function S(){let I=l.newAttributes,N=l.enabledAttributes;for(let z=0,j=N.length;z<j;z++)N[z]!==I[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function w(I,N,z,j,Z,Y,q){q===!0?i.vertexAttribIPointer(I,N,z,Z,Y):i.vertexAttribPointer(I,N,z,j,Z,Y)}function C(I,N,z,j){if(n.isWebGL2===!1&&(I.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Z=j.attributes,Y=z.getAttributes(),q=N.defaultAttributeValues;for(let W in Y){let st=Y[W];if(st.location>=0){let H=Z[W];if(H===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let tt=H.normalized,ht=H.itemSize,mt=e.get(H);if(mt===void 0)continue;let xt=mt.buffer,Ct=mt.type,Pt=mt.bytesPerElement,St=n.isWebGL2===!0&&(Ct===i.INT||Ct===i.UNSIGNED_INT||H.gpuType===kd);if(H.isInterleavedBufferAttribute){let It=H.data,D=It.stride,ct=H.offset;if(It.isInstancedInterleavedBuffer){for(let J=0;J<st.locationSize;J++)A(st.location+J,It.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let J=0;J<st.locationSize;J++)v(st.location+J);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let J=0;J<st.locationSize;J++)w(st.location+J,ht/st.locationSize,Ct,tt,D*Pt,(ct+ht/st.locationSize*J)*Pt,St)}else{if(H.isInstancedBufferAttribute){for(let It=0;It<st.locationSize;It++)A(st.location+It,H.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let It=0;It<st.locationSize;It++)v(st.location+It);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let It=0;It<st.locationSize;It++)w(st.location+It,ht/st.locationSize,Ct,tt,ht*Pt,ht/st.locationSize*It*Pt,St)}}else if(q!==void 0){let tt=q[W];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(st.location,tt);break;case 3:i.vertexAttrib3fv(st.location,tt);break;case 4:i.vertexAttrib4fv(st.location,tt);break;default:i.vertexAttrib1fv(st.location,tt)}}}}S()}function b(){F();for(let I in o){let N=o[I];for(let z in N){let j=N[z];for(let Z in j)g(j[Z].object),delete j[Z];delete N[z]}delete o[I]}}function E(I){if(o[I.id]===void 0)return;let N=o[I.id];for(let z in N){let j=N[z];for(let Z in j)g(j[Z].object),delete j[Z];delete N[z]}delete o[I.id]}function L(I){for(let N in o){let z=o[N];if(z[I.id]===void 0)continue;let j=z[I.id];for(let Z in j)g(j[Z].object),delete j[Z];delete z[I.id]}}function F(){B(),h=!0,l!==c&&(l=c,f(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:F,resetDefaultState:B,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:v,disableUnusedAttributes:S}}function o_(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function c_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=a||t.has("OES_texture_float"),A=y&&v,S=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:A,maxSamples:S}}function l_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,y=x*4,v=m.clippingState||null;c.value=v,v=h(g,d,y,f);for(let A=0;A!==y;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function h_(i){let t=new WeakMap;function e(a,o){return o===Lc?a.mapping=Ss:o===Dc&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lc||o===Dc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Gc(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xa=class extends Va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ys=4,Ku=[.125,.215,.35,.446,.526,.582],Li=20,xc=new Xa,ju=new vt,vc=null,bc=0,Mc=0,Pi=(1+Math.sqrt(5))/2,ds=1/Pi,Qu=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Pi,ds),new P(0,Pi,-ds),new P(ds,0,Pi),new P(-ds,0,Pi),new P(Pi,ds,0),new P(-Pi,ds,0)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,bc,Mc),t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:hr,format:Mn,colorSpace:Xn,depthBuffer:!1},s=td(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(r)),this._blurMaterial=d_(r,t,e)}return s}_compileMaterial(t){let e=new yt(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,s){let o=new Ae(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ju),h.toneMapping=di,h.autoClear=!1;let f=new te({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new yt(new he,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(ju),_=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):x===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));let y=this._cubeSize;ga(s,x*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qu[(s-1)%Qu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new yt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Li;p>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Li}`);let m=[],x=0;for(let w=0;w<Li;++w){let C=w/_,b=Math.exp(-C*C/2);m.push(b),w===0?x+=b:w<p&&(x+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],A=3*v*(s>y-ys?s-y+ys:0),S=4*(this._cubeSize-v);ga(e,A,S,3*v,2*v),c.setRenderTarget(e),c.render(u,xc)}};function u_(i){let t=[],e=[],n=[],s=i,r=i-ys+1+Ku.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ys?c=Ku[a-i+ys-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,C=S>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];x.set(b,_*g*S),y.set(d,p*g*S);let E=[S,S,S,S,S,S];v.set(E,m*g*S)}let A=new ce;A.setAttribute("position",new ne(x,_)),A.setAttribute("uv",new ne(y,p)),A.setAttribute("faceIndex",new ne(v,m)),t.push(A),s>ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function td(i,t,e){let n=new $n(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d_(i,t,e){let n=new Float32Array(Li),s=new P(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ed(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function nd(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function f_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Lc||c===Dc,h=c===Ss||c===Es;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new As(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new As(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){let A=x[y+0],S=x[y+1],w=x[y+2];d.push(A,S,S,w,w,A)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let A=y+0,S=y+1,w=y+2;d.push(A,S,S,w,w,A)}}else return;let p=new(Wd(d)?Ga:Ha)(d,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function g_(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,o,f*c),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,f*c,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,f,0,_);let m=0;for(let x=0;x<_;x++)m+=g[x];e.update(m,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function __(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t){return i[0]-t[0]}function x_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function v_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new _e,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let I=function(){F.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],C=0;x===!0&&(C=1),y===!0&&(C=2),v===!0&&(C=3);let b=h.attributes.position.count*C,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let L=new Float32Array(b*E*4*g),F=new Oa(L,b,E,g);F.type=li,F.needsUpdate=!0;let B=C*4;for(let N=0;N<g;N++){let z=A[N],j=S[N],Z=w[N],Y=b*E*4*N;for(let q=0;q<z.count;q++){let W=q*B;x===!0&&(a.fromBufferAttribute(z,q),L[Y+W+0]=a.x,L[Y+W+1]=a.y,L[Y+W+2]=a.z,L[Y+W+3]=0),y===!0&&(a.fromBufferAttribute(j,q),L[Y+W+4]=a.x,L[Y+W+5]=a.y,L[Y+W+6]=a.z,L[Y+W+7]=0),v===!0&&(a.fromBufferAttribute(Z,q),L[Y+W+8]=a.x,L[Y+W+9]=a.y,L[Y+W+10]=a.z,L[Y+W+11]=Z.itemSize===4?a.w:1)}}_={count:g,texture:F,size:new ot(b,E)},r.set(h,_),h.addEventListener("dispose",I)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<f;y++){let v=g[y];v[0]=y,v[1]=d[y]}g.sort(x_);for(let y=0;y<8;y++)y<f&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(y_);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=o[y],A=v[0],S=v[1];A!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+y)!==_[A]&&h.setAttribute("morphTarget"+y,_[A]),p&&h.getAttribute("morphNormal"+y)!==p[A]&&h.setAttribute("morphNormal"+y,p[A]),s[y]=S,m+=S):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let x=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function b_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var $a=class extends mn{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Ui,h!==Ui&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=ci),n===void 0&&h===Ts&&(n=ki),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yd=new mn,Zd=new $a(1,1);Zd.compareFunction=Vd;var Jd=new Oa,Kd=new zc,jd=new Wa,id=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),Ie(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;ad.set(n),i.uniformMatrix3fv(this.addr,!1,ad),Ie(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),Ie(e,n)}}function C_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Zd:Yd;e.setTexture2D(t||r,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jd,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function H_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return k_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function G_(i,t){i.uniform1fv(this.addr,t)}function V_(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function X_(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function $_(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q_(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y_(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z_(i,t){i.uniform1iv(this.addr,t)}function J_(i,t){i.uniform2iv(this.addr,t)}function K_(i,t){i.uniform3iv(this.addr,t)}function j_(i,t){i.uniform4iv(this.addr,t)}function Q_(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yd,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kd,r[a])}function ry(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jd,r[a])}function ay(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jd,r[a])}function oy(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return $_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function cd(i,t){i.seq.push(t),i.map[t.id]=t}function cy(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){cd(e,l===void 0?new Vc(o,i,t):new Wc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Xc(o),cd(e,u)),e=u}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);cy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ly=37297,hy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function dy(i){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(i),n;switch(t===e?n="":t===La&&e===Ia?n="LinearDisplayP3ToLinearSRGB":t===Ia&&e===La&&(n="LinearSRGBToLinearDisplayP3"),i){case Xn:case so:return[n,"LinearTransferOETF"];case Ee:case wl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+uy(i.getShaderSource(t),a)}else return s}function fy(i,t){let e=dy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function py(i,t){let e;switch(t){case Dp:e="Linear";break;case kp:e="Reinhard";break;case Up:e="OptimizedCineon";break;case El:e="ACESFilmic";break;case Op:e="AgX";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function my(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xs).join(`
`)}function gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(xs).join(`
`)}function _y(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(xy,by)}var vy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function by(i,t){let e=Wt[t];if(e===void 0){let n=vy.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $c(e)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(My,Sy)}function Sy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ey(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function Ay(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ld:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Lp:t="ENVMAP_BLENDING_ADD";break}return t}function Ry(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ey(e),l=Ty(e),h=wy(e),u=Ay(e),d=Ry(e),f=e.isWebGL2?"":my(e),g=gy(e),_=_y(r),p=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xs).join(`
`),m.length>0&&(m+=`
`),x=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xs).join(`
`),x.length>0&&(x+=`
`)):(m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),x=[f,pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Wt.tonemapping_pars_fragment:"",e.toneMapping!==di?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=$c(a),a=ud(a,e),a=dd(a,e),o=$c(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=y+m+a,A=y+x+o,S=ld(s,s.VERTEX_SHADER,v),w=ld(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(w).trim(),z=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,w);else{let Z=hd(s,S,"vertex"),Y=hd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+Z+`
`+Y)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||N==="")&&(j=!1);j&&(F.diagnostics={runnable:z,programLog:B,vertexShader:{log:I,prefix:m},fragmentShader:{log:N,prefix:x}})}s.deleteShader(S),s.deleteShader(w),b=new Ms(s,p),E=yy(s,p)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,ly)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var Py=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Iy(i,t,e,n,s,r,a){let o=new za,c=new qc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function p(b,E,L,F,B){let I=F.fog,N=B.geometry,z=b.isMeshStandardMaterial?F.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),Z=j&&j.mapping===io?j.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,W=q!==void 0?q.length:0,st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let H,tt,ht,mt;if(Y){let Ze=Cn[Y];H=Ze.vertexShader,tt=Ze.fragmentShader}else H=b.vertexShader,tt=b.fragmentShader,c.update(b),ht=c.getVertexShaderID(b),mt=c.getFragmentShaderID(b);let xt=i.getRenderTarget(),Ct=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,St=!!b.map,It=!!b.matcap,D=!!j,ct=!!b.aoMap,J=!!b.lightMap,lt=!!b.bumpMap,K=!!b.normalMap,Tt=!!b.displacementMap,$=!!b.emissiveMap,T=!!b.metalnessMap,M=!!b.roughnessMap,U=b.anisotropy>0,nt=b.clearcoat>0,et=b.iridescence>0,Q=b.sheen>0,ut=b.transmission>0,at=U&&!!b.anisotropyMap,dt=nt&&!!b.clearcoatMap,wt=nt&&!!b.clearcoatNormalMap,Ot=nt&&!!b.clearcoatRoughnessMap,rt=et&&!!b.iridescenceMap,ee=et&&!!b.iridescenceThicknessMap,Zt=Q&&!!b.sheenColorMap,zt=Q&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,Et=!!b.specularColorMap,Vt=!!b.specularIntensityMap,se=ut&&!!b.transmissionMap,be=ut&&!!b.thicknessMap,$t=!!b.gradientMap,ft=!!b.alphaMap,k=b.alphaTest>0,gt=!!b.alphaHash,_t=!!b.extensions,Ft=!!N.attributes.uv1,Dt=!!N.attributes.uv2,de=!!N.attributes.uv3,fe=di;return b.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(fe=i.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:H,fragmentShader:tt,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Xn,map:St,matcap:It,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:Z,aoMap:ct,lightMap:J,bumpMap:lt,normalMap:K,displacementMap:d&&Tt,emissiveMap:$,normalMapObjectSpace:K&&b.normalMapType===Zp,normalMapTangentSpace:K&&b.normalMapType===Gd,metalnessMap:T,roughnessMap:M,anisotropy:U,anisotropyMap:at,clearcoat:nt,clearcoatMap:dt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ot,iridescence:et,iridescenceMap:rt,iridescenceThicknessMap:ee,sheen:Q,sheenColorMap:Zt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:Et,specularIntensityMap:Vt,transmission:ut,transmissionMap:se,thicknessMap:be,gradientMap:$t,opaque:b.transparent===!1&&b.blending===ui,alphaMap:ft,alphaTest:k,alphaHash:gt,combine:b.combine,mapUv:St&&_(b.map.channel),aoMapUv:ct&&_(b.aoMap.channel),lightMapUv:J&&_(b.lightMap.channel),bumpMapUv:lt&&_(b.bumpMap.channel),normalMapUv:K&&_(b.normalMap.channel),displacementMapUv:Tt&&_(b.displacementMap.channel),emissiveMapUv:$&&_(b.emissiveMap.channel),metalnessMapUv:T&&_(b.metalnessMap.channel),roughnessMapUv:M&&_(b.roughnessMap.channel),anisotropyMapUv:at&&_(b.anisotropyMap.channel),clearcoatMapUv:dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(b.sheenRoughnessMap.channel),specularMapUv:Lt&&_(b.specularMap.channel),specularColorMapUv:Et&&_(b.specularColorMap.channel),specularIntensityMapUv:Vt&&_(b.specularIntensityMap.channel),transmissionMapUv:se&&_(b.transmissionMap.channel),thicknessMapUv:be&&_(b.thicknessMap.channel),alphaMapUv:ft&&_(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(K||U),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ft,vertexUv2s:Dt,vertexUv3s:de,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(St||ft),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:st,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ve,flipSided:b.side===Oe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:_t&&b.extensions.derivatives===!0,extensionFragDepth:_t&&b.extensions.fragDepth===!0,extensionDrawBuffers:_t&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)E.push(L),E.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(x(E,b),y(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function y(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function v(b){let E=g[b.type],L;if(E){let F=Cn[E];L=vm.clone(F.uniforms)}else L=b.uniforms;return L}function A(b,E){let L;for(let F=0,B=l.length;F<B;F++){let I=l[F];if(I.cacheKey===E){L=I,++L.usedTimes;break}}return L===void 0&&(L=new Cy(i,E,b,r),l.push(L)),L}function S(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),b.destroy()}}function w(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:C}}function Ly(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function o(u,d,f,g,_,p){let m=a(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,_,p){let m=a(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Dy),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new vt};break;case"SpotLight":e={position:new P,direction:new P,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Oy=0;function Fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function By(i,t){let e=new Uy,n=Ny(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new Kt,o=new Kt;function c(h,u){let d=0,f=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let _=0,p=0,m=0,x=0,y=0,v=0,A=0,S=0,w=0,C=0,b=0;h.sort(Fy);let E=u===!0?Math.PI:1;for(let F=0,B=h.length;F<B;F++){let I=h[F],N=I.color,z=I.intensity,j=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*z*E,f+=N.g*z*E,g+=N.b*z*E;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(I.sh.coefficients[Y],z);b++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){let q=I.shadow,W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.directionalShadow[_]=W,s.directionalShadowMap[_]=Z,s.directionalShadowMatrix[_]=I.shadow.matrix,v++}s.directional[_]=Y,_++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(N).multiplyScalar(z*E),Y.distance=j,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,s.spot[m]=Y;let q=I.shadow;if(I.map&&(s.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&C++),s.spotLightMatrix[m]=q.matrix,I.castShadow){let W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.spotShadow[m]=W,s.spotShadowMap[m]=Z,S++}m++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(N).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),s.rectArea[x]=Y,x++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*E),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let q=I.shadow,W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,s.pointShadow[p]=W,s.pointShadowMap[p]=Z,s.pointShadowMatrix[p]=I.shadow.matrix,A++}s.point[p]=Y,p++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(z*E),Y.groundColor.copy(I.groundColor).multiplyScalar(z*E),s.hemi[y]=Y,y++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let L=s.hash;(L.directionalLength!==_||L.pointLength!==p||L.spotLength!==m||L.rectAreaLength!==x||L.hemiLength!==y||L.numDirectionalShadows!==v||L.numPointShadows!==A||L.numSpotShadows!==S||L.numSpotMaps!==w||L.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=x,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+w-C,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=b,L.directionalLength=_,L.pointLength=p,L.spotLength=m,L.rectAreaLength=x,L.hemiLength=y,L.numDirectionalShadows=v,L.numPointShadows=A,L.numSpotShadows=S,L.numSpotMaps=w,L.numLightProbes=b,s.version=Oy++)}function l(h,u){let d=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let v=h[x];if(v.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(v.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let A=s.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),a.premultiply(m),o.extractRotation(a),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function _d(i,t){let e=new By(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zy(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new _d(i,t),e.set(r,[c])):a>=o.length?(c=new _d(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zc=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Vy(i,t,e){let n=new ur,s=new ot,r=new ot,a=new _e,o=new Zc({depthPacking:Yp}),c=new Jc,l={},h=e.maxTextureSize,u={[pi]:Oe,[Oe]:pi,[Ve]:Ve},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Hy,fragmentShader:Gy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let m=this.type;this.render=function(S,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=m!==Bn&&this.type===Bn,I=m===Bn&&this.type!==Bn;for(let N=0,z=S.length;N<z;N++){let j=S[N],Z=j.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let Y=Z.getFrameExtents();if(s.multiply(Y),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,Z.mapSize.y=r.y)),Z.map===null||B===!0||I===!0){let W=this.type!==Bn?{minFilter:Qe,magFilter:Qe}:{};Z.map!==null&&Z.map.dispose(),Z.map=new $n(s.x,s.y,W),Z.map.texture.name=j.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let q=Z.getViewportCount();for(let W=0;W<q;W++){let st=Z.getViewport(W);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),F.viewport(a),Z.updateMatrices(j,W),n=Z.getFrustum(),v(w,C,Z.camera,j,this.type)}Z.isPointLightShadow!==!0&&this.type===Bn&&x(Z,C),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,E,L)};function x(S,w){let C=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,C,f,_,null)}function y(S,w,C,b){let E=null,L=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=E.uuid,B=w.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let N=I[B];N===void 0&&(N=E.clone(),I[B]=N,w.addEventListener("dispose",A)),E=N}if(E.visible=w.visible,E.wireframe=w.wireframe,b===Bn?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=C}return E}function v(S,w,C,b,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Bn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let B=t.update(S),I=S.material;if(Array.isArray(I)){let N=B.groups;for(let z=0,j=N.length;z<j;z++){let Z=N[z],Y=I[Z.materialIndex];if(Y&&Y.visible){let q=y(S,Y,b,E);S.onBeforeShadow(i,S,w,C,B,q,Z),i.renderBufferDirect(C,null,B,q,S,Z),S.onAfterShadow(i,S,w,C,B,q,Z)}}}else if(I.visible){let N=y(S,I,b,E);S.onBeforeShadow(i,S,w,C,B,N,null),i.renderBufferDirect(C,null,B,N,S,null),S.onAfterShadow(i,S,w,C,B,N,null)}}let F=S.children;for(let B=0,I=F.length;B<I;B++)v(F[B],w,C,b,E)}function A(S){S.target.removeEventListener("dispose",A);for(let C in l){let b=l[C],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function Wy(i,t,e){let n=e.isWebGL2;function s(){let k=!1,gt=new _e,_t=null,Ft=new _e(0,0,0,0);return{setMask:function(Dt){_t!==Dt&&!k&&(i.colorMask(Dt,Dt,Dt,Dt),_t=Dt)},setLocked:function(Dt){k=Dt},setClear:function(Dt,de,fe,De,Ze){Ze===!0&&(Dt*=De,de*=De,fe*=De),gt.set(Dt,de,fe,De),Ft.equals(gt)===!1&&(i.clearColor(Dt,de,fe,De),Ft.copy(gt))},reset:function(){k=!1,_t=null,Ft.set(-1,0,0,0)}}}function r(){let k=!1,gt=null,_t=null,Ft=null;return{setTest:function(Dt){Dt?Pt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Dt){gt!==Dt&&!k&&(i.depthMask(Dt),gt=Dt)},setFunc:function(Dt){if(_t!==Dt){switch(Dt){case Ep:i.depthFunc(i.NEVER);break;case Tp:i.depthFunc(i.ALWAYS);break;case wp:i.depthFunc(i.LESS);break;case Aa:i.depthFunc(i.LEQUAL);break;case Ap:i.depthFunc(i.EQUAL);break;case Rp:i.depthFunc(i.GEQUAL);break;case Cp:i.depthFunc(i.GREATER);break;case Pp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Dt}},setLocked:function(Dt){k=Dt},setClear:function(Dt){Ft!==Dt&&(i.clearDepth(Dt),Ft=Dt)},reset:function(){k=!1,gt=null,_t=null,Ft=null}}}function a(){let k=!1,gt=null,_t=null,Ft=null,Dt=null,de=null,fe=null,De=null,Ze=null;return{setTest:function(pe){k||(pe?Pt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(pe){gt!==pe&&!k&&(i.stencilMask(pe),gt=pe)},setFunc:function(pe,Je,Rn){(_t!==pe||Ft!==Je||Dt!==Rn)&&(i.stencilFunc(pe,Je,Rn),_t=pe,Ft=Je,Dt=Rn)},setOp:function(pe,Je,Rn){(de!==pe||fe!==Je||De!==Rn)&&(i.stencilOp(pe,Je,Rn),de=pe,fe=Je,De=Rn)},setLocked:function(pe){k=pe},setClear:function(pe){Ze!==pe&&(i.clearStencil(pe),Ze=pe)},reset:function(){k=!1,gt=null,_t=null,Ft=null,Dt=null,de=null,fe=null,De=null,Ze=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,v=null,A=null,S=null,w=null,C=null,b=new vt(0,0,0),E=0,L=!1,F=null,B=null,I=null,N=null,z=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=Y>=2);let W=null,st={},H=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ht=new _e().fromArray(H),mt=new _e().fromArray(tt);function xt(k,gt,_t,Ft){let Dt=new Uint8Array(4),de=i.createTexture();i.bindTexture(k,de),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<_t;fe++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(gt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(gt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return de}let Ct={};Ct[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ct[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Pt(i.DEPTH_TEST),c.setFunc(Aa),$(!1),T(jh),Pt(i.CULL_FACE),K(hi);function Pt(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function St(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function It(k,gt){return f[k]!==gt?(i.bindFramebuffer(k,gt),f[k]=gt,n&&(k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt)),!0):!1}function D(k,gt){let _t=_,Ft=!1;if(k)if(_t=g.get(gt),_t===void 0&&(_t=[],g.set(gt,_t)),k.isWebGLMultipleRenderTargets){let Dt=k.texture;if(_t.length!==Dt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let de=0,fe=Dt.length;de<fe;de++)_t[de]=i.COLOR_ATTACHMENT0+de;_t.length=Dt.length,Ft=!0}}else _t[0]!==i.COLOR_ATTACHMENT0&&(_t[0]=i.COLOR_ATTACHMENT0,Ft=!0);else _t[0]!==i.BACK&&(_t[0]=i.BACK,Ft=!0);Ft&&(e.isWebGL2?i.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function ct(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let J={[Ii]:i.FUNC_ADD,[lp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};if(n)J[eu]=i.MIN,J[nu]=i.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(J[eu]=k.MIN_EXT,J[nu]=k.MAX_EXT)}let lt={[up]:i.ZERO,[dp]:i.ONE,[fp]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[_p]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[bp]:i.ONE_MINUS_CONSTANT_COLOR,[Mp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function K(k,gt,_t,Ft,Dt,de,fe,De,Ze,pe){if(k===hi){m===!0&&(St(i.BLEND),m=!1);return}if(m===!1&&(Pt(i.BLEND),m=!0),k!==cp){if(k!==x||pe!==L){if((y!==Ii||S!==Ii)&&(i.blendEquation(i.FUNC_ADD),y=Ii,S=Ii),pe)switch(k){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,A=null,w=null,C=null,b.set(0,0,0),E=0,x=k,L=pe}return}Dt=Dt||gt,de=de||_t,fe=fe||Ft,(gt!==y||Dt!==S)&&(i.blendEquationSeparate(J[gt],J[Dt]),y=gt,S=Dt),(_t!==v||Ft!==A||de!==w||fe!==C)&&(i.blendFuncSeparate(lt[_t],lt[Ft],lt[de],lt[fe]),v=_t,A=Ft,w=de,C=fe),(De.equals(b)===!1||Ze!==E)&&(i.blendColor(De.r,De.g,De.b,Ze),b.copy(De),E=Ze),x=k,L=!1}function Tt(k,gt){k.side===Ve?St(i.CULL_FACE):Pt(i.CULL_FACE);let _t=k.side===Oe;gt&&(_t=!_t),$(_t),k.blending===ui&&k.transparent===!1?K(hi):K(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),o.setMask(k.colorWrite);let Ft=k.stencilWrite;l.setTest(Ft),Ft&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),U(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(k){F!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),F=k)}function T(k){k!==ap?(Pt(i.CULL_FACE),k!==B&&(k===jh?i.cullFace(i.BACK):k===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),B=k}function M(k){k!==I&&(Z&&i.lineWidth(k),I=k)}function U(k,gt,_t){k?(Pt(i.POLYGON_OFFSET_FILL),(N!==gt||z!==_t)&&(i.polygonOffset(gt,_t),N=gt,z=_t)):St(i.POLYGON_OFFSET_FILL)}function nt(k){k?Pt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function et(k){k===void 0&&(k=i.TEXTURE0+j-1),W!==k&&(i.activeTexture(k),W=k)}function Q(k,gt,_t){_t===void 0&&(W===null?_t=i.TEXTURE0+j-1:_t=W);let Ft=st[_t];Ft===void 0&&(Ft={type:void 0,texture:void 0},st[_t]=Ft),(Ft.type!==k||Ft.texture!==gt)&&(W!==_t&&(i.activeTexture(_t),W=_t),i.bindTexture(k,gt||Ct[k]),Ft.type=k,Ft.texture=gt)}function ut(){let k=st[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(k){ht.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ht.copy(k))}function se(k){mt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),mt.copy(k))}function be(k,gt){let _t=u.get(gt);_t===void 0&&(_t=new WeakMap,u.set(gt,_t));let Ft=_t.get(k);Ft===void 0&&(Ft=i.getUniformBlockIndex(gt,k.name),_t.set(k,Ft))}function $t(k,gt){let Ft=u.get(gt).get(k);h.get(gt)!==Ft&&(i.uniformBlockBinding(gt,Ft,k.__bindingPointIndex),h.set(gt,Ft))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},W=null,st={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,v=null,A=null,S=null,w=null,C=null,b=new vt(0,0,0),E=0,L=!1,F=null,B=null,I=null,N=null,z=null,ht.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Pt,disable:St,bindFramebuffer:It,drawBuffers:D,useProgram:ct,setBlending:K,setMaterial:Tt,setFlipSided:$,setCullFace:T,setLineWidth:M,setPolygonOffset:U,setScissorTest:nt,activeTexture:et,bindTexture:Q,unbindTexture:ut,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:Lt,texImage3D:Et,updateUBOMapping:be,uniformBlockBinding:$t,texStorage2D:Zt,texStorage3D:zt,texSubImage2D:wt,texSubImage3D:Ot,compressedTexSubImage2D:rt,compressedTexSubImage3D:ee,scissor:Vt,viewport:se,reset:ft}}function Xy(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):ka("canvas")}function _(T,M,U,nt){let et=1;if((T.width>nt||T.height>nt)&&(et=nt/Math.max(T.width,T.height)),et<1||M===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let Q=M?Fc:Math.floor,ut=Q(et*T.width),at=Q(et*T.height);u===void 0&&(u=g(ut,at));let dt=U?g(ut,at):u;return dt.width=ut,dt.height=at,dt.getContext("2d").drawImage(T,0,0,ut,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ut+"x"+at+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return ku(T.width)&&ku(T.height)}function m(T){return o?!1:T.wrapS!==bn||T.wrapT!==bn||T.minFilter!==Qe&&T.minFilter!==fn}function x(T,M){return T.generateMipmaps&&M&&T.minFilter!==Qe&&T.minFilter!==fn}function y(T){i.generateMipmap(T)}function v(T,M,U,nt,et=!1){if(o===!1)return M;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=M;if(M===i.RED&&(U===i.FLOAT&&(Q=i.R32F),U===i.HALF_FLOAT&&(Q=i.R16F),U===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.R8UI),U===i.UNSIGNED_SHORT&&(Q=i.R16UI),U===i.UNSIGNED_INT&&(Q=i.R32UI),U===i.BYTE&&(Q=i.R8I),U===i.SHORT&&(Q=i.R16I),U===i.INT&&(Q=i.R32I)),M===i.RG&&(U===i.FLOAT&&(Q=i.RG32F),U===i.HALF_FLOAT&&(Q=i.RG16F),U===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RGBA){let ut=et?Pa:oe.getTransfer(nt);U===i.FLOAT&&(Q=i.RGBA32F),U===i.HALF_FLOAT&&(Q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Q=ut===me?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function A(T,M,U){return x(T,U)===!0||T.isFramebufferTexture&&T.minFilter!==Qe&&T.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function S(T){return T===Qe||T===iu||T===qo?i.NEAREST:i.LINEAR}function w(T){let M=T.target;M.removeEventListener("dispose",w),b(M),M.isVideoTexture&&h.delete(M)}function C(T){let M=T.target;M.removeEventListener("dispose",C),L(M)}function b(T){let M=n.get(T);if(M.__webglInit===void 0)return;let U=T.source,nt=d.get(U);if(nt){let et=nt[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(T),Object.keys(nt).length===0&&d.delete(U)}n.remove(T)}function E(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let U=T.source,nt=d.get(U);delete nt[M.__cacheKey],a.memory.textures--}function L(T){let M=T.texture,U=n.get(T),nt=n.get(M);if(nt.__webglTexture!==void 0&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(U.__webglFramebuffer[et]))for(let Q=0;Q<U.__webglFramebuffer[et].length;Q++)i.deleteFramebuffer(U.__webglFramebuffer[et][Q]);else i.deleteFramebuffer(U.__webglFramebuffer[et]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[et])}else{if(Array.isArray(U.__webglFramebuffer))for(let et=0;et<U.__webglFramebuffer.length;et++)i.deleteFramebuffer(U.__webglFramebuffer[et]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let et=0;et<U.__webglColorRenderbuffer.length;et++)U.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[et]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let et=0,Q=M.length;et<Q;et++){let ut=n.get(M[et]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(M[et])}n.remove(M),n.remove(T)}let F=0;function B(){F=0}function I(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function N(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function z(T,M){let U=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){let nt=T.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(U,T,M);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function j(T,M){let U=n.get(T);if(T.version>0&&U.__version!==T.version){ht(U,T,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function Z(T,M){let U=n.get(T);if(T.version>0&&U.__version!==T.version){ht(U,T,M);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function Y(T,M){let U=n.get(T);if(T.version>0&&U.__version!==T.version){mt(U,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let q={[Wn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},W={[Qe]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Fp]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},st={[Jp]:i.NEVER,[nm]:i.ALWAYS,[Kp]:i.LESS,[Vd]:i.LEQUAL,[jp]:i.EQUAL,[em]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function H(T,M,U){if(U?(i.texParameteri(T,i.TEXTURE_WRAP_S,q[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,q[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,q[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,W[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,W[M.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==bn||M.wrapT!==bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,S(M.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,S(M.minFilter)),M.minFilter!==Qe&&M.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,st[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Qe||M.minFilter!==qo&&M.minFilter!==lr||M.type===li&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===hr&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function tt(T,M){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",w));let nt=M.source,et=d.get(nt);et===void 0&&(et={},d.set(nt,et));let Q=N(M);if(Q!==T.__cacheKey){et[Q]===void 0&&(et[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),et[Q].usedTimes++;let ut=et[T.__cacheKey];ut!==void 0&&(et[T.__cacheKey].usedTimes--,ut.usedTimes===0&&E(M)),T.__cacheKey=Q,T.__webglTexture=et[Q].texture}return U}function ht(T,M,U){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let et=tt(T,M),Q=M.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+U);let ut=n.get(Q);if(Q.version!==ut.__version||et===!0){e.activeTexture(i.TEXTURE0+U);let at=oe.getPrimaries(oe.workingColorSpace),dt=M.colorSpace===pn?null:oe.getPrimaries(M.colorSpace),wt=M.colorSpace===pn||at===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Ot=m(M)&&p(M.image)===!1,rt=_(M.image,Ot,!1,s.maxTextureSize);rt=$(M,rt);let ee=p(rt)||o,Zt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),Lt=v(M.internalFormat,Zt,zt,M.colorSpace,M.isVideoTexture);H(nt,M,ee);let Et,Vt=M.mipmaps,se=o&&M.isVideoTexture!==!0&&Lt!==zd,be=ut.__version===void 0||et===!0,$t=A(M,rt,ee);if(M.isDepthTexture)Lt=i.DEPTH_COMPONENT,o?M.type===li?Lt=i.DEPTH_COMPONENT32F:M.type===ci?Lt=i.DEPTH_COMPONENT24:M.type===ki?Lt=i.DEPTH24_STENCIL8:Lt=i.DEPTH_COMPONENT16:M.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ui&&Lt===i.DEPTH_COMPONENT&&M.type!==Tl&&M.type!==ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ci,zt=r.convert(M.type)),M.format===Ts&&Lt===i.DEPTH_COMPONENT&&(Lt=i.DEPTH_STENCIL,M.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ki,zt=r.convert(M.type))),be&&(se?e.texStorage2D(i.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,rt.width,rt.height,0,Zt,zt,null));else if(M.isDataTexture)if(Vt.length>0&&ee){se&&be&&e.texStorage2D(i.TEXTURE_2D,$t,Lt,Vt[0].width,Vt[0].height);for(let ft=0,k=Vt.length;ft<k;ft++)Et=Vt[ft],se?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Et.width,Et.height,Zt,zt,Et.data):e.texImage2D(i.TEXTURE_2D,ft,Lt,Et.width,Et.height,0,Zt,zt,Et.data);M.generateMipmaps=!1}else se?(be&&e.texStorage2D(i.TEXTURE_2D,$t,Lt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Zt,zt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,rt.width,rt.height,0,Zt,zt,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Lt,Vt[0].width,Vt[0].height,rt.depth);for(let ft=0,k=Vt.length;ft<k;ft++)Et=Vt[ft],M.format!==Mn?Zt!==null?se?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,rt.depth,Zt,Et.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Lt,Et.width,Et.height,rt.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,rt.depth,Zt,zt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Lt,Et.width,Et.height,rt.depth,0,Zt,zt,Et.data)}else{se&&be&&e.texStorage2D(i.TEXTURE_2D,$t,Lt,Vt[0].width,Vt[0].height);for(let ft=0,k=Vt.length;ft<k;ft++)Et=Vt[ft],M.format!==Mn?Zt!==null?se?e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Et.width,Et.height,Zt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Lt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Et.width,Et.height,Zt,zt,Et.data):e.texImage2D(i.TEXTURE_2D,ft,Lt,Et.width,Et.height,0,Zt,zt,Et.data)}else if(M.isDataArrayTexture)se?(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Lt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Zt,zt,rt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,Zt,zt,rt.data);else if(M.isData3DTexture)se?(be&&e.texStorage3D(i.TEXTURE_3D,$t,Lt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Zt,zt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,Zt,zt,rt.data);else if(M.isFramebufferTexture){if(be)if(se)e.texStorage2D(i.TEXTURE_2D,$t,Lt,rt.width,rt.height);else{let ft=rt.width,k=rt.height;for(let gt=0;gt<$t;gt++)e.texImage2D(i.TEXTURE_2D,gt,Lt,ft,k,0,Zt,zt,null),ft>>=1,k>>=1}}else if(Vt.length>0&&ee){se&&be&&e.texStorage2D(i.TEXTURE_2D,$t,Lt,Vt[0].width,Vt[0].height);for(let ft=0,k=Vt.length;ft<k;ft++)Et=Vt[ft],se?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Zt,zt,Et):e.texImage2D(i.TEXTURE_2D,ft,Lt,Zt,zt,Et);M.generateMipmaps=!1}else se?(be&&e.texStorage2D(i.TEXTURE_2D,$t,Lt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,zt,rt)):e.texImage2D(i.TEXTURE_2D,0,Lt,Zt,zt,rt);x(M,ee)&&y(nt),ut.__version=Q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function mt(T,M,U){if(M.image.length!==6)return;let nt=tt(T,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);let Q=n.get(et);if(et.version!==Q.__version||nt===!0){e.activeTexture(i.TEXTURE0+U);let ut=oe.getPrimaries(oe.workingColorSpace),at=M.colorSpace===pn?null:oe.getPrimaries(M.colorSpace),dt=M.colorSpace===pn||ut===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let wt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ot=M.image[0]&&M.image[0].isDataTexture,rt=[];for(let ft=0;ft<6;ft++)!wt&&!Ot?rt[ft]=_(M.image[ft],!1,!0,s.maxCubemapSize):rt[ft]=Ot?M.image[ft].image:M.image[ft],rt[ft]=$(M,rt[ft]);let ee=rt[0],Zt=p(ee)||o,zt=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),Et=v(M.internalFormat,zt,Lt,M.colorSpace),Vt=o&&M.isVideoTexture!==!0,se=Q.__version===void 0||nt===!0,be=A(M,ee,Zt);H(i.TEXTURE_CUBE_MAP,M,Zt);let $t;if(wt){Vt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,be,Et,ee.width,ee.height);for(let ft=0;ft<6;ft++){$t=rt[ft].mipmaps;for(let k=0;k<$t.length;k++){let gt=$t[k];M.format!==Mn?zt!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k,0,0,gt.width,gt.height,zt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k,Et,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k,0,0,gt.width,gt.height,zt,Lt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k,Et,gt.width,gt.height,0,zt,Lt,gt.data)}}}else{$t=M.mipmaps,Vt&&se&&($t.length>0&&be++,e.texStorage2D(i.TEXTURE_CUBE_MAP,be,Et,rt[0].width,rt[0].height));for(let ft=0;ft<6;ft++)if(Ot){Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,rt[ft].width,rt[ft].height,zt,Lt,rt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Et,rt[ft].width,rt[ft].height,0,zt,Lt,rt[ft].data);for(let k=0;k<$t.length;k++){let _t=$t[k].image[ft].image;Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k+1,0,0,_t.width,_t.height,zt,Lt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k+1,Et,_t.width,_t.height,0,zt,Lt,_t.data)}}else{Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt,Lt,rt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Et,zt,Lt,rt[ft]);for(let k=0;k<$t.length;k++){let gt=$t[k];Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k+1,0,0,zt,Lt,gt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,k+1,Et,zt,Lt,gt.image[ft])}}}x(M,Zt)&&y(i.TEXTURE_CUBE_MAP),Q.__version=et.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function xt(T,M,U,nt,et,Q){let ut=r.convert(U.format,U.colorSpace),at=r.convert(U.type),dt=v(U.internalFormat,ut,at,U.colorSpace);if(!n.get(M).__hasExternalTextures){let Ot=Math.max(1,M.width>>Q),rt=Math.max(1,M.height>>Q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,dt,Ot,rt,M.depth,0,ut,at,null):e.texImage2D(et,Q,dt,Ot,rt,0,ut,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),K(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,et,n.get(U).__webglTexture,0,lt(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,et,n.get(U).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(T,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let nt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(U||K(M)){let et=M.depthTexture;et&&et.isDepthTexture&&(et.type===li?nt=i.DEPTH_COMPONENT32F:et.type===ci&&(nt=i.DEPTH_COMPONENT24));let Q=lt(M);K(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,nt,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,nt,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let nt=lt(M);U&&K(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):K(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let nt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let et=0;et<nt.length;et++){let Q=nt[et],ut=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),dt=v(Q.internalFormat,ut,at,Q.colorSpace),wt=lt(M);U&&K(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,dt,M.width,M.height):K(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let nt=n.get(M.depthTexture).__webglTexture,et=lt(M);if(M.depthTexture.format===Ui)K(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Ts)K(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function St(T){let M=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Pt(M.__webglFramebuffer,T)}else if(U){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ct(M.__webglDepthbuffer[nt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Ct(M.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(T,M,U){let nt=n.get(T);M!==void 0&&xt(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&St(T)}function D(T){let M=T.texture,U=n.get(T),nt=n.get(M);T.addEventListener("dispose",C),T.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++);let et=T.isWebGLCubeRenderTarget===!0,Q=T.isWebGLMultipleRenderTargets===!0,ut=p(T)||o;if(et){U.__webglFramebuffer=[];for(let at=0;at<6;at++)if(o&&M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[at]=[];for(let dt=0;dt<M.mipmaps.length;dt++)U.__webglFramebuffer[at][dt]=i.createFramebuffer()}else U.__webglFramebuffer[at]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)U.__webglFramebuffer[at]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let at=T.texture;for(let dt=0,wt=at.length;dt<wt;dt++){let Ot=n.get(at[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&K(T)===!1){let at=Q?M:[M];U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){let wt=at[dt];U.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[dt]);let Ot=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),ee=v(wt.internalFormat,Ot,rt,wt.colorSpace,T.isXRRenderTarget===!0),Zt=lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,U.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(U.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),H(i.TEXTURE_CUBE_MAP,M,ut);for(let at=0;at<6;at++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)xt(U.__webglFramebuffer[at][dt],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else xt(U.__webglFramebuffer[at],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);x(M,ut)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){let at=T.texture;for(let dt=0,wt=at.length;dt<wt;dt++){let Ot=at[dt],rt=n.get(Ot);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),H(i.TEXTURE_2D,Ot,ut),xt(U.__webglFramebuffer,T,Ot,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),x(Ot,ut)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(at,nt.__webglTexture),H(at,M,ut),o&&M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)xt(U.__webglFramebuffer[dt],T,M,i.COLOR_ATTACHMENT0,at,dt);else xt(U.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,at,0);x(M,ut)&&y(at),e.unbindTexture()}T.depthBuffer&&St(T)}function ct(T){let M=p(T)||o,U=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let nt=0,et=U.length;nt<et;nt++){let Q=U[nt];if(x(Q,M)){let ut=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,at=n.get(Q).__webglTexture;e.bindTexture(ut,at),y(ut),e.unbindTexture()}}}function J(T){if(o&&T.samples>0&&K(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],U=T.width,nt=T.height,et=i.COLOR_BUFFER_BIT,Q=[],ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(T),dt=T.isWebGLMultipleRenderTargets===!0;if(dt)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){Q.push(i.COLOR_ATTACHMENT0+wt),T.depthBuffer&&Q.push(ut);let Ot=at.__ignoreDepthValues!==void 0?at.__ignoreDepthValues:!1;if(Ot===!1&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[wt]),Ot===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ut]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ut])),dt){let rt=n.get(M[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,U,nt,0,0,U,nt,et,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,at.__webglColorRenderbuffer[wt]);let Ot=n.get(M[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}}function lt(T){return Math.min(s.maxSamples,T.samples)}function K(T){let M=n.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function $(T,M){let U=T.colorSpace,nt=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Nc||U!==Xn&&U!==pn&&(oe.getTransfer(U)===me?o===!1?t.has("EXT_sRGB")===!0&&nt===Mn?(T.format=Nc,T.minFilter=fn,T.generateMipmaps=!1):M=Ua.sRGBToLinear(M):(nt!==Mn||et!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}this.allocateTextureUnit=I,this.resetTextureUnits=B,this.setTexture2D=z,this.setTexture2DArray=j,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=It,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=K}function $y(i,t,e){let n=e.isWebGL2;function s(r,a=pn){let o,c=oe.getTransfer(a);if(r===fi)return i.UNSIGNED_BYTE;if(r===Ud)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Nd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Bp)return i.BYTE;if(r===zp)return i.SHORT;if(r===Tl)return i.UNSIGNED_SHORT;if(r===kd)return i.INT;if(r===ci)return i.UNSIGNED_INT;if(r===li)return i.FLOAT;if(r===hr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Hp)return i.ALPHA;if(r===Mn)return i.RGBA;if(r===Gp)return i.LUMINANCE;if(r===Vp)return i.LUMINANCE_ALPHA;if(r===Ui)return i.DEPTH_COMPONENT;if(r===Ts)return i.DEPTH_STENCIL;if(r===Nc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Wp)return i.RED;if(r===Od)return i.RED_INTEGER;if(r===Xp)return i.RG;if(r===Fd)return i.RG_INTEGER;if(r===Bd)return i.RGBA_INTEGER;if(r===Yo||r===Zo||r===Jo||r===Ko)if(c===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===su||r===ru||r===au||r===ou)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===su)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ru)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===au)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ou)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zd)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cu||r===lu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===cu)return c===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===lu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hu||r===uu||r===du||r===fu||r===pu||r===mu||r===gu||r===_u||r===yu||r===xu||r===vu||r===bu||r===Mu||r===Su)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===hu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===uu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===du)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_u)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mu)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Su)return c===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jo||r===Eu||r===Tu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===jo)return c===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Eu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$p||r===wu||r===Au||r===Ru)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===jo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Au)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ru)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ki?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Kc=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},qy={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jc=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=e.getContextAttributes(),p=null,m=null,x=[],y=[],v=new ot,A=null,S=new Ae;S.layers.enable(1),S.viewport=new _e;let w=new Ae;w.layers.enable(2),w.viewport=new _e;let C=[S,w],b=new Kc;b.layers.enable(1),b.layers.enable(2);let E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=x[H];return tt===void 0&&(tt=new rr,x[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=x[H];return tt===void 0&&(tt=new rr,x[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=x[H];return tt===void 0&&(tt=new rr,x[H]=tt),tt.getHandSpace()};function F(H){let tt=y.indexOf(H.inputSource);if(tt===-1)return;let ht=x[tt];ht!==void 0&&(ht.update(H.inputSource,H.frame,l||a),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",I);for(let H=0;H<x.length;H++){let tt=y[H];tt!==null&&(y[H]=null,x[H].disconnect(tt))}E=null,L=null,t.setRenderTarget(p),f=null,d=null,u=null,s=null,m=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new $n(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let tt=null,ht=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Ts:Ui,ht=_.stencil?ki:ci);let xt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new $n(d.textureWidth,d.textureHeight,{format:Mn,type:fi,depthTexture:new $a(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Ct=t.properties.get(m);Ct.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(H){for(let tt=0;tt<H.removed.length;tt++){let ht=H.removed[tt],mt=y.indexOf(ht);mt>=0&&(y[mt]=null,x[mt].disconnect(ht))}for(let tt=0;tt<H.added.length;tt++){let ht=H.added[tt],mt=y.indexOf(ht);if(mt===-1){for(let Ct=0;Ct<x.length;Ct++)if(Ct>=y.length){y.push(ht),mt=Ct;break}else if(y[Ct]===null){y[Ct]=ht,mt=Ct;break}if(mt===-1)break}let xt=x[mt];xt&&xt.connect(ht)}}let N=new P,z=new P;function j(H,tt,ht){N.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(ht.matrixWorld);let mt=N.distanceTo(z),xt=tt.projectionMatrix.elements,Ct=ht.projectionMatrix.elements,Pt=xt[14]/(xt[10]-1),St=xt[14]/(xt[10]+1),It=(xt[9]+1)/xt[5],D=(xt[9]-1)/xt[5],ct=(xt[8]-1)/xt[0],J=(Ct[8]+1)/Ct[0],lt=Pt*ct,K=Pt*J,Tt=mt/(-ct+J),$=Tt*-ct;tt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX($),H.translateZ(Tt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let T=Pt+Tt,M=St+Tt,U=lt-$,nt=K+(mt-$),et=It*St/M*T,Q=D*St/M*T;H.projectionMatrix.makePerspective(U,nt,et,Q,T,M),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function Z(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;b.near=w.near=S.near=H.near,b.far=w.far=S.far=H.far,(E!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,L=b.far);let tt=H.parent,ht=b.cameras;Z(b,tt);for(let mt=0;mt<ht.length;mt++)Z(ht[mt],tt);ht.length===2?j(b,S,w):b.projectionMatrix.copy(S.projectionMatrix),Y(H,b,tt)};function Y(H,tt,ht){ht===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Oc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)};let q=null;function W(H,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let mt=!1;ht.length!==b.cameras.length&&(b.cameras.length=0,mt=!0);for(let xt=0;xt<ht.length;xt++){let Ct=ht[xt],Pt=null;if(f!==null)Pt=f.getViewport(Ct);else{let It=u.getViewSubImage(d,Ct);Pt=It.viewport,xt===0&&(t.setRenderTargetTextures(m,It.colorTexture,d.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(m))}let St=C[xt];St===void 0&&(St=new Ae,St.layers.enable(xt),St.viewport=new _e,C[xt]=St),St.matrix.fromArray(Ct.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Ct.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),xt===0&&(b.matrix.copy(St.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),mt===!0&&b.cameras.push(St)}}for(let ht=0;ht<x.length;ht++){let mt=y[ht],xt=x[ht];mt!==null&&xt!==void 0&&xt.update(mt,tt,l||a)}q&&q(H,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let st=new qd;st.setAnimationLoop(W),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}};function Yy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$d(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Oe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Oe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Oe&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,y){let v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));let A=y.program;n.updateUBOMapping(x,A);let S=t.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){let y=u();x.__bindingPointIndex=y;let v=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,w=v.length;S<w;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,E=C.length;b<E;b++){let L=C[b];if(f(L,S,b,A)===!0){let F=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],I=0;for(let N=0;N<B.length;N++){let z=B[N],j=_(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+I,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,I),I+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,v,A){let S=x.value,w=y+"_"+v;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let C=A[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(x){let y=x.uniforms,v=0,A=16;for(let w=0,C=y.length;w<C;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,L=b.length;E<L;E++){let F=b[E],B=Array.isArray(F.value)?F.value:[F.value];for(let I=0,N=B.length;I<N;I++){let z=B[I],j=_(z),Z=v%A;Z!==0&&A-Z<j.boundary&&(v+=A-Z),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=j.storage}}}let S=v%A;return S>0&&(v+=A-S),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){let y=x.target;y.removeEventListener("dispose",p);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var dr=class{constructor(t={}){let{canvas:e=sm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;let y=this,v=!1,A=0,S=0,w=null,C=-1,b=null,E=new _e,L=new _e,F=null,B=new vt(0),I=0,N=e.width,z=e.height,j=1,Z=null,Y=null,q=new _e(0,0,N,z),W=new _e(0,0,N,z),st=!1,H=new ur,tt=!1,ht=!1,mt=null,xt=new Kt,Ct=new ot,Pt=new P,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return w===null?j:1}let D=n;function ct(R,O){for(let V=0;V<R.length;V++){let X=R[V],G=e.getContext(X,O);if(G!==null)return G}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){let O=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&O.shift(),D=ct(O,R),D===null)throw ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,lt,K,Tt,$,T,M,U,nt,et,Q,ut,at,dt,wt,Ot,rt,ee,Zt,zt,Lt,Et,Vt,se;function be(){J=new p_(D),lt=new c_(D,J,t),J.init(lt),Et=new $y(D,J,lt),K=new Wy(D,J,lt),Tt=new __(D),$=new Ly,T=new Xy(D,J,K,$,lt,Et,Tt),M=new h_(y),U=new f_(y),nt=new Tm(D,lt),Vt=new a_(D,J,nt,lt),et=new m_(D,nt,Tt,Vt),Q=new b_(D,et,nt,Tt),Zt=new v_(D,lt,T),Ot=new l_($),ut=new Iy(y,M,U,J,lt,Vt,Ot),at=new Yy(y,$),dt=new ky,wt=new zy(J,lt),ee=new r_(y,M,U,K,Q,d,c),rt=new Vy(y,Q,lt),se=new Zy(D,Tt,lt,K),zt=new o_(D,J,Tt,lt),Lt=new g_(D,J,Tt,lt),Tt.programs=ut.programs,y.capabilities=lt,y.extensions=J,y.properties=$,y.renderLists=dt,y.shadowMap=rt,y.state=K,y.info=Tt}be();let $t=new jc(y,D);this.xr=$t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(N,z,!1))},this.getSize=function(R){return R.set(N,z)},this.setSize=function(R,O,V=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,z=O,e.width=Math.floor(R*j),e.height=Math.floor(O*j),V===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(N*j,z*j).floor()},this.setDrawingBufferSize=function(R,O,V){N=R,z=O,j=V,e.width=Math.floor(R*V),e.height=Math.floor(O*V),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,O,V,X){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,O,V,X),K.viewport(E.copy(q).multiplyScalar(j).floor())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,O,V,X){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,O,V,X),K.scissor(L.copy(W).multiplyScalar(j).floor())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){K.setScissorTest(st=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(R=!0,O=!0,V=!0){let X=0;if(R){let G=!1;if(w!==null){let bt=w.texture.format;G=bt===Bd||bt===Fd||bt===Od}if(G){let bt=w.texture.type,At=bt===fi||bt===ci||bt===Tl||bt===ki||bt===Ud||bt===Nd,Ut=ee.getClearColor(),Bt=ee.getClearAlpha(),Xt=Ut.r,Ht=Ut.g,Gt=Ut.b;At?(f[0]=Xt,f[1]=Ht,f[2]=Gt,f[3]=Bt,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=Xt,g[1]=Ht,g[2]=Gt,g[3]=Bt,D.clearBufferiv(D.COLOR,0,g))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),V&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),dt.dispose(),wt.dispose(),$.dispose(),M.dispose(),U.dispose(),Q.dispose(),Vt.dispose(),se.dispose(),ut.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",Ze),$t.removeEventListener("sessionend",pe),mt&&(mt.dispose(),mt=null),Je.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=Tt.autoReset,O=rt.enabled,V=rt.autoUpdate,X=rt.needsUpdate,G=rt.type;be(),Tt.autoReset=R,rt.enabled=O,rt.autoUpdate=V,rt.needsUpdate=X,rt.type=G}function gt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _t(R){let O=R.target;O.removeEventListener("dispose",_t),Ft(O)}function Ft(R){Dt(R),$.remove(R)}function Dt(R){let O=$.get(R).programs;O!==void 0&&(O.forEach(function(V){ut.releaseProgram(V)}),R.isShaderMaterial&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,V,X,G,bt){O===null&&(O=St);let At=G.isMesh&&G.matrixWorld.determinant()<0,Ut=Yf(R,O,V,X,G);K.setMaterial(X,At);let Bt=V.index,Xt=1;if(X.wireframe===!0){if(Bt=et.getWireframeAttribute(V),Bt===void 0)return;Xt=2}let Ht=V.drawRange,Gt=V.attributes.position,Se=Ht.start*Xt,on=(Ht.start+Ht.count)*Xt;bt!==null&&(Se=Math.max(Se,bt.start*Xt),on=Math.min(on,(bt.start+bt.count)*Xt)),Bt!==null?(Se=Math.max(Se,0),on=Math.min(on,Bt.count)):Gt!=null&&(Se=Math.max(Se,0),on=Math.min(on,Gt.count));let ke=on-Se;if(ke<0||ke===1/0)return;Vt.setup(G,X,Ut,V,Bt);let Dn,xe=zt;if(Bt!==null&&(Dn=nt.get(Bt),xe=Lt,xe.setIndex(Dn)),G.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*It()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(G.isLine){let qt=X.linewidth;qt===void 0&&(qt=1),K.setLineWidth(qt*It()),G.isLineSegments?xe.setMode(D.LINES):G.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else G.isPoints?xe.setMode(D.POINTS):G.isSprite&&xe.setMode(D.TRIANGLES);if(G.isBatchedMesh)xe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)xe.renderInstances(Se,ke,G.count);else if(V.isInstancedBufferGeometry){let qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Go=Math.min(V.instanceCount,qt);xe.renderInstances(Se,ke,Go)}else xe.render(Se,ke)};function de(R,O,V){R.transparent===!0&&R.side===Ve&&R.forceSinglePass===!1?(R.side=Oe,R.needsUpdate=!0,qr(R,O,V),R.side=pi,R.needsUpdate=!0,qr(R,O,V),R.side=Ve):qr(R,O,V)}this.compile=function(R,O,V=null){V===null&&(V=R),p=wt.get(V),p.init(),x.push(p),V.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==V&&R.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(y._useLegacyLights);let X=new Set;return R.traverse(function(G){let bt=G.material;if(bt)if(Array.isArray(bt))for(let At=0;At<bt.length;At++){let Ut=bt[At];de(Ut,V,G),X.add(Ut)}else de(bt,V,G),X.add(bt)}),x.pop(),p=null,X},this.compileAsync=function(R,O,V=null){let X=this.compile(R,O,V);return new Promise(G=>{function bt(){if(X.forEach(function(At){$.get(At).currentProgram.isReady()&&X.delete(At)}),X.size===0){G(R);return}setTimeout(bt,10)}J.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let fe=null;function De(R){fe&&fe(R)}function Ze(){Je.stop()}function pe(){Je.start()}let Je=new qd;Je.setAnimationLoop(De),typeof self!="undefined"&&Je.setContext(self),this.setAnimationLoop=function(R){fe=R,$t.setAnimationLoop(R),R===null?Je.stop():Je.start()},$t.addEventListener("sessionstart",Ze),$t.addEventListener("sessionend",pe),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(O),O=$t.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,O,w),p=wt.get(R,x.length),p.init(),x.push(p),xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H.setFromProjectionMatrix(xt),ht=this.localClippingEnabled,tt=Ot.init(this.clippingPlanes,ht),_=dt.get(R,m.length),_.init(),m.push(_),Rn(R,O,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Z,Y),this.info.render.frame++,tt===!0&&Ot.beginShadows();let V=p.state.shadowsArray;if(rt.render(V,R,O),tt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(_,R),p.setupLights(y._useLegacyLights),O.isArrayCamera){let X=O.cameras;for(let G=0,bt=X.length;G<bt;G++){let At=X[G];Xh(_,R,At,At.viewport)}}else Xh(_,R,O);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,O),Vt.resetDefaultState(),C=-1,b=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Rn(R,O,V,X){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){X&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);let At=Q.update(R),Ut=R.material;Ut.visible&&_.push(R,At,Ut,V,Pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){let At=Q.update(R),Ut=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Pt.copy(At.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(Ut)){let Bt=At.groups;for(let Xt=0,Ht=Bt.length;Xt<Ht;Xt++){let Gt=Bt[Xt],Se=Ut[Gt.materialIndex];Se&&Se.visible&&_.push(R,At,Se,V,Pt.z,Gt)}}else Ut.visible&&_.push(R,At,Ut,V,Pt.z,null)}}let bt=R.children;for(let At=0,Ut=bt.length;At<Ut;At++)Rn(bt[At],O,V,X)}function Xh(R,O,V,X){let G=R.opaque,bt=R.transmissive,At=R.transparent;p.setupLightsView(V),tt===!0&&Ot.setGlobalState(y.clippingPlanes,V),bt.length>0&&qf(G,bt,O,V),X&&K.viewport(E.copy(X)),G.length>0&&$r(G,O,V),bt.length>0&&$r(bt,O,V),At.length>0&&$r(At,O,V),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function qf(R,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let bt=lt.isWebGL2;mt===null&&(mt=new $n(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?hr:fi,minFilter:lr,samples:bt?4:0})),y.getDrawingBufferSize(Ct),bt?mt.setSize(Ct.x,Ct.y):mt.setSize(Fc(Ct.x),Fc(Ct.y));let At=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(B),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Ut=y.toneMapping;y.toneMapping=di,$r(R,V,X),T.updateMultisampleRenderTarget(mt),T.updateRenderTargetMipmap(mt);let Bt=!1;for(let Xt=0,Ht=O.length;Xt<Ht;Xt++){let Gt=O[Xt],Se=Gt.object,on=Gt.geometry,ke=Gt.material,Dn=Gt.group;if(ke.side===Ve&&Se.layers.test(X.layers)){let xe=ke.side;ke.side=Oe,ke.needsUpdate=!0,$h(Se,V,X,on,ke,Dn),ke.side=xe,ke.needsUpdate=!0,Bt=!0}}Bt===!0&&(T.updateMultisampleRenderTarget(mt),T.updateRenderTargetMipmap(mt)),y.setRenderTarget(At),y.setClearColor(B,I),y.toneMapping=Ut}function $r(R,O,V){let X=O.isScene===!0?O.overrideMaterial:null;for(let G=0,bt=R.length;G<bt;G++){let At=R[G],Ut=At.object,Bt=At.geometry,Xt=X===null?At.material:X,Ht=At.group;Ut.layers.test(V.layers)&&$h(Ut,O,V,Bt,Xt,Ht)}}function $h(R,O,V,X,G,bt){R.onBeforeRender(y,O,V,X,G,bt),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,O,V,X,R,bt),G.transparent===!0&&G.side===Ve&&G.forceSinglePass===!1?(G.side=Oe,G.needsUpdate=!0,y.renderBufferDirect(V,O,X,G,R,bt),G.side=pi,G.needsUpdate=!0,y.renderBufferDirect(V,O,X,G,R,bt),G.side=Ve):y.renderBufferDirect(V,O,X,G,R,bt),R.onAfterRender(y,O,V,X,G,bt)}function qr(R,O,V){O.isScene!==!0&&(O=St);let X=$.get(R),G=p.state.lights,bt=p.state.shadowsArray,At=G.state.version,Ut=ut.getParameters(R,G.state,bt,O,V),Bt=ut.getProgramCacheKey(Ut),Xt=X.programs;X.environment=R.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(R.isMeshStandardMaterial?U:M).get(R.envMap||X.environment),Xt===void 0&&(R.addEventListener("dispose",_t),Xt=new Map,X.programs=Xt);let Ht=Xt.get(Bt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===At)return Yh(R,Ut),Ht}else Ut.uniforms=ut.getUniforms(R),R.onBuild(V,Ut,y),R.onBeforeCompile(Ut,y),Ht=ut.acquireProgram(Ut,Bt),Xt.set(Bt,Ht),X.uniforms=Ut.uniforms;let Gt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=Ot.uniform),Yh(R,Ut),X.needsLights=Jf(R),X.lightsStateVersion=At,X.needsLights&&(Gt.ambientLightColor.value=G.state.ambient,Gt.lightProbe.value=G.state.probe,Gt.directionalLights.value=G.state.directional,Gt.directionalLightShadows.value=G.state.directionalShadow,Gt.spotLights.value=G.state.spot,Gt.spotLightShadows.value=G.state.spotShadow,Gt.rectAreaLights.value=G.state.rectArea,Gt.ltc_1.value=G.state.rectAreaLTC1,Gt.ltc_2.value=G.state.rectAreaLTC2,Gt.pointLights.value=G.state.point,Gt.pointLightShadows.value=G.state.pointShadow,Gt.hemisphereLights.value=G.state.hemi,Gt.directionalShadowMap.value=G.state.directionalShadowMap,Gt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Gt.spotShadowMap.value=G.state.spotShadowMap,Gt.spotLightMatrix.value=G.state.spotLightMatrix,Gt.spotLightMap.value=G.state.spotLightMap,Gt.pointShadowMap.value=G.state.pointShadowMap,Gt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function qh(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Ms.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Yh(R,O){let V=$.get(R);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Yf(R,O,V,X,G){O.isScene!==!0&&(O=St),T.resetTextureUnits();let bt=O.fog,At=X.isMeshStandardMaterial?O.environment:null,Ut=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Xn,Bt=(X.isMeshStandardMaterial?U:M).get(X.envMap||At),Xt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!V.morphAttributes.position,Se=!!V.morphAttributes.normal,on=!!V.morphAttributes.color,ke=di;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ke=y.toneMapping);let Dn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=Dn!==void 0?Dn.length:0,qt=$.get(X),Go=p.state.lights;if(tt===!0&&(ht===!0||R!==b)){let un=R===b&&X.id===C;Ot.setState(X,R,un)}let Me=!1;X.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Go.state.version||qt.outputColorSpace!==Ut||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||qt.envMap!==Bt||X.fog===!0&&qt.fog!==bt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ot.numPlanes||qt.numIntersection!==Ot.numIntersection)||qt.vertexAlphas!==Xt||qt.vertexTangents!==Ht||qt.morphTargets!==Gt||qt.morphNormals!==Se||qt.morphColors!==on||qt.toneMapping!==ke||lt.isWebGL2===!0&&qt.morphTargetsCount!==xe)&&(Me=!0):(Me=!0,qt.__version=X.version);let Ei=qt.currentProgram;Me===!0&&(Ei=qr(X,O,G));let Zh=!1,$s=!1,Vo=!1,ze=Ei.getUniforms(),Ti=qt.uniforms;if(K.useProgram(Ei.program)&&(Zh=!0,$s=!0,Vo=!0),X.id!==C&&(C=X.id,$s=!0),Zh||b!==R){ze.setValue(D,"projectionMatrix",R.projectionMatrix),ze.setValue(D,"viewMatrix",R.matrixWorldInverse);let un=ze.map.cameraPosition;un!==void 0&&un.setValue(D,Pt.setFromMatrixPosition(R.matrixWorld)),lt.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,$s=!0,Vo=!0)}if(G.isSkinnedMesh){ze.setOptional(D,G,"bindMatrix"),ze.setOptional(D,G,"bindMatrixInverse");let un=G.skeleton;un&&(lt.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),ze.setValue(D,"boneTexture",un.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(ze.setOptional(D,G,"batchingTexture"),ze.setValue(D,"batchingTexture",G._matricesTexture,T));let Wo=V.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0&&lt.isWebGL2===!0)&&Zt.update(G,V,Ei),($s||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,ze.setValue(D,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ti.envMap.value=Bt,Ti.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),$s&&(ze.setValue(D,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&Zf(Ti,Vo),bt&&X.fog===!0&&at.refreshFogUniforms(Ti,bt),at.refreshMaterialUniforms(Ti,X,j,z,mt),Ms.upload(D,qh(qt),Ti,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ms.upload(D,qh(qt),Ti,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(D,"center",G.center),ze.setValue(D,"modelViewMatrix",G.modelViewMatrix),ze.setValue(D,"normalMatrix",G.normalMatrix),ze.setValue(D,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let un=X.uniformsGroups;for(let Xo=0,Kf=un.length;Xo<Kf;Xo++)if(lt.isWebGL2){let Jh=un[Xo];se.update(Jh,Ei),se.bind(Jh,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function Zf(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Jf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,O,V){$.get(R.texture).__webglTexture=O,$.get(R.depthTexture).__webglTexture=V;let X=$.get(R);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,O){let V=$.get(R);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,V=0){w=R,A=O,S=V;let X=!0,G=null,bt=!1,At=!1;if(R){let Bt=$.get(R);Bt.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(D.FRAMEBUFFER,null),X=!1):Bt.__webglFramebuffer===void 0?T.setupRenderTarget(R):Bt.__hasExternalTextures&&T.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);let Ht=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?G=Ht[O][V]:G=Ht[O],bt=!0):lt.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?G=$.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[V]:G=Ht,E.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else E.copy(q).multiplyScalar(j).floor(),L.copy(W).multiplyScalar(j).floor(),F=st;if(K.bindFramebuffer(D.FRAMEBUFFER,G)&&lt.drawBuffers&&X&&K.drawBuffers(R,G),K.viewport(E),K.scissor(L),K.setScissorTest(F),bt){let Bt=$.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Bt.__webglTexture,V)}else if(At){let Bt=$.get(R.texture),Xt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,V||0,Xt)}C=-1},this.readRenderTargetPixels=function(R,O,V,X,G,bt,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut){K.bindFramebuffer(D.FRAMEBUFFER,Ut);try{let Bt=R.texture,Xt=Bt.format,Ht=Bt.type;if(Xt!==Mn&&Et.convert(Xt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Ht===hr&&(J.has("EXT_color_buffer_half_float")||lt.isWebGL2&&J.has("EXT_color_buffer_float"));if(Ht!==fi&&Et.convert(Ht)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===li&&(lt.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-X&&V>=0&&V<=R.height-G&&D.readPixels(O,V,X,G,Et.convert(Xt),Et.convert(Ht),bt)}finally{let Bt=w!==null?$.get(w).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(R,O,V=0){let X=Math.pow(2,-V),G=Math.floor(O.image.width*X),bt=Math.floor(O.image.height*X);T.setTexture2D(O,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,R.x,R.y,G,bt),K.unbindTexture()},this.copyTextureToTexture=function(R,O,V,X=0){let G=O.image.width,bt=O.image.height,At=Et.convert(V.format),Ut=Et.convert(V.type);T.setTexture2D(V,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment),O.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,R.x,R.y,G,bt,At,Ut,O.image.data):O.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,R.x,R.y,O.mipmaps[0].width,O.mipmaps[0].height,At,O.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,X,R.x,R.y,At,Ut,O.image),X===0&&V.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(R,O,V,X,G=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let bt=R.max.x-R.min.x+1,At=R.max.y-R.min.y+1,Ut=R.max.z-R.min.z+1,Bt=Et.convert(X.format),Xt=Et.convert(X.type),Ht;if(X.isData3DTexture)T.setTexture3D(X,0),Ht=D.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)T.setTexture2DArray(X,0),Ht=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let Gt=D.getParameter(D.UNPACK_ROW_LENGTH),Se=D.getParameter(D.UNPACK_IMAGE_HEIGHT),on=D.getParameter(D.UNPACK_SKIP_PIXELS),ke=D.getParameter(D.UNPACK_SKIP_ROWS),Dn=D.getParameter(D.UNPACK_SKIP_IMAGES),xe=V.isCompressedTexture?V.mipmaps[G]:V.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?D.texSubImage3D(Ht,G,O.x,O.y,O.z,bt,At,Ut,Bt,Xt,xe.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Ht,G,O.x,O.y,O.z,bt,At,Ut,Bt,xe.data)):D.texSubImage3D(Ht,G,O.x,O.y,O.z,bt,At,Ut,Bt,Xt,xe),D.pixelStorei(D.UNPACK_ROW_LENGTH,Gt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se),D.pixelStorei(D.UNPACK_SKIP_PIXELS,on),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dn),G===0&&X.generateMipmaps&&D.generateMipmap(Ht),K.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){A=0,S=0,w=null,K.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wl?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===so?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?Ni:Hd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ni?Ee:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Qc=class extends dr{};Qc.prototype.isWebGL1Renderer=!0;var Rs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},tl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new P,qa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fr=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,js=new P,ps=new P,ms=new P,gs=new ot,Qs=new ot,Qd=new Kt,_a=new P,tr=new P,ya=new P,yd=new ot,Ec=new ot,xd=new ot,Ya=class extends Be{constructor(t=new fr){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tl(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new qa(n,3,0,!1)),fs.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xa(_a.set(-.5,-.5,0),ms,a,ps,s,r),xa(tr.set(.5,-.5,0),ms,a,ps,s,r),xa(ya.set(.5,.5,0),ms,a,ps,s,r),yd.set(0,0),Ec.set(1,0),xd.set(1,1);let o=t.ray.intersectTriangle(_a,tr,ya,!1,js);if(o===null&&(xa(tr.set(-.5,.5,0),ms,a,ps,s,r),Ec.set(0,1),o=t.ray.intersectTriangle(_a,ya,tr,!1,js),o===null))return;let c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:Di.getInterpolation(js,_a,tr,ya,yd,Ec,xd,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xa(i,t,e,n,s,r){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*gs.x-s*gs.y,Qs.y=s*gs.x+r*gs.y):Qs.copy(gs),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Qd)}var Za=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Kt,vd=new Kt,va=[],bd=new qn,Jy=new Kt,er=new yt,nr=new gi,_i=class extends yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),bd.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),nr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),vd.multiplyMatrices(n,_s),er.matrixWorld=vd,er.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let c=va[a];c.instanceId=r,c.object=this,e.push(c)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Cs=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new Kt,el=new Fa,ba=new gi,Ma=new P,Fi=class extends Be{constructor(t=new ce,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Md.copy(s).invert(),el.copy(t.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let p=l.getX(g);Ma.fromBufferAttribute(u,p),Sd(Ma,p,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Ma.fromBufferAttribute(u,g),Sd(Ma,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sd(i,t,e,n,s,r,a){let o=el.distanceSqToPoint(i);if(o<e){let c=new P;el.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var Ps=class extends mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ot:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new Kt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new ot,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Sa=new P,Tc=new Rl,wc=new Rl,Ac=new Rl,mr=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),wc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Ac.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),wc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(c),wc.calc(c),Ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Ky(i,t){let e=1-i;return e*e*t}function jy(i,t){return 2*(1-i)*i*t}function Qy(i,t){return i*i*t}function ar(i,t,e,n){return Ky(i,t)+jy(i,e)+Qy(i,n)}function tx(i,t){let e=1-i;return e*e*e*t}function ex(i,t){let e=1-i;return 3*e*e*i*t}function nx(i,t){return 3*(1-i)*i*i*t}function ix(i,t){return i*i*i*t}function or(i,t,e,n,s){return tx(i,t)+ex(i,e)+nx(i,n)+ix(i,s)}var Ja=class extends gn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends gn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y),or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends gn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends gn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends gn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y),ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ed(o,c.x,l.x,h.x,u.x),Ed(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},al=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:mr,CubicBezierCurve:Ja,CubicBezierCurve3:il,EllipseCurve:pr,LineCurve:Ka,LineCurve3:sl,QuadraticBezierCurve:ja,QuadraticBezierCurve3:rl,SplineCurve:Qa}),ol=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this}},gr=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new pr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cl=class i extends ce{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,d=new ot,f=new P,g=new P,_=new P,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let y=n+x*h*s,v=Math.sin(y),A=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*A,a.push(u.x,u.y,u.z),d.x=x/e,d.y=S/(t.length-1),o.push(d.x,d.y);let w=c[3*S+0]*v,C=c[3*S+1],b=c[3*S+0]*A;l.push(w,C,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,A=v,S=v+t.length,w=v+t.length+1,C=v+1;r.push(A,S,C),r.push(w,C,S)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Jn=class i extends cl{constructor(t=1,e=1,n=4,s=8){let r=new gr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},En=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new ot;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function x(){let v=new P,A=new P,S=0,w=(e-t)/n;for(let C=0;C<=r;C++){let b=[],E=C/r,L=E*(e-t)+t;for(let F=0;F<=s;F++){let B=F/s,I=B*c+o,N=Math.sin(I),z=Math.cos(I);A.x=L*N,A.y=-E*n+p,A.z=L*z,u.push(A.x,A.y,A.z),v.set(N,w,z).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-E),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let E=_[b][C],L=_[b+1][C],F=_[b+1][C+1],B=_[b][C+1];h.push(E,L,B),h.push(L,F,B),S+=6}l.addGroup(m,S,0),m+=S}function y(v){let A=g,S=new ot,w=new P,C=0,b=v===!0?t:e,E=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let I=F/s*c+o,N=Math.cos(I),z=Math.sin(I);w.x=b*z,w.y=p*E,w.z=b*N,u.push(w.x,w.y,w.z),d.push(0,E,0),S.x=N*.5+.5,S.y=z*.5*E+.5,f.push(S.x,S.y),g++}for(let F=0;F<s;F++){let B=A+F,I=L+F;v===!0?h.push(I,I+1,B):h.push(I+1,I,B),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Re=class i extends Qt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_r=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new P,v=new P,A=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],A),c(y,v,A,x)}function c(x,y,v,A){let S=A+1,w=[];for(let C=0;C<=S;C++){w[C]=[];let b=x.clone().lerp(v,C/S),E=y.clone().lerp(v,C/S),L=S-C;for(let F=0;F<=L;F++)F===0&&C===S?w[C][F]=b:w[C][F]=b.clone().lerp(E,F/L)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let E=Math.floor(b/2);b%2===0?(d(w[C][E+1]),d(w[C+1][E]),d(w[C][E])):(d(w[C][E+1]),d(w[C+1][E+1]),d(w[C+1][E]))}}function l(x){let y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],v=a[x+2],A=a[x+4],S=Math.max(y,v,A),w=Math.min(y,v,A);S>.9&&w<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let x=new P,y=new P,v=new P,A=new P,S=new ot,w=new ot,C=new ot;for(let b=0,E=0;b<r.length;b+=9,E+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),A.copy(x).add(y).add(v).divideScalar(3);let L=p(A);_(S,E+0,x,L),_(w,E+2,y,L),_(C,E+4,v,L)}}function _(x,y,v,A){A<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},yr=class i extends _r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bi=class extends gr{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gr().fromJSON(s))}return this}},sx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=lx(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return xr(r,a,e,o,c,f,0),a}};function tf(i,t,e,n,s){let r,a;if(s===vx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Td(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Td(r,i[r],i[r+1],a);return a&&ao(a,a.next)&&(br(a),a=a.next),a}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||ve(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&px(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ax(i,n,s,r):rx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),br(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ox(zi(i),t,e),xr(i,t,e,n,s,r,2)):a===2&&cx(i,t,e,n,s,r):xr(zi(i),t,e,n,s,r,1);break}}}function rx(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&vs(s,o,r,c,a,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ax(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=ll(f,g,t,e,n),x=ll(_,p,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&vs(o,h,c,u,l,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&vs(o,h,c,u,l,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&vs(o,h,c,u,l,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&vs(o,h,c,u,l,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ox(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ao(s,r)&&ef(s,n,n.next,r)&&vr(s,r)&&vr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=i=r),n=n.next}while(n!==i);return zi(n)}function cx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let c=nf(a,o);a=zi(a,a.next),c=zi(c,c.next),xr(a,t,e,n,s,r,0),xr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lx(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=tf(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(gx(l));for(s.sort(hx),r=0;r<s.length;r++)e=ux(s[r],e);return e}function hx(i,t){return i.x-t.x}function ux(i,t){let e=dx(i,t);if(!e)return t;let n=nf(e,i);return zi(n,n.next),zi(e,e.next)}function dx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&vs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),vr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function fx(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function px(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mx(s)}function mx(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _x(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yx(i,t)&&(vr(i,t)&&vr(t,i)&&xx(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ao(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function ef(i,t,e,n){let s=Ta(ve(i,t,e)),r=Ta(ve(i,t,n)),a=Ta(ve(e,n,i)),o=Ta(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Ea(i,e,t)||r===0&&Ea(i,n,t)||a===0&&Ea(e,i,n)||o===0&&Ea(e,t,n))}function Ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ta(i){return i>0?1:i<0?-1:0}function yx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function xx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nf(i,t){let e=new hl(i.i,i.x,i.y),n=new hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(i,t,e,n){let s=new hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Ad(n,t);let a=t.length;e.forEach(wd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ad(n,e[c]);let o=sx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends ce{constructor(t=new Bi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:bx,y,v=!1,A,S,w,C;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,A=m.computeFrenetFrames(h,!1),S=new P,w=new P,C=new P),d||(p=0,f=0,g=0,_=0);let b=o.extractPoints(l),E=b.shape,L=b.holes;if(!cr.isClockWise(E)){E=E.reverse();for(let D=0,ct=L.length;D<ct;D++){let J=L[D];cr.isClockWise(J)&&(L[D]=J.reverse())}}let B=cr.triangulateShape(E,L),I=E;for(let D=0,ct=L.length;D<ct;D++){let J=L[D];E=E.concat(J)}function N(D,ct,J){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(ct,J)}let z=E.length,j=B.length;function Z(D,ct,J){let lt,K,Tt,$=D.x-ct.x,T=D.y-ct.y,M=J.x-D.x,U=J.y-D.y,nt=$*$+T*T,et=$*U-T*M;if(Math.abs(et)>Number.EPSILON){let Q=Math.sqrt(nt),ut=Math.sqrt(M*M+U*U),at=ct.x-T/Q,dt=ct.y+$/Q,wt=J.x-U/ut,Ot=J.y+M/ut,rt=((wt-at)*U-(Ot-dt)*M)/($*U-T*M);lt=at+$*rt-D.x,K=dt+T*rt-D.y;let ee=lt*lt+K*K;if(ee<=2)return new ot(lt,K);Tt=Math.sqrt(ee/2)}else{let Q=!1;$>Number.EPSILON?M>Number.EPSILON&&(Q=!0):$<-Number.EPSILON?M<-Number.EPSILON&&(Q=!0):Math.sign(T)===Math.sign(U)&&(Q=!0),Q?(lt=-T,K=$,Tt=Math.sqrt(nt)):(lt=$,K=T,Tt=Math.sqrt(nt/2))}return new ot(lt/Tt,K/Tt)}let Y=[];for(let D=0,ct=I.length,J=ct-1,lt=D+1;D<ct;D++,J++,lt++)J===ct&&(J=0),lt===ct&&(lt=0),Y[D]=Z(I[D],I[J],I[lt]);let q=[],W,st=Y.concat();for(let D=0,ct=L.length;D<ct;D++){let J=L[D];W=[];for(let lt=0,K=J.length,Tt=K-1,$=lt+1;lt<K;lt++,Tt++,$++)Tt===K&&(Tt=0),$===K&&($=0),W[lt]=Z(J[lt],J[Tt],J[$]);q.push(W),st=st.concat(W)}for(let D=0;D<p;D++){let ct=D/p,J=f*Math.cos(ct*Math.PI/2),lt=g*Math.sin(ct*Math.PI/2)+_;for(let K=0,Tt=I.length;K<Tt;K++){let $=N(I[K],Y[K],lt);xt($.x,$.y,-J)}for(let K=0,Tt=L.length;K<Tt;K++){let $=L[K];W=q[K];for(let T=0,M=$.length;T<M;T++){let U=N($[T],W[T],lt);xt(U.x,U.y,-J)}}}let H=g+_;for(let D=0;D<z;D++){let ct=d?N(E[D],st[D],H):E[D];v?(w.copy(A.normals[0]).multiplyScalar(ct.x),S.copy(A.binormals[0]).multiplyScalar(ct.y),C.copy(y[0]).add(w).add(S),xt(C.x,C.y,C.z)):xt(ct.x,ct.y,0)}for(let D=1;D<=h;D++)for(let ct=0;ct<z;ct++){let J=d?N(E[ct],st[ct],H):E[ct];v?(w.copy(A.normals[D]).multiplyScalar(J.x),S.copy(A.binormals[D]).multiplyScalar(J.y),C.copy(y[D]).add(w).add(S),xt(C.x,C.y,C.z)):xt(J.x,J.y,u/h*D)}for(let D=p-1;D>=0;D--){let ct=D/p,J=f*Math.cos(ct*Math.PI/2),lt=g*Math.sin(ct*Math.PI/2)+_;for(let K=0,Tt=I.length;K<Tt;K++){let $=N(I[K],Y[K],lt);xt($.x,$.y,u+J)}for(let K=0,Tt=L.length;K<Tt;K++){let $=L[K];W=q[K];for(let T=0,M=$.length;T<M;T++){let U=N($[T],W[T],lt);v?xt(U.x,U.y+y[h-1].y,y[h-1].x+J):xt(U.x,U.y,u+J)}}}tt(),ht();function tt(){let D=s.length/3;if(d){let ct=0,J=z*ct;for(let lt=0;lt<j;lt++){let K=B[lt];Ct(K[2]+J,K[1]+J,K[0]+J)}ct=h+p*2,J=z*ct;for(let lt=0;lt<j;lt++){let K=B[lt];Ct(K[0]+J,K[1]+J,K[2]+J)}}else{for(let ct=0;ct<j;ct++){let J=B[ct];Ct(J[2],J[1],J[0])}for(let ct=0;ct<j;ct++){let J=B[ct];Ct(J[0]+z*h,J[1]+z*h,J[2]+z*h)}}n.addGroup(D,s.length/3-D,0)}function ht(){let D=s.length/3,ct=0;mt(I,ct),ct+=I.length;for(let J=0,lt=L.length;J<lt;J++){let K=L[J];mt(K,ct),ct+=K.length}n.addGroup(D,s.length/3-D,1)}function mt(D,ct){let J=D.length;for(;--J>=0;){let lt=J,K=J-1;K<0&&(K=D.length-1);for(let Tt=0,$=h+p*2;Tt<$;Tt++){let T=z*Tt,M=z*(Tt+1),U=ct+lt+T,nt=ct+K+T,et=ct+K+M,Q=ct+lt+M;Pt(U,nt,et,Q)}}}function xt(D,ct,J){c.push(D),c.push(ct),c.push(J)}function Ct(D,ct,J){St(D),St(ct),St(J);let lt=s.length/3,K=x.generateTopUV(n,s,lt-3,lt-2,lt-1);It(K[0]),It(K[1]),It(K[2])}function Pt(D,ct,J,lt){St(D),St(ct),St(lt),St(ct),St(J),St(lt);let K=s.length/3,Tt=x.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);It(Tt[0]),It(Tt[1]),It(Tt[3]),It(Tt[1]),It(Tt[2]),It(Tt[3])}function St(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function It(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new al[s.type]().fromJSON(s)),new i(n,t.options)}},bx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ot(a,1-c),new ot(l,1-u),new ot(d,1-g),new ot(_,1-m)]:[new ot(o,1-c),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function Mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yi=class i extends _r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},to=class i extends _r{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Te=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let x=[],y=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(S+v,1-y),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=h[m][x+1],v=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(y,v,S),(m!==n-1||c<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(_,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kt=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mr=class extends kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,o=2*e-n;break;case Iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pu:a=t,c=2*n-e;break;case Iu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[l+A]+y*a[c+A]+v*a[u+A];return r}},dl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},fl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ca;var Hi=class extends Tn{};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ra;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Tn{};pl.prototype.ValueTypeName="color";var ml=class extends Tn{};ml.prototype.ValueTypeName="number";var gl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sr=class extends Tn{InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.DefaultInterpolation=Ca;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Tn{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ra;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Tn{};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ex=new yl,xl=class{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Vi=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rc=new Kt,Rd=new P,Cd=new P,eo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pd=new Kt,ir=new P,Cc=new P,vl=class extends eo{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Cc.copy(n.position),Cc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cc),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},no=class extends Er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bl=class extends eo{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cl="\\[\\]\\.:\\/",Tx=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",wx="[^"+Cl.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",Pl),Rx=/(WCOD+)?/.source.replace("WCOD",wx),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),Ix=new RegExp("^"+Ax+Rx+Cx+Px+"$"),Lx=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Ml;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var re=[{id:"rocco",name:"Rocco",color:"#e23b2e",accent:"#ffd23a",skin:"#f1c27d",stats:{speed:3,accel:3,handling:3,weight:3},desc:"Allrounder"},{id:"lina",name:"Lina",color:"#ff5fb4",accent:"#ffffff",skin:"#ffdbac",stats:{speed:2,accel:5,handling:4,weight:1},desc:"Blitzstart"},{id:"bruno",name:"Bruno",color:"#8a5a2b",accent:"#ffb347",skin:"#c68642",stats:{speed:5,accel:1,handling:2,weight:5},desc:"Schwergewicht"},{id:"kiki",name:"Kiki",color:"#ffd400",accent:"#222222",skin:"#ffe0bd",stats:{speed:2,accel:4,handling:5,weight:1},desc:"Kurvenk\xF6nigin"},{id:"max",name:"Max",color:"#2f6bff",accent:"#ffffff",skin:"#e0ac69",stats:{speed:4,accel:3,handling:2,weight:3},desc:"Raser"},{id:"yuki",name:"Yuki",color:"#3fd8e8",accent:"#1d3a8a",skin:"#ffe0bd",stats:{speed:3,accel:4,handling:4,weight:2},desc:"Techniker"},{id:"tank",name:"Tank",color:"#3d8f3a",accent:"#c7c7c7",skin:"#8d5524",stats:{speed:4,accel:2,handling:2,weight:5},desc:"Panzer"},{id:"nova",name:"Nova",color:"#8a4bff",accent:"#3affc8",skin:"#f1c27d",stats:{speed:5,accel:2,handling:3,weight:2},desc:"Topspeed"}],xi={50:{label:"50 ccm",speed:23,ai:.86},100:{label:"100 ccm",speed:28,ai:.94},150:{label:"150 ccm",speed:33,ai:1}},ks={meadow:{sky:["#3d8be0","#9fd2ff","#e9f6ff"],fog:"#cfe8ff",fogNear:180,fogFar:750,ground:"grass",asphalt:"#3b3f47",line:"#ffffff",curb:["#e5322d","#ffffff"],barrier:["#e5322d","#f4f4f4"],post:"#9aa0a8",sun:"#fff3d6",sunI:2.6,hemi:["#cfe9ff","#4a7a35"],hemiI:1.1,mountains:["#5d8f6a","#7aa8c8"],decor:[["tree",420],["bush",220],["rock",70],["flower",300]]},desert:{sky:["#2f7fd6","#f7c58a","#ffe7c2"],fog:"#f5d3a5",fogNear:160,fogFar:760,ground:"sand",asphalt:"#4a4440",line:"#fff4dc",curb:["#ff8a1c","#ffffff"],barrier:["#ff8a1c","#3a2a1c"],post:"#7a5a3a",sun:"#ffe2b0",sunI:3,hemi:["#ffe6c4","#b5703a"],hemiI:1,mountains:["#c0683a","#d98c55"],decor:[["cactus",260],["rock",260],["mesa",26],["bush",90]]},snow:{sky:["#5a7fb4","#bcd2ec","#f2f7ff"],fog:"#dce8f5",fogNear:120,fogFar:620,ground:"snow",asphalt:"#3c4350",line:"#dff3ff",curb:["#2f6bff","#ffffff"],barrier:["#2f6bff","#ffffff"],post:"#6f7f99",sun:"#ffffff",sunI:2.2,hemi:["#e8f2ff","#8aa0bd"],hemiI:1.3,mountains:["#ffffff","#9fb5d4"],decor:[["pine",520],["rock",120],["snowman",12]],snowfall:!0},city:{sky:["#05030f","#1b0f3d","#3a1760"],fog:"#1a0f33",fogNear:120,fogFar:650,ground:"city",asphalt:"#22242e",line:"#47f0ff",curb:["#ff2bd6","#2b2b40"],barrier:["#ff2bd6","#141428"],post:"#3a3a58",sun:"#c4bcff",sunI:1.7,hemi:["#9a90ff","#2a2050"],hemiI:1.9,mountains:["#160c2e","#2a1550"],decor:[["building",120],["lamp",0]],night:!0,neon:"#47f0ff"}},Qn=[{id:"sonnental",name:"Sonnental-Ring",theme:"meadow",width:15,shoulder:7,laps:2,closed:!0,points:[[0,0,0],[130,0,0],[215,-12,2],[280,25,5],[292,95,7],[255,140,7],[200,130,5],[165,92,4],[112,106,3],[92,165,4],[135,222,7],[215,240,9],[285,236,8],[330,282,6],[305,342,4],[220,362,2],[120,340,1],[40,298,0],[-35,322,2],[-115,300,4],[-150,232,3],[-110,170,1],[-160,108,0],[-150,38,0],[-85,0,0]],items:[.1,.3,.52,.74,.9],pads:[[.04,-.35],[.45,.35],[.82,0]],jumps:[[.36,1.7,9],[.66,1.4,8]]},{id:"canyon",name:"Kaktus-Canyon",theme:"desert",width:15,shoulder:7,laps:1,closed:!1,points:[[0,0,0],[150,10,0],[250,60,2],[282,150,4],[232,228,3],[250,318,1],[340,368,0],[440,338,2],[520,378,5],[540,468,3],[470,540,0],[380,580,0],[330,660,2],[380,740,4],[480,762,2],[580,722,0],[680,760,1],[760,840,0],[805,930,2],[765,1012,0],[665,1040,1],[580,1105,3],[560,1200,0]],items:[.08,.24,.42,.6,.78],pads:[[.15,.3],[.5,-.3],[.88,0]],jumps:[[.2,1.8,9],[.47,2.2,10],[.7,1.6,8],[.93,2,9]]},{id:"gletscher",name:"Gletscher-Pass",theme:"snow",width:15,shoulder:7,laps:1,closed:!1,points:[[0,0,92],[200,0,81.5],[262,3,79.1],[302,8,77.7],[326,22,76.9],[332,36,76.5],[326,50,76.2],[302,64,75.5],[262,68,74.7],[200,66,73.5],[80,60,71],[18,72,69.2],[-2,108,67.9],[24,140,66.2],[120,134,61.7],[250,138,54.5],[330,162,49.8],[352,222,46.5],[302,282,43.2],[200,292,39.9],[100,302,37.6],[0,330,35.7],[-60,390,33.7],[-20,452,31.5],[80,472,27.2],[200,472,20.9],[300,482,15.2],[385,520,10.2],[405,590,7],[360,645,4.4],[270,660,2],[170,655,0]],items:[.1,.27,.45,.63,.82],pads:[[.2,.3],[.58,-.3]],jumps:[[.34,1.6,8],[.56,2,9],[.76,1.8,9],[.92,1.5,8]]},{id:"neon",name:"Neon-City",theme:"city",width:15,shoulder:6,laps:3,closed:!0,points:[[0,0,0],[170,0,0],[215,18,0],[228,62,0],[228,120,0],[250,158,0],[300,168,0],[340,195,0],[345,250,0],[315,290,0],[255,298,0],[205,282,0],[150,290,0],[110,318,0],[55,322,0],[20,295,0],[15,245,0],[-15,210,0],[-70,205,0],[-102,175,0],[-105,120,0],[-90,85,0],[-98,45,0],[-80,8,0]],items:[.1,.3,.5,.7,.88],pads:[[.04,0],[.38,.35],[.62,-.35]],jumps:[[.22,1.5,8],[.8,1.5,8]]}],Il=[{id:"alpen",name:"Alpen-Cup",tracks:["sonnental","canyon","gletscher","neon"]}],Ll=[15,12,10,8,6,4,2,1],sf={turbo:{icon:"\u{1F344}",name:"Turbo"},turbo3:{icon:"\u{1F344}",name:"3\xD7 Turbo"},oil:{icon:"\u{1F6E2}\uFE0F",name:"\xD6lfleck"},rocket:{icon:"\u{1F680}",name:"Rakete"},bomb:{icon:"\u{1F4A3}",name:"Bombe"},shield:{icon:"\u{1F6E1}\uFE0F",name:"Schild"},star:{icon:"\u2B50",name:"Stern"}},Pn={chassis:[{id:"standard",name:"Standard-Kart",desc:"Ausgewogen",d:{}},{id:"rakete",name:"Rakete",desc:"Lang, flach, schnell",d:{speed:1,accel:-1,handling:-1}},{id:"buggy",name:"Buggy",desc:"\xDCberrollb\xFCgel, mag Gel\xE4nde",d:{offroad:2,speed:-1,weight:1}},{id:"flitzer",name:"Flitzer",desc:"Klein und wendig",d:{accel:1,handling:1,speed:-1,weight:-1}},{id:"panzer",name:"Panzer",desc:"Schwer gepanzert",d:{weight:2,speed:1,accel:-2,handling:-1}},{id:"formel",name:"Formel",desc:"Zigarrenform wie fr\xFCher",d:{speed:1,handling:1,accel:-1,offroad:-1}},{id:"kaefer",name:"K\xE4fer",desc:"Rundes Panzerkleid",d:{accel:1,weight:1,speed:-1}}],wheels:[{id:"standard",name:"Standard",desc:"Allrounder",d:{}},{id:"slicks",name:"Slicks",desc:"Breit, f\xFCr Asphalt",d:{speed:1,offroad:-1}},{id:"monster",name:"Monster",desc:"Riesig, rollt \xFCber alles",d:{offroad:2,weight:1,accel:-1,handling:-1}},{id:"mini",name:"Mini",desc:"Klein, schneller Antritt",d:{accel:1,speed:-1,handling:1}},{id:"retro",name:"Weisswand",desc:"Retro mit Speichen",d:{handling:1,offroad:-1}},{id:"stollen",name:"Stollen",desc:"Grobes Profil",d:{offroad:1,accel:1,speed:-1}},{id:"neon",name:"Neon",desc:"Leuchtende Felgen",d:{accel:1,weight:-1}}],wing:[{id:"standard",name:"Heckfl\xFCgel",desc:"Standard",d:{}},{id:"keiner",name:"Ohne",desc:"Leicht, wenig Abtrieb",d:{accel:1,handling:-1}},{id:"doppel",name:"Doppeldecker",desc:"Viel Abtrieb",d:{handling:1,speed:-1}},{id:"flosse",name:"Haifischflosse",desc:"Aerodynamisch",d:{speed:1,handling:-1}},{id:"gt",name:"GT-Fl\xFCgel",desc:"Hoch und breit",d:{handling:1,weight:1,speed:-1}},{id:"jet",name:"D\xFCsen",desc:"Zwei Strahltriebwerke",d:{speed:1,accel:1,handling:-1,weight:1}}]},Us=[{id:"auto",name:"Fahrerfarbe"},{id:"#e23b2e",name:"Rot"},{id:"#ff8a1a",name:"Orange"},{id:"#ffd400",name:"Gelb"},{id:"#3dbb3a",name:"Gr\xFCn"},{id:"#2f6bff",name:"Blau"},{id:"#8a4bff",name:"Lila"},{id:"#ff5fb4",name:"Pink"},{id:"#f2f2f2",name:"Weiss"},{id:"#1d1f25",name:"Schwarz"},{id:"#c9a227",name:"Gold"}],rf=[["speed","Tempo"],["accel","Beschleunigung"],["handling","Handling"],["weight","Gewicht"],["offroad","Gel\xE4nde"]],Dx={chassis:"standard",wheels:"standard",wing:"standard",paint:"auto",accent:"auto",rim:"auto"};function We(i){let t=Object.assign({},Dx,i||{});for(let e of["chassis","wheels","wing"])Pn[e].some(n=>n.id===t[e])||(t[e]="standard");for(let e of["paint","accent","rim"])Us.some(n=>n.id===t[e])||(t[e]="auto");return t}function Tr(i,t){t=We(t);let e={speed:i.stats.speed,accel:i.stats.accel,handling:i.stats.handling,weight:i.stats.weight,offroad:3};for(let n of["chassis","wheels","wing"]){let s=Pn[n].find(r=>r.id===t[n]);for(let r in s.d)e[r]+=s.d[r]}for(let n in e)e[n]=Math.max(1,Math.min(6,e[n]));return e}function oo(i=Math.random){let t=e=>e[Math.floor(i()*e.length)].id;return{chassis:t(Pn.chassis),wheels:t(Pn.wheels),wing:t(Pn.wing),paint:"auto",accent:"auto",rim:"auto"}}var Jt=(i,t,e)=>i<t?t:i>e?e:i,kx=(i,t,e)=>i+(t-i)*e,_n=(i,t,e,n)=>kx(i,t,1-Math.exp(-e*n));function ue(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function ti(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wn(i){if(i==null||!isFinite(i))return"--:--.---";let t=Math.floor(i/60),e=i-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}var af=()=>"ontouchstart"in window||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;function Xi(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function wr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Xe(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function $e(i,t=!0,e=!0){let n=new Ps(i);return t&&(n.wrapS=n.wrapT=Wn),e&&(n.colorSpace=Ee),n.anisotropy=4,n}function cf(i,t,e,n,s,r=.12){let a=ti(s);for(let o=0;o<n;o++){let c=Math.floor(a()*255);i.fillStyle=`rgba(${c},${c},${c},${r*a()})`;let l=1+a()*3;i.fillRect(a()*t,a()*e,l,l)}}var of={};function en(i,t){return of[i]||(of[i]=t())}function lf(i="#3a3d44",t="#f2f2f2",e=!1){return en("asphalt"+i+t,()=>{let[s,r]=Xe(1024,1024);r.fillStyle=i,r.fillRect(0,0,1024,1024);let a=ti(7);for(let l=0;l<60;l++){let h=a()<.5?0:255;r.fillStyle=`rgba(${h},${h},${h},${.015+a()*.03})`,r.beginPath(),r.ellipse(a()*1024,a()*1024,30+a()*120,30+a()*160,a()*3,0,Math.PI*2),r.fill()}let o=r.createLinearGradient(0,0,1024,0);o.addColorStop(.18,"rgba(0,0,0,0)"),o.addColorStop(.32,"rgba(0,0,0,0.10)"),o.addColorStop(.5,"rgba(0,0,0,0.04)"),o.addColorStop(.68,"rgba(0,0,0,0.10)"),o.addColorStop(.82,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,1024,1024);for(let l=0;l<7e4;l++){let h=Math.floor(a()*255);r.fillStyle=`rgba(${h},${h},${h},${.05+a()*.12})`,r.fillRect(a()*1024,a()*1024,1,1)}for(let l=0;l<6e3;l++){let h=120+Math.floor(a()*135);r.fillStyle=`rgba(${h},${h},${h},${.04+a()*.08})`,r.fillRect(a()*1024,a()*1024,2,2)}r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=1.2;for(let l=0;l<10;l++){let h=a()*1024,u=a()*1024;r.beginPath(),r.moveTo(h,u);for(let d=0;d<8;d++)h+=(a()-.5)*40,u+=a()*30,r.lineTo(h,u);r.stroke()}r.fillStyle=t,r.fillRect(26,0,18,1024),r.fillRect(980,0,18,1024),r.fillStyle="rgba(60,60,60,0.35)";for(let l=0;l<400;l++)r.fillRect(26+a()*18,a()*1024,2,2),r.fillRect(980+a()*18,a()*1024,2,2);r.fillStyle=e?"#ffd23a":"rgba(255,255,255,0.7)",r.fillRect(1024/2-7,0,14,1024*.42);let c=$e(s);return c.anisotropy=8,c})}function hf(){return en("ramp",()=>{let[i,t]=Xe(256,256);t.fillStyle="#1b1c22",t.fillRect(0,0,256,256);for(let n=-4;n<8;n++)t.fillStyle="#ffc21a",t.beginPath(),t.moveTo(0,n*40),t.lineTo(128,n*40-50),t.lineTo(256,n*40),t.lineTo(256,n*40+18),t.lineTo(128,n*40-32),t.lineTo(0,n*40+18),t.closePath(),t.fill();return t.fillStyle="#e8e8e8",t.fillRect(0,0,10,256),t.fillRect(246,0,10,256),cf(t,256,256,2e3,4,.15),$e(i)})}function uf(){return en("cloud",()=>{let[i,t]=Xe(256,128),e=ti(21);for(let s=0;s<26;s++){let r=40+e()*176,a=50+e()*40,o=18+e()*34,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-atop";let n=t.createLinearGradient(0,40,0,128);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,135,160,0.45)"),t.fillStyle=n,t.fillRect(0,0,256,128),$e(i,!1)})}function Dl(i,t,e,n=""){return en("ad"+i+t+e,()=>{let[s,r]=Xe(512,128);return r.fillStyle=t,r.fillRect(0,0,512,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,0,512,10),r.fillRect(0,118,512,10),r.font='italic 900 70px "Russo One", "Arial Black", Arial',r.textAlign="center",r.textBaseline="middle",r.fillStyle=e,r.fillText(i,256,n?56:68),n&&(r.font="600 22px Arial",r.globalAlpha=.8,r.fillText(n,256,104),r.globalAlpha=1),$e(s,!1)})}function df(){return en("crowd",()=>{let[i,t]=Xe(256,128);t.fillStyle="#2a2a33",t.fillRect(0,0,256,128);let e=ti(5),n=["#e23b2e","#2f6bff","#ffd400","#ffffff","#3dbb3a","#ff8a1a","#ff5fb4","#8a4bff","#1d1f25"];for(let s=0;s<8;s++)for(let r=0;r<26;r++){let a=r*10+s%2*5+e()*2,o=s*16+4;t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(a,o+5,7,9),t.fillStyle=["#f1c27d","#e0ac69","#c68642","#8d5524","#ffdbac"][Math.floor(e()*5)],t.beginPath(),t.arc(a+3.5,o+3,3,0,Math.PI*2),t.fill()}return $e(i)})}function co(i){return en("ground"+i,()=>{let[t,e]=Xe(256,256),n={grass:["#4f9a3a",["#5fae45","#3f8530","#6bb84f"]],sand:["#d9a764",["#e3b574","#c8945a","#eac08a"]],snow:["#e8f0f7",["#ffffff","#d5e2ee","#c8d8e8"]],city:["#2a2d3a",["#30344a","#23263a","#383c52"]]}[i];e.fillStyle=n[0],e.fillRect(0,0,256,256);let s=ti(i.length*31);for(let r=0;r<2600;r++){e.fillStyle=n[1][Math.floor(s()*3)];let a=i==="grass"?2:3;i==="grass"?e.fillRect(s()*256,s()*256,1+s(),2+s()*4):e.fillRect(s()*256,s()*256,a,a)}if(i==="city"){e.strokeStyle="rgba(120,130,170,0.25)",e.lineWidth=2;for(let r=0;r<=256;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}return $e(t)})}function kl(i,t,e=2,n=!1){return en("stripe"+i+t+e+n,()=>{let[s,r]=Xe(64,64),a=64/e;for(let o=0;o<e;o++)r.fillStyle=o%2?t:i,n?r.fillRect(o*a,0,a,64):r.fillRect(0,o*a,64,a);return cf(r,64,64,200,11,.1),$e(s)})}function ff(){return en("checker",()=>{let[i,t]=Xe(128,32);for(let e=0;e<16;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#111":"#fafafa",t.fillRect(e*8,n*8,8,8);return $e(i,!1)})}function pf(){return en("itembox",()=>{let[i,t]=Xe(128,128),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#ff6ad5"),e.addColorStop(.35,"#ffd23a"),e.addColorStop(.7,"#3ae0ff"),e.addColorStop(1,"#8a5bff"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(6,6,116,116),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=6,t.strokeRect(6,6,116,116),t.font="bold 86px Arial Black, Arial",t.textAlign="center",t.textBaseline="middle",t.lineWidth=8,t.strokeStyle="#2b1a55",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70),$e(i,!1)})}function mf(){return en("boostpad",()=>{let[i,t]=Xe(128,256);t.fillStyle="#1c1030",t.fillRect(0,0,128,256);for(let e=0;e<3;e++){let n=30+e*75,s=t.createLinearGradient(0,n,0,n+60);s.addColorStop(0,"#fff7a8"),s.addColorStop(1,"#ff8a00"),t.fillStyle=s,t.beginPath(),t.moveTo(64,n),t.lineTo(118,n+55),t.lineTo(90,n+55),t.lineTo(64,n+28),t.lineTo(38,n+55),t.lineTo(10,n+55),t.closePath(),t.fill()}return t.strokeStyle="#ffb300",t.lineWidth=8,t.strokeRect(4,4,120,248),$e(i,!1)})}function Ul(i=1){return en("windows"+i,()=>{let[t,e]=Xe(128,256);e.fillStyle="#0d0f1c",e.fillRect(0,0,128,256);let n=ti(i*97),s=["#ffd27a","#9fe8ff","#ff9ad8","#fff3c4"];for(let r=8;r<256;r+=16)for(let a=6;a<128;a+=16)n()<.32&&(e.fillStyle=s[Math.floor(n()*4)],e.globalAlpha=.35+n()*.45,e.fillRect(a,r,9,10));return e.globalAlpha=1,$e(t)})}function Nl(i,t="#d6202a",e="#ffffff"){return en("banner"+i+t,()=>{let[n,s]=Xe(1024,128);return s.fillStyle=t,s.fillRect(0,0,1024,128),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(0,0,1024,40),s.font="bold 84px Arial Black, Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(i,512,70),$e(n,!1)})}function gf(i,t){return en("num"+i+t,()=>{let[e,n]=Xe(64,64);return n.fillStyle="#ffffff",n.beginPath(),n.arc(32,32,30,0,Math.PI*2),n.fill(),n.strokeStyle=t,n.lineWidth=5,n.stroke(),n.font="bold 36px Arial Black, Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#111",n.fillText(String(i),32,35),$e(e,!1)})}function _f(i,t,e){let[n,s]=Xe(16,256),r=s.createLinearGradient(0,0,0,256);return r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,16,256),$e(n,!1)}function yf(){return en("glow",()=>{let[i,t]=Xe(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),$e(i,!1,!1)})}function xf(){return en("blob",()=>{let[i,t]=Xe(64,64),e=t.createRadialGradient(32,32,4,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),$e(i,!1,!1)})}var lo=class extends Zn{constructor(t=null){super();let e=new he;e.deleteAttribute("uv");let n=new kt({side:Oe}),s=new kt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new no(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new yt(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new yt(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new yt(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new yt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new yt(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new yt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new yt(e,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new yt(e,Ns(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new yt(e,Ns(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let p=new yt(e,Ns(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new yt(e,Ns(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let x=new yt(e,Ns(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let y=new yt(e,Ns(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ns(i){let t=new te;return t.color.setScalar(i),t}var Ar=null;function vf(i){if(Ar)return Ar;let t=new As(i);return Ar=t.fromScene(new lo(i),.04).texture,t.dispose(),Ar}function Rr(){return Ar}var Nx=new P(0,1,0),ho=class{constructor(t,e="mittel"){this.def=t,this.theme=ks[t.theme],this.quality=e,this.hw=t.width/2,this.shoulder=t.shoulder,this.curbW=1.4,this.limit=this.hw+this.shoulder-1.1,this.closed=t.closed!==!1,this.group=new ye,this.animated=[],this._sample(),this._build()}_sample(){let t=this.def.points.map(d=>new P(d[0],d[2],d[1])),e=new mr(t,this.closed,"centripetal");this.curve=e;let n=e.getLength(),s=Math.round(n/2)+(this.closed?0:1),r=this.closed?s:s-1;this.N=s,this.L=n,this.spacing=n/r,this.px=new Float32Array(s),this.py=new Float32Array(s),this.pz=new Float32Array(s),this.tx=new Float32Array(s),this.ty=new Float32Array(s),this.tz=new Float32Array(s),this.rx=new Float32Array(s),this.rz=new Float32Array(s),this.curv=new Float32Array(s);let a=e.getSpacedPoints(r);for(let d=0;d<s;d++){let f=a[d],g=e.getTangentAt(Math.min(1,d/r));this.px[d]=f.x,this.py[d]=f.y,this.pz[d]=f.z,this.tx[d]=g.x,this.ty[d]=g.y,this.tz[d]=g.z;let _=Math.hypot(g.x,g.z)||1;this.rx[d]=-g.z/_,this.rz[d]=g.x/_}for(let d=0;d<3;d++){let f=this.py.slice();for(let g=0;g<s;g++)this.py[g]=(f[this.wrap(g-1)]+f[g]*2+f[this.wrap(g+1)])/4}for(let d=0;d<s;d++){let f=this.wrap(d+4),g=Math.atan2(this.tx[d],this.tz[d]),p=Math.atan2(this.tx[f],this.tz[f])-g;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.curv[d]=-p/(Math.max(1,Math.abs(f-d))*this.spacing)}let o=new Float32Array(s);for(let d=0;d<s;d++){let f=0;for(let _=-10;_<=10;_++)f=Math.max(f,Math.abs(this.curv[this.wrap(d+_)]));let g=Jt((f-.007)/.008,0,1);o[d]=g*g*(3-2*g)}this.curbF=new Float32Array(s);for(let d=0;d<s;d++){let f=0;for(let g=-6;g<=6;g++)f+=o[this.wrap(d+g)];this.curbF[d]=f/13}this.closed?(this.startIdx=0,this.finishIdx=0,this.raceLen=(this.def.laps||3)*n):(this.startIdx=Math.round(42/this.spacing),this.finishIdx=s-1-Math.round(38/this.spacing),this.raceLen=(this.finishIdx-this.startIdx)*this.spacing),this.startS=this.startIdx*this.spacing,this.ramps=(this.def.jumps||[]).map(([d,f,g])=>{let _=this.idxAt(d);return{s0:_*this.spacing,s1:_*this.spacing+g,h:f,i0:_,i1:_+Math.ceil(g/this.spacing)}}),this.cell=24,this.grid=new Map;for(let d=0;d<s;d++){let f=Math.floor(this.px[d]/this.cell)+","+Math.floor(this.pz[d]/this.cell);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push(d)}let c=1e9,l=-1e9,h=1e9,u=-1e9;for(let d=0;d<s;d++)c=Math.min(c,this.px[d]),l=Math.max(l,this.px[d]),h=Math.min(h,this.pz[d]),u=Math.max(u,this.pz[d]);this.bounds={minX:c,maxX:l,minZ:h,maxZ:u}}wrap(t){return this.closed?(t%=this.N,t<0?t+this.N:t):t<0?0:t>=this.N?this.N-1:t}idxAt(t){return this.closed?this.wrap(Math.round(t*this.N)):Math.round(this.startIdx+t*(this.finishIdx-this.startIdx))}rampAt(t,e){if(Math.abs(e)>this.hw+.2)return 0;for(let n of this.ramps)if(t>=n.s0&&t<n.s1)return n.h*(t-n.s0)/(n.s1-n.s0);return 0}groundAt(t,e,n){return this.heightAt(t,e)+(this.ramps.length?this.rampAt(t*this.spacing+e,n):0)}nearest(t,e,n){if(n==null||n<0)return this.nearestGlobal(t,e);let s=n,r=1e18;for(let a=-12;a<=30;a++){let o=this.wrap(n+a),c=this.px[o]-t,l=this.pz[o]-e,h=c*c+l*l;h<r&&(r=h,s=o)}return r>3600?this.nearestGlobal(t,e):s}nearestGlobal(t,e){let n=0,s=1e18;for(let r=0;r<this.N;r++){let a=this.px[r]-t,o=this.pz[r]-e,c=a*a+o*o;c<s&&(s=c,n=r)}return n}distToTrack(t,e){return this.nearestGrid(t,e).d}nearestGrid(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=1e18,a=-1;for(let o=-3;o<=3;o++)for(let c=-3;c<=3;c++){let l=this.grid.get(n+o+","+(s+c));if(l)for(let h of l){let u=this.px[h]-t,d=this.pz[h]-e,f=u*u+d*d;f<r&&(r=f,a=h)}}return{d:Math.sqrt(r),i:a}}local(t,e,n){let s=e-this.px[t],r=n-this.pz[t],a=Math.hypot(this.tx[t],this.tz[t])||1;return{along:(s*this.tx[t]+r*this.tz[t])/a,lat:s*this.rx[t]+r*this.rz[t]}}heightAt(t,e){let n=e>=0?this.wrap(t+1):this.wrap(t-1),s=Jt(Math.abs(e)/this.spacing,0,1);return this.py[t]+(this.py[n]-this.py[t])*s}point(t,e=0,n=new P){return t=this.wrap(Math.round(t)),n.set(this.px[t]+this.rx[t]*e,this.py[t],this.pz[t]+this.rz[t]*e)}yawAt(t){return t=this.wrap(Math.round(t)),Math.atan2(this.tx[t],this.tz[t])}gridSlot(t){let e=Math.floor(t/2),n=t%2,s=7+e*6.5,r=this.wrap(this.startIdx-Math.round(s/this.spacing)),a=(n?1:-1)*this.hw*.42+(e%2?.8:-.8)*(n?1:-1)*.5;return{idx:r,pos:this.point(r,a),yaw:this.yawAt(r),back:s}}_strip(t,e,n,s,r,a,o={}){let c=this.N,l=new Float32Array((c+1)*2*3),h=new Float32Array((c+1)*2*2),u=[],d=this.closed?c:c-1;for(let _=0;_<=d;_++){let p=_%c,m=typeof t=="function"?t(p):t,x=typeof e=="function"?e(p):e,y=typeof n=="function"?n(p):this.py[p]+n,v=typeof s=="function"?s(p):this.py[p]+s,A=this.px[p]+this.rx[p]*m,S=this.pz[p]+this.rz[p]*m,w=this.px[p]+this.rx[p]*x,C=this.pz[p]+this.rz[p]*x;l.set([A,y,S,w,v,C],_*6);let b=_*this.spacing;if(r==="world"?h.set([A/10,S/10,w/10,C/10],_*4):r==="road"?h.set([0,b/(this.hw*2),1,b/(this.hw*2)],_*4):h.set([0,b/r,1,b/r],_*4),_<d){let E=_*2,L=E+1,F=E+2,B=E+3;o.flip?u.push(E,F,L,L,F,B):u.push(E,L,F,L,B,F)}}let f=new ce;f.setAttribute("position",new ne(l,3)),f.setAttribute("uv",new ne(h,2)),f.setIndex(u),f.computeVertexNormals();let g=new yt(f,a);return g.receiveShadow=!0,o.cast&&(g.castShadow=!0),this.group.add(g),g}_build(){let t=this.theme,e=this.hw,n=this.shoulder,s=this.curbW,r=ti(this.def.id.length*977+13),a=this.quality==="hoch",o=this.quality==="niedrig",c=v=>new kt({roughness:.9,metalness:0,...v}),l=new yt(new Te(1100,32,16),new te({map:_f(t.sky[0],t.sky[1],t.sky[2]),side:Oe,fog:!1,depthWrite:!1}));if(l.renderOrder=-10,this.group.add(l),this.sky=l,t.night){let A=new Float32Array(2700);for(let C=0;C<900;C++){let b=r()*Math.PI*2,E=.15+r()*1.3;A.set([Math.cos(b)*Math.cos(E)*1e3,Math.sin(E)*1e3,Math.sin(b)*Math.cos(E)*1e3],C*3)}let S=new ce;S.setAttribute("position",new ne(A,3));let w=new Fi(S,new Cs({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));l.add(w)}let h=new Vi(t.hemi[0],t.hemi[1],t.hemiI);this.group.add(h);let u=new Kn(t.sun,t.sunI);if(u.position.set(120,220,80),this.sun=u,a){u.castShadow=!0,u.shadow.mapSize.set(2048,2048);let v=u.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=500,u.shadow.bias=-6e-4,u.shadow.normalBias=.6}this.group.add(u),this.group.add(u.target),this._buildTerrain(r,o);let d=lf(t.asphalt,t.line,t.night);this._strip(-e,e,.02,.02,"road",c({map:d,roughness:t.night?.5:.88,metalness:t.night?.15:0}));let f=kl(t.curb[0],t.curb[1],2),g=c({map:f,roughness:.6}),_=v=>s*this.curbF[v];this._strip(e,v=>e+_(v),.02,v=>this.py[v]+.02+.06*this.curbF[v],3.2,g),this._strip(v=>-e-_(v),-e,v=>this.py[v]+.02+.06*this.curbF[v],.02,3.2,g);let p=c({map:co(t.ground)});this._strip(v=>e+_(v),e+n,0,0,"world",p),this._strip(-e-n,v=>-e-_(v),0,0,"world",p),this._buildRamps(),this.closed||this._buildEndCaps();let m=new Kt,x=Rr();if(t.night){let A=c({map:kl(t.barrier[0],t.barrier[1],2,!1),side:Ve,roughness:.6});this._strip(e+n,e+n,0,1.3,4,A,{flip:!0}),this._strip(-e-n,-e-n,0,1.3,4,A);let S=new te({color:t.neon}),w=new te({color:t.curb[0]});this._strip(e+n-.02,e+n+.02,1.3,1.3+.12,4,w),this._strip(-e-n-.02,-e-n+.02,1.3,1.3+.12,4,w),this._strip(C=>e+_(C),C=>e+_(C)+.22,.06,.06,4,S),this._strip(C=>-e-_(C)-.22,C=>-e-_(C),.06,.06,4,S)}else{let v=new kt({color:13225686,metalness:.85,roughness:.38,envMap:x,envMapIntensity:.9,side:Ve});for(let B of[-1,1]){let I=B*(e+n),N=B*.09;this._strip(I,I+N,.42,.55,4,v,{cast:a}),this._strip(I+N,I,.55,.68,4,v,{cast:a}),this._strip(I,I+N,.68,.81,4,v,{cast:a})}let A=new he(.14,.85,.22),S=c({color:7172988,metalness:.7,roughness:.45,envMap:x}),w=new _i(A,S,Math.ceil(this.N/2)*2+2),C=0;for(let B=0;B<this.N;B+=2)for(let I of[-1,1]){let N=I*(e+n+.14);m.makeRotationY(this.yawAt(B)).setPosition(this.px[B]+this.rx[B]*N,this.py[B]+.42,this.pz[B]+this.rz[B]*N),w.setMatrixAt(C++,m)}w.count=C,w.castShadow=a,this.group.add(w);let b=new hn(.36,.16,6,14).rotateX(Math.PI/2),E=[],L=[],F=[new vt(t.barrier[0]),new vt(15921906),new vt(1710622)];for(let B=0;B<this.N;B+=1){if(this.curbF[B]<.6)continue;let I=this.curv[B]>0?-1:1;if(B%1===0)for(let N of[0,1]){let z=I*(e+n+.7+N*.75);for(let j=0;j<3;j++)E.push(new Kt().makeTranslation(this.px[B]+this.rx[B]*z,this.py[B]+.16+j*.31,this.pz[B]+this.rz[B]*z)),L.push(j===1?F[(B>>1)%2]:F[2])}}if(E.length){let B=new _i(b,new kt({color:16777215,roughness:.85}),E.length);E.forEach((I,N)=>{B.setMatrixAt(N,I),B.setColorAt(N,L[N])}),B.castShadow=a,B.receiveShadow=!0,this.group.add(B)}}this._buildStart(),this.pads=[];let y=mf();for(let[v,A]of this.def.pads){let S=this.idxAt(v),w=A*e,C=new yt(new Fe(4.2,7.5),new te({map:y,transparent:!0})),b=this.point(S,w);C.position.set(b.x,b.y+.06,b.z),C.rotation.order="YXZ",C.rotation.y=this.yawAt(S)+Math.PI,C.rotation.x=-Math.PI/2,this.group.add(C),this.pads.push({idx:S,lat:w,mesh:C}),this.animated.push(E=>{y.offset.y=-(E*1.5)%1})}y.wrapT=Wn,this.itemSlots=[];for(let v of this.def.items){let A=this.idxAt(v);for(let S=-2;S<=2;S++){let w=this.point(A,S*e*.3);this.itemSlots.push({x:w.x,y:w.y,z:w.z,idx:A})}}this._buildScenery(r,o,a)}_buildStart(){this.closed?this._gantry(this.startIdx,"START  \xB7  ZIEL",!0):(this._gantry(this.startIdx,"START",!0),this._gantry(this.finishIdx,"ZIEL",!1))}_gantry(t,e,n){let s=this.hw,r=this.yawAt(t),a=this.point(t,0),o=new yt(new Fe(s*2,2.4),new kt({map:ff(),roughness:.8}));o.rotation.order="YXZ",o.rotation.y=r,o.rotation.x=-Math.PI/2,o.position.set(a.x,a.y+.05,a.z),o.receiveShadow=!0,this.group.add(o);let c=new ye;c.position.set(a.x,a.y,a.z),c.rotation.y=r;let l=new kt({color:14672874,metalness:.7,roughness:.3,envMap:Rr(),envMapIntensity:.6}),h=s+this.shoulder-.4;for(let f of[-1,1]){let g=new yt(new he(.7,8,.7),l);g.position.set(f*h,4,0),g.castShadow=!0,c.add(g)}let u=new yt(new he(h*2+1,1.8,.8),new kt({color:2303020,roughness:.5}));u.position.y=8,c.add(u);let d=new te({map:Nl(e,this.theme.night?"#8a2bff":e==="ZIEL"?"#14151c":"#d6202a")});for(let f of[-1,1]){let g=new yt(new Fe(h*2-1,1.5),d);g.position.set(0,8,f*.42),f<0&&(g.rotation.y=Math.PI),c.add(g)}if(n){let f=new yt(new he(4.2,1.2,.6),new kt({color:1118481}));f.position.set(0,6.4,-.5),c.add(f),this.startLights=[];for(let g=0;g<3;g++){let _=new yt(new En(.42,16),new te({color:3346705}));_.position.set(-1.3+g*1.3,6.4,-.82),_.rotation.y=Math.PI,c.add(_),this.startLights.push(_)}}this.group.add(c)}_buildRamps(){if(!this.ramps.length)return;let t=hf(),e=new kt({map:t,roughness:.55,metalness:.2}),n=new kt({color:2763827,roughness:.7}),s=this.hw;for(let r of this.ramps){let a=[],o=[],c=[],l=r.i1-r.i0;for(let y=0;y<=l;y++){let v=this.wrap(r.i0+y),A=r.h*y/l;for(let S of[-s,s])a.push(this.px[v]+this.rx[v]*S,this.py[v]+.03+A,this.pz[v]+this.rz[v]*S),o.push(S<0?0:1,y/l);if(y<l){let S=y*2;c.push(S,S+1,S+2,S+1,S+3,S+2)}}let h=new ce;h.setAttribute("position",new jt(a,3)),h.setAttribute("uv",new jt(o,2)),h.setIndex(c),h.computeVertexNormals();let u=new yt(h,e);u.castShadow=!0,u.receiveShadow=!0,this.group.add(u);let d=[],f=[],g=(y,v,A,S)=>{let w=d.length/3;d.push(...y,...v,...A,...S),f.push(w,w+1,w+2,w+1,w+3,w+2)};for(let y=0;y<l;y++){let v=this.wrap(r.i0+y),A=this.wrap(r.i0+y+1);for(let S of[-s,s]){let w=(C,b)=>[this.px[C]+this.rx[C]*S,this.py[C]+b,this.pz[C]+this.rz[C]*S];g(w(v,0),w(A,0),w(v,.03+r.h*y/l),w(A,.03+r.h*(y+1)/l))}}let _=this.wrap(r.i1),p=(y,v)=>[this.px[_]+this.rx[_]*y,this.py[_]+v,this.pz[_]+this.rz[_]*y];g(p(-s,0),p(s,0),p(-s,r.h+.03),p(s,r.h+.03));let m=new ce;m.setAttribute("position",new jt(d,3)),m.setIndex(f),m.computeVertexNormals();let x=new yt(m,new kt({color:2763827,roughness:.7,side:Ve}));x.castShadow=!0,this.group.add(x)}}_buildEndCaps(){let t=new kt({color:16777215,roughness:.85}),e=new hn(.4,.18,6,14).rotateX(Math.PI/2),n=[],s=[],r=new vt(this.theme.barrier[0]),a=new vt(1710622);for(let c of[0,this.N-1]){let l=this.hw+this.shoulder;for(let h=-l;h<=l;h+=.95)for(let u=0;u<4;u++)n.push(new Kt().makeTranslation(this.px[c]+this.rx[c]*h,this.py[c]+.18+u*.34,this.pz[c]+this.rz[c]*h)),s.push(u%2?r:a)}let o=new _i(e,t,n.length);n.forEach((c,l)=>{o.setMatrixAt(l,c),o.setColorAt(l,s[l])}),o.castShadow=!0,this.group.add(o)}terrainH(t,e){let n=this.tGrid;if(!n)return 0;let s=Jt((t-n.x0)/n.cs,0,n.nx-.001),r=Jt((e-n.z0)/n.cs,0,n.nz-.001),a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=n.H,u=n.nx+1,d=o*u+a;return(h[d]*(1-c)+h[d+1]*c)*(1-l)+(h[d+u]*(1-c)+h[d+u+1]*c)*l}_hills(t,e){let n={grass:7,sand:5,snow:18,city:0}[this.theme.ground]||0;return n?((Math.sin(t*.011+1.3)*Math.cos(e*.013-.7)*.6+Math.sin(t*.027+e*.019)*.3+Math.sin(t*.061-e*.047)*.1)*.5+.5)*n:0}_buildTerrain(t,e){let n=this.bounds,s=this.theme,r=260,a=n.minX-r,o=n.maxX+r,c=n.minZ-r,l=n.maxZ+r,h=e?8:5,u=Math.ceil((o-a)/h),d=Math.ceil((l-c)/h),f=u+1,g=(u+1)*(d+1),_=this.hw+this.shoulder+1.5,p=s.ground==="snow"?.3:.4,m=new Float32Array(g).fill(0),x=new Float32Array(g).fill(1e9),y=new Float32Array(g),v=190,A=Math.ceil(v/h);for(let q=0;q<this.N;q++){let W=(this.px[q]-a)/h,st=(this.pz[q]-c)/h,H=this.py[q],tt=Math.max(0,Math.floor(W-A)),ht=Math.min(u,Math.ceil(W+A)),mt=Math.max(0,Math.floor(st-A)),xt=Math.min(d,Math.ceil(st+A));for(let Ct=mt;Ct<=xt;Ct++)for(let Pt=tt;Pt<=ht;Pt++){let St=(Pt-W)*h,It=(Ct-st)*h,D=Math.sqrt(St*St+It*It);if(D>v)continue;let ct=Ct*f+Pt;D<x[ct]&&(x[ct]=D,y[ct]=H-.14);let J=H-.14-Math.max(0,D-_)*p;J>m[ct]&&(m[ct]=J)}}let S=new Float32Array(g),w=new Float32Array(g*3),C=new Float32Array(g*2),b=new Float32Array(g*3);for(let q=0;q<=d;q++)for(let W=0;W<=u;W++){let st=q*f+W,H=a+W*h,tt=c+q*h,ht=x[st],mt=ht<_?y[st]:m[st]+this._hills(H,tt)*Jt((ht-_)/50,0,1);ht>=_&&ht<_+10&&(mt=Math.min(mt,y[st]+(ht-_)*.8));let xt=Math.min(W,u-W,q,d-q)/10;xt<1&&(mt=mt*xt),S[st]=mt,w.set([H,mt,tt],st*3),C.set([H/10,tt/10],st*2)}this.tGrid={H:S,x0:a,z0:c,cs:h,nx:u,nz:d};let E=new vt(16777215),L=new vt(s.ground==="snow"?11122376:s.ground==="sand"?13672560:s.ground==="city"?16777215:11916188),F=new vt(s.ground==="snow"?7831694:s.ground==="sand"?11034166:8225906);for(let q=0;q<=d;q++)for(let W=0;W<=u;W++){let st=q*f+W,H=S[st+(W<u?1:0)]-S[st-(W>0?1:0)],tt=S[st+(q<d?f:0)]-S[st-(q>0?f:0)],ht=Math.hypot(H,tt)/(2*h),mt=E.clone().lerp(L,Jt(t()*.35,0,.35)).lerp(F,Jt((ht-.45)*2.2,0,.85));b.set([mt.r,mt.g,mt.b],st*3)}let B=new Uint32Array(u*d*6),I=0;for(let q=0;q<d;q++)for(let W=0;W<u;W++){let st=q*(u+1)+W,H=st+1,tt=st+u+1,ht=tt+1;B.set([st,tt,H,H,tt,ht],I),I+=6}let N=new ce;N.setAttribute("position",new ne(w,3)),N.setAttribute("uv",new ne(C,2)),N.setAttribute("color",new ne(b,3)),N.setIndex(new ne(B,1)),N.computeVertexNormals();let z=new kt({map:co(s.ground),vertexColors:!0,roughness:.95}),j=new yt(N,z);j.receiveShadow=!0,this.group.add(j);let Z=co(s.ground).clone();Z.needsUpdate=!0,Z.repeat.set(400,400);let Y=new yt(new Fe(4e3,4e3),new kt({map:Z,roughness:1}));Y.rotation.x=-Math.PI/2,Y.position.set((a+o)/2,-.4,(c+l)/2),this.group.add(Y)}setStartLights(t,e){this.startLights.forEach((n,s)=>{n.material.color.set(e?2293589:s<t?16720418:3346705)})}_buildScenery(t,e,n){let s=this.theme,r=this.bounds,a=this.hw+this.shoulder+4,o=e?.45:n?1.25:1,c=x=>new kt({roughness:.85,flatShading:!0,...x}),l=(x,y,v,A)=>{let S=0,w=0;for(;S<x&&w<x*25;){w++;let C=r.minX-160+t()*(r.maxX-r.minX+320),b=r.minZ-160+t()*(r.maxZ-r.minZ+320),E=this.distToTrack(C,b);E<y||E>v||(A(C,b,E),S++)}},h=(x,y,v,A=!0)=>{if(!v.length)return;let S=new _i(x,y,v.length);return v.forEach((w,C)=>S.setMatrixAt(C,w)),S.castShadow=A&&n,S.receiveShadow=!0,this.group.add(S),S},u=(x,y,v,A,S=0,w=A)=>new Kt().compose(new P(x,y,v),new tn().setFromAxisAngle(new P(0,1,0),S),new P(A,w,A)),d=(x,y)=>this.terrainH(x,y);for(let[x,y]of s.decor){let v=Math.round(y*o);if(x==="tree"||x==="pine"){let A=[],S=[],w=[];if(l(v,a+2,230,(C,b)=>{let E=.8+t()*.9,L=d(C,b)-.1,F=t()*6;A.push(u(C,L,b,E,F)),S.push(u(C,L,b,E,F)),x==="pine"&&w.push(u(C,L,b,E,F))}),h(new Qt(.22,.38,3.4,6).translate(0,1.7,0),c({color:5979942}),A),x==="tree"){let C=Os([new yi(2.1,1).translate(0,4.8,0),new yi(1.6,1).translate(1.2,4.1,.4),new yi(1.5,1).translate(-1,4.3,-.6),new yi(1.3,1).translate(.2,6,-.3)]),b=h(C,c({color:16777215,roughness:.9}),S);if(b){let E=new vt;for(let L=0;L<S.length;L++)b.setColorAt(L,E.setHSL(.24+t()*.08,.45+t()*.2,.26+t()*.12))}}else{let C=Os([new Re(2.8,3.6,8).translate(0,3.6,0),new Re(2.2,3.2,8).translate(0,5.3,0),new Re(1.5,2.8,8).translate(0,6.9,0)]),b=h(C,c({color:16777215}),S);if(b){let E=new vt;for(let L=0;L<S.length;L++)b.setColorAt(L,E.setHSL(.38+t()*.05,.35+t()*.15,.2+t()*.08))}h(Os([new Re(2,1.2,8).translate(0,4.6,0),new Re(1.55,1.1,8).translate(0,6.2,0),new Re(1.05,1.4,8).translate(0,7.8,0)]),c({color:15923199}),w)}}else if(x==="bush"){let A=[];l(v,a,200,(S,w)=>A.push(u(S,d(S,w),w,.7+t()*.9,t()*6))),h(new yi(1.2,0).scale(1.3,.8,1.3).translate(0,.5,0),c({color:s.ground==="sand"?9080634:5020220}),A)}else if(x==="flower"){let A=[];l(v,this.hw+2.5,150,(w,C)=>A.push(u(w,d(w,C),C,.6+t()*.6,t()*6)));let S=h(new Re(.25,.6,5).translate(0,.3,0),c({color:16777215}),A,!1);if(S){let w=new vt,C=[16736180,16765498,16777215,16742970,11565823];for(let b=0;b<A.length;b++)S.setColorAt(b,w.set(C[b%5]))}}else if(x==="rock"){let A=[];l(v,a,240,(S,w)=>{let C=.6+t()*2.4;A.push(u(S,d(S,w)-.2,w,C,t()*6,C*(.6+t()*.5)))}),h(new yr(1.2,0),c({color:s.ground==="sand"?11560506:s.ground==="snow"?9148328:9080726}),A)}else if(x==="cactus"){let A=[],S=[];l(v,a,220,(L,F)=>{let B=.8+t()*.8,I=t()*6,N=d(L,F);A.push(u(L,N,F,B,I)),S.push(u(L,N,F,B,I))});let w=c({color:4164154});h(new Qt(.45,.5,4.5,8).translate(0,2.25,0),w,A);let C=new Qt(.3,.3,1.8,7).translate(.9,2.7,0),b=new Qt(.3,.3,1.4,7).translate(-.9,2.2,0),E=Os([C,b,new Qt(.28,.28,.9,7).rotateZ(Math.PI/2).translate(.45,1.85,0),new Qt(.28,.28,.9,7).rotateZ(Math.PI/2).translate(-.45,1.5,0)]);h(E,w,S)}else if(x==="mesa"){let A=[];l(v,a+30,320,(S,w)=>{let C=8+t()*14;A.push(u(S,-1,w,C,t()*6,1.4+t()*2.4))}),h(new Qt(1.6,2,10,7).translate(0,5,0),c({color:12872252}),A)}else if(x==="snowman"){let A=[];l(v,a,90,(w,C)=>A.push(u(w,d(w,C),C,1,t()*6)));let S=Os([new Te(1,10,8).translate(0,.9,0),new Te(.7,10,8).translate(0,2.2,0),new Te(.5,10,8).translate(0,3.2,0)]);h(S,new kt({color:16777215,roughness:.9}),A)}else if(x==="building"){let A=[[],[],[]];l(v,this.hw+this.shoulder+16,280,(E,L,F)=>{let B=12+t()*16,I=18+t()*(F<60?40:75),N=this.yawAt(this.nearestGlobal(E,L));A[Math.floor(t()*3)].push(new Kt().compose(new P(E,I/2,L),new tn().setFromAxisAngle(Nx,N),new P(B,I,B*(.7+t()*.6))))}),A.forEach((E,L)=>{let F=Ul(L+1).clone();F.needsUpdate=!0,F.repeat.set(2,4);let B=new kt({color:[1776942,2234670,1384746][L],emissive:16777215,emissiveMap:F,emissiveIntensity:.45,roughness:.6,metalness:.3});h(new he(1,1,1),B,E)});let S=[],w=[];for(let E=0;E<this.N;E+=14)for(let L of[-1,1]){let F=L*(this.hw+this.shoulder+1.5),B=this.px[E]+this.rx[E]*F,I=this.pz[E]+this.rz[E]*F;S.push(u(B,0,I,1)),w.push(u(B-this.rx[E]*L*1.2,7,I-this.rz[E]*L*1.2,1))}h(new Qt(.12,.16,7.2,6).translate(0,3.6,0),c({color:2763322,metalness:.6}),S),h(new he(1.8,.25,.6),new te({color:12580607}),w,!1);let C=["#ff2bd6","#47f0ff","#ffd23a","#7dff6a"],b=["TURBO","NEON","DRIFT","GO!","KART","RACE"];for(let E=0;E<14;E++){let L=Math.floor(t()*this.N),B=(t()<.5?-1:1)*(this.hw+this.shoulder+7),I=new yt(new Fe(9,2.6),new te({map:Nl(b[E%6],"#0b0b1a",C[E%4]),side:Ve}));I.position.set(this.px[L]+this.rx[L]*B,9+t()*6,this.pz[L]+this.rz[L]*B),I.rotation.y=this.yawAt(L)+Math.PI/2,this.group.add(I)}}}let f=[],g=[],_=(r.minX+r.maxX)/2,p=(r.minZ+r.maxZ)/2,m=Math.max(r.maxX-r.minX,r.maxZ-r.minZ)/2+280;for(let x=0;x<40;x++){let y=x/40*Math.PI*2+t()*.1,v=m+t()*160,A=s.night?0:60+t()*130;if(!A)continue;let S=new Kt().compose(new P(_+Math.cos(y)*v,-2,p+Math.sin(y)*v),new tn,new P(70+t()*60,A,70+t()*60));(x%2?f:g).push(S)}if(h(new Re(1,1,6).translate(0,.5,0),c({color:s.mountains[0]}),f,!1),h(new Re(1,1,5).translate(0,.5,0),c({color:s.mountains[1]}),g,!1),s.ground==="snow"){let x=f.concat(g).map(y=>{let v=new P,A=new tn,S=new P;return y.decompose(v,A,S),new Kt().compose(new P(v.x,v.y+S.y*.62,v.z),A,new P(S.x*.39,S.y*.39,S.z*.39))});h(new Re(1,1,6).translate(0,.5,0),c({color:16777215}),x,!1)}if(s.night){let x=[];for(let v=0;v<90;v++){let A=t()*Math.PI*2,S=m+40+t()*200,w=40+t()*160,C=20+t()*30;x.push(new Kt().compose(new P(_+Math.cos(A)*S,w/2,p+Math.sin(A)*S),new tn,new P(C,w,C)))}let y=Ul(9).clone();y.needsUpdate=!0,y.repeat.set(3,5),h(new he(1,1,1),new kt({color:987168,emissive:16777215,emissiveMap:y,emissiveIntensity:.8}),x,!1)}if(this._buildExtras(t,e,n,d),s.snowfall&&!e){let x=n?2500:1400,y=new Float32Array(x*3);for(let S=0;S<x;S++)y.set([(t()-.5)*90,t()*40,(t()-.5)*90],S*3);let v=new ce;v.setAttribute("position",new ne(y,3));let A=new Fi(v,new Cs({color:16777215,size:.22,transparent:!0,opacity:.9,depthWrite:!1}));A.frustumCulled=!1,this.group.add(A),this.snow=A}}_buildExtras(t,e,n,s){let r=this.theme,a=this.hw,o=this.shoulder,c=_=>new kt({roughness:.85,..._}),l=e?0:n?2600:1400;if(l&&r.ground!=="city"){let _=[],p=0;for(;_.length<l&&p<l*4;){p++;let A=Math.floor(t()*this.N),w=(t()<.5?-1:1)*(a+1.6+t()*(o+14));if(Math.abs(Math.abs(w)-(a+o))<.5)continue;let C=this.px[A]+this.rx[A]*w,b=this.pz[A]+this.rz[A]*w,E=Math.abs(w)<=a+o?this.py[A]:s(C,b),L=.6+t()*.9;_.push(new Kt().compose(new P(C,E,b),new tn().setFromAxisAngle(new P(0,1,0),t()*6),new P(L,L*(.7+t()*.6),L)))}let m,x;if(r.ground==="grass"){let A=[];for(let S=0;S<5;S++){let w=new Re(.06,.55+S*.05,3);w.rotateZ((S-2)*.25),w.rotateY(S*1.3),w.translate((S-2)*.06,.27,(S*7%5-2)*.05),A.push(w)}m=Os(A),x=[.27,.5,.3]}else r.ground==="sand"?(m=new yr(.18,0).scale(1,.6,1),x=[.07,.35,.5]):(m=new Te(.4,7,5,0,Math.PI*2,0,Math.PI/2).scale(1.4,.5,1),x=[.6,.15,.93]);let y=new _i(m,c({color:16777215,flatShading:!0}),_.length),v=new vt;_.forEach((A,S)=>{y.setMatrixAt(S,A),y.setColorAt(S,v.setHSL(x[0]+(t()-.5)*.04,x[1],x[2]+(t()-.5)*.08))}),y.receiveShadow=!0,this.group.add(y)}if(!r.night){let _=uf(),p=(this.bounds.minX+this.bounds.maxX)/2,m=(this.bounds.minZ+this.bounds.maxZ)/2;for(let x=0;x<(e?8:22);x++){let y=new Ya(new fr({map:_,transparent:!0,opacity:.75+t()*.25,fog:!1,depthWrite:!1})),v=t()*Math.PI*2,A=250+t()*550;y.position.set(p+Math.cos(v)*A,140+t()*120,m+Math.sin(v)*A);let S=140+t()*160;y.scale.set(S,S*.45,1),this.group.add(y)}}let h=this.wrap(Math.round(-30/this.spacing)),u=this.curv[0]>0?-1:1;{let _=new ye,p=46,m=7,x=this.point(h,u*(a+o+3.5));_.position.copy(x),_.rotation.y=this.yawAt(h)+(u>0?-Math.PI/2:Math.PI/2);let y=c({color:12106948}),v=df().clone();v.needsUpdate=!0,v.repeat.set(4,1);let A=c({map:v,roughness:1});for(let b=0;b<m;b++){let E=new yt(new he(p,.55*(b+1),1.2),y);E.position.set(0,.275*(b+1),b*1.2+.6),E.castShadow=n,E.receiveShadow=!0,_.add(E);let L=new yt(new Fe(p-1,.8),A);L.position.set(0,.55*(b+1)+.4,b*1.2+.85),L.rotation.y=Math.PI,_.add(L)}let S=c({color:new vt(r.barrier[0]),metalness:.3,roughness:.5}),w=new yt(new he(p+2,.3,m*1.2+2.5),S);w.position.set(0,.55*m+3.4,m*.6+.4),w.rotation.x=-.08,w.castShadow=n,_.add(w);for(let b=-2;b<=2;b++){let E=new yt(new Qt(.18,.18,.55*m+3.4,8),c({color:5593699,metalness:.6}));E.position.set(b*p/4.2,(.55*m+3.4)/2,m*1.2+1.2),_.add(E)}let C=new yt(new Fe(14,1.8),new te({map:Dl(this.def.name.toUpperCase(),"#14151c","#ffffff"),side:Ve}));C.position.set(0,.55*m+4.6,-.6),C.rotation.y=Math.PI,_.add(C),this.group.add(_)}let d=[["TURBO OIL","#d6202a","#ffffff"],["ALPEN KART","#14151c","#ffd23a"],["SCHWYZ","#ffffff","#d6202a"],["GRIP+","#1f4fd6","#ffffff"],["FUNKEN","#ffd23a","#14151c"],["MORSCHACH","#2a8a3a","#ffffff"]],f=0,g=0;for(let _=0;_<this.N;_++){if(_<f||this.curbF[_]>.05)continue;f=_+Math.round(26/this.spacing);let p=g%2?1:-1,m=d[g++%d.length],x=p*(a+o+1.2),y=new yt(new Fe(6,1.1),new kt({map:Dl(m[0],m[1],m[2]),roughness:.6,side:Ve}));if(y.position.set(this.px[_]+this.rx[_]*x,this.py[_]+1.15,this.pz[_]+this.rz[_]*x),y.rotation.y=this.yawAt(_)+Math.PI/2*p,this.group.add(y),g>(r.night?6:14))break}}update(t,e,n){for(let s of this.animated)s(t);if(this.snow&&n){let s=this.snow.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r)-e*4,o=s.getX(r)+Math.sin(t+r)*e*.6;a<0&&(a+=40),s.setXY(r,o,a)}s.needsUpdate=!0,this.snow.position.set(n.x,n.y-8,n.z)}this.sun.castShadow&&n&&(this.sun.position.set(n.x+60,n.y+140,n.z+40),this.sun.target.position.copy(n))}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.emissiveMap&&e.emissiveMap.dispose(),e.dispose()})})}};function Os(i){let t=0,e=[],n=[],s=[];for(let a of i){let o=(a.index,a),c=o.attributes.position.array,l=o.attributes.normal.array;for(let h=0;h<c.length;h++)e.push(c[h]),n.push(l[h]);if(o.index)for(let h of o.index.array)s.push(h+t);else for(let h=0;h<c.length/3;h++)s.push(h+t);t+=c.length/3}let r=new ce;return r.setAttribute("position",new jt(e,3)),r.setAttribute("normal",new jt(n,3)),r.setIndex(s),r}var Fs=[16773568,3842303,16751130,13655039];var Ox={standard:{fr:.33,fw:.32,rr:.4,rw:.44},slicks:{fr:.32,fw:.42,rr:.39,rw:.58},monster:{fr:.52,fw:.48,rr:.58,rw:.56},mini:{fr:.25,fw:.28,rr:.29,rw:.34},retro:{fr:.34,fw:.26,rr:.42,rw:.32},stollen:{fr:.4,fw:.4,rr:.46,rw:.5},neon:{fr:.33,fw:.3,rr:.39,rw:.4}},Fx={standard:{zF:.85,zR:-.85,xF:.78,xR:.82,drvZ:-.32,rear:-1},rakete:{zF:1.1,zR:-.95,xF:.74,xR:.84,drvZ:-.28,rear:-1.15},buggy:{zF:.9,zR:-.85,xF:.88,xR:.92,drvZ:-.25,rear:-1},flitzer:{zF:.7,zR:-.68,xF:.7,xR:.74,drvZ:-.2,rear:-.82},panzer:{zF:.95,zR:-.95,xF:.9,xR:.94,drvZ:-.3,rear:-1.12},formel:{zF:1.15,zR:-.9,xF:.85,xR:.88,drvZ:-.15,rear:-1.1},kaefer:{zF:.8,zR:-.8,xF:.84,xR:.88,drvZ:-.28,rear:-1}};function Bs(i,t=1,e){let n=We(e),s=new ye,r=new ye;s.add(r);let a=Ox[n.wheels],o=Fx[n.chassis],c=Math.max(0,a.rr-.4)*.9+Math.max(0,a.fr-.33)*.2-(n.wheels==="mini"?.08:0),l=new ye;l.position.y=c,r.add(l);let h=n.paint==="auto"?i.color:n.paint,u=new vt(h),d=new vt(n.accent==="auto"?i.accent:n.accent),f=new vt(n.rim==="auto"?n.accent==="auto"?i.accent:n.accent:n.rim),g=Rr(),_=new Mr({color:u,metalness:.2,roughness:.42,clearcoat:1,clearcoatRoughness:.07,envMap:g,envMapIntensity:.3}),p=new kt({color:d,metalness:.3,roughness:.35,envMap:g,envMapIntensity:.25}),m=new kt({color:new vt(i.color),metalness:.1,roughness:.6}),x=new kt({color:1908517,metalness:.4,roughness:.55}),y=new kt({color:14278116,metalness:1,roughness:.15,envMap:g,envMapIntensity:.6}),v=new kt({color:1579035,roughness:.92}),A=new kt({color:i.skin,roughness:.7}),S=new kt({color:725024,metalness:.9,roughness:.06,envMap:g,envMapIntensity:.6}),w=new te({color:16774064}),C=($,T,M=0,U=0,nt=0,et=l)=>{let Q=new yt($,T);return Q.position.set(M,U,nt),Q.castShadow=!0,et.add(Q),Q},b=($,T,M,U,nt,et,Q)=>C(new he($,T,M),U,nt,et,Q),E=($,T,M,U=.36,nt=.1)=>{let et=new Bi;et.moveTo($[0][0],$[0][1]);for(let ut=1;ut<$.length;ut++){let at=$[ut];at.length===4?et.quadraticCurveTo(at[0],at[1],at[2],at[3]):et.lineTo(at[0],at[1])}let Q=new Is(et,{depth:T,bevelEnabled:!0,bevelThickness:nt,bevelSize:nt*.85,bevelSegments:3,curveSegments:8});return Q.rotateY(-Math.PI/2),Q.translate(T/2,0,0),C(Q,M,0,U,0)},L=($,T,M,U,nt,et,Q=.045,ut=x)=>{let at=new P($,T,M),dt=new P(U,nt,et),wt=at.distanceTo(dt),Ot=C(new Qt(Q,Q,wt,8),ut,($+U)/2,(T+nt)/2,(M+et)/2);return Ot.quaternion.setFromUnitVectors(new P(0,1,0),dt.clone().sub(at).normalize()),Ot},F=o.drvZ-.26,B=o.rear,I=.62,N=1.18,z=.68;if(b(1.3,.12,o.zF-o.zR+.6,x,0,.3,(o.zF+o.zR)/2),n.chassis==="standard"){E([[-1.05,0],[-1.05,.32],[-.85,.48,-.5,.42],[.15,.32],[.9,.24,1.18,.12],[1.2,0],[-1.05,0]],.9,_),b(1.5,.1,.35,p,0,.32,1.25),b(.08,.22,.4,p,.72,.38,1.22),b(.08,.22,.4,p,-.72,.38,1.22);let $=new Jn(.2,.9,4,10).rotateX(Math.PI/2);C($,p,.68,.45,-.05),C($,p,-.68,.45,-.05)}else if(n.chassis==="rakete"){E([[-1.15,0],[-1.15,.3],[-.9,.42,-.45,.36],[.2,.24],[1.3,.16,1.62,.05],[1.62,0],[-1.15,0]],.8,_,.34,.09),C(new Re(.2,.55,12).rotateX(Math.PI/2),p,0,.42,1.88),b(1.6,.06,.4,p,0,.3,1.5);let $=new Jn(.17,1.25,4,10).rotateX(Math.PI/2);C($,p,.62,.42,.05),C($,p,-.62,.42,.05);for(let T of[-1,1])b(.04,.12,.9,y,T*.48,.62,.5);N=1.45,z=.6}else if(n.chassis==="buggy"){E([[-.95,0],[-.95,.42],[-.6,.48],[.3,.36],[.95,.3],[1.05,.05],[-.95,0]],1,_,.3,.07);let $=.75,T=1.75;for(let M of[-.5,.5])L(M,$,-.75,M,T,-.6,.05,x),L(M,$,.3,M*.9,T-.05,-.05,.05,x),L(M,T,-.6,M*.9,T-.05,-.05,.05,x);L(-.5,T,-.6,.5,T,-.6,.05,x),L(-.45,T-.05,-.05,.45,T-.05,-.05,.05,x);for(let M of[-.25,.25]){let U=C(new Qt(.1,.1,.12,12).rotateX(Math.PI/2),w,M,T+.05,-.02);U.castShadow=!1}L(-.75,.42,1.25,.75,.42,1.25,.06,y),L(-.75,.42,1.25,-.6,.38,.95,.05,y),L(.75,.42,1.25,.6,.38,.95,.05,y),b(1,.06,.5,x,0,.22,1.1),N=1.12,z=.62}else if(n.chassis==="flitzer"){C(new Te(.62,20,14),_,0,.5,.15).scale.set(1.05,.48,1.55),b(1.25,.08,.3,p,0,.3,.98);let T=new Jn(.15,.55,4,10).rotateX(Math.PI/2);C(T,p,.58,.4,-.1),C(T,p,-.58,.4,-.1),N=1.02,z=.58}else if(n.chassis==="panzer"){b(1.35,.42,2.1,_,0,.55,0),b(1.15,.22,1.4,_,0,.86,.25);for(let M of[-1,1]){b(.12,.46,1.9,x,M*.74,.52,0);for(let U=0;U<4;U++)C(new Te(.045,6,4),y,M*.81,.62,-.7+U*.47)}let $=new Bi;$.moveTo(0,0),$.lineTo(.55,0),$.lineTo(0,.55),$.lineTo(0,0);let T=new Is($,{depth:1.6,bevelEnabled:!1});T.rotateY(-Math.PI/2),T.translate(.8,0,0),C(T,p,0,.22,1.05);for(let M of[-.3,.3])C(new Qt(.08,.08,.7,10),y,M,1.1,-.95);I=.75,N=1.07,z=.8}else if(n.chassis==="formel"){C(new Jn(.36,1.9,6,16).rotateX(Math.PI/2),_,0,.55,.2).scale.set(1,.85,1),C(new Re(.3,.6,16).rotateX(Math.PI/2),_,0,.5,1.6),b(1.7,.05,.3,p,0,.3,1.55);for(let T of[-1,1])b(.05,.2,.34,p,T*.84,.36,1.55);b(.12,.05,1.6,p,0,.86,.3),N=1.32,z=.72}else if(n.chassis==="kaefer"){C(new Te(.85,24,14,0,Math.PI*2,0,Math.PI/2),_,0,.32,.05).scale.set(1,.62,1.45),b(1.5,.14,.3,p,0,.32,1.2);for(let T of[-1,1]){let M=C(new Te(.12,12,8),w,T*.42,.52,1.08);M.castShadow=!1}for(let T of[-1,1])C(new Te(.42,14,8,0,Math.PI*2,0,Math.PI/2),_,T*.8,.42,o.zF).scale.set(.6,.5,1);N=1.22,z=.62}n.chassis!=="panzer"&&(b(.62,.55,.18,x,0,.82,F).rotation.x=-.25),b(.8,.42,.5,x,0,.66,B),b(.5,.18,.38,y,0,.94,B);let j=new Qt(.075,.09,.55,10).rotateX(Math.PI/2),Z=B-.35;C(j,y,.24,I,Z),C(j,y,-.24,I,Z);let Y=C(new hn(.17,.035,6,14),x,0,.95,o.drvZ+.47);Y.rotation.x=-.9;let q=C(new Fe(.42,.42),new te({map:gf(t,h),transparent:!0}),0,z,N);q.rotation.x=-.5,q.castShadow=!1;let W=B-.2,st=($,T,M,U)=>b(T,.06,M,U,0,$,W);if(n.wing==="standard")st(1.25,1.5,.42,_),b(.06,.4,.3,p,.72,1.12,W),b(.06,.4,.3,p,-.72,1.12,W),b(.06,.45,.06,x,.3,1,W+.05),b(.06,.45,.06,x,-.3,1,W+.05);else if(n.wing==="doppel"){st(1.15,1.55,.4,_),st(1.45,1.55,.36,p);for(let $ of[-1,1])b(.06,.62,.44,p,$*.76,1.22,W);b(.06,.4,.06,x,.3,.95,W+.05),b(.06,.4,.06,x,-.3,.95,W+.05)}else if(n.wing==="flosse"){let $=new Bi;$.moveTo(0,0),$.lineTo(.75,0),$.quadraticCurveTo(.25,.2,.05,.75),$.lineTo(0,0);let T=new Is($,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});T.rotateY(-Math.PI/2),T.translate(.03,0,0),C(T,_,0,.9,W-.25),b(1.1,.05,.25,p,0,.92,W-.1)}else if(n.wing==="gt"){let $=b(1.8,.07,.48,_,0,1.62,W-.05);$.rotation.x=.12;for(let T of[-1,1])b(.05,.5,.56,p,T*.92,1.58,W-.05),b(.07,.85,.08,x,T*.32,1.2,W)}else if(n.wing==="jet")for(let $ of[-1,1]){C(new Qt(.2,.24,.9,16).rotateX(Math.PI/2),y,$*.6,.85,W);let T=C(new En(.17,16),new te({color:6736127}),$*.6,.85,W-.46);T.rotation.y=Math.PI,T.castShadow=!1,b(.06,.3,.3,x,$*.45,.68,W)}else b(1.2,.12,.12,p,0,.45,W-.05);let H=new ye;H.position.set(0,.78,o.drvZ),l.add(H);let tt=($,T,M,U,nt)=>C($,T,M,U,nt,H);tt(new Jn(.26,.28,4,10),m,0,.3,0);let ht=new Jn(.08,.42,3,8).rotateX(Math.PI/2-.5);tt(ht,m,.25,.38,.22),tt(ht,m,-.25,.38,.22),tt(new Te(.09,8,6),A,.18,.26,.45),tt(new Te(.09,8,6),A,-.18,.26,.45);let mt=new ye;mt.position.set(0,.78,.02),H.add(mt);let xt=new Mr({color:new vt(i.color),metalness:.1,roughness:.35,clearcoat:1,clearcoatRoughness:.05,envMap:g,envMapIntensity:.3});C(new Te(.31,18,14),xt,0,0,0,mt),C(new Te(.315,18,10,Math.PI*.18,Math.PI*.64,Math.PI*.32,Math.PI*.3),S,0,0,0,mt),C(new hn(.3,.035,6,20),p,0,-.05,0,mt).rotation.x=Math.PI/2,C(new he(.04,.1,.4),p,0,.3,-.04,mt);let Ct=[],Pt=n.wheels==="retro"?y:n.wheels==="neon"?new te({color:f}):new kt({color:f,metalness:.5,roughness:.3,envMap:g,envMapIntensity:.4}),St=new kt({color:16053492,roughness:.6}),It=($,T,M,U,nt)=>{let et=new ye;et.position.set($,M,T),r.add(et);let Q=new ye;et.add(Q);let ut=(at,dt)=>{let wt=new yt(at,dt);return wt.castShadow=!0,Q.add(wt),wt};if(ut(new Qt(M,M,U,20).rotateZ(Math.PI/2),v),n.wheels==="monster"||n.wheels==="stollen"){let at=n.wheels==="monster"?14:12;for(let dt=0;dt<at;dt++){let wt=dt/at*Math.PI*2,Ot=ut(new he(U*(dt%2?.7:1.04),.1,.14),v);Ot.position.set(0,Math.cos(wt)*M,Math.sin(wt)*M),Ot.rotation.x=-wt}ut(new Qt(M*.55,M*.55,U+.02,8).rotateZ(Math.PI/2),Pt)}else if(n.wheels==="neon"){ut(new hn(M*.98,.03,4,18).rotateY(Math.PI/2),v),ut(new Qt(M*.66,M*.66,U+.01,16).rotateZ(Math.PI/2),x);for(let at of[-1,1]){let dt=ut(new hn(M*.6,.035,6,24).rotateY(Math.PI/2),Pt);dt.position.x=at*(U/2+.01),dt.castShadow=!1}}else if(n.wheels==="slicks")ut(new Qt(M*.72,M*.72,U+.02,12).rotateZ(Math.PI/2),y),ut(new Qt(M*.5,M*.5,U+.03,5).rotateZ(Math.PI/2),Pt);else if(n.wheels==="retro"){ut(new Qt(M*.82,M*.82,U+.01,20).rotateZ(Math.PI/2),St),ut(new Qt(M*.6,M*.6,U+.02,20).rotateZ(Math.PI/2),x);for(let at=0;at<6;at++){let dt=ut(new he(U+.03,M*1.15,.035),y);dt.rotation.x=at/6*Math.PI}}else ut(new hn(M*.98,.03,4,18).rotateY(Math.PI/2),v),ut(new Qt(M*.62,M*.62,U+.02,6).rotateZ(Math.PI/2),Pt);ut(new Qt(M*.22,M*.22,U+.05,8).rotateZ(Math.PI/2),y),Ct.push({pivot:et,spin:Q,r:M,front:nt})},D=o.xF+(a.fw-.32)/2,ct=o.xR+(a.rw-.44)/2;if(It(D,o.zF,a.fr,a.fw,!0),It(-D,o.zF,a.fr,a.fw,!0),It(ct,o.zR,a.rr,a.rw,!1),It(-ct,o.zR,a.rr,a.rw,!1),c>.12)for(let[$,T]of[[D,o.zF],[-D,o.zF],[ct,o.zR],[-ct,o.zR]])L($*.7,.32,T,$*.95,.32-c+(T>0?a.fr:a.rr)*.9-.1,T,.04,y);let J=[],lt=new te({color:6736127,transparent:!0,opacity:.9,blending:Oi,depthWrite:!1});for(let $ of[.24,-.24]){let T=new yt(new Re(.13,.8,8).rotateX(-Math.PI/2).translate(0,0,-.4),lt);T.position.set($,I,Z-.27),T.visible=!1,l.add(T),J.push(T)}let K=new yt(new Te(1.85,20,14),new te({color:5627391,transparent:!0,opacity:.25,blending:Oi,depthWrite:!1}));K.position.y=.8+c,K.visible=!1,r.add(K);let Tt=new yt(new Fe(2.6,3.4),new te({map:xf(),transparent:!0,depthWrite:!1}));return Tt.rotation.x=-Math.PI/2,Tt.position.y=.06,Tt.renderOrder=1,s.add(Tt),{root:s,tilt:r,wheels:Ct,flames:J,flameMat:lt,shield:K,paint:_,accent:p,driver:H,head:mt}}var Bx=0,Cr=class{constructor(t,e={}){var s;this.ch=t,this.id=e.id!=null?e.id:"k"+Bx++,this.name=e.name||t.name,this.isAI=!!e.ai,this.human=!e.ai,this.local=e.local!==!1,this.playerIndex=(s=e.playerIndex)!=null?s:-1,this.cfg=We(e.cfg),this.model=Bs(t,e.number||1,this.cfg),this.obj=this.model.root;let n=Tr(t,this.cfg);this.stats=n,this.weight=.7+n.weight*.15,this.pos=new P,this.yaw=0,this.velYaw=0,this.spd=0,this.driftKick=0,this.driftSteer=0,this.squash=0,this.vy=0,this.air=!1,this.airT=0,this.trick=0,this.trickT=0,this.groundY=0,this.push=new P,this.idx=0,this.lat=0,this.progress=0,this.lastS=0,this.finished=!1,this.finishTime=null,this.lapTimes=[],this.lapStart=0,this.item=null,this.itemCount=0,this.roulette=0,this.rouletteItem=null,this.boostT=0,this.boostPow=1,this.drifting=!1,this.driftDir=0,this.driftCharge=0,this.driftStage=0,this.hopT=0,this.spinT=0,this.spinDur=1,this.shieldT=0,this.starT=0,this.offroad=!1,this.wallCD=0,this.wrongWay=0,this.prevDrift=!1,this.prevItem=!1,this.steerVis=0,this.slipVis=0,this.wheelRot=0,this.rank=1,this.lap=1,this.aiSpeedMul=1,this.netTarget=null}place(t,e){this.pos.copy(e.pos),this.yaw=e.yaw,this.velYaw=e.yaw,this.idx=e.idx,this.progress=-e.back,this.lastS=e.idx*t.spacing,this.groundY=this.pos.y,this.syncObj(t,0)}get driftColor(){return Fs[this.driftStage]}boost(t,e=1.32){this.boostT=Math.max(this.boostT,t),this.boostPow=Math.max(e,this.boostT>t?this.boostPow:e),this.onBoost&&this.onBoost(this)}hit(t="spin"){return this.starT>0?!1:this.shieldT>0?(this.shieldT=0,this.onShieldBreak&&this.onShieldBreak(this),!1):(this.spinDur=t==="boom"?1.7:1.15,this.spinT=this.spinDur,this.spd*=t==="boom"?.15:.35,this.drifting=!1,this.driftCharge=0,this.driftStage=0,this.boostT=0,this.hitKind=t,this.onHit&&this.onHit(this,t),!0)}update(t,e,n){let s=n.track,r=n.ccSpeed,a=this.stats,o=r*(.93+a.speed*.025)*this.aiSpeedMul,c=11+a.accel*2.6,l=1.75+a.handling*.13,h=Jt(e.steer||0,-1,1),u=e.gas?1:0,d=e.brake?1:0,f=!1,g=!!e.drift,_=!!e.item,p=g&&!this.prevDrift,m=_&&!this.prevItem;if(this.prevDrift=g,this.prevItem=_,this.finished&&(!this.isAI||!s.closed)&&(h=n.autopilot(this).steer,u=s.closed?1:0,d=!s.closed&&this.spd>1?1:0,s.closed||(f=!0)),!n.started){u?this.startCharge=(this.startCharge||0)+t:this.startCharge=0,this.spd=0,this.prevGasPre=u,this.syncObj(s,t);return}this.spinT>0&&(this.spinT-=t,h=0,u=0,d=0,this.spd*=Math.pow(.35,t)),this.hopT>0&&(this.hopT-=t),this.shieldT>0&&(this.shieldT-=t),this.starT>0&&(this.starT-=t,o*=1.18),this.wallCD>0&&(this.wallCD-=t),this.roulette>0?(this.roulette-=t,this.roulette<=0&&(this.item=this.rouletteItem,this.itemCount=this.item==="turbo3"?3:1)):m&&this.item&&this.spinT<=0&&n.items.use(this);let x=this.boostT>0;x&&(this.boostT-=t,o*=this.boostPow),this.offroad&&!x&&this.starT<=0&&(o*=.4+a.offroad*.04),this.air&&(u=0,d=0),this.air?this.spd*=Math.pow(.97,t):u&&this.spinT<=0?this.spd<o?this.spd+=c*t*Math.max(.25,1-this.spd/o)*(x?2.5:1):this.spd=Math.max(o,this.spd-(this.spd-o)*2.2*t):d?(this.spd>.5?this.spd-=32*t:this.spd=Math.max(-9,this.spd-12*t),this.drifting&&this.endDrift(!1)):(this.spd*=Math.pow(.55,t),this.spd>o&&(this.spd=Math.max(o,this.spd-(this.spd-o)*2.2*t))),x&&this.spd<o*.9&&(this.spd+=45*t),this.air&&p&&this.airT<.4&&!this.trick&&this.spinT<=0&&this.vy>1&&(this.trick=Math.random()<.5?1:-1,this.trickT=0,this.onTrick&&this.onTrick(this)),!this.air&&p&&this.hopT<=0&&this.spinT<=0&&this.spd>6&&(this.hopT=.3,this.squash=1,Math.abs(h)>.25?this.startDrift(Math.sign(h)):(this.pendingDrift=!0,this.pendingT=.45)),this.pendingDrift&&(this.pendingT-=t,Math.abs(h)>.25&&g?this.startDrift(Math.sign(h)):(this.pendingT<=0||!g)&&(this.pendingDrift=!1)),this.drifting&&(!g||this.spd<6)&&this.endDrift(!g);let y=Jt(Math.abs(this.spd)/9,0,1)*Math.sign(this.spd||1)*(1-Jt((Math.abs(this.spd)-30)/60,0,.25)),v,A;if(this.drifting){this.driftSteer=_n(this.driftSteer,h*this.driftDir,7,t);let E=1+.58*this.driftSteer;v=-this.driftDir*l*E*y,this.driftKick>0&&(v-=this.driftDir*1.6*(this.driftKick/.22),this.driftKick-=t),this.driftCharge+=t*(.6+1*Math.max(0,this.driftSteer));let L=this.driftCharge>3?3:this.driftCharge>1.9?2:this.driftCharge>.9?1:0;L>this.driftStage&&(this.driftStage=L,this.onDriftStage&&this.onDriftStage(this,L)),A=3,this.spd-=Math.abs(this.driftSteer)*.6*t}else v=-h*l*y*(this.offroad?.85:1)*(this.air?.45:1),A=this.spinT>0?1.2:this.air?.6:this.offroad?9:15;this.yaw=ue(this.yaw+v*t);let S=ue(this.yaw-this.velYaw);this.spd<0&&(S=0,this.velYaw=this.yaw),this.velYaw=ue(this.velYaw+S*Math.min(1,A*t)),S=ue(this.yaw-this.velYaw);let w=this.drifting?.62:.4;Math.abs(S)>w&&(this.velYaw=ue(this.yaw-Math.sign(S)*w)),this.slip=ue(this.yaw-this.velYaw),!this.drifting&&Math.abs(this.slip)>.15&&(this.spd-=Math.abs(Math.sin(this.slip))*8*t);let C=Math.sin(this.velYaw),b=Math.cos(this.velYaw);this.pos.x+=(C*this.spd+this.push.x)*t,this.pos.z+=(b*this.spd+this.push.z)*t,this.push.multiplyScalar(Math.pow(.02,t)),this.constrain(s,t,n),this.updateProgress(s,n);for(let E of s.pads)Math.abs((this.idx-E.idx+s.N+s.N/2)%s.N-s.N/2)*s.spacing<3.6&&Math.abs(this.lat-E.lat)<2.3&&this.boost(1,1.38);this.steerVis=_n(this.steerVis,this.drifting?-this.driftDir*.35+h*.35:h,12,t),this.slipVis=_n(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.squash>0&&(this.squash=Math.max(0,this.squash-t*3)),this.syncObj(s,t)}startDrift(t){this.drifting=!0,this.driftDir=t,this.driftCharge=0,this.driftStage=0,this.pendingDrift=!1,this.driftKick=.22,this.driftSteer=0}endDrift(t){if(t&&this.driftStage>0){let e=[0,.6,1.1,1.7][this.driftStage];this.boost(e,[0,1.32,1.37,1.43][this.driftStage]),this.spd+=2+this.driftStage*1.5,this.miniTurbo=this.driftStage}this.drifting=!1,this.driftCharge=0,this.driftStage=0}constrain(t,e,n){this.idx=t.nearest(this.pos.x,this.pos.z,this.idx);let s=t.local(this.idx,this.pos.x,this.pos.z),r=s.lat,a=t.limit;if(Math.abs(r)>a){let l=Math.sign(r),h=r-l*a,u=t.rx[this.idx],d=t.rz[this.idx];this.pos.x-=u*h,this.pos.z-=d*h,r=l*a;let f=Math.sin(this.velYaw),g=Math.cos(this.velYaw),_=(f*u+g*d)*l*Math.sign(this.spd||1);if(_>.05){this.wallCD<=0&&(this.spd*=Jt(1-_*.7,.35,.95),this.wallCD=.25,this.onWall&&this.onWall(this,_),this.drifting&&_>.5&&this.endDrift(!1));let p=t.yawAt(this.idx),m=Math.cos(ue(this.yaw-p))>=0?p:ue(p+Math.PI);this.yaw=ue(this.yaw+ue(m-this.yaw)*Math.min(1,_*6*e+.08)),this.velYaw=ue(this.velYaw+ue(m-this.velYaw)*Math.min(1,_*8*e+.12)),this.push.x-=u*l*3,this.push.z-=d*l*3}}if(!t.closed){let l=t.tx[this.idx],h=t.tz[this.idx],u=Math.hypot(l,h)||1;(this.idx===0&&s.along<0||this.idx===t.N-1&&s.along>0)&&(this.pos.x-=l/u*s.along,this.pos.z-=h/u*s.along,s.along=0,this.spd>0&&this.idx>0&&(this.spd=Math.min(this.spd,2)),this.spd<0&&this.idx===0&&(this.spd=0))}this.lat=r,this.offroad=Math.abs(r)>t.hw+t.curbW*Math.max(.15,t.curbF[this.idx])*.9+.3,this.along=s.along;let o=t.groundAt(this.idx,s.along,r);this.groundY=o;let c=26;if(this.air){if(this.airT+=e,this.vy-=c*e,this.pos.y+=this.vy*e,this.trick&&(this.trickT+=e),this.pos.y<=o){let l=-this.vy;this.pos.y=o,this.air=!1,this.vy=0,this.squash=Jt(l/14,.2,1),this.trick&&(this.boost(.75,1.36),this.miniTurbo=2),this.trick=0,this.onLand&&this.onLand(this,l)}}else{let l=this.pos.y,h=l+this.vy*e-.5*c*e*e;o<h-.06&&this.vy>1.5&&Math.abs(this.spd)>8?(this.air=!0,this.airT=0,this.pos.y=h,this.vy-=c*e,this.endDrift(!0)):(this.vy=Jt((o-l)/Math.max(e,.001),-25,25),this.pos.y=o)}}updateProgress(t,e){if(!t.closed){this.progress=this.idx*t.spacing+Jt(this.along,-t.spacing,t.spacing)-t.startS;let c=t.yawAt(this.idx);Math.cos(ue(this.yaw-c))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60),this.lap=1,!this.finished&&this.progress>=t.raceLen&&(this.finished=!0,this.finishTime=e.time,this.lapTimes=[e.time],e.onFinish(this));return}let n=this.idx*t.spacing+Jt(this.along,-t.spacing,t.spacing),s=n-this.lastS;s<-t.L/2&&(s+=t.L),s>t.L/2&&(s-=t.L),this.lastS=n,this.progress+=s;let r=t.yawAt(this.idx);Math.cos(ue(this.yaw-r))<-.3&&this.spd>3?this.wrongWay+=1/60:this.wrongWay=Math.max(0,this.wrongWay-2/60);let a=Math.floor(this.progress/t.L)+1,o=e.laps;if(!this.finished){if(a>this.lap&&a>(this.maxLap||1)){let c=e.time;this.lapTimes.push(c-this.lapStart),this.lapStart=c,this.maxLap=a,a>o?(this.finished=!0,this.finishTime=c,this.lap=o,e.onFinish(this)):e.onLap(this,a)}this.finished||(this.lap=Jt(Math.max(a,1),1,o))}}syncObj(t,e){let n=this.obj;n.position.copy(this.pos),n.rotation.y=this.yaw;let s=this.model,r=t.ty[this.idx],a=Math.cos(ue(this.yaw-t.yawAt(this.idx))),o=-Math.asin(Jt(r,-.5,.5))*a;this.air&&(o=Jt(-this.vy*.025,-.35,.35)),s.tilt.rotation.x=_n(s.tilt.rotation.x,o,this.air?4:10,e||1);let c=this.hopT>0?Math.sin(Math.PI*(1-this.hopT/.3))*.5:0;s.tilt.position.y=c;let l=this.hopT>0?1+Math.sin(Math.PI*(1-this.hopT/.3))*.08:1-Math.sin((this.squash||0)*Math.PI)*0;s.tilt.scale.set(1/Math.sqrt(l),l,1/Math.sqrt(l));let h=0;if(this.spinT>0){let f=1-this.spinT/this.spinDur;h=f*Math.PI*(this.hitKind==="boom",4),this.hitKind==="boom"&&(s.tilt.position.y+=Math.sin(f*Math.PI)*2.2)}s.tilt.rotation.y=this.slipVis+h,s.root.children[1]&&(s.root.children[1].position.y=this.groundY-this.pos.y+.06);let u=this.drifting?this.driftDir*.07:-this.steerVis*.06;s.tilt.rotation.z=_n(s.tilt.rotation.z,u*Math.min(1,Math.abs(this.spd)/25),8,e||1),this.trick&&(s.tilt.rotation.z=this.trick*Math.min(1,this.trickT/.45)*Math.PI*2),this.wheelRot+=this.spd*(e||0)/.38;for(let f of s.wheels)f.spin.rotation.x=this.wheelRot,f.front&&(f.pivot.rotation.y=-this.steerVis*.45);s.head.rotation.y=-this.steerVis*.3,s.driver.rotation.z=-this.steerVis*.08;let d=this.boostT>0||this.starT>0;for(let f of s.flames){f.visible=d||this.driftStage>0;let g=d?1+Math.random()*.6:.45+Math.random()*.2;f.scale.set(1,1,g)}if(s.flameMat.color.set(d?this.starT>0?16769354:16747050:Fs[this.driftStage]),s.shield.visible=this.shieldT>0,this.shieldT>0&&s.shield.scale.setScalar(1+Math.sin(performance.now()*.01)*.03),this.starT>0){let f=performance.now()*.002%1;s.paint.emissive.setHSL(f,1,.35)}else s.paint.emissive.setRGB(0,0,0)}getState(){return[+this.pos.x.toFixed(2),+this.pos.y.toFixed(2),+this.pos.z.toFixed(2),+this.yaw.toFixed(3),+this.spd.toFixed(2),+this.progress.toFixed(1),this.idx,this.drifting?this.driftDir:0,this.driftStage,+this.boostT.toFixed(2),+this.spinT.toFixed(2),+this.shieldT.toFixed(1),+this.starT.toFixed(1),this.hopT>0?1:0,this.hitKind==="boom"?1:0,+this.steerVis.toFixed(2),this.finished?1:0,this.trick,+this.vy.toFixed(1)]}setState(t){this.netTarget=t}netUpdate(t,e){let n=this.netTarget;if(!n)return;let s=n[0]+Math.sin(n[3])*n[4]*.05,r=n[2]+Math.cos(n[3])*n[4]*.05,a=s-this.pos.x,o=r-this.pos.z;a*a+o*o>400?this.pos.set(s,n[1],r):(this.pos.x+=a*Math.min(1,t*12),this.pos.z+=o*Math.min(1,t*12),this.pos.y=n[1]),this.yaw=ue(this.yaw+ue(n[3]-this.yaw)*Math.min(1,t*14)),this.spd=n[4],this.progress=n[5],this.idx=e.nearest(this.pos.x,this.pos.z,this.idx),this.drifting=n[7]!==0,this.driftDir=n[7],this.driftStage=n[8],this.boostT=n[9],n[10]>0&&this.spinT<=0&&(this.spinDur=n[14]?1.7:1.15,this.hitKind=n[14]?"boom":"spin"),this.spinT=n[10],this.shieldT=n[11],this.starT=n[12],n[13]&&this.hopT<=0&&(this.hopT=.3),this.hopT>0&&(this.hopT-=t),this.steerVis=n[15],n[17]&&!this.trick&&(this.trickT=0),this.trick=n[17]||0,this.trick&&(this.trickT+=t),this.vy=n[18]||0,this.air=this.trick!==0||Math.abs(this.vy)>2,this.groundY=e.groundAt(this.idx,0,0),this.slipVis=_n(this.slipVis,this.drifting?this.driftDir*.12:0,8,t),this.lap=Jt(Math.floor(this.progress/e.L)+1,1,99),this.syncObj(e,t)}};var Ol=[{oil:40,shield:22,bomb:16,turbo:22},{turbo:24,rocket:24,oil:14,bomb:22,shield:10,turbo3:6},{turbo3:30,rocket:26,star:20,turbo:14,bomb:10}];function zx(i,t){let e=t<=1?.5:(i-1)/(t-1),n=e<.25?Ol[0]:e<.7?Ol[1]:Ol[2],s=0;for(let a in n)s+=n[a];let r=Math.random()*s;for(let a in n)if(r-=n[a],r<=0)return a;return"turbo"}var Fl=0,uo=class{constructor(t){this.race=t,this.scene=t.scene,this.track=t.track,this.boxes=[],this.oils=[],this.rockets=[],this.bombs=[],this.enabled=t.mode!=="tt",this.enabled&&this._makeBoxes(),this._geo()}_geo(){this.oilGeo=new En(1.7,20).rotateX(-Math.PI/2),this.oilMat=new kt({color:789012,roughness:.05,metalness:.6,transparent:!0,opacity:.92});let t=new ye,e=new yt(new Qt(.22,.22,1.3,10).rotateX(Math.PI/2),new kt({color:15658734,metalness:.5,roughness:.3})),n=new yt(new Re(.22,.5,10).rotateX(Math.PI/2).translate(0,0,.9),new kt({color:14689835})),s=new yt(new he(.8,.05,.3).translate(0,0,-.5),new kt({color:14689835})),r=s.clone();r.rotation.z=Math.PI/2,t.add(e,n,s,r),this.rocketProto=t;let a=new ye;a.add(new yt(new Te(.6,16,12),new kt({color:1381660,metalness:.5,roughness:.35})));let o=new yt(new Qt(.08,.08,.35),new kt({color:13148256}));o.position.y=.7,a.add(o),this.bombProto=a}_makeBoxes(){let t=new he(1.4,1.4,1.4),e=new kt({map:pf(),transparent:!0,opacity:.92,emissive:3351125,roughness:.2,metalness:.1}),n=new te({color:16777215,transparent:!0,opacity:.5});this.track.itemSlots.forEach((s,r)=>{let a=new ye,o=new yt(t,e);o.castShadow=!0,a.add(o),a.add(new yt(new to(.35),n)),a.position.set(s.x,s.y+1.3,s.z),a.rotation.y=r,this.scene.add(a),this.boxes.push({g:a,x:s.x,y:s.y,z:s.z,t:0,k:r})})}takeBox(t){let e=this.boxes[t];e&&(e.t=2.6,e.g.visible=!1)}use(t){let e=t.item;if(!e)return;t.itemCount--,t.itemCount<=0&&(t.item=null,t.itemCount=0);let n=this.race,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a={kind:e,kid:t.id};switch(e){case"turbo":case"turbo3":t.boost(1.25,1.42),n.sfx("boost",t);break;case"shield":t.shieldT=10,n.sfx("shield",t);break;case"star":t.starT=6.5,n.sfx("star",t);break;case"oil":a.pid=t.id+"_"+Fl++,a.p=[t.pos.x-s*3.2,t.pos.y,t.pos.z-r*3.2],this.spawn(a);break;case"rocket":{a.pid=t.id+"_"+Fl++;let o=n.kartAhead(t);a.target=o?o.id:null,a.p=[t.pos.x+s*2.2,t.pos.y+.7,t.pos.z+r*2.2],a.yaw=t.yaw,a.idx=t.idx,this.spawn(a);break}case"bomb":a.pid=t.id+"_"+Fl++,a.p=[t.pos.x+s*1.5,t.pos.y+1.4,t.pos.z+r*1.5],a.v=[s*(Math.max(t.spd,0)+16),7.5,r*(Math.max(t.spd,0)+16)],this.spawn(a);break}n.netEvent({e:"use",...a})}spawn(t){let e=this.race;if(t.kind==="oil"){let n=new yt(this.oilGeo,this.oilMat),s=this.track.nearest(t.p[0],t.p[2],-1);n.position.set(t.p[0],this.track.py[s]+.08,t.p[2]),n.scale.setScalar(.2),this.scene.add(n),this.oils.push({id:t.pid,m:n,x:t.p[0],z:t.p[2],life:45,owner:t.kid,age:0}),e.sfx("drop",null,n.position)}else if(t.kind==="rocket"){let n=this.rocketProto.clone();n.position.set(...t.p),this.scene.add(n),this.rockets.push({id:t.pid,m:n,pos:n.position,yaw:t.yaw,idx:t.idx,target:t.target,owner:t.kid,life:7,age:0}),e.sfx("rocket",null,n.position)}else if(t.kind==="bomb"){let n=this.bombProto.clone();n.position.set(...t.p),this.scene.add(n),this.bombs.push({id:t.pid,m:n,pos:n.position,vel:new P(...t.v),landed:!1,fuse:1.6,owner:t.kid,age:0}),e.sfx("throw",null,n.position)}}remove(t,e=!0){for(let n of[this.oils,this.rockets,this.bombs]){let s=n.findIndex(r=>r.id===t);if(s>=0){let r=n[s];this.scene.remove(r.m),e&&n!==this.oils&&this.race.explosion(r.m.position,n===this.bombs?"bombe":"boom"),n.splice(s,1);return}}}update(t,e){let n=this.race,s=this.track,r=n.karts;for(let o of this.boxes){if(o.t>0){o.t-=t,o.t<=0&&(o.g.visible=!0,o.g.scale.setScalar(.1));continue}o.g.rotation.y+=t*1.4,o.g.rotation.x=Math.sin(e*1.3+o.k)*.3,o.g.position.y=o.y+1.3+Math.sin(e*2+o.k)*.15,o.g.scale.x<1&&o.g.scale.setScalar(Math.min(1,o.g.scale.x+t*3));for(let c of r){if(!c.local||c.finished)continue;let l=c.pos.x-o.x,h=c.pos.z-o.z;if(l*l+h*h<2.4*2.4){this.takeBox(o.k),n.netEvent({e:"box",k:o.k}),n.particles.burst(o.x,o.y+1.3,o.z,11827967),!c.item&&c.roulette<=0&&(c.roulette=c.isAI?.5:1.1,c.rouletteItem=zx(c.rank,r.length),n.sfx("box",c));break}}}for(let o=this.oils.length-1;o>=0;o--){let c=this.oils[o];if(c.age+=t,c.life-=t,c.m.scale.x<1&&c.m.scale.setScalar(Math.min(1,c.m.scale.x+t*4)),c.life<=0){this.remove(c.id,!1);continue}for(let l of r){if(!l.local||c.owner===l.id&&c.age<.6)continue;let h=l.pos.x-c.x,u=l.pos.z-c.z;if(h*h+u*u<4){l.hit("spin"),this.remove(c.id,!1),n.netEvent({e:"rm",pid:c.id,x:0});break}}}let a=new P;for(let o=this.rockets.length-1;o>=0;o--){let c=this.rockets[o];if(c.age+=t,c.life-=t,c.life<=0){this.remove(c.id,!0);continue}c.idx=s.nearest(c.pos.x,c.pos.z,c.idx);let l=c.target?r.find(_=>_.id===c.target):null,h;if(l&&l.pos.distanceTo(c.pos)<26)h=a.copy(l.pos).setY(l.pos.y+.6);else{let _=l?Jt(l.lat,-s.hw*.7,s.hw*.7):0;h=s.point(c.idx+7,_,a),h.y+=.8}let d=Math.atan2(h.x-c.pos.x,h.z-c.pos.z);c.yaw=ue(c.yaw+Jt(ue(d-c.yaw),-6*t,6*t));let f=54;c.pos.x+=Math.sin(c.yaw)*f*t,c.pos.z+=Math.cos(c.yaw)*f*t,c.pos.y+=(s.py[c.idx]+.9-c.pos.y)*Math.min(1,t*5);let g=s.local(c.idx,c.pos.x,c.pos.z);Math.abs(g.lat)>s.limit&&(c.pos.x-=s.rx[c.idx]*(g.lat-Math.sign(g.lat)*s.limit),c.pos.z-=s.rz[c.idx]*(g.lat-Math.sign(g.lat)*s.limit)),c.m.rotation.y=c.yaw,n.particles.fire(c.pos.x-Math.sin(c.yaw),c.pos.y,c.pos.z-Math.cos(c.yaw),0,.5,0,16747050,.8,.3),n.particles.dust(c.pos.x-Math.sin(c.yaw)*1.2,c.pos.y,c.pos.z-Math.cos(c.yaw)*1.2,0,.3,0,13421772,.7,.6);for(let _ of r)if(_.local&&!(_.id===c.owner&&c.age<.8)&&_.pos.distanceTo(c.pos)<2){_.hit("boom"),this.remove(c.id,!0),n.netEvent({e:"rm",pid:c.id,x:1});break}}for(let o=this.bombs.length-1;o>=0;o--){let c=this.bombs[o];if(c.age+=t,c.landed){c.fuse-=t;let h=1+(c.fuse<.6?Math.sin(c.age*40)*.15:0);c.m.scale.setScalar(h)}else{c.vel.y-=22*t,c.pos.addScaledVector(c.vel,t);let h=s.nearest(c.pos.x,c.pos.z,-1),u=s.local(h,c.pos.x,c.pos.z);Math.abs(u.lat)>s.limit&&(c.pos.x-=s.rx[h]*(u.lat-Math.sign(u.lat)*s.limit),c.pos.z-=s.rz[h]*(u.lat-Math.sign(u.lat)*s.limit));let d=s.py[h]+.6;c.pos.y<d&&(c.pos.y=d,c.landed=!0,n.sfx("land",null,c.pos))}let l=c.landed&&c.fuse<=0;if(!l&&c.age>.5){for(let h of r)if(h.pos.distanceTo(c.pos)<2.4){l=!0;break}}if(l){let h=c.pos.clone();this.remove(c.id,!0);for(let u of r)u.local&&u.pos.distanceTo(h)<7.5&&u.hit("boom")}}}clear(){for(let t of[this.oils,this.rockets,this.bombs])for(let e of t)this.scene.remove(e.m);this.oils=[],this.rockets=[],this.bombs=[]}};var $i=class{constructor(t,e=1){this.kart=t,this.skill=e,this.lane=(Math.random()-.5)*.8,this.laneT=0,this.itemHold=0,this.driftTarget=1+Math.floor(Math.random()*2+e),this.out={steer:0,gas:!0,brake:!1,drift:!1,item:!1}}think(t,e){let n=this.kart,s=e.track,r=this.out;this.laneT-=t,this.laneT<=0&&(this.laneT=2+Math.random()*3,this.lane=Jt(this.lane+(Math.random()-.5)*.7,-.6,.6));let a=this.lane*s.hw;for(let m of e.items.oils){let x=m.x-n.pos.x,y=m.z-n.pos.z;if(x*x+y*y<900){let A=s.local(n.idx,m.x,m.z);x*Math.sin(n.yaw)+y*Math.cos(n.yaw)>0&&Math.abs(A.lat-a)<3&&(a=A.lat+(A.lat>0?-4.5:4.5))}}let o=Math.round((9+Math.abs(n.spd)*.5)/s.spacing),c=s.wrap(n.idx+o),l=s.curv[s.wrap(n.idx+Math.round(o*1.4))];a=Jt(a+Jt(l*160,-1,1)*s.hw*.35*this.skill,-s.hw*.8,s.hw*.8);let h=s.px[c]+s.rx[c]*a,u=s.pz[c]+s.rz[c]*a,d=Math.atan2(h-n.pos.x,u-n.pos.z),f=ue(d-n.yaw),g=Jt(-f*2.6,-1,1);r.gas=!0,r.brake=!1,Math.abs(f)>1.4&&n.spd>8&&(r.gas=!1),Math.abs(f)>2.2&&(r.brake=!0,g=-g);let _=s.curv[s.wrap(n.idx+Math.round(6/s.spacing))],p=Math.abs(_)>.012;if(n.drifting?(r.drift=!0,g=Jt(-f*3,-1,1),n.driftDir!==Math.sign(-f||n.driftDir)&&Math.abs(f)>.35&&(r.drift=!1),(n.driftStage>=this.driftTarget||!p&&n.driftStage>=1||Math.abs(_)<.004)&&(r.drift=!1,this.driftTarget=1+Math.floor(Math.random()*(1+this.skill*2)))):(r.drift=!1,p&&n.spd>16&&Math.random()<.08*this.skill&&Math.abs(f)<.8&&(r.drift=!0,this.dDir=Math.sign(_))),r.drift&&!n.drifting&&(g=this.dDir||Math.sign(-f)),r.steer=g,r.item=!1,n.item&&n.roulette<=0){this.itemHold+=t;let m=n.item;if(this.itemHold>.6){if(m==="turbo"||m==="turbo3")(Math.abs(l)<.01&&!n.offroad||n.offroad)&&(r.item=!0);else if(m==="shield"||m==="star")r.item=!0;else if(m==="oil"){let x=e.kartBehind(n);(x&&n.progress-x.progress<25||this.itemHold>6)&&(r.item=!0)}else if(m==="rocket")(e.kartAhead(n)||this.itemHold>4)&&(r.item=!0);else if(m==="bomb"){let x=e.kartAhead(n);(x&&x.progress-n.progress<40||this.itemHold>6)&&(r.item=!0)}}r.item&&(this.itemHold=0),r.item&&n.prevItem&&(r.item=!1)}else this.itemHold=0;return r}};function bf(i,t){let e=Math.round((10+Math.abs(i.spd)*.5)/t.spacing),n=t.wrap(i.idx+e),s=Math.atan2(t.px[n]-i.pos.x,t.pz[n]-i.pos.z);return{steer:Jt(-ue(s-i.yaw)*2.4,-1,1)}}var Hx=`
attribute float size;
attribute vec4 col;
varying vec4 vCol;
uniform float scale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(size * scale / max(0.5, -mv.z), scale * 0.22);
  gl_Position = projectionMatrix * mv;
}`,Gx=`
uniform sampler2D map;
varying vec4 vCol;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  gl_FragColor = vec4(vCol.rgb, vCol.a * t.a);
}`,fo=class{constructor(t,e){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.life=new Float32Array(t),this.ml=new Float32Array(t),this.sz=new Float32Array(t),this.grow=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let n=new ce;this.aPos=new ne(new Float32Array(t*3),3).setUsage(Wi),this.aSize=new ne(new Float32Array(t),1).setUsage(Wi),this.aCol=new ne(new Float32Array(t*4),4).setUsage(Wi),n.setAttribute("position",this.aPos),n.setAttribute("size",this.aSize),n.setAttribute("col",this.aCol),this.mat=new Sn({uniforms:{map:{value:yf()},scale:{value:400}},vertexShader:Hx,fragmentShader:Gx,transparent:!0,depthWrite:!1,blending:e?Oi:ui}),this.points=new Fi(n,this.mat),this.points.frustumCulled=!1,this.additive=e}emit(t,e,n,s,r,a,o,c,l,h={}){if(this.n>=this.max)return;let u=this.n++;this.p.set([t,e,n],u*3),this.v.set([s,r,a],u*3);let d=typeof o=="number"?new vt(o):o;this.c.set([d.r,d.g,d.b],u*3),this.life[u]=l,this.ml[u]=l,this.sz[u]=c,this.grow[u]=h.grow||0,this.grav[u]=h.grav||0,this.drag[u]=h.drag||0}update(t){let e=0;for(let a=0;a<this.n;a++){let o=this.life[a]-t;if(o<=0)continue;let c=a*3,l=e*3,h=Math.max(0,1-this.drag[a]*t);this.v[c]*=h,this.v[c+1]=this.v[c+1]*h-this.grav[a]*t,this.v[c+2]*=h,this.p[l]=this.p[c]+this.v[c]*t,this.p[l+1]=this.p[c+1]+this.v[c+1]*t,this.p[l+2]=this.p[c+2]+this.v[c+2]*t,this.v[l]=this.v[c],this.v[l+1]=this.v[c+1],this.v[l+2]=this.v[c+2],this.c[l]=this.c[c],this.c[l+1]=this.c[c+1],this.c[l+2]=this.c[c+2],this.life[e]=o,this.ml[e]=this.ml[a],this.sz[e]=this.sz[a]+this.grow[a]*t,this.grow[e]=this.grow[a],this.grav[e]=this.grav[a],this.drag[e]=this.drag[a],e++}this.n=e;let n=this.aPos.array,s=this.aSize.array,r=this.aCol.array;for(let a=0;a<e;a++){n[a*3]=this.p[a*3],n[a*3+1]=this.p[a*3+1],n[a*3+2]=this.p[a*3+2],s[a]=this.sz[a];let o=this.life[a]/this.ml[a];r[a*4]=this.c[a*3],r[a*4+1]=this.c[a*3+1],r[a*4+2]=this.c[a*3+2],r[a*4+3]=this.additive?o:o*.6}this.points.geometry.setDrawRange(0,e),this.aPos.needsUpdate=this.aSize.needsUpdate=this.aCol.needsUpdate=!0}},po=class{constructor(t,e){let n=e==="niedrig"?.4:1;this.glow=new fo(Math.round(2500*n),!0),this.smoke=new fo(Math.round(1500*n),!1),this.rate=n,t.add(this.glow.points),t.add(this.smoke.points)}setScale(t){this.glow.mat.uniforms.scale.value=t*.9,this.smoke.mat.uniforms.scale.value=t*.9}spark(t,e,n,s,r,a,o,c=.35,l=.35){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,a,o,c,l,{grav:9,drag:2})}fire(t,e,n,s,r,a,o,c=.6,l=.25){Math.random()<this.rate&&this.glow.emit(t,e,n,s,r,a,o,c,l,{grow:-1.5,drag:3})}dust(t,e,n,s,r,a,o,c=1,l=.8){Math.random()<this.rate&&this.smoke.emit(t,e,n,s,r,a,o,c,l,{grow:2.2,drag:2.5,grav:-.5})}explode(t,e,n,s=16752688){for(let r=0;r<50;r++){let a=Math.random()*Math.PI*2,o=Math.random()*Math.PI/2,c=6+Math.random()*14;this.glow.emit(t,e+.5,n,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%3?s:16777130,.7+Math.random()*.6,.5+Math.random()*.3,{grav:6,drag:2.5,grow:-1})}for(let r=0;r<30;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*5;this.smoke.emit(t,e+.5,n,Math.cos(a)*o,2+Math.random()*3,Math.sin(a)*o,11579568,1.2,.9,{grow:1.8,drag:1.5,grav:-1})}}burst(t,e,n,s){for(let r=0;r<26;r++){let a=Math.random()*Math.PI*2,o=Math.random()*1.2,c=4+Math.random()*6;this.glow.emit(t,e,n,Math.cos(a)*Math.cos(o)*c,Math.sin(o)*c,Math.sin(a)*Math.cos(o)*c,r%2?s:16777215,.6+Math.random()*.4,.45,{drag:3,grow:-.8})}}update(t){this.glow.update(t),this.smoke.update(t)}};var mo=class{constructor(t,e=1600){this.max=e,this.next=0;let n=new ce;this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let s=new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;s.set([a,a+1,a+2,a+1,a+3,a+2],r*6)}n.setAttribute("position",new ne(this.pos,3).setUsage(Wi)),n.setAttribute("color",new ne(this.col,4).setUsage(Wi)),n.setIndex(new ne(s,1)),this.mesh=new yt(n,new te({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last=new Map,this.dirty=!1}add(t,e,n,s,r,a=1118481,o=.32){let c=this.last.get(t);if(!c){this.last.set(t,{x:e,y:n,z:s});return}let l=e-c.x,h=s-c.z,u=Math.hypot(l,h);if(u<.45)return;if(u>4){this.last.set(t,{x:e,y:n,z:s});return}let d=-h/u*o/2,f=l/u*o/2,g=this.next;this.next=(this.next+1)%this.max;let _=g*12,p=(c.y+n)/2+.035;this.pos.set([c.x-d,p,c.z-f,c.x+d,p,c.z+f,e-d,p,s-f,e+d,p,s+f],_);let m=new vt(a);for(let x=0;x<4;x++)this.col.set([m.r,m.g,m.b,r],g*16+x*4);this.last.set(t,{x:e,y:n,z:s}),this.dirty=!0}cut(t){this.last.delete(t)}update(){if(!this.dirty)return;let t=this.mesh.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,this.dirty=!1}};var ni=new Set,ei=new Set,An=null,Hs=null,Mf=null,Bl=0;function Vx(i){return i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")}window.addEventListener("keydown",i=>{if(An){i.preventDefault(),i.stopPropagation(),i.code==="Escape"?vi(null):i.code==="Delete"?vi(""):Hs!=="pad"&&vi(i.code);return}Vx(i)||(ni.has(i.code)||ei.add(i.code),ni.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&document.body.classList.contains("racing")&&i.preventDefault())},!0);window.addEventListener("keyup",i=>ni.delete(i.code));window.addEventListener("blur",()=>ni.clear());window.addEventListener("mousedown",i=>{let t="Mouse"+i.button;if(An&&Hs!=="pad"&&performance.now()-Bl>250){i.preventDefault(),i.stopPropagation(),Gs=!0,setTimeout(()=>Gs=!1,350),vi(t);return}ni.has(t)||ei.add(t),ni.add(t)},!0);window.addEventListener("mouseup",i=>ni.delete("Mouse"+i.button));var Gs=!1;window.addEventListener("click",i=>{Gs&&(Gs=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("auxclick",i=>{Gs&&(Gs=!1,i.preventDefault(),i.stopPropagation())},!0);window.addEventListener("wheel",i=>{let t=i.deltaY<0?"WheelUp":"WheelDown";if(An&&Hs!=="pad"){vi(t);return}ei.add(t)},{passive:!0});window.addEventListener("contextmenu",i=>{(document.body.classList.contains("racing")||An)&&i.preventDefault()});function vi(i){let t=An;An=null,Hs=null,ni.clear(),ei.clear(),t&&t(i)}var nn={left:!1,right:!1,drift:!1,item:!1,brake:!1,gas:!1,steer:0},zl=[["gas","Gas"],["brake","Bremse / R\xFCckw\xE4rts"],["left","Links lenken"],["right","Rechts lenken"],["drift","Drift / Springen"],["item","Item benutzen"],["pause","Pause"]],Hl=[["kb","Tastatur & Maus"],["kb1","Splitscreen links"],["kb2","Splitscreen rechts"],["pad","Controller"]],go={kb:{gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],drift:["Space","ShiftLeft","ShiftRight"],item:["KeyE","ControlLeft","Enter"],pause:["Escape","KeyP"]},kb1:{gas:["KeyW"],brake:["KeyS"],left:["KeyA"],right:["KeyD"],drift:["Space"],item:["KeyE","KeyQ"],pause:["Escape"]},kb2:{gas:["ArrowUp"],brake:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],drift:["ShiftRight","Minus"],item:["Enter","ControlRight"],pause:["Backspace"]},pad:{gas:["B0","B7"],brake:["B1","B6"],left:["A0-","B14"],right:["A0+","B15"],drift:["B5","B3"],item:["B4","B2"],pause:["B9"]}},_o=3;function yo(i){return JSON.parse(JSON.stringify(i))}function Gl(i){let t=yo(go);if(i&&typeof i=="object"){for(let e in t)if(i[e])for(let n in t[e])Array.isArray(i[e][n])&&(t[e][n]=i[e][n].filter(s=>typeof s=="string").slice(0,_o))}return t}var Wx=["A","B","X","Y","LB","RB","LT","RT","Back","Start","L3","R3","Kreuz \u2191","Kreuz \u2193","Kreuz \u2190","Kreuz \u2192","Home"],Sf={Space:"Leertaste",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Enter:"Enter",NumpadEnter:"Num-Enter",Escape:"Esc",Backspace:"R\xFCcktaste",Tab:"Tab",CapsLock:"Feststell",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Minus:"\xDF / -",Period:".",Comma:",",Slash:"- (CH)",Backquote:"\xA7",Mouse0:"Maus links",Mouse1:"Maus Mitte",Mouse2:"Maus rechts",Mouse3:"Maus Taste 4",Mouse4:"Maus Taste 5",WheelUp:"Mausrad \u2191",WheelDown:"Mausrad \u2193"};function Pr(i){if(!i)return"\u2013";if(Sf[i])return Sf[i];if(i.startsWith("Key"))return i.slice(3);if(i.startsWith("Digit"))return i.slice(5);if(i.startsWith("Numpad"))return"Num "+i.slice(6);if(/^B\d+$/.test(i))return Wx[+i.slice(1)]||"Knopf "+i.slice(1);let t=/^A(\d+)([+-])$/.exec(i);if(t){let e=+t[1],n=t[2],s=e<2?"L-Stick":e<4?"R-Stick":"Achse "+e,r=e%2===0?n==="-"?"\u2190":"\u2192":n==="-"?"\u2191":"\u2193";return e<4?`${s} ${r}`:`${s} ${n}`}return i}function zs(){return(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).filter(Boolean)}function Xx(i){return(navigator.getGamepads?navigator.getGamepads()[i]:null)||null}function Ef(i){return i==="WheelUp"||i==="WheelDown"?ei.has(i)?1:0:ni.has(i)||ei.has(i)?1:0}function Tf(i,t){if(!i)return 0;if(t[0]==="B"){let r=i.buttons[+t.slice(1)];return r?r.pressed?Math.max(r.value,.8):r.value>.25?r.value:0:0}let e=/^A(\d+)([+-])$/.exec(t);if(!e)return 0;let n=i.axes[+e[1]]||0,s=e[2]==="+"?n:-n;return s>.2?Math.min(1,(s-.2)/.7):0}var ae={autoGas:!1,bindings:yo(go),setBindings(i){this.bindings=Gl(i)},_fromProfile(i,t){let e=this.bindings[i],n=s=>Math.max(0,...(e[s]||[]).map(t));return{steer:n("right")-n("left"),gas:n("gas")>.3,brake:n("brake")>.3,drift:n("drift")>.3,item:n("item")>.3,pause:n("pause")>.5}},read(i){let t={steer:0,gas:!1,brake:!1,drift:!1,item:!1,pause:!1},e=n=>{n&&(Math.abs(n.steer)>Math.abs(t.steer)&&(t.steer=n.steer),t.gas=t.gas||n.gas,t.brake=t.brake||n.brake,t.drift=t.drift||n.drift,t.item=t.item||n.item,t.pause=t.pause||n.pause)};if(i==="any"){e(this._fromProfile("kb",Ef));for(let n of zs())e(this._fromProfile("pad",s=>Tf(n,s)));e(this.readTouch())}else if(i==="kb1"||i==="kb2"||i==="kb")e(this._fromProfile(i,Ef));else if(i&&i.startsWith("gp")){let n=Xx(+i.slice(2));n&&e(this._fromProfile("pad",s=>Tf(n,s)))}else i==="touch"&&e(this.readTouch());return t.steer=Math.max(-1,Math.min(1,t.steer)),this.autoGas&&i==="any"&&!t.brake&&(t.gas=!0),t},readTouch(){let i=nn.steer;return nn.left&&(i=-1),nn.right&&(i=1),nn.left&&nn.right&&(i=0),{steer:i,gas:nn.gas,brake:nn.brake,drift:nn.drift,item:nn.item,pause:!1}},pollJoin(){let i=[];for(let t of["kb1","kb2"]){let e=this.bindings[t];[...e.drift,...e.item].some(n=>ei.has(n))&&i.push(t)}for(let t of zs()){let e=t.buttons[0]&&t.buttons[0].pressed,n="gp"+t.index;e&&!this._padPrev[n]&&i.push(n),this._padPrev[n]=e}return i},joinHint(i){let t=this.bindings[i];return Pr(t.drift[0]||t.item[0])},_padPrev:{},pollEdge(i){let t=this.read(i),e=this._edge[i]||{},n={left:t.steer<-.5&&!(e.steer<-.5),right:t.steer>.5&&!(e.steer>.5),ok:(t.drift||t.gas)&&!(e.drift||e.gas),back:t.brake&&!e.brake,pause:t.pause&&!e.pause};return this._edge[i]=t,n},_edge:{},pressed(i){return ei.has(i)},endFrame(){ei.clear()},hasPads(){return zs().length>0},padList(){return zs().map(i=>"gp"+i.index)},capture(i,t){An=t,Hs=i,Bl=performance.now(),Mf=zs().map(e=>({axes:e.axes.slice(),buttons:e.buttons.map(n=>n.pressed)}))},cancelCapture(){An&&vi(null)},get capturing(){return!!An},pollCapture(){!An||Hs!=="pad"||performance.now()-Bl<200||zs().forEach((i,t)=>{if(!An)return;let e=Mf[t]||{axes:[],buttons:[]};for(let n=0;n<i.buttons.length;n++){if(i.buttons[n].pressed&&!e.buttons[n]){vi("B"+n);return}i.buttons[n].pressed||(e.buttons[n]=!1)}for(let n=0;n<i.axes.length;n++){let s=i.axes[n]-(e.axes[n]||0);if(Math.abs(s)>.65&&Math.abs(i.axes[n])>.6){vi("A"+n+(i.axes[n]>0?"+":"-"));return}}})}};var Nt=null,xo,In,bi,Ir,vo=new Map,bo=new Map,Vl={};function $x(i){let t=atob(i.slice(i.indexOf(",")+1)),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer}var qx={click:["klick",.6],select:["klick",.8],boom:["explosion",1],bombe:["bombe",1],rocket:["abschuss",.8],throw:["abschuss",.6,1.25],shieldbreak:["funke",1],drift3:["funke",.45,1.2],box:["itembox",.55],star:["itembox",.8,1.2],drop:["oel",.9],lose:["verloren",.8]},Mo=null,ie={volSfx:.8,volMusic:.5,init(){if(Nt){Nt.state==="suspended"&&Nt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Nt=new i,xo=Nt.createGain(),xo.gain.value=.9,xo.connect(Nt.destination);let t=Nt.createDynamicsCompressor();t.connect(xo),In=Nt.createGain(),In.gain.value=this.volSfx,In.connect(t),bi=Nt.createGain(),bi.gain.value=this.volMusic*.5,bi.connect(t);let e=window.RACER_SOUNDS||{};for(let s in e)try{Nt.decodeAudioData($x(e[s]),r=>{Vl[s]=r},()=>{})}catch{}Ir=Nt.createBuffer(1,Nt.sampleRate*1.5,Nt.sampleRate);let n=Ir.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1},setVolumes(i,t){this.volSfx=i,this.volMusic=t,In&&(In.gain.value=i),bi&&(bi.gain.value=t*.5)},get ready(){return!!Nt},tone(i,t,e="square",n=.2,s=0,r=0){if(!Nt)return;let a=Nt.currentTime+r,o=Nt.createOscillator(),c=Nt.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i+s),a+t),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(c),c.connect(In),o.start(a),o.stop(a+t+.02)},noise(i,t=.3,e=2e3,n=300,s=0,r="lowpass"){if(!Nt)return;let a=Nt.currentTime+s,o=Nt.createBufferSource();o.buffer=Ir;let c=Nt.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),a+i);let l=Nt.createGain();l.gain.setValueAtTime(t,a),l.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(c),c.connect(l),l.connect(In),o.start(a),o.stop(a+i+.05)},sample(i,t,e=1){let n=Nt.createBufferSource();n.buffer=i,n.playbackRate.value=e*(.96+Math.random()*.08);let s=Nt.createGain();s.gain.value=t,n.connect(s),s.connect(In),n.start()},play(i,t=1){if(!Nt)return;let e=qx[i];if(e&&Vl[e[0]]){this.sample(Vl[e[0]],t*e[1],e[2]||1);return}let n=t;switch(i){case"click":this.tone(880,.06,"square",.08*n);break;case"select":this.tone(660,.07,"square",.08*n),this.tone(990,.1,"square",.08*n,0,.06);break;case"beep":this.tone(440,.25,"square",.2*n);break;case"go":this.tone(880,.6,"square",.22*n),this.tone(1320,.6,"sine",.12*n);break;case"box":[523,659,784,1047].forEach((s,r)=>this.tone(s,.12,"triangle",.14*n,0,r*.05));break;case"item":this.tone(1200,.08,"square",.1*n);break;case"boost":this.noise(.6,.35*n,400,4e3,0,"bandpass"),this.tone(200,.5,"sawtooth",.12*n,500);break;case"spin":this.tone(600,.6,"square",.15*n,-450),this.noise(.4,.2*n,3e3,400);break;case"boom":case"bombe":this.noise(1,.7*n,1200,60),this.tone(90,.7,"sine",.5*n,-60);break;case"land":this.tone(180,.15,"sine",.2*n,-80),this.noise(.15,.25*n,900,200);break;case"trick":this.noise(.35,.25*n,500,3500,0,"bandpass"),this.tone(600,.25,"triangle",.12*n,600);break;case"shield":[880,1175,1568].forEach((s,r)=>this.tone(s,.3,"sine",.1*n,0,r*.06));break;case"shieldbreak":this.noise(.3,.3*n,6e3,1500,0,"highpass");break;case"star":[523,659,784,1047,1319,1568].forEach((s,r)=>this.tone(s,.1,"square",.1*n,0,r*.04));break;case"drift1":this.tone(1400,.1,"sine",.12*n);break;case"drift2":this.tone(1700,.1,"sine",.12*n);break;case"drift3":this.tone(2100,.14,"sine",.14*n);break;case"wall":this.noise(.18,.4*n,800,100);break;case"rocket":this.noise(.8,.3*n,600,3e3,0,"bandpass");break;case"drop":this.tone(300,.12,"sine",.15*n,-150);break;case"throw":this.tone(500,.2,"triangle",.15*n,300);break;case"lap":this.tone(784,.15,"square",.15*n),this.tone(1047,.25,"square",.15*n,0,.15);break;case"final":[659,784,1047,1319].forEach((s,r)=>this.tone(s,.18,"square",.15*n,0,r*.12));break;case"finish":[523,659,784,1047,784,1047,1319].forEach((s,r)=>this.tone(s,.22,"square",.14*n,0,r*.13));break;case"lose":[392,370,349,330].forEach((s,r)=>this.tone(s,.3,"triangle",.15*n,0,r*.2));break}},engine(i,t,e,n=1){if(!Nt)return;let s=vo.get(i);if(!s){let o=Nt.createOscillator(),c=Nt.createOscillator();o.type="sawtooth",c.type="square";let l=Nt.createBiquadFilter();l.type="lowpass",l.frequency.value=800;let h=Nt.createGain();h.gain.value=0,o.connect(l),c.connect(l),l.connect(h),h.connect(In),o.start(),c.start(),s={o1:o,o2:c,f:l,g:h},vo.set(i,s)}let r=Nt.currentTime,a=55+Math.abs(t)*5.2+(e?40:0);s.o1.frequency.setTargetAtTime(a,r,.05),s.o2.frequency.setTargetAtTime(a*.502,r,.05),s.f.frequency.setTargetAtTime(500+Math.abs(t)*40,r,.05),s.g.gain.setTargetAtTime(.045*n,r,.08)},squeal(i,t){if(!Nt)return;let e=bo.get(i);if(!e){if(t<=0)return;let s=Nt.createBufferSource();s.buffer=Ir,s.loop=!0;let r=Nt.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=5;let a=Nt.createBiquadFilter();a.type="peaking",a.frequency.value=2600,a.gain.value=8;let o=Nt.createGain();o.gain.value=0,s.connect(r),r.connect(a),a.connect(o),o.connect(In),s.start(),e={s,f:r,g:o},bo.set(i,e)}let n=Nt.currentTime;e.g.gain.setTargetAtTime(.16*t,n,.06),e.f.frequency.setTargetAtTime(1500+t*500+Math.random()*120,n,.05)},stopEngines(){for(let i of bo.values())try{i.s.stop(),i.g.disconnect()}catch{}bo.clear();for(let i of vo.values())try{i.o1.stop(),i.o2.stop(),i.g.disconnect()}catch{}vo.clear()},startMusic(i="race",t=140){if(!Nt)return;this.stopMusic();let e={meadow:[[48,0],[53,0],[55,0],[52,1]],desert:[[50,1],[50,1],[55,0],[53,0]],snow:[[45,1],[53,0],[48,0],[52,1]],city:[[45,1],[41,0],[48,0],[43,0]],menu:[[48,0],[45,1],[53,0],[55,0]]}[i]||[[48,0],[53,0],[55,0],[52,1]],n=u=>440*Math.pow(2,(u-69)/12),s=60/t/4,r=0,a=Nt.currentTime+.1,o=(u,d,f,g,_)=>{let p=Nt.createOscillator(),m=Nt.createGain();p.type=g,p.frequency.value=u,m.gain.setValueAtTime(_,d),m.gain.exponentialRampToValueAtTime(.001,d+f),p.connect(m),m.connect(bi),p.start(d),p.stop(d+f+.02)},c=(u,d)=>{let f=Nt.createBufferSource();f.buffer=Ir;let g=Nt.createBiquadFilter();g.type="highpass",g.frequency.value=7e3;let _=Nt.createGain();_.gain.setValueAtTime(d,u),_.gain.exponentialRampToValueAtTime(.001,u+.05),f.connect(g),g.connect(_),_.connect(bi),f.start(u,Math.random()),f.stop(u+.06)},l=u=>{let d=Nt.createOscillator(),f=Nt.createGain();d.frequency.setValueAtTime(150,u),d.frequency.exponentialRampToValueAtTime(40,u+.15),f.gain.setValueAtTime(.5,u),f.gain.exponentialRampToValueAtTime(.001,u+.2),d.connect(f),f.connect(bi),d.start(u),d.stop(u+.22)},h=()=>{for(;a<Nt.currentTime+.12;){let u=Math.floor(r/16)%4,d=r%16,[f,g]=e[u],_=g?3:4;d%4===0&&l(a),d%2===1&&c(a,.05),d%2===0&&o(n(f-12+(d%8===6?12:0)),a,s*1.6,"triangle",.22);let p=[0,_,7,12,7,_,0,7];(i!=="menu"||d%2===0)&&o(n(f+12+p[d%8]),a,s*.9,"square",.035),(d===0||d===10)&&o(n(f+24+(d?7:_)),a,s*5,"sine",.05),a+=s,r++}};Mo=setInterval(h,30),h()},stopMusic(){Mo&&clearInterval(Mo),Mo=null}};var wf={cup:'<path d="M6 3h12v3h3v2a5 5 0 0 1-5 5h-.3A6 6 0 0 1 13 15.7V18h3v3H8v-3h3v-2.3A6 6 0 0 1 8.3 13H8a5 5 0 0 1-5-5V6h3V3zm0 5V6H5v2a3 3 0 0 0 1 2.2zm12 0v2.2A3 3 0 0 0 19 8V6h-1z"/>',flag:'<path d="M5 2h2v20H5z"/><path d="M8 3h13v10H8z" opacity=".25"/><path d="M8 3h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 5.5h3.25V8h-3.25zm6.5 0H21V8h-3.25zM8 8h3.25v2.5H8zm6.5 0h3.25v2.5H14.5zM11.25 10.5h3.25V13h-3.25zm6.5 0H21V13h-3.25z"/>',watch:'<path d="M9 1h6v2H9z"/><path d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6z"/><path d="M11 8h2v5.2l3.4 2-1 1.7L11 14.3z"/><path d="M18.6 4.4l1.4-1.4 1.4 1.4L20 5.8z"/>',pad:'<path d="M7 6h10a5 5 0 0 1 4.9 4l1 5.4a3 3 0 0 1-5.2 2.5L15.6 16H8.4l-2.1 1.9a3 3 0 0 1-5.2-2.5L2.1 10A5 5 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9zm9.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-2 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>',globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.2-4 8 8 0 0 1 4.2 4zM12 4.1c.8 1 1.5 2.4 1.9 3.9h-3.8c.4-1.5 1.1-2.9 1.9-3.9zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.2 4 8 8 0 0 1-4.2-4zm3-8h-3a8 8 0 0 1 4.2-4 15 15 0 0 0-1.2 4zM12 19.9c-.8-1-1.5-2.4-1.9-3.9h3.8c-.4 1.5-1.1 2.9-1.9 3.9zM14.3 14H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.4 6a15 15 0 0 0 1.2-4h3a8 8 0 0 1-4.2 4zm1.6-6a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/>',wrench:'<path d="M21.6 6.3l-3.4 3.4-2.9-.9-.9-2.9 3.4-3.4A6 6 0 0 0 10.4 10L2.6 17.8a2.3 2.3 0 0 0 3.3 3.3l7.8-7.8a6 6 0 0 0 7.9-7z"/>',gear:'<path d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7c.1.6.1 1.3 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-2.9 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" transform="translate(0 1)"/>',full:'<path d="M3 3h7v2.5H5.5V10H3zm11 0h7v7h-2.5V5.5H14zM3 14h2.5v4.5H10V21H3zm15.5 0H21v7h-7v-2.5h4.5z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',back:'<path d="M10 5L3 12l7 7 1.8-1.8L7.6 13.3H21v-2.6H7.6l4.2-3.9z"/>',check:'<path d="M9.5 16.2L5 11.7l-1.8 1.8 6.3 6.3L21 8.3l-1.8-1.8z"/>',dice:'<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.5 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',reset:'<path d="M12 4a8 8 0 1 1-7.7 10h2.6A5.5 5.5 0 1 0 12 6.5V9L7.5 5.3 12 1.5z"/>',home:'<path d="M12 3l10 8.5-1.6 1.9L19 12.2V21h-5.5v-6h-3v6H5v-8.8l-1.4 1.2L2 11.5z"/>',close:'<path d="M6.2 4.4L12 10.2l5.8-5.8 1.8 1.8-5.8 5.8 5.8 5.8-1.8 1.8-5.8-5.8-5.8 5.8-1.8-1.8 5.8-5.8-5.8-5.8z"/>',plus:'<path d="M10.7 4h2.6v6.7H20v2.6h-6.7V20h-2.6v-6.7H4v-2.6h6.7z"/>',copy:'<path d="M8 2h11a2 2 0 0 1 2 2v13h-2.5V4.5H8zM5 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm.5 2.5v11h9v-11z"/>',arrowL:'<path d="M15.5 4L7.5 12l8 8 1.8-1.8L11.1 12l6.2-6.2z"/>',arrowR:'<path d="M8.5 4l8 8-8 8-1.8-1.8 6.2-6.2-6.2-6.2z"/>',turbo:'<path d="M13 2s1 3.5-1.6 6.2C9.3 10.4 7 12 7 15.5A5 5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.6c0-2.7-1.4-4-2-6.4-.4 1.7-1 2.5-2 3 .7-3.4-.2-7-.5-10z" fill="#ff7a1a"/><path d="M12.2 12.5c.3 1.4 1.7 2.2 1.7 3.9a2.1 2.1 0 0 1-4.2.1c0-1.6 1.6-2.5 2.5-4z" fill="#ffe14a"/>',oil:'<path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" fill="#15131c" stroke="#fff" stroke-width="1.2"/><path d="M9 14.5c0 1.6 1 2.8 2.4 3.2" fill="none" stroke="#7d6bff" stroke-width="1.6" stroke-linecap="round"/>',rocket:'<path d="M20.5 3.5s-5.6-.6-9.6 3.4L8 9.8 4 10.5 2.5 12l4.1 1.5 3.9 3.9L12 21.5l1.5-1.5.7-4 2.9-2.9c4-4 3.4-9.6 3.4-9.6z" fill="#f2f2f2"/><circle cx="15.2" cy="8.8" r="2" fill="#2f6bff"/><path d="M6.6 13.5l3.9 3.9-1.6 1.6c-1.6 1.6-5.4 2.5-5.4 2.5s.9-3.8 2.5-5.4z" fill="#ff7a1a"/><path d="M20.5 3.5l-2.6.2 2.4 2.4z" fill="#e23b2e"/>',bomb:'<circle cx="10.5" cy="13.5" r="7.5" fill="#1d1f25" stroke="#fff" stroke-width="1"/><path d="M14.8 6.5l2-2 2.2 2.2-2 2z" fill="#888"/><path d="M18 5.2c.6-1.4 1.8-2 3-1.7" fill="none" stroke="#c8a060" stroke-width="1.4"/><circle cx="21.2" cy="3.4" r="1.4" fill="#ffd23a"/><circle cx="8" cy="11" r="1.8" fill="#fff" opacity=".35"/>',shield:'<path d="M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z" fill="#3ae0ff"/><path d="M12 4.6l5.6 2.1V11c0 3.7-2.3 6.9-5.6 8.4z" fill="#1b8fb8"/>',star:'<path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z" fill="#ffd23a" stroke="#b37a00" stroke-width="1"/><circle cx="9.6" cy="11" r="1" fill="#3a2a00"/><circle cx="14.4" cy="11" r="1" fill="#3a2a00"/>'};function Rt(i,t=""){let e=/fill=/.test(wf[i]);return`<svg class="ic ${t}" viewBox="0 0 24 24" ${e?"":'fill="currentColor"'} aria-hidden="true">${wf[i]||""}</svg>`}var Wl={turbo:"turbo",turbo3:"turbo",oil:"oil",rocket:"rocket",bomb:"bomb",shield:"shield",star:"star"};var Af=Object.keys(sf),So=class{constructor(t,e){var r;this.game=t,this.opts=e,this.mode=e.mode,this.def=Qn.find(a=>a.id===e.trackId),this.theme=ks[this.def.theme],this.cc=e.cc||100,this.ccSpeed=xi[this.cc].speed,this.laps=this.def.closed===!1?1:e.laps||this.def.laps,this.net=e.net||null,this.time=0,this.clock=0,this.phase="intro",this.phaseT=0,this.started=!1,this.paused=!1,this.ended=!1;let n=this.scene=new Zn;n.fog=new Rs(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.track=new ho(this.def,t.settings.quality),n.add(this.track.group),this.particles=new po(n,t.settings.quality),this.skids=new mo(n,t.settings.quality==="niedrig"?700:1800),this.karts=[],this.locals=[];let s=[];if(this.mode==="online")e.onlineKarts.forEach((a,o)=>{let c=re.find(f=>f.id===a.char)||re[0],l=a.owner===e.myPid,h=a.owner==="ai",u=l||h&&this.net.isHost,d=new Cr(c,{id:a.kid,name:a.name,ai:h,local:u,number:o+1,playerIndex:l?0:-1,cfg:a.cfg});d.human=!h,this.karts.push(d),l&&this.locals.push({kart:d,device:"any",idx:0}),h&&u&&(d.driver=new $i(d,xi[this.cc].ai))});else{let a=e.players,o=this.mode==="tt"?0:(r=e.aiCount)!=null?r:Math.max(0,8-a.length),c=new Set(a.map(u=>u.char)),l=re.filter(u=>!c.has(u.id)),h=[];for(let u=0;u<o;u++)h.push({ai:!0,ch:l[u%l.length],cfg:oo()});a.forEach((u,d)=>h.push({ai:!1,ch:re.find(f=>f.id===u.char),p:u,i:d})),e.gridOrder&&h.sort((u,d)=>e.gridOrder.indexOf(u.ch.id)-e.gridOrder.indexOf(d.ch.id)),h.forEach((u,d)=>{let f=new Cr(u.ch,{ai:u.ai,name:u.ai?u.ch.name:u.p.name||u.ch.name,number:d+1,playerIndex:u.ai?-1:u.i,cfg:u.ai?u.cfg:u.p.cfg});u.ai?f.driver=new $i(f,xi[this.cc].ai*(.94+Math.random()*.08)):this.locals.push({kart:f,device:u.p.device,idx:u.i}),this.karts.push(f)}),this.locals.sort((u,d)=>u.idx-d.idx)}if(this.karts.forEach((a,o)=>{a.place(this.track,this.track.gridSlot(o)),n.add(a.obj),a.onHit=c=>{this.sfx("spin",c),this.particles.burst(c.pos.x,c.pos.y+1,c.pos.z,16769354)},a.onShieldBreak=c=>this.sfx("shieldbreak",c),a.onBoost=c=>this.sfx("boost",c,null,.6),a.onDriftStage=(c,l)=>this.sfx("drift"+l,c),a.onTrick=c=>this.sfx("trick",c),a.onLand=(c,l)=>{l>6&&this.sfx("land",c,null,Math.min(1,l/14));let h=this.theme.ground==="snow"?16777215:this.theme.ground==="sand"?14266490:10132122;for(let u=0;u<14;u++){let d=Math.random()*Math.PI*2;this.particles.dust(c.pos.x+Math.cos(d),c.pos.y+.2,c.pos.z+Math.sin(d),Math.cos(d)*4,1,Math.sin(d)*4,h,1.1,.8)}},a.onWall=(c,l)=>{l>.25&&this.sfx("wall",c,null,l);for(let h=0;h<10;h++)this.particles.spark(c.pos.x,c.pos.y+.5,c.pos.z,(Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8,16765562,.3,.4)}}),this.items=new uo(this),this.mode==="tt")for(let a of this.locals)a.kart.item="turbo3",a.kart.itemCount=3;if(this.cams=this.locals.map(a=>({cam:new Ae(70,1,.3,2400),kart:a.kart,yaw:a.kart.yaw,pos:new P,look:new P,fov:70,shake:0})),!this.cams.length){let a=new Ae(70,1,.3,2400);this.cams.push({cam:a,kart:this.karts[0],yaw:0,pos:new P,look:new P,fov:70,shake:0})}this.mode==="tt"&&this._setupGhost(),this._buildHUD(),this.updateRanks(),this.netAcc=0,ie.startMusic(this.def.theme,this.def.theme==="city"?150:142)}_setupGhost(){let t=this.locals[0].kart;this.ghostRec=[],this.ghostRecT=0;let e=Xi("racer.ghost2."+this.def.id+"."+this.cc,null);if(this.ghostData=e,e&&e.frames&&e.frames.length){let n=re.find(r=>r.id===e.char)||t.ch,s=Bs(n,0,e.cfg);s.root.traverse(r=>{r.material&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.35,r.material.depthWrite=!1),r.castShadow=!1}),this.ghost=s,this.scene.add(s.root)}}_updateGhost(t){if(!this.started)return;let e=this.locals[0].kart;if(e.finished||(this.ghostRecT+=t,this.ghostRecT>=.05&&(this.ghostRecT-=.05,this.ghostRec.push([+e.pos.x.toFixed(2),+e.pos.y.toFixed(2),+e.pos.z.toFixed(2),+e.yaw.toFixed(3)]))),this.ghost){let n=this.ghostData.frames,s=this.time/.05,r=Math.min(n.length-2,Math.floor(s)),a=n[Math.max(0,r)],o=n[Math.max(0,r+1)]||a,c=Jt(s-r,0,1);if(!a)return;this.ghost.root.position.set(a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c,a[2]+(o[2]-a[2])*c),this.ghost.root.rotation.y=a[3]+ue(o[3]-a[3])*c,this.ghost.root.visible=s<n.length}}_buildHUD(){let t=this.hudRoot=document.createElement("div");t.className="hud-root",document.getElementById("hud").appendChild(t),this.huds=this.cams.map((e,n)=>{let s=document.createElement("div");s.className="hud"+(this.cams.length>1?" split":"")+(this.game.touchMode&&this.cams.length===1?" touch":""),s.innerHTML=`
        <div class="h-pos"><span class="h-posn">1</span><span class="h-poss">.</span></div>
        <div class="h-lap"></div>
        <div class="h-time"></div>
        <div class="h-item"><div class="h-itemicon"></div><div class="h-itemcount"></div></div>
        <div class="h-board"></div>
        <canvas class="h-map" width="180" height="180"></canvas>
        <div class="h-speed"><div class="h-spdbar"><i></i></div><span></span></div>
        <div class="h-msg"></div>
        <div class="h-sub"></div>
        <div class="h-wrong">FALSCHE RICHTUNG</div>`,t.appendChild(s);let r=a=>s.querySelector(a);return{el:s,pos:r(".h-posn"),posS:r(".h-poss"),lap:r(".h-lap"),time:r(".h-time"),item:r(".h-itemicon"),itemBox:r(".h-item"),itemCount:r(".h-itemcount"),board:r(".h-board"),map:r(".h-map"),spd:r(".h-spdbar i"),spdTxt:r(".h-speed span"),msg:r(".h-msg"),sub:r(".h-sub"),wrong:r(".h-wrong"),msgT:0,last:{}}}),this._buildMinimap()}_buildMinimap(){let t=this.track,e=t.bounds,n=180,r=(n-14*2)/Math.max(e.maxX-e.minX,e.maxZ-e.minZ),a=(n-(e.maxX-e.minX)*r)/2,o=(n-(e.maxZ-e.minZ)*r)/2;this.mapTf=(f,g)=>[a+(f-e.minX)*r,n-(o+(g-e.minZ)*r)];let c=document.createElement("canvas");c.width=c.height=n;let l=c.getContext("2d");l.lineJoin="round",l.lineCap="round";let h=()=>{l.beginPath();let f=t.closed?t.N:t.N-1;for(let g=0;g<=f;g+=2){let[_,p]=this.mapTf(t.px[g%t.N],t.pz[g%t.N]);g?l.lineTo(_,p):l.moveTo(_,p)}t.closed&&l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=11,h(),l.stroke(),l.strokeStyle="#f4f4f8",l.lineWidth=6,h(),l.stroke(),l.strokeStyle="#5a5e6e",l.lineWidth=3.5,h(),l.stroke();let[u,d]=this.mapTf(t.px[t.startIdx],t.pz[t.startIdx]);if(l.fillStyle="#fff",l.fillRect(u-4,d-4,8,8),!t.closed){let[f,g]=this.mapTf(t.px[t.finishIdx],t.pz[t.finishIdx]);for(let _=0;_<3;_++)for(let p=0;p<3;p++)l.fillStyle=(_+p)%2?"#111":"#fff",l.fillRect(f-6+_*4,g-6+p*4,4,4)}this.mapBase=c}_drawMap(t,e){let n=t.map.getContext("2d");n.clearRect(0,0,180,180),n.drawImage(this.mapBase,0,0);let s=this.karts.slice().sort((r,a)=>a.rank-r.rank);for(let r of s){let[a,o]=this.mapTf(r.pos.x,r.pos.z),c=r===e;n.fillStyle=r.ch.color,n.strokeStyle=c?"#fff":"#111",n.lineWidth=c?3:1.5,n.beginPath(),n.arc(a,o,c?7:5,0,Math.PI*2),n.fill(),n.stroke()}for(let r of this.items.rockets){let[a,o]=this.mapTf(r.pos.x,r.pos.z);n.fillStyle="#ff3030",n.fillRect(a-2,o-2,4,4)}if(this.ghost&&this.ghost.root.visible){let r=this.ghost.root.position,[a,o]=this.mapTf(r.x,r.z);n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.stroke()}}msg(t,e,n=1.5,s=""){let r=this.huds[t];r&&(r.msg.textContent=e,r.msg.className="h-msg show "+s,r.msgT=n)}msgAll(t,e,n){this.huds.forEach((s,r)=>this.msg(r,t,e,n))}_updateHUD(t){this.hudTick=(this.hudTick||0)+1,this.cams.forEach((e,n)=>{let s=this.huds[n],r=e.kart,a=this.phase==="intro"?"hud-intro":"";s.last.intro!==a&&(s.last.intro=a,s.el.classList.toggle("intro",!!a)),s.msgT>0&&(s.msgT-=t,s.msgT<=0&&(s.msg.className="h-msg"));let o=(u,d,f,g="textContent")=>{s.last[u]!==f&&(s.last[u]=f,d[g]=f)};o("pos",s.pos,String(r.rank)),o("poscol",s.pos.parentNode,"h-pos r"+Math.min(r.rank,4),"className"),this.track.closed?o("lap",s.lap,`RUNDE ${r.lap}/${this.laps}`):o("lap",s.lap,r.finished?"ZIEL":`NOCH ${Math.max(0,Math.round((this.track.raceLen-r.progress)/10)*10)} M`),o("time",s.time,wn(r.finished?r.finishTime:this.time));let c="",l="";r.roulette>0?c=Rt(Wl[Af[Math.floor(this.clock*14)%Af.length]]):r.item&&(c=Rt(Wl[r.item]),l=r.itemCount>1?"\xD7"+r.itemCount:""),o("item",s.item,c,"innerHTML"),o("itemc",s.itemCount,l),o("itemr",s.itemBox,"h-item"+(r.roulette>0?" spin":r.item?" full":""),"className");let h=Math.max(0,Math.round(Math.abs(r.spd)*3.6));if(o("spd",s.spdTxt,h+" km/h"),s.spd.style.width=Jt(Math.abs(r.spd)/(this.ccSpeed*1.4),0,1)*100+"%",s.spd.style.background=r.boostT>0?"#ff9a1a":r.drifting?"#"+Fs[r.driftStage].toString(16).padStart(6,"0"):"",o("wrong",s.wrong,r.wrongWay>1&&!r.finished?"h-wrong show":"h-wrong","className"),this.hudTick%3===n%3&&(this._drawMap(s,r),this.cams.length===1&&this.karts.length>1)){let d=this.karts.slice().sort((f,g)=>f.rank-g.rank).map(f=>`<div class="${f===r?"me":""}"><b>${f.rank}</b><i style="background:${f.ch.color}"></i>${Xl(f.name)}</div>`).join("");o("board",s.board,d,"innerHTML")}if(this.mode==="tt"){let u=this.ghostData?"Rekord "+wn(this.ghostData.time):"Noch kein Rekord",d=r.lapTimes.map((f,g)=>`R${g+1} ${wn(f)}`).join("  ");o("sub",s.sub,u+(d?"  \xB7  "+d:""))}})}kartAhead(t){return this.karts.find(e=>e.rank===t.rank-1)||null}kartBehind(t){return this.karts.find(e=>e.rank===t.rank+1)||null}autopilot(t){return bf(t,this.track)}updateRanks(){this.karts.slice().sort((e,n)=>e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>e.rank=n+1)}sfx(t,e,n,s=1){if(e&&e.local&&e.human){ie.play(t,s);return}let r=n||e&&e.pos;if(!r)return;let a=this.cams[0].kart.pos,o=r.distanceTo?r.distanceTo(a):999;o<70&&ie.play(t,s*(1-o/70)*.7)}explosion(t,e="boom"){this.particles.explode(t.x,t.y,t.z),this.sfx(e,null,t);for(let n of this.cams){let s=n.kart.pos.distanceTo(t);s<30&&(n.shake=Math.max(n.shake,(1-s/30)*.8))}}netEvent(t){this.net&&this.net.send({t:"ev",...t})}onNet(t){if(t.t==="st")for(let[e,n]of t.k){let s=this.karts.find(r=>r.id===e);s&&!s.local&&s.setState(n)}else if(t.t==="ev"){if(t.e==="use"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&((t.kind==="turbo"||t.kind==="turbo3")&&this.sfx("boost",e),["oil","rocket","bomb"].includes(t.kind)&&this.items.spawn(t))}else if(t.e==="box")this.items.takeBox(t.k);else if(t.e==="rm")this.items.remove(t.pid,!!t.x);else if(t.e==="fin"){let e=this.karts.find(n=>n.id===t.kid);e&&!e.local&&!e.finished&&(e.finished=!0,e.finishTime=t.time,this.updateRanks())}}else if(t.t==="left"){let e=this.karts.find(n=>n.id===t.kid);e&&(this.scene.remove(e.obj),this.karts.splice(this.karts.indexOf(e),1))}}onLap(t,e){let n=this.locals.findIndex(s=>s.kart===t);n<0||(e===this.laps?(this.msg(n,"LETZTE RUNDE!",2,"big"),ie.play("final")):(this.msg(n,`RUNDE ${e}`,1.4),ie.play("lap")))}onFinish(t){this.updateRanks(),t.local&&this.net&&this.netEvent({e:"fin",kid:t.id,time:t.finishTime});let e=this.locals.findIndex(n=>n.kart===t);if(e>=0){if(this.mode==="tt"){let n=this.ghostData,s=!n||t.finishTime<n.time;this.msg(e,s?"NEUER REKORD!":"ZIEL!",4,"big"),s&&wr("racer.ghost2."+this.def.id+"."+this.cc,{time:t.finishTime,char:t.ch.id,cfg:t.cfg,frames:this.ghostRec}),this.ttResult={time:t.finishTime,laps:t.lapTimes.slice(),record:s,prev:n?n.time:null},ie.play(s?"finish":"lap")}else this.msg(e,t.rank<=3?`${t.rank}. PLATZ!`:`ZIEL \xB7 ${t.rank}.`,4,"big"),ie.play(t.rank<=3?"finish":"lose");this.firstHumanFinish||(this.firstHumanFinish=this.time)}t.human&&!this.firstAnyHumanFinish&&(this.firstAnyHumanFinish=this.time)}results(){let t=this.track.closed?this.laps*this.track.L:this.track.raceLen,e=this.karts.map(n=>{let s=n.finishTime,r=!1;if(!n.finished){let a=Math.max(0,t-n.progress);s=this.time+a/(this.ccSpeed*.85)+Math.random()*.2,r=!0}return{kart:n,id:n.id,char:n.ch.id,name:n.name,human:n.human,local:n.local&&n.human,time:s,est:r,color:n.ch.color,playerIndex:n.playerIndex}});return e.sort((n,s)=>n.time-s.time),e.forEach((n,s)=>n.rank=s+1),e}update(t){if(this.ended)return;this.clock+=t;let e=this.track;if(this.phaseT+=t,this.phase==="intro")(this.phaseT>2.6||this.skipIntro)&&(this.phase="count",this.phaseT=0,this.countN=0,e.setStartLights(0));else if(this.phase==="count"){this.mode==="online"&&!this.goReceived&&(this.phaseT=0);let n=Math.floor(this.phaseT);if(n>this.countN-1&&n<3&&this.countN<=n&&(this.countN=n+1,e.setStartLights(this.countN),this.msgAll(String(3-n),.9,"count"),ie.play("beep")),this.phaseT>=3){this.phase="race",this.started=!0,this.phaseT=0,e.setStartLights(3,!0),this.msgAll("LOS!",.9,"count go"),ie.play("go");for(let s of this.karts){if(!s.local)continue;let r=s.isAI?Math.random()<.5?.4:0:s.startCharge||0;r>.15&&r<1.2&&s.boost(1,1.35)}}}this.started&&(this.time+=t);for(let n of this.karts){if(!n.local){n.netUpdate(t,e);continue}let s;if(n.driver)s=n.driver.think(t,this);else{let r=this.locals.find(a=>a.kart===n);s=ae.read(r?r.device:"any"),this.paused&&(s={steer:0,gas:!1,brake:!1,drift:!1,item:!1})}if(this.phase==="count"||this.phase==="intro"){n.driver||(this.phase==="count"&&this.phaseT>2&&s.gas?n.startCharge=(n.startCharge||0)+t:s.gas&&this.phase==="count"&&this.phaseT<=2&&(n.startCharge=5)),n.syncObj(e,t);continue}n.update(t,s,this)}if(this._collide(),this.started?this.items.update(t,this.clock):this.items.update(0,this.clock),this.updateRanks(),this._rubberBand(),this._effects(t),this.mode==="tt"&&this._updateGhost(t),e.update(this.clock,t,this.cams[0].kart.pos),this.particles.update(t),this.skids.update(),this.locals.forEach((n,s)=>{let r=n.kart,a=this.locals.length>1?.6:1;ie.engine(r.id,r.spd,r.boostT>0,a);let o=!r.offroad&&r.hopT<=0&&Math.abs(r.spd)>6?r.drifting?.6+Math.abs(r.driftSteer||0)*.4:Jt((Math.abs(r.slip||0)-.2)*3,0,1):0;ie.squeal(r.id,o*a)}),this.net&&this.started&&(this.netAcc+=t,this.netAcc>1/12)){this.netAcc=0;let s=(this.net.isHost?this.karts:this.karts.filter(r=>r.local)).map(r=>[r.id,r.getState()]);s.length&&this.net.send({t:"st",k:s})}if(this.started&&!this.endTimer){let n=this.karts.filter(a=>a.human),s=this.locals.every(a=>a.kart.finished),r=!1;if(this.mode==="online"){let a=n.every(o=>o.finished);r=s&&(a||this.firstAnyHumanFinish!=null&&this.time-this.firstAnyHumanFinish>25)}else r=s;r&&(this.endTimer=this.mode==="tt"?3.5:3.2)}this.endTimer&&(this.endTimer-=t,this.endTimer<=0&&(this.ended=!0,this.opts.onEnd&&this.opts.onEnd(this.mode==="tt"?this.ttResult:this.results())))}_rubberBand(){let t=this.karts.filter(s=>s.human);if(!t.length)return;let e=Math.max(...t.map(s=>s.progress)),n=xi[this.cc].ai;for(let s of this.karts){if(!s.driver)continue;let r=e-s.progress;s.aiSpeedMul=n*(1+Jt(r/300,-.08,.1))*(s.driver.skill/n>1,1)}}_collide(){let t=this.karts;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(!s.local&&!r.local)continue;let a=r.pos.x-s.pos.x,o=r.pos.z-s.pos.z,c=a*a+o*o,l=2.1;if(c>l*l||c<1e-6||Math.abs(s.pos.y-r.pos.y)>2)continue;let h=Math.sqrt(c),u=a/h,d=o/h,f=l-h,g=s.local?r.local?r.weight/(s.weight+r.weight):1:0,_=r.local?s.local?s.weight/(s.weight+r.weight):1:0;s.pos.x-=u*f*g,s.pos.z-=d*f*g,r.pos.x+=u*f*_,r.pos.z+=d*f*_;let p=5;s.local&&(s.push.x-=u*p*g*2,s.push.z-=d*p*g*2),r.local&&(r.push.x+=u*p*_*2,r.push.z+=d*p*_*2),s.starT>0&&r.local&&r.hit("spin"),r.starT>0&&s.local&&s.hit("spin"),(!this._bumpCD||this.clock-this._bumpCD>.2)&&(this._bumpCD=this.clock,(s.local&&s.human||r.local&&r.human)&&ie.play("wall",.5))}}_effects(t){let e=this.particles,n=this.theme,s=n.ground==="sand"?14266490:n.ground==="snow"?16777215:n.ground==="city"?8947882:9071162;for(let r of this.karts){let a=Math.sin(r.yaw),o=Math.cos(r.yaw),c=-o,l=a,h=(d,f=-.9)=>[r.pos.x+a*f+c*d*.8,r.pos.y+.2,r.pos.z+o*f+l*d*.8],u=!r.offroad&&Math.abs(r.spd)>4&&(r.drifting||r.spinT>0||Math.abs(r.slip||0)>.22);for(let d of[-1,1]){let f=r.id+d;if(u&&r.hopT<=0){let[g,_,p]=h(d,-.85);this.skids.add(f,g,r.pos.y,p,r.drifting?.42+r.driftStage*.06:.3)}else this.skids.cut(f)}if(r.drifting&&Math.abs(r.spd)>5&&r.hopT<=0){let d=Fs[r.driftStage],f=r.driftStage?3:1;for(let g=-1;g<=1;g+=2)for(let _=0;_<f;_++){let[p,m,x]=h(g,-.85),y=-r.driftDir*(2+Math.random()*4);e.spark(p,m,x,-a*(2+Math.random()*3)+c*y,1.5+Math.random()*3.5,-o*(2+Math.random()*3)+l*y,d,r.driftStage?.5+r.driftStage*.08:.22,r.driftStage?.32:.18)}if(Math.random()<.45){let[g,_,p]=h(-r.driftDir,-.85);e.dust(g,_,p,-a*1.5-c*r.driftDir,.6,-o*1.5-l*r.driftDir,14211288,.8,.9)}}if(r.miniTurbo){let d=Fs[r.miniTurbo];for(let g=0;g<26;g++)e.fire(r.pos.x-a*1.8,r.pos.y+.6,r.pos.z-o*1.8,-a*(6+Math.random()*8)+(Math.random()-.5)*4,Math.random()*3,-o*(6+Math.random()*8)+(Math.random()-.5)*4,g%2?d:16777215,.9,.35);let f=this.cams.find(g=>g.kart===r);f&&(f.kick=1),r.miniTurbo=0}if(r.offroad&&Math.abs(r.spd)>4&&Math.random()<.6){let[d,f,g]=h((Math.random()-.5)*2);e.dust(d,f,g,-a*2+(Math.random()-.5)*2,1+Math.random(),-o*2,s,1,.8)}if(r.boostT>0||r.starT>0)for(let d of[-.3,.3])e.fire(r.pos.x-a*1.9+c*d,r.pos.y+.62,r.pos.z-o*1.9+l*d,-a*6,.5,-o*6,r.starT>0?16769354:16742938,.7,.18);r.starT>0&&Math.random()<.7&&e.spark(r.pos.x+(Math.random()-.5)*2,r.pos.y+Math.random()*1.5,r.pos.z+(Math.random()-.5)*2,0,2,0,new vt().setHSL(Math.random(),1,.6),.4,.5)}}layout(t,e){let n=this.cams.length;return n===1?[[0,0,t,e]]:n===2?[[0,e/2,t,e/2],[0,0,t,e/2]]:[[0,e/2,t/2,e/2],[t/2,e/2,t/2,e/2],[0,0,t/2,e/2],[t/2,0,t/2,e/2]].slice(0,n)}updateCameras(t){let e=this.game.settings.camDist||6.2;this.cams.forEach((n,s)=>{let r=n.kart;if(this.phase==="intro"){let d=this.phaseT*.5+s,f=this.track.point(this.track.startIdx-Math.round(10/this.track.spacing),0),_=this.track.yawAt(this.track.startIdx)+Math.PI*.75-d*.9;n.cam.position.set(f.x+Math.sin(_)*26,f.y+9-this.phaseT,f.z+Math.cos(_)*26),n.cam.lookAt(f.x,f.y+1,f.z),n.yaw=r.yaw,n.pos.set(0,0,0);return}r.spinT<=0&&(n.yaw=n.yaw+ue(r.yaw-(r.slip||0)*.6-n.yaw)*Math.min(1,t*5));let a=Math.sin(n.yaw),o=Math.cos(n.yaw),c=r.pos.x-a*e,l=r.pos.z-o*e,h=r.pos.y+2.5;n.pos.lengthSq()===0&&n.pos.set(c,h,l),n.pos.x=_n(n.pos.x,c,14,t),n.pos.z=_n(n.pos.z,l,14,t),n.pos.y=_n(n.pos.y,h,6,t),n.cam.position.copy(n.pos),n.shake>0&&(n.shake-=t*1.5,n.cam.position.x+=(Math.random()-.5)*n.shake,n.cam.position.y+=(Math.random()-.5)*n.shake),n.look.set(r.pos.x+a*4,r.pos.y+1.1,r.pos.z+o*4),n.cam.lookAt(n.look),n.kick&&(n.kick=Math.max(0,n.kick-t*2.5));let u=68+Jt(Math.abs(r.spd)/this.ccSpeed,0,1.4)*6+(r.boostT>0?8:0)+(n.kick||0)*7;n.fov=_n(n.fov,u,4,t),Math.abs(n.cam.fov-n.fov)>.05&&(n.cam.fov=n.fov,n.cam.updateProjectionMatrix())})}render(t,e){this.updateCameras(e);let n=t.getSize(new ot),s=n.x,r=n.y,a=this.layout(s,r);t.setScissorTest(!0),this.cams.length===3&&(t.setViewport(s/2,0,s/2,r/2),t.setScissor(s/2,0,s/2,r/2),t.setClearColor(1052696),t.clear()),this.cams.forEach((o,c)=>{let[l,h,u,d]=a[c];t.setViewport(l,h,u,d),t.setScissor(l,h,u,d);let f=u/d;Math.abs(o.cam.aspect-f)>.001&&(o.cam.aspect=f,o.cam.updateProjectionMatrix()),this.particles.setScale(d),this.track.sky&&this.track.sky.position.copy(o.cam.position),t.render(this.scene,o.cam);let g=this.huds[c].el,_=`left:${l/s*100}%;top:${(r-h-d)/r*100}%;width:${u/s*100}%;height:${d/r*100}%`;g._css!==_&&(g._css=_,g.style.cssText=_)}),t.setScissorTest(!1),this._updateHUD(e)}dispose(){ie.stopEngines(),this.items.clear(),this.hudRoot.remove(),this.track.dispose();let t=new Set;this.scene.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let s of n){for(let r of["map","emissiveMap"])s[r]&&t.add(s[r]);s.uniforms&&s.uniforms.map&&s.uniforms.map.value&&t.add(s.uniforms.map.value),s.dispose()}}),t.forEach(e=>e.dispose())}};function Xl(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var $l=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return Yx(t).buffer}};function Yx(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function Zl(i){return new ql(i).unpack()}function Jl(i){let t=new Yl,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var ql=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){let e={};for(let n=0;n<t;n++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Yl=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let n=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new $l,this._textEncoder=new TextEncoder}};var Cf=!0,Pf=!0;function Vs(i,t,e){let n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ln(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Lr("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function If(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Cf=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Lf(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Pf=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Lr(){if(typeof window=="object"){if(Cf)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ws(i,t){Pf&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Df(i){let t={browser:null,version:null};if(typeof i=="undefined"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){let n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Vs(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Vs(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Vs(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=Vs(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Rf(i){return Object.prototype.toString.call(i)==="[object Object]"}function jl(i){return Rf(i)?Object.keys(i).reduce(function(t,e){let n=Rf(i[e]),s=n?jl(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Kl(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Kl(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Kl(i,i.get(s),e)})}))}function Ql(i,t,e){let n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Kl(i,o,s)})}),s}var wo={};Yr(wo,{fixNegotiationNeeded:()=>rh,shimAddTrackRemoveTrack:()=>sh,shimAddTrackRemoveTrackWithNative:()=>Uf,shimGetSendersWithDtmf:()=>nh,shimGetUserMedia:()=>Eo,shimMediaStream:()=>th,shimOnTrack:()=>eh,shimPeerConnection:()=>To,shimSenderReceiverGetStats:()=>ih});var kf=Lr;function Eo(i,t){if(t.version>=64)return;let e=i&&i.navigator;if(!e.mediaDevices)return;let n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),kf("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return kf("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function th(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function eh(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ln(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function nh(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ih(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Ql(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ln(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Ql(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Uf(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function sh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Uf(i);let e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new i.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let _=r(this,g);d[0].apply(null,[_])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function To(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function rh(i,t){t.version>102||Ln(i,"negotiationneeded",e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}var Co={};Yr(Co,{shimAddTransceiver:()=>dh,shimCreateAnswer:()=>mh,shimCreateOffer:()=>ph,shimGetDisplayMedia:()=>Nf,shimGetParameters:()=>fh,shimGetStats:()=>oh,shimGetUserMedia:()=>Ao,shimOnTrack:()=>ah,shimPeerConnection:()=>Ro,shimRTCDataChannel:()=>uh,shimReceiverGetStats:()=>lh,shimRemoveStream:()=>hh,shimSenderGetStats:()=>ch});function Ao(i,t){let e=i&&i.navigator;if(!e.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){Ws("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){let a=n.prototype.getSettings;n.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){let a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Nf(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function ah(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ro(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function oh(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function ch(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function lh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ln(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function hh(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){Ws("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function uh(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function dh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function fh(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;let e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ph(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function mh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Po={};Yr(Po,{shimAudioContext:()=>Sh,shimCallbacksAPI:()=>yh,shimConstraints:()=>Of,shimCreateOfferLegacy:()=>Mh,shimGetUserMedia:()=>xh,shimLocalStreamsAPI:()=>gh,shimRTCIceServerUrls:()=>vh,shimRemoteStreamsAPI:()=>_h,shimTrackEventTransceiver:()=>bh});function gh(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function _h(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function yh(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let o=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){let u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function xh(i){let t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(Of(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function Of(i){return i&&i.video!==void 0?Object.assign({},i,{video:jl(i.video)}):i}function vh(i){if(!i.RTCPeerConnection)return;let t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(Ws("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function bh(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Mh(i){let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio!="undefined"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo!="undefined"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Sh(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var wh={};Yr(wh,{removeExtmapAllowMixed:()=>Do,shimAddIceCandidateNullOrEmpty:()=>Nr,shimConnectionState:()=>Lo,shimMaxMessageSize:()=>kr,shimParameterlessSetLocalDescription:()=>Or,shimRTCIceCandidate:()=>Dr,shimRTCIceCandidateRelayProtocol:()=>Io,shimSendThrowTypeError:()=>Ur});var Xs=Kh(Th());function Dr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new t(n),r=Xs.default.parseCandidate(n.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Ln(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Io(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ln(i,"icecandidate",t=>{if(t.candidate){let e=Xs.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function kr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let c=Xs.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=Xs.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=Xs.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Ur(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return e(r,this),r},Ln(i,"datachannel",s=>(e(s.channel,s.target),s))}function Lo(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Do(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Nr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Or(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var Zx=Kh(Th());function Ff({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=Lr,n=Df(i),s={browserDetails:n,commonShim:wh,extractVersion:Vs,disableLog:If,disableWarnings:Lf,sdp:Zx};switch(n.browser){case"chrome":if(!wo||!To||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=wo,Nr(i,n),Or(i,n),Eo(i,n),th(i,n),To(i,n),eh(i,n),sh(i,n),nh(i,n),ih(i,n),rh(i,n),Dr(i,n),Io(i,n),Lo(i,n),kr(i,n),Ur(i,n),Do(i,n);break;case"firefox":if(!Co||!Ro||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Co,Nr(i,n),Or(i,n),Ao(i,n),Ro(i,n),oh(i,n),ah(i,n),hh(i,n),ch(i,n),lh(i,n),uh(i,n),dh(i,n),fh(i,n),ph(i,n),mh(i,n),Dr(i,n),Lo(i,n),kr(i,n),Ur(i,n);break;case"safari":if(!Po||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Po,Nr(i,n),Or(i,n),vh(i,n),Mh(i,n),yh(i,n),gh(i,n),_h(i,n),bh(i,n),xh(i,n),Sh(i,n),Dr(i,n),Io(i,n),kr(i,n),Ur(i,n),Do(i,n);break;default:e("Unsupported browser!");break}return s}var Jx=Ff({window:typeof window=="undefined"?void 0:window}),Ah=Jx;function Zi(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}var Uo=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}};function Kx(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.byteLength;return e}var Rh=Ah.default||Ah,Fr=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Rh.browserDetails.browser}getVersion(){return Rh.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),t=Rh.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},jx=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),zf=()=>Math.random().toString(36).slice(2),Bf={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Ch=class extends Uo{noop(){}blobToArrayBuffer(t,e){let n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Bf,this.browser=Fr.getBrowser(),this.browserVersion=Fr.getVersion(),this.pack=Jl,this.unpack=Zl,this.supports=(function(){let e={browser:Fr.isBrowserSupported(),webRTC:Fr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Bf),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Fr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=jx,this.randomToken=zf}},an=new Ch,Qx="PeerJS: ";var Ph=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let n=[Qx,...e];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Mt=new Ph,Hh={},tv=Object.prototype.hasOwnProperty,sn="~";function Gr(){}Object.create&&(Gr.prototype=Object.create(null),new Gr().__proto__||(sn=!1));function ev(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Hf(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new ev(e,n||i,s),a=sn?sn+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function ko(i,t){--i._eventsCount===0?i._events=new Gr:delete i._events[t]}function Ye(){this._events=new Gr,this._eventsCount=0}Ye.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)tv.call(e,n)&&t.push(sn?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Ye.prototype.listeners=function(t){var e=sn?sn+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};Ye.prototype.listenerCount=function(t){var e=sn?sn+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Ye.prototype.emit=function(t,e,n,s,r,a){var o=sn?sn+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Ye.prototype.on=function(t,e,n){return Hf(this,t,e,n,!1)};Ye.prototype.once=function(t,e,n){return Hf(this,t,e,n,!0)};Ye.prototype.removeListener=function(t,e,n,s){var r=sn?sn+t:t;if(!this._events[r])return this;if(!e)return ko(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&ko(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:ko(this,r)}return this};Ye.prototype.removeAllListeners=function(t){var e;return t?(e=sn?sn+t:t,this._events[e]&&ko(this,e)):(this._events=new Gr,this._eventsCount=0),this};Ye.prototype.off=Ye.prototype.removeListener;Ye.prototype.addListener=Ye.prototype.on;Ye.prefixed=sn;Ye.EventEmitter=Ye;Hh=Ye;var Ji={};Zi(Ji,"ConnectionType",()=>Si);Zi(Ji,"PeerErrorType",()=>Ce);Zi(Ji,"BaseConnectionErrorType",()=>Ih);Zi(Ji,"DataConnectionErrorType",()=>Gh);Zi(Ji,"SerializationType",()=>Ho);Zi(Ji,"SocketEventType",()=>Mi);Zi(Ji,"ServerMessageType",()=>qe);var Si=(function(i){return i.Data="data",i.Media="media",i})({}),Ce=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Ih=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Gh=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Ho=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Mi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),qe=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Gf="1.5.5",Lh=class extends Hh.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;let n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Gf),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Mt.log("Server message received:",r)}catch{Mt.log("Invalid server message",s.data);return}this.emit(Mi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Mt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Mi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Mt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Mt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:qe.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Mi.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},No=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===Si.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Mt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Mt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Mt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:qe.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Mt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Ih.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Mt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Ih.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Mt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Mt.log("Listening for data channel"),t.ondatachannel=a=>{Mt.log("Received data channel");let o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},Mt.log("Listening for remote stream"),t.ontrack=a=>{Mt.log("Received remote stream");let o=a.streams[0],c=r.getConnection(e,n);if(c.type===Si.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Mt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createOffer(this.connection.options.constraints);Mt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Mt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Si.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:qe.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Ce.WebRTC,s),Mt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(Ce.WebRTC,n),Mt.log("Failed to createOffer, ",n)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createAnswer();Mt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Mt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:qe.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Ce.WebRTC,s),Mt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(Ce.WebRTC,n),Mt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let n=this.connection.peerConnection,s=this.connection.provider;Mt.log("Setting remote description",e);let r=this;try{await n.setRemoteDescription(e),Mt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Ce.WebRTC,a),Mt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){Mt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Mt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Ce.WebRTC,e),Mt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Mt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Mt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Mt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},Oo=class extends Hh.EventEmitter{emitError(t,e){Mt.error("Error:",e),this.emit("error",new Dh(`${t}`,e))}},Dh=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},Fo=class extends Oo{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}},Oh,zr=class zr extends Fo{get type(){return Si.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||zr.ID_PREFIX+an.randomToken(),this._negotiator=new No(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Mt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Mt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Mt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,n=t.payload;switch(t.type){case qe.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case qe.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Mt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Mt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Oh=new WeakMap,qs(zr,Oh,zr.ID_PREFIX="mc_");var Bo=zr,kh=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Gf),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Mt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==an.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===an.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Mt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Fh,Bh,Yi=class Yi extends Fo{get type(){return Si.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Yi.ID_PREFIX+zf(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new No(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Mt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Mt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Mt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Gh.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case qe.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case qe.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Mt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Fh=new WeakMap,Bh=new WeakMap,qs(Yi,Fh,Yi.ID_PREFIX="dc_"),qs(Yi,Bh,Yi.MAX_BUFFERED_AMOUNT=8388608);var zo=Yi,Vr=class extends zo{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>zo.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Mt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Br=class extends Vr{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Uo,this.serialization=Ho.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=Zl(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];let s=Kx(n.data);this._handleDataMessage({data:s})}}_send(t,e){let n=Jl(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Mt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let n of e)this.send(n,!0)}},Uh=class extends Vr{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Ho.None}},Nh=class extends Vr{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let n=this.encoder.encode(this.stringify(t));if(n.byteLength>=an.chunkedMTU){this.emitError(Gh.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Ho.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var zh,Hr=class Hr extends Oo{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Uh,json:Nh,binary:Br,"binary-utf8":Br,default:Br},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:an.CLOUD_HOST,port:an.CLOUD_PORT,path:"/",key:Hr.DEFAULT_KEY,token:an.randomToken(),config:an.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==an.CLOUD_HOST?this._options.secure=an.isSecure():this._options.host==an.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Mt.setLogFunction(this._options.logFunction),Mt.logLevel=this._options.debug||0,this._api=new kh(e),this._socket=this._createServerConnection(),!an.supports.audioVideo&&!an.supports.data){this._delayedAbort(Ce.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!an.validateId(n)){this._delayedAbort(Ce.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ce.ServerError,s))}_createServerConnection(){let t=new Lh(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Mi.Message,e=>{this._handleMessage(e)}),t.on(Mi.Error,e=>{this._abort(Ce.SocketError,e)}),t.on(Mi.Disconnected,()=>{this.disconnected||(this.emitError(Ce.Network,"Lost connection to server."),this.disconnect())}),t.on(Mi.Close,()=>{this.disconnected||this._abort(Ce.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,n=t.payload,s=t.src;switch(e){case qe.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case qe.Error:this._abort(Ce.ServerError,n.msg);break;case qe.IdTaken:this._abort(Ce.UnavailableID,`ID "${this.id}" is taken`);break;case qe.InvalidKey:this._abort(Ce.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case qe.Leave:Mt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case qe.Expire:this.emitError(Ce.PeerUnavailable,`Could not connect to peer ${s}`);break;case qe.Offer:{let r=n.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Mt.warn(`Offer received for existing Connection ID:${r}`)),n.type===Si.Media){let c=new Bo(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===Si.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{Mt.warn(`Received malformed connection type:${n.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!n){Mt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):Mt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Mt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ce.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Mt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ce.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Mt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Bo(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Mt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let n=this._connections.get(t);if(!n)return null;for(let s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Mt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Mt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let n of e)n.close()}disconnect(){if(this.disconnected)return;let t=this.id;Mt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Mt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Mt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Ce.ServerError,e))}};zh=new WeakMap,qs(Hr,zh,Hr.DEFAULT_KEY="peerjs");var Wr=Hr;var Vf="edoracer-race/",Wf="edoracer-kart-",Vh=(()=>{try{if(window.RACER_RELAYS)return window.RACER_RELAYS;let i=localStorage.getItem("racer_relays");if(i)return JSON.parse(i)}catch{}return["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"]})(),nv={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.cloudflare.com:3478"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Xf=()=>Object.assign({debug:0,config:nv},window.RACER_PEER||{});function $f(i,t,e,n){let s=new TextEncoder,r=new TextDecoder,a=null,o=new Uint8Array(0),c=!1,l=!1,h=0,u=(...p)=>{let m=0;for(let v of p)m+=v.length;let x=new Uint8Array(m),y=0;for(let v of p)x.set(v,y),y+=v.length;return x},d=p=>{let m=s.encode(p),x=new Uint8Array(m.length+2);return x[0]=m.length>>8,x[1]=m.length&255,x.set(m,2),x},f=(p,m)=>{let x=[p],y=m.length;do{let v=y%128;y=Math.floor(y/128),y>0&&(v|=128),x.push(v)}while(y>0);return u(new Uint8Array(x),m)},g=()=>{l||(l=!0,clearInterval(h),n("close"))},_={pub(p,m){if(c&&!l)try{a.send(f(48,u(d(p),s.encode(m))))}catch{}},sub(p){if(c&&!l)try{a.send(f(130,u(new Uint8Array([0,1]),d(p),new Uint8Array([0]))))}catch{}},close(){if(!l){l=!0,clearInterval(h);try{c&&a.send(new Uint8Array([224,0])),a.close()}catch{}}}};try{a=new WebSocket(i,"mqtt")}catch{return setTimeout(g,0),_}return a.binaryType="arraybuffer",a.onopen=()=>{try{a.send(f(16,u(d("MQTT"),new Uint8Array([4,2|(e?4:0),0,30]),d(t),...e?[d(e[0]),d(e[1])]:[])))}catch{g()}},a.onmessage=p=>{for(o=u(o,new Uint8Array(p.data));!(o.length<2);){let m=1,x=0,y=1,v=!1;for(;y<o.length&&y<5;y++)if(x+=(o[y]&127)*m,m*=128,!(o[y]&128)){v=!0,y++;break}if(!v||o.length<y+x)break;let A=o[0],S=o.slice(y,y+x);if(o=o.slice(y+x),A>>4===2)if(S[1]===0)c=!0,h=setInterval(()=>{try{a.send(new Uint8Array([192,0]))}catch{}},12e3),n("open");else{try{a.close()}catch{}g()}else if(A>>4===3){let w=S[0]<<8|S[1];n("msg",r.decode(S.subarray(2,2+w)),r.decode(S.subarray(2+w+(A&6?2:0))))}}},a.onclose=g,a.onerror=g,_}var Xr=class{constructor(){this.handlers={},this.links=new Map,this.isHost=!1,this.pid=null,this.code=null,this.link=null,this.n=0,this.cleanup=[],this.via=""}on(t,e){(this.handlers[t]=this.handlers[t]||[]).push(e)}off(t){delete this.handlers[t]}emit(t,...e){(this.handlers[t]||[]).forEach(n=>n(...e))}host(t=0){this.isHost=!0,this.pid="h";let e=this.code=String(1e5+Math.floor(Math.random()*9e5)),n=!1,s=!1,r=0,a=0,o=u=>{let d="p"+ ++this.n;u.pid=d,this.links.set(d,u),u.onmsg=f=>this.emit("msg",f,d),u.onclose=()=>{this.links.get(d)===u&&(this.links.delete(d),this.emit("leave",d))},this.emit("join",d)},c=()=>{n||s||(a===1||r===1)&&(n=!0,this.emit("open",e))},l=Vf+e,h=[];for(let u of Vh){let d={},f=$f(u,"rch"+e+Math.random().toString(36).slice(2,8),[l+"/X",JSON.stringify({bye:1})],(g,_,p)=>{if(g==="open")f.sub(l+"/H"),a=1,c();else if(g==="msg"){let m;try{m=JSON.parse(p)}catch{return}if(!m||!m.from)return;let x=d[m.from];if(m.syn){f.pub(l+"/"+m.from,JSON.stringify({ack:1}));return}if(m.bye){x&&(delete d[m.from],x.onclose());return}x||(x=d[m.from]={relay:1,send:y=>f.pub(l+"/"+m.from,JSON.stringify({d:y})),close(){f.pub(l+"/"+m.from,JSON.stringify({bye:1})),delete d[m.from]}},o(x)),m.d&&x.onmsg(m.d)}else for(let m in d){let x=d[m];delete d[m],x.onclose()}});h.push(f)}this.cleanup.push(()=>{for(let u of h)u.pub(l+"/X",JSON.stringify({bye:1})),u.close()}),setTimeout(()=>{r||(r=2,c())},3500),setTimeout(()=>{!n&&!s&&(s=!0,this.emit("error","Weder die Umleitung noch der Vermittlungsdienst sind erreichbar. Pr\xFCfe deine Internetverbindung."))},12e3);try{let u=this.peer=new Wr(Wf+e,Xf());u.on("open",()=>{r=1,c()}),u.on("error",d=>{if(r!==1){if(d&&d.type==="unavailable-id"&&!n&&t<4){s=!0,this.close(!0),this.host(t+1);return}r=2,c()}}),u.on("disconnected",()=>{try{u.reconnect()}catch{}}),u.on("connection",d=>{let f={send:_=>{try{d.send(JSON.stringify(_))}catch{}},close(){try{d.close()}catch{}}},g=!1;d.on("open",()=>{g=!0,o(f)}),d.on("data",_=>{if(g)try{f.onmsg(typeof _=="string"?JSON.parse(_):_)}catch{}}),d.on("close",()=>g&&f.onclose()),d.on("error",()=>g&&f.onclose())})}catch{r=2,c()}}join(t){this.isHost=!1,this.code=t;let e=!1,n=(f,g)=>{if(e){try{f.close()}catch{}return}e=!0,this.link=f,this.via=g,f.onmsg=_=>this.emit("msg",_,"h"),f.onclose=()=>this.emit("closed"),this.emit("connected")},s=f=>{e||(e=!0,this.emit("error",f))},r=Vf+t,a="c"+Math.random().toString(36).slice(2,9),o=[],c=!1,l=0,h=()=>{if(!e){this.emit("status","Umleitung antwortet nicht, versuche die direkte Verbindung \u2026"),setTimeout(()=>s("Kein Spiel mit diesem Code gefunden \u2013 weder \xFCber die Umleitung noch direkt. Code pr\xFCfen oder ein anderes Netz versuchen."),9e3);try{let f=this.peer=new Wr(Xf());f.on("error",g=>s(g&&g.type==="peer-unavailable"?"Kein Spiel mit diesem Code gefunden.":"Keine Verbindung m\xF6glich. Pr\xFCfe deine Internetverbindung.")),f.on("open",()=>{let g=f.connect(Wf+t,{reliable:!0}),_=!1,p={send:m=>{try{g.send(JSON.stringify(m))}catch{}},close(){try{g.close()}catch{}}};g.on("open",()=>{_=!0,n(p,"direkt")}),g.on("data",m=>{if(_&&p.onmsg)try{p.onmsg(typeof m=="string"?JSON.parse(m):m)}catch{}}),g.on("close",()=>{_&&p.onclose&&p.onclose()}),g.on("error",()=>{_&&p.onclose&&p.onclose()})})}catch{s("Keine Verbindung m\xF6glich.")}}},u=0,d=()=>{if(!c){c=!0,clearTimeout(u);for(let f of o)try{f.close()}catch{}h()}};Vh.forEach((f,g)=>{let _=!1,p={relay:1,send:x=>m.pub(r+"/H",JSON.stringify({from:a,d:x})),close(){m.pub(r+"/H",JSON.stringify({from:a,bye:1})),m.close()}},m=$f(f,"rcc"+a+g,[r+"/H",JSON.stringify({from:a,bye:1})],(x,y,v)=>{if(x==="open"){if(c)return;m.sub(r+"/"+a),m.sub(r+"/X");let A=()=>{!_&&!c&&m.pub(r+"/H",JSON.stringify({from:a,syn:1}))};setTimeout(A,150),setTimeout(A,1200),setTimeout(A,2600),setTimeout(A,4200)}else if(x==="msg"){let A;try{A=JSON.parse(v)}catch{return}if(!A)return;if(A.ack){if(!_&&!c){_=!0,c=!0,clearTimeout(u);for(let S of o)if(S!==m)try{S.close()}catch{}n(p,"Umleitung")}return}if(!_)return;if(A.bye){m.close(),p.onclose&&p.onclose();return}A.d&&p.onmsg&&p.onmsg(A.d)}else _?p.onclose&&p.onclose():!c&&++l>=Vh.length&&d()});o.push(m)}),u=setTimeout(d,6e3),this.cleanup.push(()=>{for(let f of o)try{f.close()}catch{}})}send(t){if(this.isHost)for(let e of this.links.values())e.send(t);else this.link&&this.link.send(t)}sendTo(t,e){let n=this.links.get(t);n&&n.send(e)}relay(t,e){for(let[n,s]of this.links)n!==e&&s.send(t)}close(t){try{this.link&&this.link.close()}catch{}for(let e of this.links.values())try{e.close()}catch{}for(let e of this.cleanup)try{e()}catch{}this.cleanup=[];try{this.peer&&this.peer.destroy()}catch{}this.links.clear(),this.link=null,this.peer=null,t||(this.handlers={})}};var Le=(i,t=document)=>t.querySelector(i),rn=Xl,Wh=class{constructor(){this.touchMode=af(),this.settings=Object.assign({quality:this.touchMode?"mittel":"hoch",music:.5,sfx:.8,camDist:6.2,autoGas:!0,name:"",char:"rocco",kart:null,bindings:null},Xi("racer.settings",{})),this.settings.kart=We(this.settings.kart),this.settings.bindings=Gl(this.settings.bindings),ae.setBindings(this.settings.bindings),ie.setVolumes(this.settings.sfx,this.settings.music);let t=Le("#c");this.renderer=new dr({canvas:t,antialias:this.settings.quality!=="niedrig",powerPreference:"high-performance"}),this.renderer.toneMapping=El,this.renderer.toneMappingExposure=1.05,this.applyQuality(),vf(this.renderer),this.race=null,this.menuEl=Le("#menu"),this.acc=0,this.last=performance.now(),this._buildShowroom(),this._bindGlobal(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.title(),requestAnimationFrame(e=>this.loop(e))}applyQuality(){let t=this.settings.quality,e=window.devicePixelRatio||1;this.renderer.setPixelRatio(t==="niedrig"?Math.min(e,1):t==="mittel"?Math.min(e,1.5):Math.min(e,2)),this.renderer.shadowMap.enabled=t==="hoch",this.renderer.shadowMap.type=Sl}saveSettings(){wr("racer.settings",this.settings)}resize(){this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.showCam.aspect=window.innerWidth/window.innerHeight,this.showCam.updateProjectionMatrix()}_buildShowroom(){let t=this.show=new Zn;t.background=new vt(1053207),t.fog=new Rs(1053207,18,55),this.showCam=new Ae(40,1,.1,200),t.add(new Vi(12572415,2759232,1.2));let e=new Kn(16777215,2.6);e.position.set(5,8,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),t.add(e);let n=new Kn(16767392,1.4);n.position.set(-6,3,-6),t.add(n);let s=new Kn(12572415,1.2);s.position.set(6,2,-5),t.add(s);let r=new yt(new Qt(3.4,3.6,.35,48),new kt({color:2764085,metalness:.5,roughness:.35}));r.position.y=-.18,r.receiveShadow=!0,t.add(r);let a=new yt(new hn(3.45,.05,8,64),new te({color:15212586}));a.rotation.x=Math.PI/2,a.position.y=0,t.add(a);let o=new yt(new En(60,48),new kt({color:1382172,roughness:.55,metalness:.3}));o.rotation.x=-Math.PI/2,o.position.y=-.36,o.receiveShadow=!0,t.add(o);for(let u=0;u<6;u++){let d=new yt(new he(6,.12,.5),new te({color:16052712}));d.position.set(-12+u%3*12,9,-6+Math.floor(u/3)*10),t.add(d)}let c=(()=>{let u=document.createElement("canvas");u.width=256,u.height=32;let d=u.getContext("2d");for(let g=0;g<32;g++)for(let _=0;_<4;_++)d.fillStyle=(g+_)%2?"#1a1c22":"#d9d9d9",d.fillRect(g*8,_*8,8,8);let f=new Ps(u);return f.wrapS=Wn,f.repeat.set(6,1),f.colorSpace=Ee,f})(),l=new yt(new Fe(80,1.2),new te({map:c}));l.position.set(0,2.2,-16),t.add(l);let h=new yt(new Fe(80,20),new kt({color:1777189,roughness:.9}));h.position.set(0,8,-16.05),t.add(h),this.turn=new ye,t.add(this.turn),this.setShowKart(this.settings.char)}setShowKart(t,e=this.settings.kart){let n=t+JSON.stringify(e||{});if(this.showKartId===n)return;this.showKartId=n;let s=re.find(a=>a.id===t)||re[0];this.turn.traverse(a=>{a.geometry&&a.geometry.dispose()}),this.turn.clear();let r=Bs(s,1,e);r.root.scale.setScalar(1.25),r.root.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),this.turn.add(r.root)}renderShowroom(t){this._drag||(this.turn.rotation.y+=t*(this.showFocus?.18:.5));let e=performance.now()*2e-4,n=this.showFocus,s=n==="wheels"?[2.4,1.4,6.8,.5]:n==="wing"?[1.6,3,8.2,.9]:n?[1.6,2.3,8.6,.7]:[Math.sin(e)*1.2,2.4,7.8,.7];this._camT=this._camT||s.slice();for(let o=0;o<4;o++)this._camT[o]+=(s[o]-this._camT[o])*Math.min(1,t*4);this.showCam.position.set(this._camT[0],this._camT[1],this._camT[2]),this.showCam.lookAt(n?this.turn.position.x*.8:0,this._camT[3],0);let r=window.innerWidth>820,a=this.menuEl.querySelector(".garage");this.turn.position.x=r?a?2.9:2.2:0,this.turn.position.z=r?0:-1.5,this.renderer.setViewport(0,0,window.innerWidth,window.innerHeight),this.renderer.render(this.show,this.showCam)}loop(t){requestAnimationFrame(n=>this.loop(n));let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),this.race){let n=this.race,s=ae.read("any").pause;for(let a of n.locals)a.device!=="any"&&(s=s||ae.read(a.device).pause);if(this.locals0Pause(s)&&!n.ended&&this.menuEl.style.display==="none"&&!ae.capturing&&this.togglePause(),!n.paused||n.mode==="online"){this.acc+=e;let a=1/60,o=0;for(;this.acc>=a&&o<6;)n.update(a),this.acc-=a,o++;o>=6&&(this.acc=0)}this.race&&this.race.render(this.renderer,e),this.menuNav()}else this.renderShowroom(e),ae.pollCapture(),this.menuNav(),this.joinScreen&&this.joinScreen(e);ae.endFrame()}locals0Pause(t){let e=t&&!this._pPrev;return this._pPrev=t,e}menuNav(){if(this.joinScreen)return;let t=Le("#pause"),e=t.style.display==="flex"?t:this.menuEl.style.display!=="none"?this.menuEl:null;if(!e)return;let n=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],s=0,r=0;for(let A of n){let S=w=>A.buttons[w]&&A.buttons[w].pressed;Math.abs(A.axes[0]||0)>.6&&(s=Math.sign(A.axes[0])),Math.abs(A.axes[1]||0)>.6&&(r=Math.sign(A.axes[1])),S(12)&&(r=-1),S(13)&&(r=1),S(14)&&(s=-1),S(15)&&(s=1)}let a=this._navAx||[0,0];this._navAx=[s,r];let o=ae.pressed("ArrowUp")||r<0&&a[1]>=0,c=ae.pressed("ArrowDown")||r>0&&a[1]<=0,l=ae.pressed("ArrowLeft")||s<0&&a[0]>=0,h=ae.pressed("ArrowRight")||s>0&&a[0]<=0,u=this.padButtonEdge(0),d=this.padButtonEdge(1),f=ae.pressed("Escape")&&!this.race;if(ae.capturing||performance.now()<(this.navBlock||0)||!(o||c||l||h||u||d||f)||document.activeElement&&document.activeElement.tagName==="INPUT"&&!(u||d))return;let g=Array.from(e.querySelectorAll("button:not([disabled])")).filter(A=>A.offsetParent!==null);if(!g.length)return;let _=g.indexOf(document.activeElement);if(d||f){let A=e.querySelector("[data-back]");A&&A.click();return}if(u){_>=0?g[_].click():g[0].focus();return}if(_<0){(e.querySelector("button.primary:not([disabled])")||g[0]).focus();return}let p=g[_].getBoundingClientRect(),m=p.left+p.width/2,x=p.top+p.height/2,y=-1,v=1e9;g.forEach((A,S)=>{if(S===_)return;let w=A.getBoundingClientRect(),C=w.left+w.width/2,b=w.top+w.height/2,E=C-m,L=b-x,F=!1;if(o&&(F=L<-8),c&&(F=L>8),l&&(F=E<-8),h&&(F=E>8),!F)return;let B=o||c?Math.abs(L)+Math.abs(E)*2:Math.abs(E)+Math.abs(L)*2;B<v&&(v=B,y=S)}),y>=0&&(g[y].focus(),g[y].scrollIntoView({block:"nearest"}),ie.play("click",.6))}padButtonEdge(t){let n=(navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[]).some(r=>r.buttons[t]&&r.buttons[t].pressed);this._pb=this._pb||{};let s=n&&!this._pb[t];return this._pb[t]=n,s}_bindGlobal(){let t=Le("#menu");t.addEventListener("pointerdown",s=>{s.target===t&&!this.race&&(this._drag={x:s.clientX},t.setPointerCapture&&t.setPointerCapture(s.pointerId))}),t.addEventListener("pointermove",s=>{this._drag&&(this.turn.rotation.y+=(s.clientX-this._drag.x)*.012,this._drag.x=s.clientX)});let e=()=>{this._drag=null};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),Le("#fsBtn").addEventListener("click",()=>this.toggleFullscreen());let n=()=>{ie.init(),!this.race&&!this._menuMusic&&(this._menuMusic=!0,ie.startMusic("menu",112))};window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),document.querySelectorAll("#touch [data-t]").forEach(s=>{let r=s.dataset.t,a=c=>{c.preventDefault(),nn[r]=!0,s.classList.add("on"),r==="pause"&&this.togglePause()},o=c=>{c.preventDefault(),nn[r]=!1,s.classList.remove("on")};s.addEventListener("pointerdown",c=>{s.setPointerCapture&&s.setPointerCapture(c.pointerId),a(c)}),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.race&&!this.race.paused&&this.race.mode!=="online"&&this.togglePause()})}toggleFullscreen(){let t=document;if(!t.fullscreenElement&&!t.webkitFullscreenElement){let e=t.documentElement,n=e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen&&e.webkitRequestFullscreen();n&&n.then&&n.then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})}else(t.exitFullscreen||t.webkitExitFullscreen).call(t)}screen(t,e=""){this.joinScreen=null,this.menuEl.className="menu "+e,this.menuEl.innerHTML=t,this.menuEl.style.display="flex";let n=this.menuEl.querySelector("[autofocus]")||this.menuEl.querySelector("button.primary");n&&!this.touchMode&&setTimeout(()=>n.focus(),30),this.menuEl.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>ie.play("select",.8)))}on(t,e){this.menuEl.querySelectorAll(t).forEach(n=>n.addEventListener("click",s=>e(n,s)))}hideMenu(){this.menuEl.style.display="none",this.menuEl.innerHTML=""}title(){this.endRace(),this.mode=null,this.split=!1,this.gp=null,this.players=null,this.screen(`
      <div class="panel title">
        <div class="logo"><i class="lg-check"></i><span>RACER</span><small>Kart Grand Prix</small></div>
        <div class="col">
          <button class="btn primary" data-a="gp">${Rt("cup")}Grand Prix</button>
          <button class="btn" data-a="vs">${Rt("flag")}Einzelrennen</button>
          <button class="btn" data-a="tt">${Rt("watch")}Zeitfahren</button>
          <button class="btn" data-a="split">${Rt("pad")}Splitscreen<small>2\u20134 Spieler</small></button>
          <button class="btn" data-a="online">${Rt("globe")}Online mit Code</button>
          <div class="row2"><button class="btn ghost" data-a="garage">${Rt("wrench")}Garage</button><button class="btn ghost" data-a="settings">${Rt("gear")}Einstellungen</button></div>
        </div>
        <div class="hint">${this.touchMode?"Tipp: Querformat + Vollbild f\xFCr das beste Erlebnis":this.keyHint("kb")}</div>
      </div>`,"left"),this.on("[data-a]",t=>{let e=t.dataset.a;e==="gp"||e==="vs"||e==="tt"?(this.mode=e,this.pickChar(n=>{this.players=[{char:n,device:"any",name:this.settings.name||"Du",cfg:this.settings.kart}],e==="tt"?this.pickTrack(150):this.pickCC()})):e==="garage"?this.garage(this.settings.char,this.settings.kart,n=>{this.settings.kart=n,this.saveSettings(),this.title()},()=>this.title()):e==="split"?this.splitJoin():e==="online"?this.onlineMenu():e==="settings"&&this.settingsScreen()})}pickChar(t,e="Fahrer w\xE4hlen",n=()=>this.title()){let s=this.settings.char,r=a=>'<i class="bar"><b style="width:'+a*20+'%"></b></i>';this.screen(`
      <div class="panel wide">
        <h2>${e}</h2>
        <div class="chars">${re.map(a=>`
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
          ${[50,100,150].map(e=>`<button class="btn ${e===100?"primary":""}" data-cc="${e}">${xi[e].label}<small>${e===50?"Gem\xFCtlich":e===100?"Ausgewogen":"Volle Kanne"}</small></button>`).join("")}
        </div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.split?this.splitMode():this.title()),this.on("[data-cc]",e=>{this.cc=+e.dataset.cc,t?t(this.cc):this.mode==="gp"?this.pickCup():this.pickTrack(this.cc)})}pickCup(){let t=Xi("racer.cups",{});this.screen(`
      <div class="panel">
        <h2>Cup w\xE4hlen</h2>
        <div class="col">${Il.map(e=>`<button class="btn primary" data-cup="${e.id}">${Rt("cup")}${e.name}<small>${e.tracks.map(n=>Qn.find(s=>s.id===n).name).join(" \xB7 ")}${t[e.id+this.cc]?" \xB7 Bestes: "+t[e.id+this.cc]+".":""}</small></button>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.pickCC()),this.on("[data-cup]",e=>{let n=Il.find(s=>s.id===e.dataset.cup);this.gp={cup:n,idx:0,points:{},cc:this.cc,history:[]},this.startRace({mode:"gp",trackId:n.tracks[0],cc:this.cc})})}pickTrack(t,e){this.screen(`
      <div class="panel wide">
        <h2>Strecke w\xE4hlen ${this.mode==="tt"?"\xB7 Zeitfahren 150 ccm":""}</h2>
        <div class="tracks">${Qn.map(n=>{let s=ks[n.theme],r=Xi("racer.ghost2."+n.id+"."+t,null);return`<button class="card track" data-t="${n.id}" style="--a:${s.sky[0]};--b:${s.sky[2]}">
            <canvas width="200" height="120" data-map="${n.id}"></canvas>
            <div class="cn">${n.name}</div>
            <div class="cd">${this.mode==="tt"?r?"Rekord "+wn(r.time):"Noch kein Rekord":n.closed===!1?"Von Start bis Ziel":n.laps+" Runden"}</div>
            <span class="tag">${n.closed===!1?"Etappe":"Rundkurs"}</span>
          </button>`}).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll("[data-map]").forEach(n=>iv(n,Qn.find(s=>s.id===n.dataset.map))),this.on("[data-back]",()=>this.mode==="tt"?this.title():this.pickCC()),this.on("[data-t]",n=>e?e(n.dataset.t):this.startRace({mode:this.mode,trackId:n.dataset.t,cc:t}))}settingsScreen(){let t=this.settings,e=(n,s,r)=>`<div class="seg" data-key="${n}">${s.map((a,o)=>`<button class="btn sm ${t[n]===a?"on":""}" data-v="${a}">${r[o]}</button>`).join("")}</div>`;this.screen(`
      <div class="panel">
        <h2>Einstellungen</h2>
        <div class="form">
          <label>Grafik</label>${e("quality",["niedrig","mittel","hoch"],["Niedrig","Mittel","Hoch"])}
          <label>Kamera</label>${e("camDist",[5.2,6.2,7.6],["Nah","Normal","Weit"])}
          <label>Auto-Gas (Touch)</label>${e("autoGas",[!0,!1],["An","Aus"])}
          <label>Musik</label><input type="range" min="0" max="1" step="0.05" value="${t.music}" data-vol="music">
          <label>Effekte</label><input type="range" min="0" max="1" step="0.05" value="${t.sfx}" data-vol="sfx">
          <label>Name (Online)</label><input type="text" maxlength="14" value="${rn(t.name)}" placeholder="Dein Name" data-name>
        </div>
        <div class="keys">
          <b>Tastatur</b> ${this.keyHint("kb")}<br>
          <b>Controller</b> ${this.keyHint("pad")}<br>
          <b>Drift-Turbo</b> Drift halten + lenken \u2192 Funken blau \u2192 orange \u2192 lila, loslassen = Boost
        </div>
        <div class="row"><button class="btn" data-binds>${Rt("pad")}Tastenbelegung \xE4ndern</button><button class="btn primary" data-back>${Rt("check")}Fertig</button></div>
      </div>`,"left"),this.menuEl.querySelectorAll(".seg").forEach(n=>n.querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>{let r=n.dataset.key,a=s.dataset.v;a=a==="true"?!0:a==="false"?!1:isNaN(+a)?a:+a,t[r]=a,n.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===s)),r==="quality"&&(this.applyQuality(),this.resize()),this.saveSettings()}))),this.menuEl.querySelectorAll("[data-vol]").forEach(n=>n.addEventListener("input",()=>{t[n.dataset.vol]=+n.value,ie.setVolumes(t.sfx,t.music),this.saveSettings()})),Le("[data-name]",this.menuEl).addEventListener("input",n=>{t.name=n.target.value.trim(),this.saveSettings()}),this.on("[data-back]",()=>this.title()),this.on("[data-binds]",()=>this.bindScreen("kb",()=>this.settingsScreen()))}keyHint(t){let e=this.settings.bindings[t],n=s=>rn(e[s].map(Pr).slice(0,2).join("/")||"\u2013");return`Gas ${n("gas")} \xB7 Bremse ${n("brake")} \xB7 Lenken ${n("left")} ${n("right")} \xB7 Drift ${n("drift")} \xB7 Item ${n("item")} \xB7 Pause ${n("pause")}`}bindScreen(t,e){let n=this.settings.bindings,s=t==="pad",r=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[],a=s?r.length?"Erkannt: "+r.map(o=>rn(o.id.replace(/\(.*?\)/g,"").trim().slice(0,40))).join(", ")+" \xB7 gilt f\xFCr alle Controller":"Kein Controller erkannt \u2013 dr\xFCck eine Taste am Controller.":t==="kb"?"Gilt f\xFCr Einzelspieler, Online und das Men\xFC. Maustasten und Mausrad gehen auch.":"Gilt f\xFCr den Splitscreen. Beitreten mit Drift- oder Item-Taste.";this.screen(`
      <div class="panel wide binds">
        <h2>Tastenbelegung</h2>
        <div class="seg tabs">${Hl.map(([o,c])=>`<button class="btn sm ${o===t?"on":""}" data-prof="${o}">${c}</button>`).join("")}</div>
        <p class="hint">${a}</p>
        <div class="bgrid">${zl.map(([o,c])=>{let l=n[t][o];return`<div class="brow ${l.length?"":"missing"}"><span>${c}${l.length?"":" <small>\u2013 nicht belegt!</small>"}</span>${Array.from({length:_o},(h,u)=>`<button class="btn sm bind ${l[u]?"":"empty"}" data-bind="${o}:${u}">${l[u]?rn(Pr(l[u])):"+"}</button>`).join("")}</div>`}).join("")}</div>
        <p class="hint" data-msg>Feld anklicken, dann ${s?"Controller-Taste oder Stick":"Taste, Maustaste oder Mausrad"} dr\xFCcken \xB7 Esc = abbrechen \xB7 Entf = Feld leeren</p>
        <div class="row"><button class="btn ghost" data-reset>${Rt("reset")}Standard (${rn(Hl.find(o=>o[0]===t)[1])})</button><button class="btn primary" data-back>${Rt("check")}Fertig</button></div>
      </div>`,"left"),this.on("[data-prof]",o=>this.bindScreen(o.dataset.prof,e)),this.on("[data-back]",()=>{ae.cancelCapture(),e()}),this.on("[data-reset]",()=>{n[t]=yo(go[t]),ae.setBindings(n),this.saveSettings(),this.bindScreen(t,e)}),this.on("[data-bind]",o=>{if(ae.capturing)return;let[c,l]=o.dataset.bind.split(":"),h=+l;o.textContent=s?"Controller\u2026":"Dr\xFCcken\u2026",o.classList.add("wait"),ae.capture(s?"pad":"kb",u=>{this.navBlock=performance.now()+400;let d="";if(u!==null){let g=n[t][c];if(u==="")h<g.length&&g.splice(h,1);else{for(let[p,m]of zl){if(p===c)continue;let x=n[t][p].indexOf(u);x>=0&&(n[t][p].splice(x,1),d=`${Pr(u)} war bei \xAB${m}\xBB \u2013 dort entfernt.`)}let _=g.indexOf(u);_>=0&&g.splice(_,1),h<g.length?g[h]=u:g.push(u),g.length=Math.min(g.length,_o)}ae.setBindings(n),this.saveSettings()}if(this.bindScreen(t,e),d){let g=Le("[data-msg]",this.menuEl);g&&(g.textContent=d,g.classList.add("warn"))}let f=this.menuEl.querySelector(`[data-bind="${c}:${h}"]`);f&&!this.touchMode&&f.focus()})})}thumb(t,e,n){let s=t+JSON.stringify(e)+n;if(this._thumbs=this._thumbs||new Map,this._thumbs.has(s))return this._thumbs.get(s);if(!this._thumbScene){let _=this._thumbScene=new Zn;_.background=new vt(1382173),_.add(new Vi(14542591,3158844,1.4));let p=new Kn(16777215,2.4);p.position.set(4,6,5),_.add(p);let m=new yt(new En(4,32),new kt({color:2369327,roughness:.6}));m.rotation.x=-Math.PI/2,_.add(m),this._thumbCam=new Ae(32,16/10,.1,50)}let r=re.find(_=>_.id===t)||re[0],a=Bs(r,1,e);this._thumbScene.add(a.root);let o=this._thumbCam;n==="wheels"?(o.position.set(3.2,1.1,2.6),o.lookAt(0,.45,.35)):n==="wing"?(o.position.set(-2.8,2.2,-4),o.lookAt(0,.9,-.6)):(o.position.set(3.6,2.4,4.4),o.lookAt(0,.6,0));let c=this.renderer,l=192,h=120;c.setScissorTest(!1),c.setViewport(0,0,l,h),c.render(this._thumbScene,o);let u=document.createElement("canvas");u.width=l,u.height=h;let d=c.getPixelRatio(),f=c.domElement;u.getContext("2d").drawImage(f,0,f.height-h*d,l*d,h*d,0,0,l,h);let g=u.toDataURL("image/jpeg",.85);return this._thumbScene.remove(a.root),a.root.traverse(_=>{_.geometry&&_.geometry.dispose()}),this._thumbs.set(s,g),g}garage(t,e,n,s){let r=We(e),a=this._garageTab||"chassis",o=re.find(d=>d.id===t)||re[0],c=We(e),l={speed:"Tempo",accel:"Beschl.",handling:"Handling",weight:"Gewicht",offroad:"Gel\xE4nde"},h=d=>Object.keys(d).map(f=>`<em class="${d[f]>0?"up":"down"}">${l[f]} ${d[f]>0?"+":"\u2212"}${Math.abs(d[f])}</em>`).join("")||"<em>neutral</em>",u=()=>{this._garageTab=a,this.showFocus=a;let d=Tr(o,r),f=Tr(o,c),g=[["chassis","Chassis"],["wheels","R\xE4der"],["wing","Heck"],["paint","Farben"]],_;if(a==="paint"){let p=(m,x,y)=>`<div class="paintrow"><label>${x}</label><div class="paints">${Us.map(v=>`<button class="paint ${v.id==="auto"?"auto":""} ${r[m]===v.id?"sel":""}" data-pk="${m}" data-pv="${v.id}" style="--c:${v.id==="auto"?y:v.id};--c2:${y}" title="${v.id==="auto"?"Standard":v.name}"></button>`).join("")}</div></div>`;_=p("paint","Lack",o.color)+p("accent","Akzent",o.accent)+p("rim","Felgen",r.accent==="auto"?o.accent:r.accent)}else _=`<div class="parts">${Pn[a].map(p=>`<button class="card part ${r[a]===p.id?"sel":""}" data-part="${p.id}"><img alt="" src="${this.thumb(o.id,{...r,[a]:p.id},a)}"><div class="cn">${p.name}</div><div class="dl">${h(p.d)}</div></button>`).join("")}</div>`;this.screen(`
        <div class="panel wide garage">
          <h2>Garage <span class="sub">${o.name}</span></h2>
          <div class="seg tabs">${g.map(([p,m])=>`<button class="btn sm ${p===a?"on":""}" data-tab="${p}">${m}</button>`).join("")}</div>
          ${_}
          <div class="gstats">${rf.map(([p,m])=>{let x=d[p]-f[p];return`<label>${m}</label><i class="bar6"><b style="width:${d[p]/6*100}%"></b>${x?`<u class="${x>0?"up":"down"}">${x>0?"+":"\u2212"}${Math.abs(x)}</u>`:""}</i>`}).join("")}</div>
          <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button><button class="btn" data-rnd>${Rt("dice")}Zufall</button><button class="btn" data-std>${Rt("reset")}Standard</button><button class="btn primary" data-ok>${Rt("check")}\xDCbernehmen</button></div>
        </div>
        <div class="garage-hint">Kart mit der Maus oder dem Finger drehen</div>`,"left"),this.setShowKart(o.id,r),this.on("[data-tab]",p=>{a=p.dataset.tab,u()}),this.on("[data-part]",p=>{r={...r,[a]:p.dataset.part},u();let m=this.menuEl.querySelector(`[data-part="${p.dataset.part}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-pk]",p=>{r={...r,[p.dataset.pk]:p.dataset.pv},u();let m=this.menuEl.querySelector(`[data-pk="${p.dataset.pk}"][data-pv="${p.dataset.pv}"]`);m&&!this.touchMode&&m.focus()}),this.on("[data-rnd]",()=>{let p=m=>m[Math.floor(Math.random()*m.length)].id;r=We({chassis:p(Pn.chassis),wheels:p(Pn.wheels),wing:p(Pn.wing),paint:p(Us),accent:p(Us),rim:p(Us)}),u()}),this.on("[data-std]",()=>{r=We({}),u()}),this.on("[data-back]",()=>{this.showFocus=null,this.setShowKart(o.id,this.settings.kart),s()}),this.on("[data-ok]",()=>{this.showFocus=null,n(We(r))})};u()}splitJoin(t=!1){this.split=!0,this._jk||(this._jk=!0,window.addEventListener("keydown",c=>{this.joinScreen&&(c.code==="Space"||c.code==="Enter")&&c.preventDefault()},!0)),document.activeElement&&document.activeElement.blur(),(!t||!this.splitSlots)&&(this.splitSlots=[]);let e=this.splitSlots,n={kb1:"Tastatur links",kb2:"Tastatur rechts"},s=c=>n[c]||"Controller "+(+c.slice(2)+1);this.screen(`
      <div class="panel wide">
        <h2>Splitscreen \xB7 Spieler beitreten</h2>
        <p class="hint">Controller: <b>A</b> dr\xFCcken \xB7 Tastatur links: <b>${rn(ae.joinHint("kb1"))}</b> \xB7 Tastatur rechts: <b>${rn(ae.joinHint("kb2"))}</b><br>Fahrer mit Lenken links/rechts wechseln, mit Drift/Gas best\xE4tigen. \u{1F527} = Garage f\xFCr diesen Spieler.</p>
        <div class="slots">${[0,1,2,3].map(c=>`<div class="slot" data-s="${c}"><div class="sn">Spieler ${c+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div></div>`).join("")}</div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button><button class="btn primary" data-ok disabled>Weiter${Rt("arrowR")}</button></div>
      </div>`,"left");let r=()=>{[0,1,2,3].forEach(l=>{let h=this.menuEl.querySelector(`[data-s="${l}"]`),u=e[l];if(!u){h.className="slot",h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sc">Dr\xFCcke einen Knopf\u2026</div>`;return}let d=re[u.ci];h.className="slot joined"+(u.ready?" ready":""),h.style.setProperty("--c",d.color),h.innerHTML=`<div class="sn">Spieler ${l+1}</div><div class="sw"><button class="arr" data-l="${l}">${Rt("arrowL")}</button><span>${d.name}</span><button class="arr" data-r="${l}">${Rt("arrowR")}</button></div><div class="sd">${s(u.device)}</div><div class="sr">${u.ready?"\u2713 BEREIT":"Best\xE4tigen = bereit"}</div><div class="srow"><button class="btn sm" data-g="${l}" title="Garage">${Rt("wrench")}</button><button class="btn sm" data-x="${l}">${u.ready?"Nicht bereit":"Bereit"}</button></div>`});let c=e.length>=1&&e.every(l=>l.ready)&&e.length>=2;Le("[data-ok]",this.menuEl).disabled=!c,this.menuEl.querySelectorAll("[data-l]").forEach(l=>l.onclick=()=>o(+l.dataset.l,-1)),this.menuEl.querySelectorAll("[data-r]").forEach(l=>l.onclick=()=>o(+l.dataset.r,1)),this.menuEl.querySelectorAll("[data-x]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.x];h.ready=!h.ready,r()}),this.menuEl.querySelectorAll("[data-g]").forEach(l=>l.onclick=()=>{let h=e[+l.dataset.g];this.garage(re[h.ci].id,h.cfg,u=>{h.cfg=u,h.ready=!1,this.splitJoin(!0)},()=>this.splitJoin(!0))})},a=(c,l)=>e.some((h,u)=>u!==l&&h.ci===c),o=(c,l)=>{let h=e[c];if(!h||h.ready)return;let u=h.ci;do u=(u+l+re.length)%re.length;while(a(u,c));h.ci=u,this.setShowKart(re[u].id,h.cfg),r(),ie.play("click")};r(),this.on("[data-back]",()=>{this.split=!1,this.title()}),this.on("[data-ok]",()=>{this.players=e.map((c,l)=>({char:re[c.ci].id,device:c.device,name:"P"+(l+1),cfg:c.cfg})),this.splitMode()}),this.joinScreen=()=>{for(let c of ae.pollJoin()){if(e.find(h=>h.device===c)||e.length>=4)continue;let l=0;for(;a(l,-1);)l++;e.push({device:c,ci:l,ready:!1,wait:.25,cfg:e.length===0?We(this.settings.kart):We({})}),ie.play("select"),r()}e.forEach((c,l)=>{if(c.wait>0){c.wait-=1/60,ae.pollEdge(c.device);return}let h=ae.pollEdge(c.device);h.left&&o(l,-1),h.right&&o(l,1),h.ok&&!c.ready?(c.ready=!0,ie.play("select"),r()):h.back&&c.ready&&(c.ready=!1,r())}),e.length>=2&&e.every(c=>c.ready)&&ae.pressed("Space")===!1&&this.padButtonEdge(9)&&Le("[data-ok]",this.menuEl).click()}}splitMode(){this.screen(`
      <div class="panel">
        <h2>Splitscreen \xB7 ${this.players.length} Spieler</h2>
        <div class="col">
          <button class="btn primary" data-m="gp">${Rt("cup")}Grand Prix</button>
          <button class="btn" data-m="vs">${Rt("flag")}Einzelrennen</button>
        </div>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left"),this.on("[data-back]",()=>this.splitJoin(!0)),this.on("[data-m]",t=>{this.mode=t.dataset.m,this.pickCC()})}startRace(t){this.hideMenu(),this.endRace(),ie.init(),ie.stopMusic(),this._menuMusic=!1,ae.autoGas=this.touchMode&&this.settings.autoGas&&!this.split;let e=this.players||[{char:this.settings.char,device:"any",name:"Du",cfg:this.settings.kart}],n=null;if(t.mode==="gp"&&this.gp&&this.gp.idx>0){let r=this.gp.points;n=re.map(a=>a.id).sort((a,o)=>(r[a]||0)-(r[o]||0))}let s=this.split&&e.length>1;this.race=new So(this,{mode:t.mode,trackId:t.trackId,cc:t.cc,players:s?e:[e[0]],aiCount:t.mode==="tt"?0:8-(s?e.length:1),gridOrder:n,onEnd:r=>this.raceEnded(r),net:t.net,onlineKarts:t.onlineKarts,myPid:t.myPid}),this.lastRace=t,Le("#touch").style.display=this.touchMode&&!s?"block":"none",Le("#touch").classList.toggle("autogas",ae.autoGas),Le("#fsBtn").classList.add("inrace"),document.body.classList.add("racing")}endRace(){this.race&&(this.race.dispose(),this.race=null),Le("#touch").style.display="none",Le("#pause").style.display="none",Le("#fsBtn").classList.remove("inrace"),document.body.classList.remove("racing"),Object.keys(nn).forEach(t=>nn[t]=typeof nn[t]=="number"?0:!1)}togglePause(){let t=this.race;if(!t||t.ended)return;t.paused=!t.paused;let e=Le("#pause");if(!t.paused){e.style.display="none";return}e.style.display="flex";let n=t.mode==="online";e.innerHTML=`<div class="panel">
      <h2>Pause</h2>
      <div class="col">
        <button class="btn primary" data-p="go">${Rt("play")}Weiter</button>
        ${n?"":`<button class="btn" data-p="restart">${Rt("reset")}Neustart</button>`}
        <button class="btn" data-p="fs">${Rt("full")}Vollbild</button>
        <button class="btn ghost" data-p="menu">${n?Rt("close")+"Rennen verlassen":Rt("home")+"Hauptmen\xFC"}</button>
      </div>
      ${n?'<p class="hint">Online l\xE4uft das Rennen weiter.</p>':""}</div>`,setTimeout(()=>{let s=e.querySelector(".primary");s&&!this.touchMode&&s.focus()},30),e.querySelectorAll("[data-p]").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.p;if(ie.play("select"),r==="go")this.togglePause();else if(r==="fs")this.toggleFullscreen();else if(r==="restart"){let a=this.lastRace;this.startRace(a)}else r==="menu"&&(n?this.leaveOnline():(this.gp=null,this.split=!1,this.players=null,this.title()))}))}raceEnded(t){let e=this.race;Le("#touch").style.display="none",e.hudRoot.style.display="none",document.body.classList.remove("racing"),ie.stopEngines();let n=e.mode;if(n==="tt")return this.ttResults(t,e);if(n==="online")return this.onlineResults(t,e);n==="gp"&&t.forEach((o,c)=>{this.gp.points[o.char]=(this.gp.points[o.char]||0)+Ll[c],o.pts=Ll[c]});let s=t.map(o=>`<tr class="${o.local?"me":""}"><td class="rk r${Math.min(o.rank,4)}">${o.rank}.</td><td><i class="dot" style="background:${o.color}"></i>${rn(o.name)}${o.local&&this.split?" <small>("+rn(this.players[o.playerIndex].name)+")</small>":""}</td><td>${o.est?"~":""}${wn(o.time)}</td>${n==="gp"?`<td class="pts">+${o.pts}</td>`:""}</tr>`).join(""),r=n==="gp",a=r&&this.gp.idx>=this.gp.cup.tracks.length-1;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${s}</table>
        <div class="row">
          ${r?`<button class="btn primary" data-a="next">${a?Rt("cup")+"Siegerehrung":"Gesamtwertung"+Rt("arrowR")}</button>`:`<button class="btn primary" data-a="again">${Rt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button>`}
          <button class="btn ghost" data-a="menu">${Rt("home")}Men\xFC</button>
        </div>
      </div>`,"center"),this.on("[data-a]",o=>{let c=o.dataset.a;c==="again"?this.startRace(this.lastRace):c==="track"?(this.endRace(),this.pickTrack(this.cc)):c==="next"?this.gpStandings():(this.gp=null,this.split=!1,this.players=null,this.title())})}gpStandings(){let t=this.gp,e=t.idx>=t.cup.tracks.length-1,n=new Set((this.players||[]).map(a=>a.char)),s=re.map(a=>({c:a,p:t.points[a.id]||0})).sort((a,o)=>o.p-a.p),r=s.map((a,o)=>`<tr class="${n.has(a.c.id)?"me":""}"><td class="rk r${Math.min(o+1,4)}">${o+1}.</td><td><i class="dot" style="background:${a.c.color}"></i>${a.c.name}</td><td class="pts">${a.p}</td></tr>`).join("");if(e){let a=Math.min(...s.map((h,u)=>n.has(h.c.id)?u+1:99)),o=Xi("racer.cups",{}),c=t.cup.id+t.cc;(!o[c]||a<o[c])&&(o[c]=a,wr("racer.cups",o)),this.endRace(),this.setShowKart(s[0].c.id);let l=`<div class="podium p${Math.min(a,4)}">${Rt(a<=3?"cup":"flag")}<b>${a<=3?a+".":""}</b></div>`;ie.play(a<=3?"finish":"lose"),this.screen(`
        <div class="panel wide results">
          ${l}
          <h2>${t.cup.name} \xB7 ${xi[t.cc].label}</h2>
          <p class="big">${a<=3?`Du hast den ${a}. Platz geholt!`:`Platz ${a} \u2013 n\xE4chstes Mal klappt's!`}</p>
          <table class="res">${r}</table>
          <div class="row"><button class="btn primary" data-a="menu">${Rt("home")}Hauptmen\xFC</button></div>
        </div>`,"left"),this.on("[data-a]",()=>{this.gp=null,this.split=!1,this.players=null,this.title()});return}this.screen(`
      <div class="panel wide results">
        <h2>Gesamtwertung \xB7 Rennen ${t.idx+1}/${t.cup.tracks.length}</h2>
        <table class="res">${r}</table>
        <div class="row"><button class="btn primary" data-a="next">N\xE4chstes Rennen: ${Qn.find(a=>a.id===t.cup.tracks[t.idx+1]).name}${Rt("arrowR")}</button><button class="btn ghost" data-a="menu">${Rt("close")}Aufgeben</button></div>
      </div>`,"center"),this.on("[data-a]",a=>{a.dataset.a==="next"?(t.idx++,this.startRace({mode:"gp",trackId:t.cup.tracks[t.idx],cc:t.cc})):(this.gp=null,this.split=!1,this.players=null,this.title())})}ttResults(t,e){let n=(t.laps||[]).map((s,r)=>`<tr><td>Runde ${r+1}</td><td>${wn(s)}</td></tr>`).join("");this.screen(`
      <div class="panel results">
        <h2>${t.record?"Neuer Rekord!":"Zeitfahren beendet"}</h2>
        <p class="big">${wn(t.time)}</p>
        ${t.prev?`<p class="hint">Bisher: ${wn(t.prev)} (${t.time<t.prev?"\u2212":"+"}${Math.abs(t.time-t.prev).toFixed(3)} s)</p>`:""}
        <table class="res">${n}</table>
        <p class="hint">${t.record?"Dein Geist f\xE4hrt beim n\xE4chsten Versuch mit.":"Fahr gegen deinen Geist!"}</p>
        <div class="row"><button class="btn primary" data-a="again">${Rt("reset")}Nochmal</button><button class="btn" data-a="track">Andere Strecke</button><button class="btn ghost" data-a="menu">${Rt("home")}Men\xFC</button></div>
      </div>`,"center"),this.on("[data-a]",s=>{let r=s.dataset.a;r==="again"?this.startRace(this.lastRace):r==="track"?(this.endRace(),this.pickTrack(150)):this.title()})}onlineMenu(t){this.split=!1;let e=this.settings,n=re.find(o=>o.id===e.char)||re[0];this.setShowKart(n.id),this.screen(`
      <div class="panel">
        <h2>Online mit Code</h2>
        ${t?`<p class="err">${rn(t)}</p>`:""}
        <div class="form">
          <label>Dein Name</label><input type="text" maxlength="14" value="${rn(e.name)}" placeholder="Name" data-name>
          <label>Fahrer</label><button class="btn sm" data-char style="--c:${n.color}">${n.name} \xE4ndern</button>
        </div>
        <div class="col">
          <button class="btn primary" data-a="host">${Rt("plus")}Spiel erstellen</button>
          <div class="join"><input type="text" inputmode="numeric" maxlength="6" placeholder="6-stelliger Code" data-code><button class="btn" data-a="join">Beitreten</button></div>
        </div>
        <p class="hint">Bis zu 8 Fahrer. Freie Pl\xE4tze f\xFCllt der Host mit KI auf. Braucht Internet.</p>
        <div class="row"><button class="btn ghost" data-back>${Rt("back")}Zur\xFCck</button></div>
      </div>`,"left");let s=Le("[data-name]",this.menuEl);s.addEventListener("input",()=>{e.name=s.value.trim(),this.saveSettings()}),this.on("[data-char]",()=>this.pickChar(()=>this.onlineMenu(),"Fahrer w\xE4hlen",()=>this.onlineMenu())),this.on("[data-back]",()=>this.title());let r=()=>e.name||"Fahrer"+Math.floor(Math.random()*90+10);this.on('[data-a="host"]',()=>this.onlineHost(r()));let a=Le("[data-code]",this.menuEl);a.addEventListener("keydown",o=>{o.key==="Enter"&&this.menuEl.querySelector('[data-a="join"]').click()}),this.on('[data-a="join"]',()=>{let o=a.value.replace(/\D/g,"");if(o.length!==6){a.classList.add("bad");return}this.onlineJoin(o,r())})}_netCommon(t){t.on("error",e=>{this.leaveOnline(e)})}onlineHost(t){let e=this.net=new Xr;this.lobby={players:[{pid:"h",name:t,char:this.settings.char,cfg:this.settings.kart}],track:Qn[0].id,cc:100,fill:!0,inRace:!1},this.myPid="h",this._netCommon(e),this.screen('<div class="panel"><h2>Spiel wird erstellt\u2026</h2><p class="hint">Verbinde mit dem Online-Server</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>',"left"),this.on("[data-back]",()=>this.leaveOnline()),e.on("open",()=>this.lobbyScreen()),e.on("msg",(n,s)=>{if(n.t==="hello"){if(this.lobby.inRace){e.sendTo(s,{t:"busy"});return}if(this.lobby.players.length>=8){e.sendTo(s,{t:"full"});return}let r=n.char;this.lobby.players.some(a=>a.char===r)&&(r=(re.find(a=>!this.lobby.players.some(o=>o.char===a.id))||re[0]).id),this.lobby.players.push({pid:s,name:String(n.name).slice(0,14),char:r,cfg:We(n.cfg)}),e.sendTo(s,{t:"welcome",pid:s}),this.broadcastLobby()}else if(n.t==="char"){let r=this.lobby.players.find(a=>a.pid===s);r&&!this.lobby.players.some(a=>a.char===n.char&&a!==r)&&(r.char=n.char),r&&n.cfg&&(r.cfg=We(n.cfg)),this.broadcastLobby()}else n.t==="ready"?(this.readySet&&this.readySet.add(s),this.checkGo()):n.t==="st"?this.race&&this.race.onNet(n):n.t==="ev"&&(e.relay(n,s),this.race&&this.race.onNet(n))}),e.on("leave",n=>{let s=this.lobby.players.find(r=>r.pid===n);if(this.lobby.players=this.lobby.players.filter(r=>r.pid!==n),this.race&&this.race.mode==="online"&&s){let r={t:"left",kid:"k_"+n};this.race.onNet(r),e.send(r),this.readySet&&(this.readySet.delete(n),this.checkGo())}this.broadcastLobby()}),e.host()}broadcastLobby(){!this.net||!this.net.isHost||(this.net.send({t:"lobby",lobby:this.lobby}),!this.race&&this.inLobby&&this.lobbyScreen())}onlineJoin(t,e){let n=this.net=new Xr;this.lobby=null,this._netCommon(n),this.screen(`<div class="panel"><h2>Verbinde mit ${rn(t)}\u2026</h2><p class="hint st">Suche das Spiel \xFCber die Umleitung \u2026</p><div class="row"><button class="btn ghost" data-back>Abbrechen</button></div></div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),n.on("connected",()=>n.send({t:"hello",name:e,char:this.settings.char,cfg:this.settings.kart})),n.on("status",s=>{let r=this.menuEl.querySelector(".panel .hint.st");r&&(r.textContent=s)}),n.on("closed",()=>this.leaveOnline(this.race||this.inLobby?"Verbindung zum Host verloren.":"Verbindung getrennt.")),n.on("msg",s=>{s.t==="welcome"?this.myPid=s.pid:s.t==="busy"?this.leaveOnline("Das Rennen l\xE4uft schon. Warte, bis es vorbei ist."):s.t==="full"?this.leaveOnline("Das Spiel ist voll (8 Fahrer)."):s.t==="lobby"?(this.lobby=s.lobby,this.race||this.lobbyScreen()):s.t==="start"?this.onlineStartRace(s):s.t==="go"?this.race&&(this.race.goReceived=!0):s.t==="back"?(this.endRace(),this.lobbyScreen()):this.race&&this.race.onNet(s)}),n.join(t)}lobbyScreen(){this.endRace(),this.inLobby=!0;let t=this.lobby,e=this.net.isHost,n=t.players.find(r=>r.pid===this.myPid);n&&this.setShowKart(n.char,n.cfg||this.settings.kart);let s=t.fill?Math.max(0,8-t.players.length):0;this.screen(`
      <div class="panel wide">
        <h2>Lobby</h2>
        <div class="code">Code <b>${rn(this.net.code)}</b> <button class="btn sm" data-copy>${Rt("copy")}Kopieren</button></div>
        <div class="lobby">
          <div class="plist">${t.players.map(r=>{let a=re.find(o=>o.id===r.char)||re[0];return`<div class="pl ${r.pid===this.myPid?"me":""}"><i class="dot" style="background:${a.color}"></i>${rn(r.name)} <small>${a.name}${r.pid==="h"?" \xB7 Host":""}</small></div>`}).join("")}
            ${s?`<div class="pl ai">+ ${s} KI-Fahrer</div>`:""}</div>
          <div class="lset">
            <label>Strecke</label>
            <div class="seg">${Qn.map(r=>`<button class="btn sm ${t.track===r.id?"on":""}" data-tr="${r.id}" ${e?"":"disabled"}>${r.name}</button>`).join("")}</div>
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
      </div>`,"left"),this.on("[data-back]",()=>this.leaveOnline()),this.on("[data-copy]",()=>{try{navigator.clipboard.writeText(this.net.code)}catch{}}),e&&(this.on("[data-tr]",r=>{t.track=r.dataset.tr,this.broadcastLobby()}),this.on("[data-cc]",r=>{t.cc=+r.dataset.cc,this.broadcastLobby()}),this.on("[data-fill]",r=>{t.fill=r.dataset.fill==="1",this.broadcastLobby()}),this.on("[data-start]",()=>this.hostStartRace())),this.on("[data-mychar]",()=>{this.inLobby=!1,this.pickChar(r=>{if(e){let a=t.players.find(o=>o.pid==="h");t.players.some(o=>o.char===r&&o!==a)||(a.char=r),a.cfg=this.settings.kart,this.inLobby=!0,this.broadcastLobby(),this.lobbyScreen()}else this.net.send({t:"char",char:r,cfg:this.settings.kart}),this.inLobby=!0,this.lobbyScreen()},"Fahrer w\xE4hlen",()=>{this.inLobby=!0,this.lobbyScreen()})})}hostStartRace(){let t=this.lobby,e=t.players.map(o=>({kid:"k_"+o.pid,char:o.char,name:o.name,owner:o.pid,cfg:We(o.cfg)}));if(t.fill){let o=new Set(e.map(c=>c.char));re.filter(c=>!o.has(c.id)).slice(0,8-e.length).forEach((c,l)=>e.push({kid:"ai"+l,char:c.id,name:c.name,owner:"ai",cfg:oo()}))}let n=e.filter(o=>o.owner==="ai"),s=e.filter(o=>o.owner!=="ai").sort(()=>Math.random()-.5),r=n.concat(s),a={t:"start",track:t.track,cc:t.cc,karts:r};t.inRace=!0,this.net.send(a),this.readySet=new Set,this.onlineStartRace(a),clearTimeout(this.goTimer),this.goTimer=setTimeout(()=>this.sendGo(),9e3),this.checkGo()}checkGo(){if(!this.net||!this.net.isHost||!this.readySet||!this.race)return;this.lobby.players.filter(e=>e.pid!=="h").map(e=>e.pid).every(e=>this.readySet.has(e))&&this.sendGo()}sendGo(){clearTimeout(this.goTimer),!(!this.race||this.race.goReceived)&&(this.net.send({t:"go"}),this.race.goReceived=!0,this.readySet=null)}onlineStartRace(t){this.inLobby=!1,this.mode="online",this.startRace({mode:"online",trackId:t.track,cc:t.cc,net:this.net,onlineKarts:t.karts,myPid:this.myPid}),this.net.isHost||this.net.send({t:"ready"})}onlineResults(t,e){let n=t.map(r=>`<tr class="${r.local?"me":""}"><td class="rk r${Math.min(r.rank,4)}">${r.rank}.</td><td><i class="dot" style="background:${r.color}"></i>${rn(r.name)}${r.human?"":" <small>KI</small>"}</td><td>${r.est?"~":""}${wn(r.time)}</td></tr>`).join(""),s=this.net&&this.net.isHost;this.screen(`
      <div class="panel wide results">
        <h2>Ergebnis \xB7 ${e.def.name}</h2>
        <table class="res">${n}</table>
        <div class="row">${s?'<button class="btn primary" data-a="lobby">Zur\xFCck zur Lobby</button>':'<span class="hint">Warte, bis der Host zur\xFCck in die Lobby geht\u2026</span>'}<button class="btn ghost" data-a="leave">${Rt("close")}Verlassen</button></div>
      </div>`,"center"),this.on('[data-a="lobby"]',()=>{this.lobby.inRace=!1,this.net.send({t:"back"}),this.lobbyScreen(),this.broadcastLobby()}),this.on('[data-a="leave"]',()=>this.leaveOnline())}leaveOnline(t){if(this._leaving)return;this._leaving=!0;let e=this.net;this.net=null,this.inLobby=!1,e&&e.close(),this.endRace(),this._leaving=!1,t?this.onlineMenu(t):this.title()}};function iv(i,t){let e=i.getContext("2d"),n=t.points,s=n.map(v=>v[0]),r=n.map(v=>v[1]),a=Math.min(...s),o=Math.max(...s),c=Math.min(...r),l=Math.max(...r),h=Math.min(170/(o-a),95/(l-c)),u=(200-(o-a)*h)/2,d=(120-(l-c)*h)/2,f=v=>[u+(v[0]-a)*h,120-(d+(v[1]-c)*h)],g=n.length,_=t.closed!==!1,p=v=>n[_?(v+g)%g:Math.max(0,Math.min(g-1,v))];e.lineJoin="round",e.lineCap="round";let m=()=>{e.beginPath();let v=_?g:g-1;for(let A=0;A<=v*8;A++){let S=Math.floor(A/8),w=A%8/8,C=p(S-1),b=p(S),E=p(S+1),L=p(S+2),F=(N,z,j,Z)=>.5*(2*z+(-N+j)*w+(2*N-5*z+4*j-Z)*w*w+(-N+3*z-3*j+Z)*w*w*w),[B,I]=f([F(C[0],b[0],E[0],L[0]),F(C[1],b[1],E[1],L[1])]);A?e.lineTo(B,I):e.moveTo(B,I)}_&&e.closePath()};e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=9,m(),e.stroke(),e.strokeStyle="#fff",e.lineWidth=5,m(),e.stroke();let[x,y]=f(n[0]);if(e.fillStyle="#e8202a",e.beginPath(),e.arc(x,y,5,0,Math.PI*2),e.fill(),!_){let[v,A]=f(n[g-1]);for(let S=0;S<2;S++)for(let w=0;w<2;w++)e.fillStyle=(S+w)%2?"#111":"#fff",e.fillRect(v-5+S*5,A-5+w*5,5,5)}}window.addEventListener("DOMContentLoaded",()=>{try{document.fonts&&document.fonts.load('40px "Russo One"')}catch{}window.__AIDriver=$i,window.__Input=ae,window.__Audio=ie;try{window.__game=new Wh}catch(i){document.body.innerHTML='<div style="color:#fff;padding:30px;font-family:sans-serif">WebGL konnte nicht gestartet werden: '+i.message+"</div>",console.error(i)}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
