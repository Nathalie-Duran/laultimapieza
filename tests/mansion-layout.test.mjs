import test from 'node:test';
import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {promisify} from 'node:util';
import {createApp} from '../server.mjs';
import {createMansionRules} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

const chrome='/usr/bin/google-chrome';
test('Los seis mundos y la guía de archivo caben a 390 y 1440 píxeles',
  {skip:!existsSync(chrome),timeout:50000},async()=>{
    const edition=structuredClone(mansionFixture);
    edition.rooms[0][0]=edition.levels[0].room='vestibulo';
    const trial=edition.levels[0],choices=['ciervo','cuervo','búho','lobo'].map(value=>({value,label:value}));
    trial.controls=choices.map((_,i)=>({id:'escudo'+(i+1),type:'select',role:i<2?'B':'A',options:choices}));
    trial.contributions={A:{objective:'Coloca III y IV.',controlIds:['escudo3','escudo4']},
      B:{objective:'Coloca I y II.',controlIds:['escudo1','escudo2']}};
    trial.solution=Object.fromEntries(trial.controls.map((field,i)=>[field.id,choices[i].value]));
    const rules=createMansionRules(edition),record={};
    rules.startMansion(record);
    const state=rules.inspectMansion(record,'A');
    const html=await readFile(new URL('../web/index.html',import.meta.url),'utf8');
    const links=[...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="(\/[\w.-]+\.css)[^"]*"[^>]*>/g)];
    assert.ok(links.some(link=>link[1]==='/mansion-guardians.css'));
    const styles=(await Promise.all(links.map(async link=>'<style>'+await readFile(new URL('../public'+link[1],import.meta.url),'utf8')+'</style>'))).join('');
    // The historical player has been retired. Supply its fixture scripts only
    // inside this isolated test page, never through the public HTTP routes.
    const archiveScripts=(await Promise.all(['mansion-puzzles','mansion-game'].map(async name=>
      '<script>'+ (await readFile(new URL('../public/'+name+'.js',import.meta.url),'utf8')).replaceAll('</script','<\\/script')+'</script>'))).join('');
    const game='<!doctype html><html lang="es"><meta charset="utf-8">'+styles+
      '<main id="valdemar-player" class="vd-player"><div id="game" class="mansion-game-area"></div></main>'+
      archiveScripts+'<script>'+
      'const state='+JSON.stringify(state)+';const handle=MansionGame.mount(document.getElementById("game"),{state,role:"A",blockEntry:true,names:{A:"Luz",B:"Pau"},act:async()=>({correct:true,mansion:state})});handle.openSection("resolver");</script></html>';
    const fixture=`<!doctype html><meta charset="utf-8"><output id="result">Pendiente</output><script>
      (async()=>{
        for(const width of [1440,390]){
          const frame=document.createElement('iframe');frame.style.cssText='width:'+width+'px;height:560px;border:0';
          const ready=new Promise(resolve=>frame.onload=resolve);frame.src='/prueba-layout';document.body.append(frame);await ready;
          const win=frame.contentWindow,doc=frame.contentDocument,rail=doc.querySelector('.mansion-field-guide'),rack=doc.querySelector('.guardian-form');
          const r=rail.getBoundingClientRect(),p=rack.getBoundingClientRect();
          if(!rail.textContent.includes('Pau'))throw Error('Falta el nombre de la otra casa a '+width+': '+rail.textContent.slice(0,420));
          if(width>880){
            if(win.getComputedStyle(rail).position!=='sticky'||r.x<p.right-1)throw Error('Guía fuera de la columna derecha a '+width+': '+[win.getComputedStyle(rail).position,r.x,p.right]);
          }else{
            const toggle=rail.querySelector('.mansion-mobile-guide');
            if(win.getComputedStyle(rail).position!=='fixed'||r.left<width/2)throw Error('Acceso móvil fuera del borde derecho');
            toggle.click();
            if(toggle.getAttribute('aria-expanded')!=='true'||!rail.querySelector('.mansion-field-notes').getBoundingClientRect().height)throw Error('No se puede consultar la instrucción en móvil');
            toggle.click();
          }
          if(doc.documentElement.scrollWidth>win.innerWidth+1)throw Error('Hay desbordamiento horizontal a '+width);
          win.scrollTo({top:r.top+100,behavior:'instant'});
          const top=rail.getBoundingClientRect().top;
          if(win.scrollY<50||top< -2||(width>880?top>18:rail.getBoundingClientRect().bottom>win.innerHeight))throw Error('La guía sale de la pantalla a '+width+' ('+[top,win.scrollY,r.top,doc.documentElement.scrollHeight]+')');
          frame.remove();
          const landing=document.createElement('iframe');
          landing.style.cssText='width:'+width+'px;height:844px;border:0';
          const loaded=new Promise(resolve=>landing.onload=resolve);
          landing.src='/';document.body.append(landing);await loaded;
          const page=landing.contentDocument;
          if(page.querySelectorAll('.world').length!==6)throw Error('Faltan mundos a '+width);
          const start=page.querySelector('[data-do="direct-start"]');
          if(!start||start.getBoundingClientRect().right>width+1)throw Error('No se puede entrar en la postal a '+width);
          if(page.documentElement.scrollWidth>width+1)throw Error('La portada supera el ancho de '+width);
          start.click();
          const menu=page.querySelector('dialog[open]');
          if(!menu||menu.querySelectorAll('.envelopes li').length!==12)throw Error('No se abrieron los doce sobres');
          if(menu.scrollWidth>menu.clientWidth+1)throw Error('El menú supera el ancho disponible a '+width);
          landing.remove();
        }
        result.textContent='Verificado';
      })().catch(error=>result.textContent=error.message);</script>`;
    const site=createApp(),serve=site.listeners('request')[0];
    site.removeListener('request',serve);
    site.on('request',(req,res)=>{
      if(req.url!=='/ensayo-layout'&&req.url!=='/prueba-layout')return serve(req,res);
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(req.url==='/ensayo-layout'?fixture:game);
    });
    const profile=await mkdtemp(join(tmpdir(),'mansion-layout-'));
    try{
      await new Promise((resolve,reject)=>{site.once('error',reject);site.listen(0,'127.0.0.1',resolve);});
      const {stdout}=await promisify(execFile)(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage',
        '--hide-scrollbars','--virtual-time-budget=8000','--dump-dom','--user-data-dir='+profile,
        'http://127.0.0.1:'+site.address().port+'/ensayo-layout'],{timeout:35000,maxBuffer:2**20});
      assert.equal(stdout.match(/<output id="result">([^<]*)<\/output>/)?.[1],'Verificado');
    }finally{
      site.close();await rm(profile,{recursive:true,force:true,maxRetries:3});
    }
  });
