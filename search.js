const field=document.querySelector('input'), topic=document.querySelector('select'), notes=[...document.querySelectorAll('.note')];
function clean(s){return s.toLowerCase().replace(/¹/g,'1').replace(/[^a-z0-9]+/g,' ').trim()}
function filter(){
 let n=0;
 for(const note of notes){
  const words=clean(note.textContent+' '+note.dataset.keywords);
  const show=(!topic.value||note.dataset.topics.split(' ').includes(topic.value))&&clean(field.value).split(' ').every(w=>words.includes(w));
  note.hidden=!show;if(show)n++;
 }
 document.querySelector('.count').textContent='('+n+')';
 document.querySelector('#empty').hidden=n!==0;
}
field.addEventListener('input',filter);topic.addEventListener('change',filter);
document.querySelector('#empty button').onclick=()=>{field.value='';topic.value='';filter();field.focus()};
window.addEventListener('pageshow',filter);filter();
