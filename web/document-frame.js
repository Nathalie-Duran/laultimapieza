(() => {
  if(window.top!==window.self)return;
  const frame=document.getElementById('site-document-frame').content;
  document.body.prepend(frame.querySelector('#site-menu'));
  document.body.append(frame.querySelector('#site-footer'));
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';sheet.href='/site-frame.css';document.head.append(sheet);
  for(const src of ['/auth-client.js','/site-frame.js','/marketing-medicion.js']){
    const script=document.createElement('script');script.async=false;script.src=src;document.head.append(script);
  }
})();
