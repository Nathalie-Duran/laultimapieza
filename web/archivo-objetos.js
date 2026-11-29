(() => {
  'use strict';
  const motifs=[
    [/negativ|fotograma|pel[ií]cula|diapositiva/i,6],
    [/foto|postal|retrato|instant[aá]nea/i,0],
    [/croquis|plano|mapa|itinerario|cartograf|trazado/i,2],
    [/bobina|grabaci[oó]n|casete|cassette|carrete|cinta/i,3],
    [/carta\b|sobre\b|correspondencia|telegrama/i,4],
    [/billete|boleto|resguardo|tal[oó]n|entrada numerada/i,5],
    [/calco|impronta|carboncillo|boceto/i,7],
    [/estela|relieve|losa|arenisca|piedra|dintel/i,8],
    [/engranaje|rueda dentada|pi[nñ][oó]n|relojer[ií]a/i,9],
    [/herbario|helecho|hoja seca|hoja prensada/i,10],
    [/micr[oó]fono|entrevista|testimonio|locuci[oó]n/i,11],
    [/cuaderno|libro|diario|registro manuscrito/i,1]
  ];
  const formats={audio:'audio',visual:'lamina',web:'web',ledger:'registro',testimony:'testimonio',text:'documento'};
  function materialPhoto(caseId,id,index){
    if(!id)return null;
    const specific=window.ArteDeEvidencias?.(caseId,id,index);
    if(specific)return specific;
    if(String(id).startsWith('anexo-'))return null;
    const art=caseId===3?window.TrenArte:caseId===4?window.RadioArte:null;
    return art?.objeto('material',id,index)||null;
  }
  function thumbnail(item,caseId,index){
    const src=item.canCollect!==false&&materialPhoto(caseId,item.id,index);
    if(src)return picture(src,'inventario-miniatura');
    const image=document.createElement('span');
    image.className='archivo-objeto';
    image.setAttribute('aria-hidden','true');
    const motif=motifs.find(([pattern])=>pattern.test(item.label||'')) ||
      motifs.find(([pattern])=>pattern.test(String(item.id||'').replace(/[-_]/g,' ')));
    if(motif){
      const cell=motif[1];
      image.style.setProperty('--archivo-x',(cell%4)*100/3+'%');
      image.style.setProperty('--archivo-y',Math.floor(cell/4)*50+'%');
    }else{
      const kind=formats[item.kind]||'documento';
      image.classList.add('archivo-formato');
      image.style.backgroundImage='url("/prueba-'+kind+'.webp")';
    }
    return image;
  }
  function picture(src, className) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.className = className;
    img.decoding = 'async';
    return img;
  }

  function routeStop(slot, index, current, view) {
    const control = slot.firstElementChild;
    if (!control || !view) return;
    const title = document.createElement('strong');
    title.textContent = control.textContent;
    const progress = document.createElement('small');
    progress.textContent = index === current ? 'En curso' : index < current ? 'Investigada' : 'Por descubrir';
    const text = document.createElement('span');
    text.append(title, progress);
    control.replaceChildren(picture(view, 'sala-route-photo'), text);
  }

  const desksByCase = new Map();
  function registerDesk(caseId,config) {
    const {prefix,phases} = config;
    const items = new Set(config.objects);
    const scene = index => phases[index] && '/' + prefix + '-escena-' + (index + 1) + '.webp';
    const object = id => items.has(id) ? '/' + prefix + '-objeto-' + id + '.webp' : null;

    function toolThumbnail(action, id, index) {
      if (action === 'decision') {
        const sign = document.createElement('span');
        sign.className = 'sala-tool-sign';
        sign.setAttribute('aria-hidden', 'true');
        sign.textContent = phases[index]?.sign || '✎';
        return sign;
      }
      const image = action === 'material' ? object(id) : scene(index) || scene(4);
      return image ? picture(image, 'mansion-find-photo') : null;
    }
    function openBag(summary, body, room, count, role) {
      const name = document.createElement('strong');
      name.textContent = config.bag;
      const tally = document.createElement('span');
      tally.textContent = count + (count === 1 ? ' objeto guardado' : ' objetos guardados');
      summary.replaceChildren(name, tally);
      const location = document.createElement('section');
      location.className = 'sala-inventory-room';
      const portrait = scene(room.index);
      if (portrait) location.append(picture(portrait, 'sala-room-photo'));
      const controls = document.createElement('div');
      controls.className = 'sala-room-controls';
      const title = document.createElement('h3');
      title.textContent = room.place;
      controls.append(title);
      if (!room.visited) {
        const hint = document.createElement('p');
        hint.textContent = role === 'A' || role === 'B'
          ? 'Explora esta sala para recoger los objetos de tu carpeta.'
          : 'Explora esta sala para recoger los objetos de las dos carpetas.';
        controls.append(hint);
      }
      location.append(controls);
      body.append(location);
      return controls;
    }
    function thumbnail(item) {
      const image = item.canCollect === false ? null : object(item.id);
      return image ? picture(image,'sala-item-photo') : null;
    }
    const theme = Object.freeze({
      route:config.route, opening:config.opening, objectsTitle:config.objectsTitle, openingPhoto:config.openingPhoto,
      action:index=>phases[index]?.action, toolThumbnail, routeStop:(slot,index,current)=>routeStop(slot,index,current,scene(index)), openBag, thumbnail
    });
    desksByCase.set(caseId,theme);
    window.EscenasDeCaso ||= {};
    window.EscenasDeCaso[caseId] = scene;
    return theme;
  }

  const desks=[
    [2,'hotel-investigacion'],[4,'tren-radio-investigacion'],[12,'valdemar-investigaciones'],
    [24,'ruta-expediciones'],[36,'tercer-jugador-investigaciones'],[48,'ra-excavaciones']
  ];
  const assets=new URL('.',document.currentScript.src);
  const version=new URL(document.currentScript.src).search;
  const loads=new Map();
  function load(name,style){
    const path=name+(style?'.css':'.js')+version;
    if(!loads.has(path)){
      const pending=new Promise((resolve,reject)=>{
        const asset=document.createElement(style?'link':'script');
        if(style){asset.rel='stylesheet';asset.href=new URL(path,assets).href;}
        else asset.src=new URL(path,assets).href;
        asset.onload=resolve;
        asset.onerror=()=>{
          asset.remove();loads.delete(path);
          reject(new Error('No se ha podido cargar la mesa de investigación. Vuelve a abrir el juego.'));
        };
        document.head.append(asset);
      });
      loads.set(path,pending);
    }
    return loads.get(path);
  }
  function open(caseId){
    if(caseId<2||caseId>48)return;
    const [,name]=desks.find(([last])=>caseId<=last);
    const sheets=[name],scripts=[name];
    if(caseId===2){sheets.push('hotel-cuaderno');scripts.push('hotel-cuaderno');}
    if(caseId===3||caseId===4){sheets.push('tren-radio-fuentes');scripts.push('tren-radio-fuentes');}
    if(caseId>=5&&caseId<=12){
      const evidence=caseId===11?'valdemar-rifa':'valdemar-evidencias';
      sheets.push(evidence);scripts.push(evidence);
    }
    if(caseId===7){
      sheets.push('fotoclub-sala','fotoclub-archivo','fotoclub-mesa');
      scripts.push('fotoclub-sala','fotoclub-mesa');
    }
    if(caseId===8){
      sheets.push('jardin-sala','jardin-archivo','jardin-mesa');
      scripts.push('jardin-sala','jardin-mesa');
    }
    if(caseId===9){
      sheets.push('herencias-sala','herencias-archivo','herencias-mesa');
      scripts.push('herencias-sala','herencias-mesa');
    }
    if(caseId===10){
      sheets.push('banquete-sala','banquete-archivo','banquete-mesa');
      scripts.push('banquete-sala','banquete-mesa');
    }
    if(caseId===11 || caseId===12){
      const room=caseId===11?'club-sala':'oficina-sala';
      sheets.push('sala-ilustrada',room);scripts.push(room);
    }
    if(caseId===12)sheets.push('oficina-evidencias');
    if(caseId>=25&&caseId<=36)scripts.push('tercer-jugador-evidencias');
    const resources=Promise.all([...sheets.map(file=>load(file,true)),...scripts.map(file=>load(file,false))]);
    return caseId===12 ? resources.then(()=>load('oficina-evidencias',false)) : resources;
  }
  window.ArchivoObjetos=Object.freeze({thumbnail,materialPhoto,routeStop,open,registerDesk,desk:id=>desksByCase.get(id)});
})();
