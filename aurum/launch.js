'use strict';
const el=id=>document.getElementById(id);
const showGuide=new URLSearchParams(location.search).get('pasang')==='1';
if(showGuide){
  // A regular shortcut should also launch the app, without returning to this guide.
  history.replaceState(null,'',location.pathname);
  el('guide').hidden=false;
  el('how').hidden=true;
  el('message').textContent='';
  el('open').className='alt';
  let prompt;
  window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault();
    prompt=e;
    el('install').hidden=false;
  });
  el('install').onclick=async()=>{
    if(!prompt)return;
    const current=prompt;
    prompt=null;
    el('install').hidden=true;
    try{await current.prompt()}catch{el('message').textContent='Gunakan menu Chrome untuk memasang ikon.'}
  };
  window.addEventListener('appinstalled',()=>{
    el('install').hidden=true;
    el('message').textContent='Aurum sudah terpasang.';
  });
}else{
  const launch=setTimeout(()=>location.replace(el('open').href),850);
  for(const event of ['click','focus','pointerdown'])el('how').addEventListener(event,()=>clearTimeout(launch));
  el('open').addEventListener('click',()=>clearTimeout(launch));
}
