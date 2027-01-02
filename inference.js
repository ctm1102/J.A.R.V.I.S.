"use strict";
// Dedicated worker. No vault handles or cloud credentials are passed to this worker.
let generator, TextStreamer;
self.onmessage=async ({data})=>{
 try {
  if (!generator) {
   postMessage({stage:"추론 엔진 준비 중"});
   const lib=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js");
   lib.env.allowLocalModels=false;
   lib.env.backends.onnx.wasm.numThreads=1;
   TextStreamer=lib.TextStreamer;
   generator=await lib.pipeline("text-generation","onnx-community/Qwen3-0.6B-ONNX",{
     device:"wasm",dtype:"q8",progress_callback:p=>{
       if(p.status==="progress"&&p.file.endsWith(".onnx"))postMessage({stage:"Qwen 다운로드 · "+Math.round(p.progress)+"%"});
     }
   });
  }
  postMessage({stage:"답변 생성 중"});
  let text="";
  const streamer=new TextStreamer(generator.tokenizer,{skip_prompt:true,skip_special_tokens:true,callback_function:chunk=>{text+=chunk;postMessage({partial:text})}});
  const prompt=generator.tokenizer.apply_chat_template(data.messages,{tokenize:false,add_generation_prompt:true,enable_thinking:false});
  const out=await generator(prompt,{max_new_tokens:Math.min(data.limit||256,384),repetition_penalty:1.08,do_sample:false,return_full_text:false,streamer});
  const generated=out[0].generated_text;
  const result=text.trim()||(typeof generated==="string"?generated:generated.at(-1).content).trim();
  if(!result)throw Error("empty output");
  postMessage({result});
 } catch(e){postMessage({error:String(e.message||e).slice(0,280)})}
};
