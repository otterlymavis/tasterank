import {generateRoast,PROVIDERS} from './ai-roast-core.mjs';
import {decodeResult} from './ai-roast-result-code.mjs';

const assetBase=new URL('.',import.meta.url);
const words={
 en:{providerLabel:'AI provider',custom:'Other model ID',customLabel:'Model ID',modelHint:'Use a text-generation model available to your API key.',workspace:'Workspace ID (optional)',workspaceHint:'For Anthropic keys that require a workspace.',workspaceError:'Check the workspace ID.',routing:'OpenRouter forwards the ranking to the model provider it routes to.',switched:'Provider changed; key cleared.',title:'A personal AI roast · optional',intro:'Let your chosen AI read your whole ranking and write one connected personal roast.',privacy:'Your ranking and artist details go directly to {recipient}. Your API key stays in this tab’s memory; it is never saved or added to a share link. {recipient}’s quota, billing and data terms apply.',key:'API key',get:'Get an API key',model:'Model',go:'Generate personal roast',busy:'Reading your whole ranking…',cancel:'Cancel',clear:'Clear key',copy:'Copy roast',copied:'Copied',copyFail:'Could not copy. Select the comment and copy it manually.',note:'AI can make mistakes. This comment stays in this tab and is never added to the result link. To share it, choose “+ AI roast” in the share card above, or copy it.',access:'{recipient} rejected this request. Check the key, API permissions, model access and region.',quota:'Your {recipient} quota or rate limit was reached. Check your usage before trying again.',provider:'{recipient} is unavailable. Try again later.',network:'Could not reach {recipient}. Check your connection and browser restrictions.',timeout:'Generation timed out. You can try again; {recipient} may have already counted the request.',blocked:'{recipient} did not return a usable roast. Try another generation or model.',incomplete:'The answer was cut off. Try again or choose another model.',empty:'{recipient} returned an empty or invalid answer. Try again.',ranking:'Could not load the complete ranking. Reload this page.',keyError:'Enter a valid API key.',modelError:'Choose a supported text model.',cancelled:'Cancelled. {recipient} may have already counted the request.',cleared:'Key cleared.'},
 zh:{providerLabel:'AI 服务商',custom:'其他模型 ID',customLabel:'模型 ID',modelHint:'填写你的 Key 有权限使用的文本生成模型。',workspace:'Workspace ID（可选）',workspaceHint:'仅适用于需要指定工作区的 Anthropic Key。',workspaceError:'请检查 Workspace ID。',routing:'OpenRouter 会把排名转发给所选模型的实际服务商。',switched:'已切换服务商，Key 已清除。',title:'生成 AI 锐评 · 可选',intro:'让你选的 AI 看完整份排名，写一段真正针对你的锐评。',privacy:'排名和人物资料会直接发给 {recipient}。API Key 只留在当前页面内存，不保存，也不会放进分享链接。使用你自己的 {recipient} 额度，可能产生费用，并适用 {recipient} 的数据条款。',key:'API Key',get:'获取 API Key',model:'模型',go:'生成一段专属锐评',busy:'正在琢磨你的整份排名…',cancel:'取消生成',clear:'清除 Key',copy:'复制锐评',copied:'已复制',copyFail:'复制失败，请选中文字手动复制。',note:'AI 可能说错。这段锐评只留在当前页面，不会写进结果链接。想分享，在上方分享卡片选“结果 + AI 锐评”，或点“复制锐评”。',access:'{recipient} 拒绝了请求。请检查 Key、API 权限、模型权限和地区支持。',quota:'你的 {recipient} 额度或请求频率已达上限，请先检查用量。',provider:'{recipient} 暂时不可用，请稍后再试。',network:'连接不到 {recipient}，请检查网络和浏览器限制。',timeout:'生成超时，可以重试；{recipient} 可能已经计算这次用量。',blocked:'{recipient} 没有返回可用的锐评，可以重试或换个模型。',incomplete:'回答被截断了，请重试或换个模型。',empty:'{recipient} 返回的内容为空或无法使用，请重试。',ranking:'无法读取完整排名，请刷新页面。',keyError:'请填写有效的 API Key。',modelError:'请选择支持的 文本模型。',cancelled:'已取消，{recipient} 可能已经计算这次用量。',cleared:'Key 已清除。'},
 zht:{providerLabel:'AI 服務商',custom:'其他模型 ID',customLabel:'模型 ID',modelHint:'填寫你的 Key 有權限使用的文字生成模型。',workspace:'Workspace ID（可選）',workspaceHint:'僅適用於需要指定工作區的 Anthropic Key。',workspaceError:'請檢查 Workspace ID。',routing:'OpenRouter 會把排名轉傳給所選模型的實際服務商。',switched:'已切換服務商，Key 已清除。',title:'生成 AI 銳評 · 可選',intro:'讓你選的 AI 看完整份排名，寫一段真正針對你的銳評。',privacy:'排名和人物資料會直接傳給 {recipient}。API Key 只留在目前頁面的記憶體，不儲存，也不會放進分享連結。使用你自己的 {recipient} 額度，可能產生費用，並適用 {recipient} 的資料條款。',key:'API Key',get:'取得 API Key',model:'模型',go:'生成一段專屬銳評',busy:'正在琢磨你的整份排名…',cancel:'取消生成',clear:'清除 Key',copy:'複製銳評',copied:'已複製',copyFail:'複製失敗，請選取文字手動複製。',note:'AI 可能說錯。這段銳評只留在目前頁面，不會寫進結果連結。想分享，在上方分享卡片選「結果 + AI 銳評」，或點「複製銳評」。',access:'{recipient} 拒絕了請求。請檢查 Key、API 權限、模型權限和地區支援。',quota:'你的 {recipient} 額度或請求頻率已達上限，請先檢查用量。',provider:'{recipient} 暫時無法使用，請稍後再試。',network:'無法連線至 {recipient}，請檢查網路和瀏覽器限制。',timeout:'生成逾時，可以重試；{recipient} 可能已經計算這次用量。',blocked:'{recipient} 沒有傳回可用的銳評，可以重試或換個模型。',incomplete:'回答被截斷了，請重試或換個模型。',empty:'{recipient} 傳回的內容為空或無法使用，請重試。',ranking:'無法讀取完整排名，請重新整理頁面。',keyError:'請填寫有效的 API Key。',modelError:'請選擇支援的 文本模型。',cancelled:'已取消，{recipient} 可能已經計算這次用量。',cleared:'Key 已清除。'}
};
const styleWords={
 en:{label:'Writing style',roast:'Roast · sharper and personal',literal:'Direct · clear analysis'},
 zh:{label:'写法',roast:'开损 · 犀利一点',literal:'直说 · 认真分析'},
 zht:{label:'寫法',roast:'開損 · 犀利一點',literal:'直說 · 認真分析'}
};
const el=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
let active=null;
// Tells the result page's share card which personal roast is on screen (null: none).
const announce=text=>window.dispatchEvent(new CustomEvent('larperai:ai-roast',{detail:{text}}));
function mount(host,code,lang){
 const w=words[lang],result=decodeResult(code);if(!result||result.ranking.length<2)return;
 const panel=el('section',null,{class:'ai-roast',id:'ai-roast','aria-label':w.title});
 const provider=el('select',null,{id:'ai-roast-provider'});
 for(const [id,p] of Object.entries(PROVIDERS))provider.append(el('option',p.name,{value:id}));
 const recipientText=text=>text.replaceAll('{recipient}',PROVIDERS[provider.value].recipient);
 const details=el('details'),summary=el('summary',w.title),privacy=el('small',null,{id:'ai-roast-privacy'}),routing=el('small',w.routing);
 details.append(summary,el('p',w.intro),privacy,routing);
 const keyLabel=el('label',w.key,{for:'ai-roast-key'}),key=el('input',null,{id:'ai-roast-key',type:'password',autocomplete:'off',autocapitalize:'none',spellcheck:'false','aria-describedby':'ai-roast-privacy'});
 const link=el('a',w.get,{href:PROVIDERS.gemini.keys,target:'_blank',rel:'noopener noreferrer'});
 const modelLabel=el('label',w.model,{for:'ai-roast-model'}),model=el('select',null,{id:'ai-roast-model'});
 const styleLabel=el('label',styleWords[lang].label,{for:'ai-roast-style'}),style=el('select',null,{id:'ai-roast-style'});
 style.append(el('option',styleWords[lang].roast,{value:'roast'}),el('option',styleWords[lang].literal,{value:'literal'}));
 const customWrap=el('div'),customModel=el('input',null,{id:'ai-roast-custom',type:'text',maxlength:'200',autocomplete:'off',spellcheck:'false','aria-describedby':'ai-roast-model-hint'});
 customWrap.append(el('label',w.customLabel,{for:'ai-roast-custom'}),customModel,el('small',w.modelHint,{id:'ai-roast-model-hint'}));customWrap.hidden=true;
 const workspaceWrap=el('div'),workspace=el('input',null,{id:'ai-roast-workspace',type:'text',maxlength:'100',autocomplete:'off',spellcheck:'false'});
 workspaceWrap.append(el('label',w.workspace,{for:'ai-roast-workspace'}),workspace,el('small',w.workspaceHint));
 const actions=el('div',null,{class:'ai-actions'}),go=el('button',w.go,{type:'submit',class:'ai-primary'}),cancel=el('button',w.cancel,{type:'button'}),clear=el('button',w.clear,{type:'button'});
 cancel.hidden=true;actions.append(go,cancel,clear);
 const form=el('form');form.append(el('label',w.providerLabel,{for:'ai-roast-provider'}),provider,keyLabel,key,link,modelLabel,model,customWrap,workspaceWrap,styleLabel,style,actions);
 const status=el('p',null,{role:'status','aria-live':'polite'}),output=el('p',null,{class:'ai-output',tabindex:'-1'}),note=el('small',w.note),copy=el('button',w.copy,{type:'button'});
 output.hidden=note.hidden=copy.hidden=true;details.append(form,status,output,note,copy);panel.append(details);host.after(panel);
 let controller=null,disposed=false;
 const setBusy=b=>{go.disabled=b;provider.disabled=b;model.disabled=b;customModel.disabled=b;workspace.disabled=b;style.disabled=b;key.disabled=b;cancel.hidden=!b;go.textContent=b?w.busy:w.go;};
 const message=(text,error=false)=>{status.textContent=recipientText(text);status.className=error?'ai-error':'';};
 const updateProvider=()=>{
  const config=PROVIDERS[provider.value];key.value='';workspace.value='';customModel.value='';customWrap.hidden=true;
  model.replaceChildren(...config.models.map(id=>el('option',id,{value:id})),el('option',w.custom,{value:'custom'}));
  keyLabel.textContent=config.name+' '+w.key;link.href=config.keys;privacy.textContent=recipientText(w.privacy);
  routing.hidden=provider.value!=='openrouter';workspaceWrap.hidden=provider.value!=='anthropic';
  output.textContent='';output.hidden=note.hidden=copy.hidden=true;announce(null);
 };
 updateProvider();
 provider.addEventListener('change',()=>{updateProvider();message(w.switched);});
 model.addEventListener('change',()=>{customWrap.hidden=model.value!=='custom';if(!customWrap.hidden)customModel.focus();});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(controller)return;
  if(!key.value.trim()){message(w.keyError,true);key.focus();return;}
  const selectedModel=(model.value==='custom'?customModel.value:model.value).trim();
  if(!selectedModel){message(w.modelError,true);customModel.focus();return;}
  const requestProvider=provider.value,requestWorkspace=workspace.value.trim(),requestKey=key.value;controller=new AbortController();const current=controller;let timedOut=false;
  const timer=setTimeout(()=>{timedOut=true;current.abort();},requestProvider==='openai'?300000:90000);setBusy(true);message(w.busy);
  try{
   const [list,evidence]=await Promise.all([
    fetch(new URL(`lists/${result.category}/${result.slug}.json`,assetBase),{signal:current.signal}).then(r=>{if(!r.ok)throw Error('ranking');return r.json();}),
    fetch(new URL('ai-roast-evidence.json',assetBase),{signal:current.signal}).then(r=>{if(!r.ok)throw Error('ranking');return r.json();})
   ]);
   const ranking=result.ranking.map(p=>{const person=list.people.find(x=>x.id===p.id);if(!person)throw Error('ranking');return {id:p.id,rank:p.rank,name:lang==='en'?person.name:lang==='zht'?(person.nameHant||person.nameZh||person.name):(person.nameZh||person.name),description:person.description,knownFor:person.knownFor,...evidence[`${result.category}:${p.id}`]};});
   const text=await generateRoast({key:requestKey,provider:requestProvider,model:selectedModel,workspace:requestWorkspace,ranking,category:result.category,lang,style:style.value,signal:current.signal});
   if(disposed||current.signal.aborted)return;
   output.textContent=text;output.hidden=note.hidden=copy.hidden=false;announce(text);copy.textContent=w.copy;message('');output.focus();
  }catch(error){if(!disposed)message(current.signal.aborted?(timedOut?w.timeout:w.cancelled):w[error.code==='key'?'keyError':error.code==='model'?'modelError':error.code==='workspace'?'workspaceError':error.code||error.message]||w.network,true);}
  finally{clearTimeout(timer);if(controller===current)controller=null;if(!disposed)setBusy(false);}
 });
 cancel.addEventListener('click',()=>controller?.abort());
 clear.addEventListener('click',()=>{controller?.abort();key.value='';message(w.cleared);});
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.textContent);copy.textContent=w.copied;}catch{message(w.copyFail,true);}});
 return {panel,dispose(){disposed=true;controller?.abort();key.value='';panel.remove();announce(null);}};
}
function sync(){
 const url=new URL(location.href),match=url.pathname.match(/^(.*?)(?:\/(zh|zh-hant))?\/r\/?$/);
 const code=url.searchParams.get('d'),identity=match&&code?url.pathname+'?d='+code:null;
 if(active&&(active.identity!==identity||!active.panel.isConnected)){active.dispose();active=null;}
 if(!identity||active)return;
 const host=document.querySelector('#roast')||document.querySelector('main > div');
 if(!host||!document.querySelector('main h1'))return;
 const lang=match[2]==='zh-hant'?'zht':match[2]==='zh'?'zh':'en';
 const instance=mount(host,code,lang);if(instance)active={...instance,identity};
}
// The static export and Next's result component can both load this module.
// Keep one observer/form even when their cache-versioned URLs differ.
if(!document.documentElement.hasAttribute('data-ai-roast-runtime')){
document.documentElement.setAttribute('data-ai-roast-runtime','');
if(!document.querySelector('link[data-ai-roast]')){const css=el('link',null,{rel:'stylesheet',href:new URL('ai-roast.css',assetBase).href,'data-ai-roast':''});document.head.append(css);}
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true});
window.addEventListener('popstate',sync);
window.addEventListener('pagehide',()=>{active?.dispose();active=null;});
window.addEventListener('pageshow',sync);sync();
}
