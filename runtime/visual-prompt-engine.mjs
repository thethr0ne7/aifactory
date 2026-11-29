/* Local deterministic prompt planning; no I/O, no provider calls. */
export function selectVisualTemplate(input, catalog) {
 const supported=new Set(["image-prompt","image-keyframe","image-edit-plan","visual-concept"]);
 if(!input||!supported.has(input.intent))return {eligible:false,reason:"non-image-prompt intent"};
 const templates=catalog.templates;
 if(input.templateId){const t=templates.find(x=>x.id===input.templateId);return t?{eligible:true,choices:[t.id]}:{eligible:true,choices:[],reason:"unknown template ID"}}
 const normalize=x=>String(x??"").trim().toLowerCase();
 const cat=normalize(input.category),styles=Array.isArray(input.styles)?input.styles.map(normalize):[],scenes=Array.isArray(input.scenes)?input.scenes.map(normalize):[];
 const scored=templates.filter(t=>!cat||normalize(t.category)===cat).map(t=>({id:t.id,score:t.styles.filter(x=>styles.includes(normalize(x))).length*2+t.scenes.filter(x=>scenes.includes(normalize(x))).length})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 if(!cat&&!styles.length&&!scenes.length)return {eligible:true,choices:[],reason:"clarify output category"};
 if(!scored.length||(!cat&&scored[0].score===0))return {eligible:true,choices:[],reason:"no matching category or tags"};
 return {eligible:true,choices:scored.filter(t=>t.score===scored[0].score).slice(0,3).map(t=>t.id)};
}

export function buildVisualPrompt(input,catalog) {
 const selection=selectVisualTemplate(input,catalog);
 if(!selection.eligible||selection.choices.length!==1)return {status:"NEEDS_SELECTION",...selection};
 const t=catalog.templates.find(t=>t.id===selection.choices[0]);
 const fields=["subject","composition","style","text","format","constraints"];
 const missing=fields.filter(k=>typeof input[k]!=="string"||!input[k].trim());
 if(missing.length)return {status:"NEEDS_BRIEF",missing,templateId:t.id};
 const labels=input.language==="ru"?["Сюжет и задача","Композиция","Стиль и материалы","Текст","Формат","Ограничения"]:["Subject and task","Composition","Style and materials","Text","Format","Constraints"];
 return {status:"PROMPT_READY",templateId:t.id,exampleCaseIds:t.exampleCases,source:catalog.source,prompt:fields.map((k,i)=>labels[i]+": "+input[k].trim()).join("\n"),guidance:t.guidance.en,pitfalls:t.pitfalls.en,rendered:false};
}
