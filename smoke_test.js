/* Minimal DOM/canvas test harness for render logic and filter events */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.value='';this.style={};this.clientWidth=850;this.clientHeight=270;this.hidden=false;this.offsetWidth=180;this.offsetHeight=100;}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els}
 setAttribute(){}
 insertAdjacentHTML(pos,html){this.children.push({innerHTML:html})}
 add(option){this.children.push(option)}
 click(){if(this.onclick)this.onclick()}
 getContext(){return new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)})}
}
const targets=Object.fromEntries(['#content','#tooltip','#page-title','#page-sub','#nav','#filter-fields','#selection-status','#reset','#export'].map(x=>[x,new Element()]));
const document={querySelector:s=>targets[s],createElement:t=>new Element(t)};
const context={document,window:{scrollTo(){}},Option:class{constructor(text,value){this.text=text;this.value=value}},ResizeObserver:class{observe(){}disconnect(){}},devicePixelRatio:1,innerWidth:1440,innerHeight:1000,console,URL,Blob,setTimeout};
vm.createContext(context);vm.runInContext(fs.readFileSync('data.js','utf8'),context);vm.runInContext(fs.readFileSync('app.js','utf8'),context);
const nav=()=>targets['#nav'].children;
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.children??[]).flatMap(x=>all(x,p))];
const check=()=>{let k=all(targets['#content'],x=>x.className==='kpi');assert.equal(k.length,6);return k.map(x=>x.innerHTML)};
console.log('overview',check());assert(check()[0].includes('109.85M'));assert(check()[1].includes('12.56M'));
let year=targets['#filter-fields'].children[0].children[1];year.value='2024';year.onchange();assert(targets['#selection-status'].textContent.includes('56,721'));
targets['#reset'].click();
for(let i=1;i<6;i++){nav()[i].click();console.log(targets['#page-title'].textContent,check().map(x=>x.match(/class="value".*?>(.*?)<\/div>/)?.[1]));}
nav()[2].click();all(targets['#content'],x=>x.className==='drill')[0].click();assert(targets['#page-title'].textContent.startsWith('Product detail'));check();
nav()[1].click();all(targets['#content'],x=>x.className==='barrow')[0].click();assert(targets['#page-title'].textContent.startsWith('Territory detail'));check();
console.log('Passed dashboard render, filters, all pages and drill-through tests');
