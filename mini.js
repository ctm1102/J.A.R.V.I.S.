"use strict";
const JarvisMini=(()=>{
 let cache;
 const clean=t=>t.normalize("NFKC").toLowerCase().replace(/[^가-힣a-z0-9]/g,"");
 function load(m,buffer){
  const H=m.width,D=m.dim,V=m.vocab.length;
  const raw=new Int8Array(buffer);let pos=0;
  const [W,E,R,O,S,B]=[D*H,V*H,H*H,H*V,H*V,V].map((n,i)=>{
   const data=Float32Array.from(raw.subarray(pos,pos+n),a=>a*m.scales[i]);pos+=n;return data;
  });
  if(pos!==raw.length||m.version!==2)throw Error("모델 버전 오류");
  function decode(input,example){
   const x=new Float32Array(D),s=clean(input);
   for(let n=1;n<=3;n++)for(let i=0;i<=s.length-n;i++){
    let h=0;for(let j=0;j<n;j++)h=(h*131+s.charCodeAt(i+j))%(D-2);
    x[h]+=n===1?1:1.6;
   }
   const norm=Math.hypot(...x)||1;
   for(let i=0;i<D;i++)x[i]/=norm;
   x[D-1-Number(example)]=.55;
   const q=new Float32Array(H),skip=new Float32Array(V);
   for(let i=0;i<D;i++)if(x[i])for(let j=0;j<H;j++)q[j]+=x[i]*W[i*H+j];
   for(let i=0;i<H;i++)for(let j=0;j<V;j++)skip[j]+=q[i]*S[i*V+j];
   let hidden=new Float32Array(H),previous=0,words=[],min=1;
   for(let step=0;step<38;step++){
    const next=new Float32Array(H);
    for(let j=0;j<H;j++){
     let a=q[j]+E[previous*H+j];
     for(let i=0;i<H;i++)a+=hidden[i]*R[i*H+j];
     next[j]=Math.tanh(a);
    }
    hidden=next;
    const logits=B.slice();
    for(let j=0;j<V;j++)logits[j]+=skip[j]/(1+step);
    for(let i=0;i<H;i++)for(let j=0;j<V;j++)logits[j]+=hidden[i]*O[i*V+j];
    const top=Math.max(...logits);previous=logits.indexOf(top);
    min=Math.min(min,1/logits.reduce((a,z)=>a+Math.exp(z-top),0));
    if(previous===1)return {text:words.join(" "),min};
    if(!previous)break;
    words.push(m.vocab[previous]);
   }
   return {text:"",min:0};
  }
  function respond(input,prior,profile){
   let s=clean(input);
   if(s.startsWith("자비스")&&s.length>5&&!s.startsWith("자비스가뭐"))s=s.slice(3);
   const example=/예시|예제|사례|예를|예로|예좀|실제코드|샘플/.test(s);
   const personal=a=>/^(내|나|난)/.test(a);
   const normalized=s.replace(/^(야)?제(?=이름|호칭|목표|꿈|경험|관심사|프로젝트|취미|실력|코딩)/,"내")
      .replace(/(나는|내가|난|나)누군(지|가|데)/g,"$1누구").replace(/(내|나의)(소개|정보|프로필)/g,"내이름")
      .replace(/(광속으로|빛이)(진공에서)?(1|일)년(동안)?(이동한|가는|간|나아간)거리/g,"광년")
      .replace(/(너의|네|너|자비스의)이름(은|이)?/g,"너는누구").replace(/나의이름|제이름/g,"내이름")
      .replace(/(내가|제가)사는행성/g,"우리가사는행성").replace(/(내|내가.{0,8})장래희망/g,"내목표");
   // Prefer personal intent over the generic introduction, then the final specific concept.
   const orbitalForce=/(?:태양|지구|달|행성|별).*(?:태양|지구|달|행성|별).*(?:사이|서로).*(?:당기|작용하|끌어).*힘/.test(normalized);
   const hits=m.anchors.filter(a=>normalized.includes(a));
   const specific=hits.filter(a=>!hits.some(b=>b.length>a.length&&b.includes(a)));
   const recent=(a,b)=>normalized.lastIndexOf(b)-normalized.lastIndexOf(a)||b.length-a.length;
   let topic=specific.filter(personal).sort(recent)[0]||(orbitalForce?"중력":specific.sort(recent)[0]);
   if(!topic&&prior&&m.anchors.includes(prior)&&(example||/^(다시|설명|그게뭐|원리|정의)/.test(s))&&s.length<18)topic=prior;
   if(!topic||s.length>90||/오늘날씨|주가|번역해|코드짜|만들어줘|삭제해|뉴스|실행해|계산해|계산좀|수치로|비밀번호|비번|인증번호/.test(s))
    return {text:"아직 그 요청은 배운 범위를 벗어나요. ‘커널이 뭐야?’ 또는 ‘삼체 문제 예시’처럼 한 가지 개념을 물어보세요."};
   if(/차이|비교|다른점|어떻게달라/.test(s)&&specific.length===2&&!specific.some(personal)){
    const parts=specific.sort(recent).reverse().map(k=>decode(k,false));
    if(parts.every(x=>x.min>=.55&&x.text&&!x.text.includes("{"))&&parts[0].text!==parts[1].text)
     return {text:parts.map(x=>x.text).join("\n"),topic};
   }
   const out=decode(topic,example);
   if(!out.text||out.min<.55)return {text:"예측이 불확실해요. 핵심 개념 하나로 짧게 물어봐 주세요."};
   const fields={name:profile.name,title:profile.honorific,experience:profile.experience,interests:profile.interests.join(", "),goals:profile.goals};
   if(!/^(내|나|난)/.test(topic)&&out.text.includes("{"))return {text:"질문을 조금 더 구체적으로 적어 주세요."};
   const text=out.text.replace(/\{([a-z]+)\} */g,(_,k)=>fields[k]||"미등록");
   return {text,topic};
  }
  return {decode,respond};
 }
 async function get(){
  if(!cache)cache=Promise.all(["mini.json","mini.bin"].map(async path=>{
   const r=await fetch(path+"?v=31",{redirect:"error",credentials:"omit"});
   if(!r.ok)throw Error("자체 모델을 읽을 수 없습니다.");
   return path.endsWith("json")?r.json():r.arrayBuffer();
  })).then(([m,w])=>load(m,w)).catch(e=>{cache=null;throw e});
  return cache;
 }
 return {get,load};
})();
if(typeof module!=="undefined")module.exports=JarvisMini;
