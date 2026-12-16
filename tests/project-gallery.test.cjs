const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
function setup(){
 const buttons=['Tous','IA & Data','Web','Mobile'].map(value=>({dataset:{filter:value},attributes:{},addEventListener(type,fn){this.click=fn;},setAttribute(k,v){this.attributes[k]=v;}}));
 let Gallery;
 const context={URL,HTMLElement:class{},document:{currentScript:{src:'https://ouma-bg.github.io/projects.js'},querySelectorAll:()=>buttons},customElements:{define(name,cls){Gallery=cls;}},escapeSkill:s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;'),skillVisual:()=>'',icon:()=>''};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('projects-data.js','utf8')+';this.projects=portfolioProjects;',context);
 vm.runInContext(fs.readFileSync('projects.js','utf8'),context);
 const gallery=new Gallery(),track={innerHTML:''};gallery.querySelector=()=>track;gallery.closest=()=>({classList:{add(){}}});gallery.connectedCallback();
 return {gallery,track,buttons,projects:context.projects};
}
test('all project cards have accessible clickable covers and titles',()=>{
 const {track,projects}=setup();
 assert.equal((track.innerHTML.match(/role="listitem"/g)||[]).length,projects.length);
 assert.equal((track.innerHTML.match(/class="project-capture" href="https:/g)||[]).length,projects.length);
 for(const project of projects)assert.ok(track.innerHTML.includes(project.name));
});
test('private repositories use public demonstration links instead of inaccessible source links',()=>{
 const {track,projects}=setup();
 for(const project of projects.filter(p=>p.sourceVisibility==='private')){
  assert.ok(!track.innerHTML.includes(`href="${project.github}"`));
  assert.ok(track.innerHTML.includes(`href="${project.linkedinPostUrl}"`));
 }
 assert.ok(track.innerHTML.includes('Code source privé'));
});
test('category filters update cards and selected filter state',()=>{
 const {gallery,track,buttons}=setup();buttons[3].click();
 assert.equal(buttons[3].attributes['aria-pressed'],'true');
 assert.equal(buttons[0].attributes['aria-pressed'],'false');
 assert.ok(gallery.filtered.length>0);
 assert.ok(gallery.filtered.every(p=>(p.categories||[p.category]).includes('Mobile')));
 assert.ok(!track.innerHTML.includes('Talents Associate'));
});
