(() => {
  'use strict';
  let letterOpen=false;
  const letter=()=>document.querySelector('.mansion-letter');
  function openLetter(paper,focus) {
    if(!paper)return;
    letterOpen=true;
    paper.open=true;
    if(focus)paper.querySelector('summary').focus();
    if(focus)paper.scrollIntoView({block:'start'});
  }
  document.addEventListener('click',event=>{
    const paper=letter();
    if(!paper)return;
    if(event.target.closest('[data-mansion-letter]'))openLetter(paper,true);
  });
  document.addEventListener('toggle',event=>{
    if(event.target.matches?.('.mansion-letter'))letterOpen=event.target.open;
  },true);
  let previous;
  function restore(){
    const paper=letter();
    if(paper===previous)return;
    previous=paper;
    if(!paper)return;
    if(letterOpen||new URLSearchParams(location.search).get('carta')==='1')openLetter(paper,false);
  }
  const main=document.querySelector('main');
  if(main)new MutationObserver(restore).observe(main,{childList:true,subtree:true});
  restore();
})();
